"""Generated note images (data/note_images/<slug>.webp) replace a note's photo everywhere and are served by the app.
cd app && python -m pytest -q test_note_images.py"""
from __future__ import annotations

import io

import pytest
from fastapi.testclient import TestClient
from PIL import Image

import server
from test_api import img_server, tiny_db  # noqa: F401  (shared fixtures)


def webp() -> bytes:
    b = io.BytesIO()
    Image.new("RGB", (8, 8), "white").save(b, "WEBP")
    return b.getvalue()


@pytest.mark.parametrize("mode", ["local", "remote"])
def test_generated_image_wins(tmp_path, tiny_db, monkeypatch, mode):
    gen = tmp_path / "gen"
    gen.mkdir()
    (gen / "rose.webp").write_bytes(webp())
    monkeypatch.setenv("NOTE_IMAGES_DIR", str(gen))
    c = TestClient(server.create_app(db_path=tiny_db, data_dir=tmp_path, fetch_images=False, image_mode=mode))
    notes = {n["slug"]: n["image"] for n in c.get("/api/notes", params={"limit": 100}).json()["notes"]}
    assert notes["rose"].startswith("/img/note/rose?v=")
    assert not notes["peach"].startswith("/img/note/peach?v=")
    r = c.get("/img/note/rose")
    assert r.status_code == 200 and r.headers["content-type"] == "image/webp" and r.content == webp()
    assert "max-age=2592000" in r.headers["cache-control"]
    r = c.get("/img/note/peach")
    assert r.status_code == 200 and r.headers["content-type"].startswith("image/svg")
    assert "rose" not in c.get("/api/credits").json()["note_images"]


def test_stand_in_for_a_new_note():
    """A note without its own image borrows a close note's: 'gray-oud' shows 'oud', qualifiers like 'accord' are dropped."""
    import catalog
    have = {"oud", "mineral", "freesia", "white-musk", "musk"}
    assert catalog.note_image_stand_in("gray-oud", have) == "oud"
    assert catalog.note_image_stand_in("salty-mineral-accord", have) == "mineral"
    assert catalog.note_image_stand_in("soft-white-musk", have) == "white-musk"
    assert catalog.note_image_stand_in("jasmine-absolute", have) is None


def test_admin_new_notes(tmp_path, tiny_db, monkeypatch):
    """Admin -> New notes lists notes without their own image; a picked stand-in shows at once and after a restart."""
    from test_accounts import H, make_app
    from test_admin import APW, admin_login
    gen = tmp_path / "gen"
    gen.mkdir()
    for s in ("rose", "oud", "jasmine"):
        (gen / f"{s}.webp").write_bytes(webp())
    monkeypatch.setenv("NOTE_IMAGES_DIR", str(gen))
    c = TestClient(make_app(tmp_path, tiny_db, admin_password=APW))
    assert c.get("/api/admin/new-notes").status_code == 401
    assert admin_login(c).status_code == 200
    d = c.get("/api/admin/new-notes").json()
    slugs = {n["slug"] for n in d["notes"]}
    assert slugs == {"peach", "vanilla", "musk", "iris"} and d["pending"] == 4
    peach = next(n for n in d["notes"] if n["slug"] == "peach")
    assert peach["image"] is None and peach["stand_in"] is None and peach["count"] >= 1 and peach["perfumes"]
    opts = c.get("/api/admin/new-notes/stand-ins", params={"q": "ro"}).json()["notes"]
    assert [o["slug"] for o in opts] == ["rose"]
    # keep a picked stand-in: the public note now shows rose's image
    r = c.post("/api/admin/new-notes/peach", headers=H, json={"verdict": "keep", "stand_in": "rose"})
    assert r.status_code == 200 and r.json()["stand_in"] == "rose" and r.json()["decision"]["verdict"] == "keep"
    assert c.get("/api/notes/peach").json()["note"]["image"].startswith("/img/note/rose?v=")
    assert c.get("/img/note/peach").headers["content-type"] == "image/webp"
    # bad requests
    assert c.post("/api/admin/new-notes/peach", headers=H, json={"verdict": "keep", "stand_in": "vanilla"}).status_code == 422
    assert c.post("/api/admin/new-notes/rose", headers=H, json={"verdict": "own"}).status_code == 404
    assert c.post("/api/admin/new-notes/musk", headers=H, json={"verdict": "keep"}).status_code == 422  # nothing to keep
    assert c.post("/api/admin/new-notes/iris", headers=H, json={"verdict": "own"}).json()["decision"]["verdict"] == "own"
    assert c.get("/api/admin/new-notes").json()["pending"] == 2
    # the choice survives a restart
    c2 = TestClient(make_app(tmp_path, tiny_db, admin_password=APW))
    assert c2.get("/api/notes/peach").json()["note"]["image"].startswith("/img/note/rose?v=")
    # undo: back to the automatic choice (none for peach)
    assert c.post("/api/admin/new-notes/peach", headers=H, json={"verdict": None}).json()["decision"] is None
    assert not c.get("/api/notes/peach").json()["note"]["image"].startswith("/img/note/rose")
