"""The new-release backlog: gaps researched per field (also on published perfumes), changes waiting for review,
the image check, auto-approval, one deploy after a run (never during one), and the cron trigger.

    cd app && python -m pytest test_discovery_backlog.py -q
"""
from __future__ import annotations

import json
import time

import pytest
from fastapi.testclient import TestClient

from test_accounts import H, make_app  # noqa: F401
from test_api import img_server, tiny_db  # noqa: F401
from test_discovery import APW, FakeClient, block, cand, fake_images, ingest, png, row, wait_run  # noqa: F401
import discovery as dz
import discovery_api

DAY = 86400


@pytest.fixture()
def app(tmp_path, tiny_db, fake_images):
    return make_app(tmp_path, tiny_db, admin_password=APW)


@pytest.fixture()
def admin(app):
    c = TestClient(app)
    assert c.post("/api/admin/login", headers=H, json={"password": APW}).status_code == 200
    app.state.ctx.live_refresh._restart = lambda: None       # never restart the test process
    return c


def publish(app, iid, days_ago=0):
    t = int(time.time()) - days_ago * DAY
    with app.state.store.eng.begin() as c:
        c.execute(dz.discovery_items.update().where(dz.discovery_items.c.id == iid).values(
            state="published", perfume_id=dz.ID_BASE + iid, published_at=t, updated_at=t, approved_by="owner"))


NO_NOTES = {"top": [], "middle": [], "base": [], "general": []}


# ---------------------------------------------------------------------------- gaps: backoff and stopping
def test_gap_searches_back_off_and_stop_except_notes(app):
    st = app.state.store
    iid = ingest(app, [cand(name="Sparse", notes=NO_NOTES, perfumers=[])])["ids"][0]
    r = row(app, iid)
    assert set(dz.gap_info(r, True)) == {"notes", "perfumers"}
    assert set(dz.due_gaps(r, True)) == {"notes", "perfumers"}

    now = int(time.time())
    dz.note_search(st, iid, ["notes", "perfumers"], now=now)
    g = dz.gap_info(row(app, iid), True)
    assert g["notes"]["attempts"] == 1 and g["notes"]["next_at"] == now + 3 * DAY and not g["notes"]["stopped"]
    assert dz.due_gaps(row(app, iid), True, now + DAY) == []            # waiting
    assert set(dz.due_gaps(row(app, iid), True, now + 3 * DAY)) == {"notes", "perfumers"}

    dz.note_search(st, iid, ["notes", "perfumers"], now=now + 3 * DAY)
    dz.note_search(st, iid, ["notes", "perfumers"], now=now + 13 * DAY)
    g = dz.gap_info(row(app, iid), True)
    assert g["perfumers"]["stopped"] == "auto" and g["perfumers"]["attempts"] == 3
    assert g["notes"]["stopped"] is None and g["notes"]["next_at"] == now + 43 * DAY   # notes: never auto-stopped
    assert dz.due_gaps(row(app, iid), True, now + 999 * DAY) == ["notes"]

    # the owner stops notes too, then resumes perfumers: due at once, counting from zero
    dz.set_gap_stopped(st, [iid], "notes", True)
    dz.set_gap_stopped(st, [iid], "perfumers", False)
    g = dz.gap_info(row(app, iid), True)
    assert g["notes"]["stopped"] == "owner" and g["perfumers"]["attempts"] == 0
    assert dz.due_gaps(row(app, iid), True) == ["perfumers"]
    with pytest.raises(ValueError):
        dz.set_gap_stopped(st, [iid], "bogus", True)

    # a field that gets found leaves the backlog
    ingest(app, [cand(item_id=iid, name="Sparse", perfumers=["Ann Perfumer"])], fetch=False)
    dz.note_search(st, iid, ["perfumers"])
    assert "perfumers" not in json.loads(row(app, iid)["gaps"])


# ---------------------------------------------------------------------------- research on published perfumes
def test_live_perfumes_get_blanks_filled_and_changes_queued(app):
    st = app.state.store
    iid = ingest(app, [cand(name="Live One", notes=NO_NOTES, perfumers=[], release_date=None)])["ids"][0]
    publish(app, iid, days_ago=10)
    before = row(app, iid)

    # confident finds for empty fields go live; a different gender (already set) waits for review
    res = ingest(app, [cand(item_id=iid, name="Live One", gender="men", perfumers=["Bea Nose"],
                            confidence={"identity": 0.95, "notes": 0.8, "perfumers": 0.9, "release_date": 0.9,
                                        "gender": 0.95, "image": 0.9})], fetch=False)
    assert res["live_changed"] == [iid]
    r = row(app, iid)
    assert r["state"] == "published" and dz.n_notes(json.loads(r["notes"])) == 5
    assert json.loads(r["perfumers"]) == ["Bea Nose"] and r["release_date"] == "2026-09-15"
    assert r["gender"] == "unisex" and r["updated_at"] > before["updated_at"]
    pend = json.loads(r["pending"])
    assert set(pend) == {"gender"} and pend["gender"]["value"] == "men"

    # adding to a list the owner approved is a change too; a low-confidence fill waits as well
    ingest(app, [cand(item_id=iid, name="Live One", perfumers=["Cid Nose"], gender="unisex",
                      confidence={"identity": 0.9, "perfumers": 0.9})], fetch=False)
    assert json.loads(row(app, iid)["perfumers"]) == ["Bea Nose"]
    assert set(json.loads(row(app, iid)["pending"])) == {"gender", "perfumers"}

    # nothing new: the published list's version (updated_at) stays put
    stamp = row(app, iid)["updated_at"]
    res = ingest(app, [cand(item_id=iid, name="Live One", gender="unisex", perfumers=["Bea Nose"])], fetch=False)
    assert res["live_changed"] == [] and row(app, iid)["updated_at"] == stamp

    # owner decisions
    assert dz.apply_pending(st, iid, "perfumers", True) == (True, True)
    assert json.loads(row(app, iid)["perfumers"]) == ["Bea Nose", "Cid Nose"]
    assert json.loads(row(app, iid)["confidence"])["perfumers"] == 1.0
    assert dz.apply_pending(st, iid, "gender", False) == (True, False)
    assert row(app, iid)["gender"] == "unisex" and row(app, iid)["pending"] is None
    assert dz.apply_pending(st, iid, "gender", True) == (False, False)


def test_live_images_only_go_up_after_the_check(app):
    st = app.state.store
    a = ingest(app, [cand(name="No Pic", image_url=None)], fetch=False)["ids"][0]
    publish(app, a)
    ingest(app, [cand(item_id=a, name="No Pic", image_url="https://img.example/ok.png")], fetch=False)
    assert row(app, a)["image_url"] == "https://img.example/ok.png"

    # the check says no: nothing goes live, the URL waits for the owner with the reason
    assert dz.fetch_image(st, a, verify=lambda data, r: (False, "a gift set")) is False
    r = row(app, a)
    assert r["image_check"] == "no: a gift set" and json.loads(r["pending"])["image_url"]["check"] == "no: a gift set"
    assert TestClient(app).get(f"/img/discovery/{a}.webp").headers["content-type"] != "image/webp"

    # without a check (no API key) it waits too
    b = ingest(app, [cand(name="Unchecked", image_url="https://img.example/ok.png")], fetch=False)["ids"][0]
    publish(app, b)
    assert dz.fetch_image(st, b) is False and "image_url" in json.loads(row(app, b)["pending"])

    # the check says yes: live at once (images are served from the database, no deploy needed)
    c = ingest(app, [cand(name="Good Pic", image_url="https://img.example/ok.png")], fetch=False)["ids"][0]
    publish(app, c)
    assert dz.fetch_image(st, c, verify=lambda data, r: (True, "fine")) is True
    assert row(app, c)["image_check"] == "ok"
    assert TestClient(app).get(f"/img/discovery/{c}.webp").headers["content-type"] == "image/webp"
    # an image already shown is never swapped by research
    with st.eng.begin() as conn:
        conn.execute(dz.discovery_items.update().where(dz.discovery_items.c.id == c)
                     .values(image_url="https://img.example/other/ok.png"))
    assert dz.fetch_image(st, c, verify=lambda data, r: (True, "fine")) is False


# ---------------------------------------------------------------------------- auto-approval rules
def test_auto_approval_needs_confirmation_and_a_checked_image(app):
    st = app.state.store
    ok = ingest(app, [cand(name="Sure Thing")])["ids"][0]
    one_shop = ingest(app, [cand(name="One Shop", sources=[{"url": "https://shop.example/x", "kind": "retailer",
                                                           "supports": ["identity"]}])])["ids"][0]
    two_shops = ingest(app, [cand(name="Two Shops", sources=[
        {"url": "https://shop.example/x", "kind": "retailer", "supports": ["identity"]},
        {"url": "https://www.other.example/y", "kind": "news", "supports": ["identity"]}])])["ids"][0]
    unsure = ingest(app, [cand(name="Unsure", confidence={"identity": 0.7, "notes": 0.9, "image": 0.9,
                                                          "gender": 0.9, "release_date": 0.9})])["ids"][0]
    with st.eng.begin() as c:
        c.execute(dz.discovery_items.update().values(image_check="ok"))
    assert dz.auto_approvable(row(app, one_shop)) == (False, "needs the brand's own page or two independent sources")
    assert dz.auto_approvable(row(app, unsure))[0] is False
    with st.eng.begin() as c:
        c.execute(dz.discovery_items.update().where(dz.discovery_items.c.id == two_shops).values(image_check=None))
    assert dz.auto_approvable(row(app, two_shops)) == (False, "image not checked")
    with st.eng.begin() as c:
        c.execute(dz.discovery_items.update().where(dz.discovery_items.c.id == two_shops).values(image_check="ok"))
    assert sorted(dz.auto_approve(st)) == sorted([ok, two_shops])
    r = row(app, ok)
    assert r["state"] == "published" and r["approved_by"] == "auto" and r["perfume_id"] == dz.ID_BASE + ok
    assert dz.auto_approve_on(st) is True

    # a batch imported from a research file (data/discovery/*.json) always waits for the owner
    imp = dz.ingest(st, app.state.cat, [cand(name="Imported One")], origin="import:brand.json")["ids"][0]
    with st.eng.begin() as c:
        c.execute(dz.discovery_items.update().where(dz.discovery_items.c.id == imp).values(image_check="ok"))
    assert dz.fetch_image(st, imp) and row(app, imp)["state"] == "complete"
    assert dz.auto_approvable(row(app, imp)) == (False, "imported for the owner to review")
    assert dz.auto_approve(st) == []


# ---------------------------------------------------------------------------- admin
def test_admin_approves_with_gaps_but_not_duplicates(app, admin):
    inc = ingest(app, [cand(name="Half Done", notes={"top": ["Rose"]})])["ids"][0]
    assert admin.post(f"/api/admin/discovery/items/{inc}/approve", headers=H, json={}).json()["state"] == "published"
    assert admin.get(f"/api/admin/discovery/items/{inc}").json()["approved_by"] == "owner"
    dup = ingest(app, [cand(brand="Beta", name="D Oud Rose Intense", concentration="Intense")])["ids"][0]
    assert admin.post(f"/api/admin/discovery/items/{dup}/approve", headers=H, json={}).status_code == 409
    ghost = ingest(app, [cand(name="Ghost", confidence={"identity": 0.2})])["ids"][0]
    assert admin.post(f"/api/admin/discovery/items/{ghost}/approve", headers=H, json={}).status_code == 409
    assert admin.post(f"/api/admin/discovery/items/{ghost}/approve", headers=H, json={"force": True}).status_code == 200


def test_admin_backlog_lists_stops_and_resumes(app, admin):
    old = ingest(app, [cand(name="Old Bare", notes=NO_NOTES)])["ids"][0]
    new = ingest(app, [cand(name="New Bare", notes={"top": ["Rose"]})])["ids"][0]
    queued = ingest(app, [cand(name="Queued Bare", notes=NO_NOTES)])["ids"][0]
    publish(app, old, days_ago=40)
    publish(app, new, days_ago=2)

    b = admin.get("/api/admin/discovery/backlog?field=notes").json()
    assert [i["id"] for i in b["items"]] == [old, new]                     # live ones, longest waiting first
    assert b["items"][0]["days_live"] == 40 and b["items"][0]["note_count"] == 0 and b["items"][1]["note_count"] == 1
    assert b["counts"]["notes"] == {"live": 2, "queue": 1, "searching": 3, "stopped": 0}
    assert [i["id"] for i in admin.get("/api/admin/discovery/backlog?field=notes&scope=queue").json()["items"]] == [queued]
    assert admin.get("/api/admin/discovery/backlog?field=bogus").status_code == 422

    r = admin.post("/api/admin/discovery/backlog/stop", headers=H, json={"ids": [old], "field": "notes"}).json()
    assert r["changed"] == 1
    b = admin.get("/api/admin/discovery/backlog?field=notes&status=stopped").json()
    assert [i["id"] for i in b["items"]] == [old] and b["items"][0]["gap"]["stopped"] == "owner"
    assert [i["id"] for i in admin.get("/api/admin/discovery/backlog?field=notes&status=searching").json()["items"]] == [new]
    admin.post("/api/admin/discovery/backlog/stop", headers=H, json={"ids": [old], "field": "notes", "stop": False})
    assert admin.get(f"/api/admin/discovery/items/{old}").json()["gaps"]["notes"]["stopped"] is None
    cfg = admin.get("/api/admin/discovery/config").json()
    assert cfg["backlog"]["notes"]["live"] == 2 and cfg["auto_approve"] is True and cfg["pending_changes"] == 0


def test_admin_reviews_pending_changes_and_auto_approve_setting(app, admin):
    iid = ingest(app, [cand(name="Live Two")])["ids"][0]
    publish(app, iid)
    ingest(app, [cand(item_id=iid, name="Live Two", release_date="2025-03")], fetch=False)
    p = admin.get("/api/admin/discovery/pending").json()["items"]
    assert [i["id"] for i in p] == [iid] and p[0]["pending"]["release_date"]["value"] == "2025-03"
    assert admin.get("/api/admin/discovery/config").json()["pending_changes"] == 1

    restarts = []
    live = app.state.ctx.live_refresh
    live.delay, live._restart = 0.1, lambda: restarts.append(1)
    it = admin.post(f"/api/admin/discovery/items/{iid}/pending", headers=H,
                    json={"field": "release_date", "accept": True}).json()
    assert it["release_date"] == "2025-03" and it["pending"] == {} and it["confidence"]["release_date"] == 1.0
    time.sleep(0.4)
    assert restarts == [1]                                                  # the change goes live with one deploy
    assert admin.post(f"/api/admin/discovery/items/{iid}/pending", headers=H,
                      json={"field": "release_date", "accept": True}).status_code == 404

    assert admin.post("/api/admin/discovery/settings", headers=H, json={"auto_approve": False}).json() == {"auto_approve": False}
    assert admin.get("/api/admin/discovery/config").json()["auto_approve"] is False


# ---------------------------------------------------------------------------- the backlog run
def test_backlog_run_fills_live_gaps_checks_images_and_deploys_once(app, admin):
    bare = ingest(app, [cand(name="Bare Live", notes=NO_NOTES)])["ids"][0]
    nopic = ingest(app, [cand(name="Pic Needed", image_url=None)], fetch=False)["ids"][0]
    publish(app, bare, days_ago=5)
    publish(app, nopic, days_ago=5)
    script = [
        ([block("tool_use", name="submit_fragrances", id="t1", input={"fragrances": [
            cand(item_id=nopic, name="Pic Needed", image_url="https://img.example/ok.png")]})], "tool_use"),
        ([block("text", text="Done.")], "end_turn"),
        ([block("tool_use", name="submit_fragrances", id="t2", input={"fragrances": [
            cand(item_id=bare, name="Bare Live")]})], "tool_use"),
    ]
    fake = FakeClient(script)
    engine = app.state.ctx.discovery_engine
    engine._client_factory = lambda: fake
    deploys = []
    engine.on_live_change = lambda: deploys.append(1)
    rid = admin.post("/api/admin/discovery/runs", headers=H, json={"kind": "complete"}).json()["id"]
    r = wait_run(admin, rid)
    assert r["status"] == "done", r["log"]

    tasks = [q["messages"][0]["content"] for q in fake.requests if isinstance(q["messages"][0]["content"], str)]
    assert any("all they lack is a bottle image" in t and f'"id": {nopic}' in t for t in tasks)   # image-only search
    assert any(f'"id": {bare}' in t and "already published" in t for t in tasks)

    assert dz.n_notes(json.loads(row(app, bare)["notes"])) == 5                 # filled on the live perfume
    assert row(app, nopic)["image_check"] == "ok" and len(fake.checks) == 1      # image checked, then live
    assert TestClient(app).get(f"/img/discovery/{nopic}.webp").headers["content-type"] == "image/webp"
    assert r["stats"]["live_filled"] == 1 and r["stats"]["image_checks"] == 1
    assert deploys == [1]                                                        # one deploy, after the run
    # searches were recorded: nothing left due for these two
    assert dz.due_gaps(row(app, bare), True) == [] and dz.due_gaps(row(app, nopic), True) == []


def test_restart_waits_for_a_running_research_run(app):
    live = app.state.ctx.live_refresh
    fired = []
    live._restart = lambda: fired.append(1)
    live.RUN_WAIT = 0.1
    engine = app.state.ctx.discovery_engine
    engine._current = {"id": 99}                 # a run is going
    live.schedule(0.05)
    time.sleep(0.3)
    assert fired == [] and live.due_at and live.waiting_for_run()
    engine._current = None
    time.sleep(0.3)
    assert fired == [1]


# ---------------------------------------------------------------------------- the cron trigger
def test_scheduled_trigger_needs_the_token(app, monkeypatch):
    c = TestClient(app)
    url = "/api/admin/discovery/scheduled?min_hours=60&budget_usd=1"
    assert c.post(url, headers={**H, "Authorization": "Bearer x"}, json={}).status_code == 404       # off without a token
    token = "t" * 32
    monkeypatch.setenv("DISCOVERY_CRON_TOKEN", token)
    assert c.post(url, headers={**H, "Authorization": "Bearer wrong"}, json={}).status_code == 404
    fake = FakeClient([([block("text", text="Nothing new.")], "end_turn")] * 20)
    app.state.ctx.discovery_engine._client_factory = lambda: fake
    r = c.post(url, headers={**H, "Authorization": f"Bearer {token}"}, json={}).json()
    assert r["started"] is True and r["run"]["kind"] == "full"
    time.sleep(0.5)
    again = c.post(url, headers={**H, "Authorization": f"Bearer {token}"}, json={}).json()
    assert again["started"] is False


# ---------------------------------------------------------------------------- owner-approved research files
def test_publish_file_goes_live_with_its_prepared_image(app, tmp_path):
    import io
    from PIL import Image
    st = app.state.store
    folder = tmp_path / "discovery"
    (folder / "images").mkdir(parents=True)
    (folder / "approved.json").write_text(json.dumps({"publish": True, "fragrances": [
        cand(name="Ready One"), cand(name="Gappy One", notes=NO_NOTES),
        cand(brand="Beta", name="D Oud Rose Intense", concentration="Intense")]}))      # a possible duplicate
    (folder / "queued.json").write_text(json.dumps([cand(name="Waits For Review")]))
    buf = io.BytesIO()
    Image.new("RGB", (800, 800), "white").save(buf, "WEBP")
    (folder / "images" / "ready.webp").write_bytes(buf.getvalue())
    key = dz.item_key("Nova", "Ready One", dz.clean_conc("Eau de Parfum"))
    (folder / "images" / "manifest.json").write_text(json.dumps([{"key": key, "file": "ready.webp", "source": "https://x.example/r.jpg"}]))
    calls = []
    dz.startup_import(st, app.state.cat, folder, on_published=lambda: calls.append(1))

    with st.eng.connect() as c:
        rows = {r.name: r for r in c.execute(dz.sa.select(dz.discovery_items))}
    assert rows["Ready One"].state == "published" and rows["Ready One"].approved_by == "owner"
    assert rows["Ready One"].perfume_id == dz.ID_BASE + rows["Ready One"].id
    assert rows["Gappy One"].state == "published"                       # gaps are fine: the backlog keeps looking
    assert rows["D Oud Rose Intense"].state == "duplicate"              # a possible duplicate still waits for review
    assert rows["Waits For Review"].state != "published"                # a plain file goes to the queue as before
    assert calls == [1]                                                 # one refresh brings them onto the site
    with st.eng.connect() as c:                                         # the prepared image went in before publishing
        img = c.execute(dz.sa.select(dz.discovery_images.c.data).where(
            dz.discovery_images.c.item_id == rows["Ready One"].id)).scalar()
    assert img == buf.getvalue()
    dz.startup_import(st, app.state.cat, folder, on_published=lambda: calls.append(1))
    assert calls == [1]                                                 # once only


def test_an_image_the_check_turns_down_is_not_kept_in_review_either(app):
    st = app.state.store
    a = ingest(app, [cand(name="Boxed", image_url="https://img.example/ok.png")], fetch=False)["ids"][0]
    assert dz.fetch_image(st, a, verify=lambda data, r: (False, "the box is next to the bottle")) is False
    r = row(app, a)
    assert r["image_check"] == "no: the box is next to the bottle" and r["image_url"] is None
    assert json.loads(r["pending"])["image_url"]["value"] == "https://img.example/ok.png"   # the owner can still accept it
    assert "image" in json.loads(r["missing"]) and "image" in dz.gaps_of(r, False)          # the backlog looks again
    b = ingest(app, [cand(name="Clean", image_url="https://img.example/ok.png")], fetch=False)["ids"][0]
    assert dz.fetch_image(st, b, verify=lambda data, r: (True, "fine")) is True and row(app, b)["image_check"] == "ok"


def test_owner_replacements_reach_published_perfumes_by_id(app, tmp_path):
    st = app.state.store
    a = ingest(app, [cand(name="Live With Box")])["ids"][0]
    other = ingest(app, [cand(name="Someone Else")])["ids"][0]
    publish(app, a)
    publish(app, other)
    folder = tmp_path / "discovery" / "images"
    folder.mkdir(parents=True)
    (folder / "clean.webp").write_bytes(dz.bottle_webp(png(300, 400)))
    key = row(app, a)["key"]
    (folder / "manifest.json").write_text(json.dumps([
        {"key": key, "file": "clean.webp", "source": "https://shop.example/clean.jpg"},                       # no flag: left alone
        {"key": key, "id": other, "replace_live": True, "file": "clean.webp", "source": "https://x.example/1.jpg"},  # wrong perfume
        {"key": key, "id": a, "replace_live": True, "file": "clean.webp", "source": "https://shop.example/clean.jpg"}]))
    before = row(app, a)["updated_at"]
    assert dz.apply_image_files(st, folder) == 1
    r = row(app, a)
    assert r["state"] == "published" and r["image_url"] == "https://shop.example/clean.jpg" and r["image_check"] == "ok"
    assert r["updated_at"] == before                       # the published list's version doesn't move
    assert row(app, other)["image_url"] != "https://x.example/1.jpg"
    served = TestClient(app).get(f"/img/discovery/{a}.webp")
    assert served.headers["content-type"] == "image/webp" and served.content == (folder / "clean.webp").read_bytes()


def test_bottle_photos_are_framed_the_same_way():
    import io
    from PIL import Image, ImageDraw

    def photo(bg, size=(1200, 900), bottle=(500, 200, 620, 700)):
        im = Image.new("RGB", size, bg)
        ImageDraw.Draw(im).rectangle(bottle, fill=(150, 60, 40))
        im.putpixel((5, 5), (0, 0, 0))                      # a speck in the corner is not part of the bottle
        b = io.BytesIO()
        im.save(b, "PNG")
        return b.getvalue()

    out = Image.open(io.BytesIO(dz.bottle_webp(photo((252, 252, 250))))).convert("RGB")
    assert out.width == out.height                          # a square frame...
    w, h = out.size
    lum = out.convert("L").point(lambda v: 255 if v < 200 else 0)
    x0, y0, x1, y1 = lum.getbbox()
    assert abs((y1 - y0) / h - (1 - 2 * dz.FRAME_MARGIN)) < 0.03          # ...the bottle fills it to the margin
    assert abs((x0 + x1) / 2 - w / 2) < 3 and abs((y0 + y1) / 2 - h / 2) < 3   # centred
    assert out.getpixel((2, 2)) == (255, 255, 255)          # off-white background made white

    dark = Image.open(io.BytesIO(dz.bottle_webp(photo((30, 30, 30))))).convert("RGB")
    assert dark.size == (800, 600)                          # a dark / scene background is left as it is (shrunk only)
