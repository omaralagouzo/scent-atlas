"""Continue with Google: the OpenID Connect authorization-code flow, done on the server (no Google script in the page).

/api/auth/google/start sends the browser to Google with a random state, nonce and PKCE challenge (kept in a short-lived
HttpOnly cookie); /api/auth/google/callback swaps the code for tokens at Google's token endpoint and reads the ID token.
The ID token comes straight from Google over TLS in reply to our own request, so per the OpenID Connect spec (3.1.3.7)
its signature need not be re-checked; issuer, audience, expiry and nonce still are. Standard library only.
"""
from __future__ import annotations

import base64
import hashlib
import json
import re
import secrets
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request

AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth"
TOKEN_URL = "https://oauth2.googleapis.com/token"
ISSUERS = ("https://accounts.google.com", "accounts.google.com")
STATE_COOKIE = "sa_oauth"
STATE_MAX_AGE = 600  # seconds to finish the Google screens


def _b64(raw: bytes) -> str:
    return base64.urlsafe_b64encode(raw).rstrip(b"=").decode()


def _unb64(s: str) -> bytes:
    return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))


def new_flow(newsletter: bool) -> tuple[dict, str]:
    """(values kept in the state cookie, the PKCE challenge)."""
    flow = {"s": secrets.token_urlsafe(24), "n": secrets.token_urlsafe(24), "v": secrets.token_urlsafe(48),
            "nl": bool(newsletter), "t": int(time.time())}
    return flow, _b64(hashlib.sha256(flow["v"].encode()).digest())


def pack(flow: dict) -> str:
    return _b64(json.dumps(flow, separators=(",", ":")).encode())


def unpack(raw: str | None) -> dict | None:
    if not raw:
        return None
    try:
        flow = json.loads(_unb64(raw))
    except (ValueError, TypeError):
        return None
    if not isinstance(flow, dict) or not all(isinstance(flow.get(k), str) for k in ("s", "n", "v")):
        return None
    if not isinstance(flow.get("t"), int) or time.time() - flow["t"] > STATE_MAX_AGE:
        return None
    return flow


def auth_url(client_id: str, redirect_uri: str, flow: dict, challenge: str) -> str:
    q = {"client_id": client_id, "redirect_uri": redirect_uri, "response_type": "code", "scope": "openid email profile",
         "state": flow["s"], "nonce": flow["n"], "code_challenge": challenge, "code_challenge_method": "S256",
         "prompt": "select_account"}
    return f"{AUTH_URL}?{urllib.parse.urlencode(q)}"


def exchange(code: str, client_id: str, client_secret: str, redirect_uri: str, verifier: str, timeout: float = 10) -> dict:
    data = urllib.parse.urlencode({"code": code, "client_id": client_id, "client_secret": client_secret,
                                   "redirect_uri": redirect_uri, "grant_type": "authorization_code",
                                   "code_verifier": verifier}).encode()
    req = urllib.request.Request(TOKEN_URL, data=data, headers={"Content-Type": "application/x-www-form-urlencoded",
                                                                "Accept": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        raise ValueError(f"token endpoint said {e.code}") from None


def id_claims(id_token: str, client_id: str, nonce: str) -> dict:
    """The ID token's claims after the checks that still apply; raises ValueError."""
    try:
        claims = json.loads(_unb64(id_token.split(".")[1]))
    except (IndexError, ValueError, TypeError):
        raise ValueError("unreadable id token") from None
    if claims.get("iss") not in ISSUERS:
        raise ValueError("wrong issuer")
    aud = claims.get("aud")
    if aud != client_id and not (isinstance(aud, list) and client_id in aud):
        raise ValueError("wrong audience")
    if not isinstance(claims.get("exp"), (int, float)) or claims["exp"] < time.time() - 60:
        raise ValueError("expired")
    if not secrets.compare_digest(str(claims.get("nonce", "")), nonce):
        raise ValueError("nonce mismatch")
    if not claims.get("sub") or not claims.get("email"):
        raise ValueError("no account id or email")
    return claims


def username_candidates(given: str | None, family: str | None, email: str):
    """Usernames to try for a new Google account: from the first name, then the email, then with digits added."""
    def slug(s: str | None) -> str:
        s = unicodedata.normalize("NFKD", s or "").encode("ascii", "ignore").decode().lower()
        s = re.sub(r"[^a-z0-9._-]+", ".", s)
        s = re.sub(r"[._-]{2,}", ".", s).strip("._-")
        return s[:24].rstrip("._-")

    first, last, local = slug(given), slug(family), slug(email.split("@")[0])
    bases = [b for b in (first, f"{first}.{last[:1]}" if first and last else "", f"{first}.{last}" if first and last else "",
                         local) if len(b) >= 3]
    seen = []
    for b in bases or ["member"]:
        if b not in seen:
            seen.append(b)
            yield b
    root = (bases or ["member"])[0][:24]
    for _ in range(40):
        yield f"{root}{secrets.randbelow(9000) + 100}"
