"""Admin -> Note photos: candidates are served to the admin only, and keep / reject decisions are stored and validated.
cd app && python -m pytest -q test_note_photos.py"""
from __future__ import annotations

import json

import pytest
from fastapi.testclient import TestClient

from test_accounts import H, make_app
from test_admin import APW, admin_login
from test_api import img_server, tiny_db  # noqa: F401  (shared fixtures)

CANDS = {"meta": {"generated": "2026-11-29"}, "notes": [
    {"slug": "rose", "name": "Rose", "count": 10, "old": "https://fimgs.net/x.jpg", "abstract": False,
     "new": {"file": "File:Rosa.jpg", "thumb": "https://upload.wikimedia.org/a.jpg", "licence": "CC BY-SA 3.0"},
     "alts": [{"file": "File:Rose2.jpg", "thumb": "https://upload.wikimedia.org/b.jpg", "licence": "CC0"}]},
    {"slug": "fresh", "name": "Fresh", "count": 5, "old": None, "abstract": True, "new": None, "alts": []},
]}


@pytest.fixture()
def c(tmp_path, tiny_db, monkeypatch):
    f = tmp_path / "candidates.json"
    f.write_text(json.dumps(CANDS))
    monkeypatch.setenv("NOTE_PHOTOS_FILE", str(f))
    client = TestClient(make_app(tmp_path, tiny_db, admin_password=APW))
    return client


def test_admin_only(c):
    assert c.get("/api/admin/note-photos").status_code == 401
    assert c.post("/api/admin/note-photos/rose", headers=H, json={"verdict": "keep", "file": "File:Rosa.jpg"}).status_code == 401


def test_keep_reject_clear(c):
    assert admin_login(c).status_code == 200
    d = c.get("/api/admin/note-photos").json()
    assert [n["slug"] for n in d["notes"]] == ["rose", "fresh"] and d["decisions"] == {}
    r = c.post("/api/admin/note-photos/rose", headers=H, json={"verdict": "keep", "file": "File:Rose2.jpg"})
    assert r.status_code == 200 and r.json()["file"] == "File:Rose2.jpg"
    assert c.get("/api/admin/note-photos").json()["decisions"]["rose"]["file"] == "File:Rose2.jpg"
    c.post("/api/admin/note-photos/rose", headers=H, json={"verdict": "reject"})
    dec = c.get("/api/admin/note-photos").json()["decisions"]["rose"]
    assert dec["verdict"] == "reject" and dec["file"] is None
    c.post("/api/admin/note-photos/rose", headers=H, json={"verdict": None})
    assert c.get("/api/admin/note-photos").json()["decisions"] == {}


def test_validation(c):
    admin_login(c)
    assert c.post("/api/admin/note-photos/rose", headers=H, json={"verdict": "keep", "file": "File:Other.jpg"}).status_code == 422
    assert c.post("/api/admin/note-photos/rose", headers=H, json={"verdict": "maybe"}).status_code == 422
    assert c.post("/api/admin/note-photos/nope", headers=H, json={"verdict": "reject"}).status_code == 404


def test_csp_allows_wikimedia_thumbnails(c):
    # Commons hands out thumbnails from thumb.wikimedia.org (not only upload.wikimedia.org): the page must allow both
    csp = c.get("/api/status").headers.get("content-security-policy", "")
    assert "https://thumb.wikimedia.org" in csp and "https://upload.wikimedia.org" in csp
