"""Continue with Google (server-side OpenID Connect) and newsletter consent.   cd app && python -m pytest -q test_google.py"""
from __future__ import annotations

import base64
import json
import time
from urllib.parse import parse_qs, urlparse

import pytest
from fastapi.testclient import TestClient

from test_accounts import H, PW, login, make_app, signup  # noqa: F401
from test_api import img_server, tiny_db  # noqa: F401  (shared fixtures)

import google_auth  # noqa: E402

CID = "test-client.apps.googleusercontent.com"


def id_token(**claims) -> str:
    seg = lambda d: base64.urlsafe_b64encode(json.dumps(d).encode()).rstrip(b"=").decode()  # noqa: E731
    return f"{seg({'alg': 'RS256'})}.{seg(claims)}.sig"


@pytest.fixture()
def gapp(tmp_path, tiny_db):
    return make_app(tmp_path, tiny_db, google_client_id=CID, google_client_secret="shh")


def google_round_trip(c, monkeypatch, newsletter=1, **over):
    """start -> (Google) -> callback with a mocked token endpoint; returns the callback response."""
    r = c.get(f"/api/auth/google/start?newsletter={newsletter}", follow_redirects=False)
    assert r.status_code == 303
    loc = urlparse(r.headers["location"])
    q = parse_qs(loc.query)
    assert loc.netloc == "accounts.google.com" and q["client_id"] == [CID] and q["code_challenge_method"] == ["S256"]
    assert q["redirect_uri"][0].endswith("/api/auth/google/callback")
    state, nonce = q["state"][0], q["nonce"][0]
    claims = {"iss": "https://accounts.google.com", "aud": CID, "exp": time.time() + 600, "nonce": nonce,
              "sub": "g-123", "email": "maya.k@gmail.com", "email_verified": True, "given_name": "Maya",
              "family_name": "Khoury", **over}
    seen = {}

    def fake_exchange(code, client_id, secret, redirect_uri, verifier, timeout=10):
        seen.update(code=code, verifier=verifier, redirect_uri=redirect_uri)
        return {"id_token": id_token(**claims)}

    monkeypatch.setattr(google_auth, "exchange", fake_exchange)
    r = c.get(f"/api/auth/google/callback?code=abc&state={state}", follow_redirects=False)
    if r.status_code == 303 and "auth=" not in r.headers["location"]:
        assert seen["code"] == "abc" and len(seen["verifier"]) > 40
    return r


def test_google_new_account_then_returning(gapp, monkeypatch):
    c = TestClient(gapp)
    assert c.get("/api/me").json()["google"] == "on"
    r = google_round_trip(c, monkeypatch)
    assert r.status_code == 303 and r.headers["location"] == "/#/collection?welcome=1"
    me = c.get("/api/me").json()["user"]
    assert me["username"] == "maya" and me["first_name"] == "Maya" and me["last_name"] == "Khoury"
    assert me["google"] is True and me["has_password"] is False and me["newsletter"] is True
    # password login is refused with a pointer to Google; the marker hash never verifies
    c2 = TestClient(gapp)
    r = login(c2, "maya.k@gmail.com", "!")
    assert r.status_code == 401 and "Google" in r.json()["detail"]
    # coming back signs in to the same account
    c3 = TestClient(gapp)
    r = google_round_trip(c3, monkeypatch)
    assert r.headers["location"] == "/#/u/maya" and c3.get("/api/me").json()["user"]["id"] == me["id"]


def test_google_username_collision_and_no_newsletter(gapp, monkeypatch):
    c = TestClient(gapp)
    assert signup(c, "maya", "other@example.com").status_code == 201
    c.post("/api/auth/logout", headers=H, json={})
    r = google_round_trip(c, monkeypatch, newsletter=0)
    assert r.headers["location"] == "/#/collection?welcome=1"
    me = c.get("/api/me").json()["user"]
    assert me["username"] == "maya.k" and me["newsletter"] is False


def test_google_never_links_an_existing_email(gapp, monkeypatch):
    c = TestClient(gapp)
    assert signup(c, "mayak", "maya.k@gmail.com").status_code == 201
    c.post("/api/auth/logout", headers=H, json={})
    r = google_round_trip(c, monkeypatch)
    assert r.headers["location"] == "/#/welcome?auth=email_exists"
    assert c.get("/api/me").json()["user"] is None


@pytest.mark.parametrize("over,reason", [({"email_verified": False}, "google_unverified"), ({"aud": "someone-else"}, "google_failed"),
                                         ({"nonce": "forged"}, "google_failed"), ({"iss": "https://evil.test"}, "google_failed"),
                                         ({"exp": 1}, "google_failed")])
def test_google_rejects_bad_tokens(gapp, monkeypatch, over, reason):
    c = TestClient(gapp)
    r = google_round_trip(c, monkeypatch, **over)
    assert r.headers["location"] == f"/#/welcome?auth={reason}"
    assert c.get("/api/me").json()["user"] is None


def test_google_state_must_match(gapp):
    c = TestClient(gapp)
    c.get("/api/auth/google/start", follow_redirects=False)
    r = c.get("/api/auth/google/callback?code=abc&state=nope", follow_redirects=False)
    assert r.headers["location"] == "/#/welcome?auth=google_expired"
    r = TestClient(gapp).get("/api/auth/google/callback?code=abc&state=nope", follow_redirects=False)  # no cookie at all
    assert r.headers["location"] == "/#/welcome?auth=google_expired"
    r = c.get("/api/auth/google/callback?error=access_denied", follow_redirects=False)
    assert r.headers["location"] == "/#/welcome?auth=google_cancelled"


def test_google_unconfigured(tmp_path, tiny_db):
    import config
    prod = TestClient(make_app(tmp_path, tiny_db))  # production by default: no button without keys
    assert prod.get("/api/me").json()["google"] == "off"
    r = prod.get("/api/auth/google/start", follow_redirects=False)
    assert r.status_code == 303 and r.headers["location"] == "/#/welcome?auth=google_unavailable"
    if "site_env" in config.Settings.__dataclass_fields__:  # the development site (dev branch) shows it as a preview
        dev = TestClient(make_app(tmp_path / "d", tiny_db, site_env="development"))
        assert dev.get("/api/me").json()["google"] == "preview"


def test_google_only_account_password_and_delete(gapp, monkeypatch):
    c = TestClient(gapp)
    google_round_trip(c, monkeypatch)
    # first password without a current one, then normal password rules apply
    assert c.post("/api/auth/password", headers=H, json={"current_password": "", "new_password": PW}).status_code == 200
    assert c.get("/api/me").json()["user"]["has_password"] is True
    assert login(TestClient(gapp), "maya", PW).status_code == 200
    assert c.post("/api/auth/password", headers=H, json={"current_password": "", "new_password": PW + "x"}).status_code == 403
    # a Google-only account deletes without a password
    c2 = TestClient(gapp)
    google_round_trip(c2, monkeypatch, sub="g-999", email="jad@gmail.com", given_name="Jad", family_name="")
    assert c2.post("/api/auth/delete", headers=H, json={}).status_code == 200
    assert c2.get("/api/me").json()["user"] is None


def test_newsletter_signup_and_toggle(gapp):
    c = TestClient(gapp)
    r = c.post("/api/auth/signup", headers=H, json={"username": "sofia", "email": "sofia@example.com", "password": PW,
                                                    "first_name": "Sofia", "newsletter": True})
    assert r.status_code == 201 and r.json()["user"]["newsletter"] is True
    assert c.put("/api/me/newsletter", headers=H, json={"on": False}).json() == {"newsletter": False}
    assert c.get("/api/me").json()["user"]["newsletter"] is False
    c.put("/api/me/newsletter", headers=H, json={"on": True})
    assert c.get("/api/me").json()["user"]["newsletter"] is True
    # without the flag nobody is subscribed
    c2 = TestClient(gapp)
    assert signup(c2, "karim").json()["user"]["newsletter"] is False
    assert TestClient(gapp).put("/api/me/newsletter", headers=H, json={"on": True}).status_code == 401


def test_username_candidates():
    got = list(google_auth.username_candidates("Zoë", "Ångström", "z@x.com"))
    assert got[:3] == ["zoe", "zoe.a", "zoe.angstrom"]
    got = list(google_auth.username_candidates(None, None, "j@x.com"))
    assert got[0] == "member" and got[1].startswith("member")


def test_admin_newsletter_export(tmp_path, tiny_db, monkeypatch):
    from test_admin import APW, admin_login
    app = make_app(tmp_path, tiny_db, admin_password=APW, google_client_id=CID, google_client_secret="shh")
    u = TestClient(app)
    u.post("/api/auth/signup", headers=H, json={"username": "eve", "email": "=cmd@example.com", "password": PW,
                                                "first_name": "Eve", "newsletter": True})
    signup(TestClient(app), "nobody")                       # not subscribed
    google_round_trip(TestClient(app), monkeypatch)          # subscribed through Google
    a = TestClient(app)
    assert a.get("/api/admin/newsletter.csv").status_code == 401
    assert admin_login(a).status_code == 200
    r = a.get("/api/admin/newsletter.csv")
    assert r.status_code == 200 and r.headers["content-type"].startswith("text/csv")
    lines = r.text.strip().splitlines()
    assert lines[0] == "email,first_name,last_name,username,subscribed_at_utc,signed_up_with"
    assert len(lines) == 3 and lines[1].startswith("'=cmd@example.com,Eve,") and lines[1].endswith(",email")
    assert lines[2].startswith("maya.k@gmail.com,Maya,Khoury,maya,") and lines[2].endswith(",google")
