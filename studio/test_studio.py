"""Studio API tests: python -m pytest studio/test_studio.py -q"""
import importlib
import os

import pytest
from fastapi.testclient import TestClient

TOKEN = "test-token"


@pytest.fixture()
def c(tmp_path, monkeypatch):
    monkeypatch.setenv("STUDIO_DATA", str(tmp_path))
    monkeypatch.setenv("STUDIO_PUBLISH_TOKEN", TOKEN)
    monkeypatch.setenv("STUDIO_SEED", str(tmp_path / "no-seed"))
    import studio.server as srv
    importlib.reload(srv)
    return TestClient(srv.app, base_url="https://testserver")


H = {"Authorization": f"Bearer {TOKEN}"}
W = {"X-Studio": "1"}
POST = {"id": "demo", "title": "Demo", "series": "nose", "episode": 3, "made": "2026-12-06", "version": "v1",
        "hook": "Hook line", "caption": "Caption text", "tags": [{"handle": "@demo", "required": True}],
        "comment_prompt": "Which one?", "pinned_comment": "Pin me",
        "trials": [{"id": "demo-a", "label": "A", "hook": "Alt hook A"}, {"id": "demo-b", "label": "B", "hook": "Alt hook B"}]}


def signin(c, pw="sesame"):
    r = c.post("/api/auth/setup", json={"password": pw})
    assert r.status_code == 200, r.text


def test_first_visit_sets_password_once(c):
    assert c.get("/api/auth").json() == {"password_set": False, "signed_in": False}
    assert c.get("/api/board").status_code == 401
    assert c.post("/api/auth/setup", json={"password": "ab"}).status_code == 400
    signin(c)
    assert c.get("/api/auth").json() == {"password_set": True, "signed_in": True}
    # nobody can set it again
    assert c.post("/api/auth/setup", json={"password": "other"}).status_code == 409
    # sign out, wrong password, right password
    c.post("/api/auth/logout")
    assert c.get("/api/board").status_code == 401
    assert c.post("/api/auth/login", json={"password": "nope"}).status_code == 401
    assert c.post("/api/auth/login", json={"password": "sesame"}).status_code == 200
    assert c.get("/api/board").status_code == 200


def test_throttle_and_change_signs_out_others(c):
    signin(c)
    other = TestClient(c.app, base_url="https://testserver")
    assert other.post("/api/auth/login", json={"password": "sesame"}).status_code == 200
    assert c.post("/api/auth/change", json={"current": "sesame", "new": "newpass"}).status_code == 200
    assert c.get("/api/board").status_code == 200          # this device stays in
    assert other.get("/api/board").status_code == 401      # the other one is out
    for _ in range(8):
        other.post("/api/auth/login", json={"password": "bad"})
    assert other.post("/api/auth/login", json={"password": "newpass"}).status_code == 429


def test_publish_upload_stream_and_states(c):
    assert c.put("/api/publish/posts/demo", json=POST).status_code == 401
    assert c.put("/api/publish/series", json=[{"id": "nose", "name": "Behind the Nose"}], headers=H).status_code == 200
    assert c.put("/api/publish/posts/demo", json=POST, headers=H).status_code == 200
    blob = os.urandom(200_000)
    r = c.put("/api/publish/media/demo?kind=video&filename=demo-v1.mp4&version=v1&duration=61.5", content=blob, headers=H)
    assert r.status_code == 200 and r.json()["unchanged"] is False
    again = c.put("/api/publish/media/demo?kind=video&filename=demo-v1.mp4&version=v1", content=blob, headers=H)
    assert again.json()["unchanged"] is True
    c.put("/api/publish/media/demo?variant=demo-a&kind=video&filename=demo-a.mp4", content=b"x" * 1000, headers=H)
    assert c.put("/api/publish/media/demo?variant=nope&kind=video&filename=x.mp4", content=b"x", headers=H).status_code == 404

    signin(c)
    b = c.get("/api/board").json()
    p = b["posts"][0]
    assert p["title"] == "Demo" and p["extra"]["pinned_comment"] == "Pin me"
    assert [t["label"] for t in p["trials"]] == ["A", "B"] and p["trials"][0]["video"]["size"] == 1000
    url = p["video"]["url"]
    # range requests (iOS video needs them)
    r = c.get(url, headers={"Range": "bytes=0-99"})
    assert r.status_code == 206 and r.content == blob[:100]
    assert "attachment" in c.get(url + "?dl=1").headers["content-disposition"]
    # writes need the CSRF header
    assert c.post("/api/posts/demo/state", json={"state": "posted"}).status_code == 403
    p = c.post("/api/posts/demo/state", json={"state": "posted"}, headers=W).json()
    assert p["state"] == "posted" and p["posted_at"]
    p = c.post("/api/posts/demo/state", json={"variant": "demo-b", "state": "posted"}, headers=W).json()
    assert [t["state"] for t in p["trials"]] == ["ready", "posted"]
    # a new version keeps the states and archives the old file
    c.put("/api/publish/posts/demo", json={**POST, "version": "v2"}, headers=H)
    c.put("/api/publish/media/demo?kind=video&filename=demo-v2.mp4&version=v2", content=os.urandom(500), headers=H)
    p = c.get("/api/posts/demo").json()
    assert p["state"] == "posted" and p["video"]["version"] == "v2" and p["history"][0]["version"] == "v1"
    # dropping a trial from the package hides it
    c.put("/api/publish/posts/demo", json={**POST, "trials": POST["trials"][:1]}, headers=H)
    assert len(c.get("/api/posts/demo").json()["trials"]) == 1


def test_notes_and_metrics_round_trip(c):
    c.put("/api/publish/posts/demo", json=POST, headers=H)
    signin(c)
    p = c.post("/api/posts/demo/feedback", json={"text": "Faster hook", "variant": "demo-a"}, headers=W).json()
    fid = p["feedback"][0]["id"]
    open_ = c.get("/api/publish/feedback", headers=H).json()
    assert open_[0]["text"] == "Faster hook" and open_[0]["title"] == "Demo"
    c.post(f"/api/feedback/{fid}", json={"action": "resolve", "reply": "Cut the first line (v2)"}, headers=H)
    assert c.get("/api/publish/feedback", headers=H).json() == []
    p = c.post("/api/posts/demo/metrics", json={"variant": "demo-a", "views": "12.5k", "skip_rate": "41%"}, headers=W).json()
    assert p["metrics"]["demo-a"]["views"] == 12500 and p["metrics"]["demo-a"]["skip_rate"] == 41
    assert c.post("/api/posts/demo/metrics", json={"variant": "main"}, headers=W).status_code == 400
    ex = c.get("/api/export", headers=H).json()
    assert ex["posts"][0]["feedback"][0]["reply"].startswith("Cut")


def test_reset_password_and_pages(c):
    signin(c)
    assert c.post("/api/publish/reset-password", headers=H).status_code == 200
    assert c.get("/api/auth").json()["password_set"] is False
    assert c.get("/api/board").status_code == 401
    r = c.get("/")
    assert r.status_code == 200 and "noindex" in r.headers["x-robots-tag"]
    assert c.get("/robots.txt").text.startswith("User-agent")
    assert c.get("/static/app.js").status_code == 200
    assert c.get("/manifest.webmanifest").status_code == 200


PNG = b"\x89PNG\r\n\x1a\n" + b"0" * 40


def test_idea_bucket(c):
    ideas = [{"id": "fmt-open-house", "title": "Open House", "category": "format", "summary": "A fragrance as a house",
              "breakdown": "Floors are notes.", "status": "idea"},
             {"id": "numbers-24", "title": "Most-copied: YSL Y", "category": "most-copied", "status": "made", "story": "twins-ysl-y"}]
    assert c.put("/api/publish/ideas", json=ideas).status_code == 401
    r = c.put("/api/publish/ideas", json=ideas, headers=H)
    assert r.json() == {"ok": True, "added": 2, "updated": 0}
    assert c.put("/api/publish/ideas/fmt-open-house/thumb", content=b"nope", headers=H).status_code == 400
    assert c.put("/api/publish/ideas/fmt-open-house/thumb", content=PNG, headers=H).status_code == 200
    signin(c)
    got = {i["id"]: i for i in c.get("/api/ideas").json()}
    assert got["fmt-open-house"]["thumb_url"].startswith("/idea-thumb/fmt-open-house")
    assert c.get(got["fmt-open-house"]["thumb_url"]).content == PNG
    # the owner picks one and leaves a note; a later push keeps both
    assert c.post("/api/ideas/fmt-open-house", json={"status": "picked"}).status_code == 403  # CSRF header
    assert c.post("/api/ideas/fmt-open-house", json={"status": "picked", "owner_note": "try SWY"}, headers=W).json()["status"] == "picked"
    c.put("/api/publish/ideas", json=ideas, headers=H)
    o = {i["id"]: i for i in c.get("/api/ideas").json()}["fmt-open-house"]
    assert (o["status"], o["owner_note"]) == ("picked", "try SWY")
    # ... but "made" from a session wins
    c.put("/api/publish/ideas", json=[{**ideas[0], "status": "made"}], headers=H)
    assert {i["id"]: i for i in c.get("/api/ideas").json()}["fmt-open-house"]["status"] == "made"
    # the owner adds their own idea, edits it, and can delete it; Claude's can only be dropped
    mine = c.post("/api/ideas", json={"title": "Perfume as a car", "breakdown": "engine = base notes"}, headers=W).json()
    assert mine["source"] == "owner" and mine["category"] == "yours"
    assert c.post(f"/api/ideas/{mine['id']}", json={"title": "Perfume as a supercar"}, headers=W).json()["title"] == "Perfume as a supercar"
    assert c.delete("/api/ideas/numbers-24", headers=W).status_code == 400
    assert c.delete(f"/api/ideas/{mine['id']}", headers=W).status_code == 200
    # sessions read the bucket with the token
    assert len(c.get("/api/publish/ideas", headers=H).json()) == 2


def test_seeded_image_set(tmp_path, monkeypatch):
    seed = tmp_path / "seed" / "ig-set"
    seed.mkdir(parents=True)
    (seed / "a.jpg").write_bytes(b"\xff\xd8first")
    (seed / "b.jpg").write_bytes(b"\xff\xd8second")
    (seed / "post.json").write_text('{"title": "Set", "caption": "Cap", "images": ['
                                    '{"slot": "carousel-01", "file": "a.jpg", "group": "Carousel", "width": 1080, "height": 1350},'
                                    '{"slot": "story-01", "file": "b.jpg", "group": "Stories"},'
                                    '{"slot": "bad", "file": "../x.jpg"}]}')
    monkeypatch.setenv("STUDIO_DATA", str(tmp_path / "data"))
    monkeypatch.setenv("STUDIO_PUBLISH_TOKEN", TOKEN)
    monkeypatch.setenv("STUDIO_SEED", str(tmp_path / "seed"))
    import studio.server as srv
    importlib.reload(srv)
    c = TestClient(srv.app, base_url="https://testserver")
    signin(c)
    p = c.get("/api/posts/ig-set").json()
    assert p["caption"] == "Cap"
    assert [(i["slot"], i["group"]) for i in p["images"]] == [("carousel-01", "Carousel"), ("story-01", "Stories")]
    r = c.get(p["images"][0]["url"] + "?dl=1")
    assert r.status_code == 200 and r.content == b"\xff\xd8first" and "attachment" in r.headers["content-disposition"]
    # loading again adds nothing; the owner's state is kept
    c.post("/api/posts/ig-set/state", json={"variant": "main", "state": "posted"}, headers=W)
    assert srv.import_seeds(srv.S()) == 0
    assert c.get("/api/posts/ig-set").json()["state"] == "posted"
    # sessions can add images over the API too
    r = c.put("/api/publish/media/ig-set?kind=image&variant=story-02&version=Stories&filename=c.jpg", content=b"img", headers=H)
    assert r.status_code == 200, r.text
    assert len(c.get("/api/posts/ig-set").json()["images"]) == 3
