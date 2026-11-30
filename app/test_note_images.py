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
