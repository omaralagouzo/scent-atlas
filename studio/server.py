"""Scent Atlas Studio: the owner's private posting desk.

Every finished video (the main post, its trial reels and its cover) lands here from a Claude session
(`video/scripts/studio.py publish <post>`). The owner opens one private link, types one password, and works through
it on the phone: save a video, copy the caption and tags, mark it posted, log its results, leave a note for the
next session.

Storage: one SQLite file plus the media files, both under STUDIO_DATA (a Render persistent disk in production).
Auth:
  - The owner: a password set on the very first visit, then a signed cookie that lasts a year. Changing the
    password signs every device out.
  - Sessions (publishing): `Authorization: Bearer <STUDIO_PUBLISH_TOKEN>` (a network secret on the cloud
    environment, so the token never sits in the repo or a prompt).

Run locally:  STUDIO_DATA=/tmp/studio STUDIO_PUBLISH_TOKEN=dev uvicorn studio.server:app --port 8780
"""
from __future__ import annotations

import base64
import hashlib
import hmac
import json
import os
import re
import secrets
import shutil
import sqlite3
import threading
import time
from contextlib import contextmanager
from pathlib import Path
from typing import Any

from fastapi import FastAPI, HTTPException, Request, Response
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse, PlainTextResponse
from fastapi.staticfiles import StaticFiles

HERE = Path(__file__).resolve().parent
STATIC = HERE / "static"
DATA = Path(os.environ.get("STUDIO_DATA") or (HERE.parent / "studio-data")).resolve()
MEDIA = DATA / "media"
COOKIE = "studio_session"
COOKIE_DAYS = 400
MAX_UPLOAD = 1024 * 1024 * 1024  # 1 GB per file
MIN_PASSWORD = 4
ID_RE = re.compile(r"^[a-z0-9][a-z0-9._-]{0,80}$")
FILE_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]{0,120}$")
VARIANT_MAIN = "main"
SEED = Path(os.environ.get("STUDIO_SEED") or (HERE / "seed"))  # image sets shipped with the code (studio/seed/<post-id>/post.json + images), loaded at start
IMAGE_TYPES = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png"}
STATES = {"ready", "posted", "skipped"}
METRIC_FIELDS = ("views", "reach", "avg_watch_s", "skip_rate", "likes", "comments", "shares", "saves", "follows")

SCHEMA = """
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS series (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, promise TEXT DEFAULT '', sort INTEGER DEFAULT 100);
CREATE TABLE IF NOT EXISTS posts (
  id TEXT PRIMARY KEY, title TEXT NOT NULL, series TEXT DEFAULT 'standalone', episode INTEGER,
  story TEXT, version TEXT, made TEXT, hook TEXT DEFAULT '', caption TEXT DEFAULT '', tags TEXT DEFAULT '[]',
  comment_prompt TEXT DEFAULT '', notes TEXT DEFAULT '', extra TEXT DEFAULT '{}',
  state TEXT DEFAULT 'ready', posted_at REAL, posted_url TEXT DEFAULT '',
  created_at REAL NOT NULL, updated_at REAL NOT NULL);
CREATE TABLE IF NOT EXISTS trials (
  id TEXT PRIMARY KEY, post_id TEXT NOT NULL, label TEXT NOT NULL, story TEXT, version TEXT,
  hook TEXT DEFAULT '', super_hook TEXT DEFAULT '', idea TEXT DEFAULT '', sort INTEGER DEFAULT 0,
  state TEXT DEFAULT 'ready', posted_at REAL, posted_url TEXT DEFAULT '', removed INTEGER DEFAULT 0,
  created_at REAL NOT NULL, updated_at REAL NOT NULL);
CREATE TABLE IF NOT EXISTS media (
  id INTEGER PRIMARY KEY AUTOINCREMENT, post_id TEXT NOT NULL, variant TEXT NOT NULL, kind TEXT NOT NULL,
  version TEXT DEFAULT '', filename TEXT NOT NULL, path TEXT NOT NULL, size INTEGER NOT NULL, sha256 TEXT NOT NULL,
  duration REAL, width INTEGER, height INTEGER, current INTEGER DEFAULT 1, created_at REAL NOT NULL);
CREATE INDEX IF NOT EXISTS media_post ON media(post_id, variant, kind, current);
CREATE TABLE IF NOT EXISTS feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT, post_id TEXT NOT NULL, variant TEXT DEFAULT 'main', text TEXT NOT NULL,
  status TEXT DEFAULT 'open', reply TEXT DEFAULT '', created_at REAL NOT NULL, resolved_at REAL);
CREATE TABLE IF NOT EXISTS metrics (
  id INTEGER PRIMARY KEY AUTOINCREMENT, post_id TEXT NOT NULL, variant TEXT NOT NULL, data TEXT NOT NULL,
  source TEXT DEFAULT 'owner', at REAL NOT NULL);
CREATE INDEX IF NOT EXISTS metrics_post ON metrics(post_id, variant, at);
CREATE TABLE IF NOT EXISTS ideas (
  id TEXT PRIMARY KEY, title TEXT NOT NULL, category TEXT DEFAULT 'idea', series TEXT DEFAULT '', status TEXT DEFAULT 'idea',
  summary TEXT DEFAULT '', breakdown TEXT DEFAULT '', hook TEXT DEFAULT '', story TEXT DEFAULT '', source TEXT DEFAULT 'claude',
  owner_note TEXT DEFAULT '', thumb TEXT DEFAULT '', sort INTEGER DEFAULT 1000, created_at REAL NOT NULL, updated_at REAL NOT NULL);
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT, post_id TEXT, variant TEXT, kind TEXT NOT NULL, data TEXT DEFAULT '{}',
  at REAL NOT NULL);
"""


# ---------------------------------------------------------------------------------------------------------- store

class Store:
    def __init__(self, data: Path):
        self.data = data
        self.media = data / "media"
        self.media.mkdir(parents=True, exist_ok=True)
        (data / "tmp").mkdir(parents=True, exist_ok=True)
        self.lock = threading.RLock()
        self.db = sqlite3.connect(data / "studio.db", check_same_thread=False, isolation_level=None)
        self.db.row_factory = sqlite3.Row
        self.db.execute("PRAGMA journal_mode=WAL")
        self.db.execute("PRAGMA foreign_keys=ON")
        self.db.executescript(SCHEMA)

    @contextmanager
    def tx(self):
        with self.lock:
            self.db.execute("BEGIN IMMEDIATE")
            try:
                yield self.db
                self.db.execute("COMMIT")
            except BaseException:
                self.db.execute("ROLLBACK")
                raise

    def q(self, sql: str, *args) -> list[sqlite3.Row]:
        with self.lock:
            return self.db.execute(sql, args).fetchall()

    def one(self, sql: str, *args) -> sqlite3.Row | None:
        rows = self.q(sql, *args)
        return rows[0] if rows else None

    def get(self, key: str) -> str | None:
        r = self.one("SELECT value FROM settings WHERE key=?", key)
        return r["value"] if r else None

    def put(self, key: str, value: str | None) -> None:
        with self.tx() as db:
            if value is None:
                db.execute("DELETE FROM settings WHERE key=?", (key,))
            else:
                db.execute("INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value",
                           (key, value))

    def event(self, db, kind: str, post_id: str | None = None, variant: str | None = None, **data) -> None:
        db.execute("INSERT INTO events(post_id,variant,kind,data,at) VALUES(?,?,?,?,?)",
                   (post_id, variant, kind, json.dumps(data), time.time()))


store: Store | None = None


def S() -> Store:
    """The store, on STUDIO_DATA. If that path can't be created (the Render disk isn't attached yet), fall back to a
    folder next to the code so the page still opens; Settings then says the storage is not persistent."""
    global store, DATA
    if store is None:
        try:
            DATA.mkdir(parents=True, exist_ok=True)
            probe = DATA / ".write-test"
            probe.write_text("ok")
            probe.unlink()
        except OSError:
            DATA = (HERE.parent / "studio-data").resolve()
        store = Store(DATA)
        try:
            import_seeds(store)
        except Exception as e:  # a bad seed must never keep the page from opening
            print(f"studio: seed import failed: {e!r}")
    return store


# ----------------------------------------------------------------------------------------------------------- auth

def hash_password(pw: str) -> str:
    salt = secrets.token_bytes(16)
    n, r, p = 2 ** 14, 8, 1
    h = hashlib.scrypt(pw.encode(), salt=salt, n=n, r=r, p=p, dklen=32)
    return f"scrypt${n}${r}${p}${salt.hex()}${h.hex()}"


def check_password(pw: str, stored: str) -> bool:
    try:
        _, n, r, p, salt, h = stored.split("$")
        got = hashlib.scrypt(pw.encode(), salt=bytes.fromhex(salt), n=int(n), r=int(r), p=int(p), dklen=32)
        return hmac.compare_digest(got.hex(), h)
    except Exception:
        return False


def secret_key() -> bytes:
    env = os.environ.get("STUDIO_SECRET")
    if env:
        return env.encode()
    k = S().get("cookie_secret")
    if not k:
        k = secrets.token_hex(32)
        S().put("cookie_secret", k)
    return k.encode()


def publish_token() -> str:
    env = os.environ.get("STUDIO_PUBLISH_TOKEN")
    if env:
        return env
    t = S().get("publish_token")
    if not t:
        t = "sat_" + secrets.token_urlsafe(32)
        S().put("publish_token", t)
    return t


def _pw_fingerprint() -> str:
    return hashlib.sha256((S().get("password_hash") or "").encode()).hexdigest()[:16]


def make_session() -> str:
    payload = base64.urlsafe_b64encode(json.dumps({"fp": _pw_fingerprint(), "iat": int(time.time())}).encode()).decode()
    sig = hmac.new(secret_key(), payload.encode(), hashlib.sha256).hexdigest()
    return f"{payload}.{sig}"


def valid_session(value: str | None) -> bool:
    if not value or "." not in value or not S().get("password_hash"):
        return False
    payload, sig = value.rsplit(".", 1)
    good = hmac.new(secret_key(), payload.encode(), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(sig, good):
        return False
    try:
        data = json.loads(base64.urlsafe_b64decode(payload.encode()))
    except Exception:
        return False
    return data.get("fp") == _pw_fingerprint() and time.time() - data.get("iat", 0) < COOKIE_DAYS * 86400


def bearer_ok(request: Request) -> bool:
    auth = request.headers.get("authorization", "")
    if not auth.lower().startswith("bearer "):
        return False
    return hmac.compare_digest(auth[7:].strip(), publish_token())


def is_owner(request: Request) -> bool:
    return valid_session(request.cookies.get(COOKIE))


def need_owner(request: Request, write: bool = False) -> str:
    """Owner (cookie) or a session (bearer). Writes from the browser must carry X-Studio (a CSRF guard)."""
    if bearer_ok(request):
        return "session"
    if is_owner(request):
        if write and request.headers.get("x-studio") != "1":
            raise HTTPException(403, "missing X-Studio header")
        return "owner"
    raise HTTPException(401, "sign in")


def need_token(request: Request) -> None:
    if not bearer_ok(request):
        raise HTTPException(401, "publish token required")


_fails: dict[str, list[float]] = {}


def client_ip(request: Request) -> str:
    fwd = request.headers.get("x-forwarded-for", "")
    return fwd.split(",")[0].strip() if fwd else (request.client.host if request.client else "?")


def throttle(request: Request) -> None:
    ip, now = client_ip(request), time.time()
    recent = [t for t in _fails.get(ip, []) if now - t < 900]
    _fails[ip] = recent
    if len(recent) >= 8:
        raise HTTPException(429, f"Too many tries. Wait {int(900 - (now - recent[0])) // 60 + 1} min.")


def set_cookie(resp: Response, request: Request) -> None:
    secure = request.url.scheme == "https" or request.headers.get("x-forwarded-proto") == "https"
    resp.set_cookie(COOKIE, make_session(), max_age=COOKIE_DAYS * 86400, httponly=True, samesite="lax",
                    secure=secure, path="/")


# ------------------------------------------------------------------------------------------------------------ app

app = FastAPI(title="Scent Atlas Studio", docs_url=None, redoc_url=None, openapi_url=None)


@app.middleware("http")
async def headers(request: Request, call_next):
    resp = await call_next(request)
    resp.headers["X-Robots-Tag"] = "noindex, nofollow, noarchive"
    resp.headers["Referrer-Policy"] = "no-referrer"
    resp.headers["X-Content-Type-Options"] = "nosniff"
    resp.headers["X-Frame-Options"] = "DENY"
    if request.url.path.startswith("/api/"):
        resp.headers["Cache-Control"] = "no-store"
    return resp


async def body(request: Request) -> dict:
    try:
        data = await request.json()
    except Exception:
        raise HTTPException(400, "JSON body expected")
    if not isinstance(data, dict):
        raise HTTPException(400, "JSON object expected")
    return data


@app.get("/robots.txt", response_class=PlainTextResponse)
def robots():
    return "User-agent: *\nDisallow: /\n"


@app.get("/healthz")
def healthz():
    S()
    return {"ok": True, "persistent": DATA.is_mount() or bool(os.environ.get("STUDIO_DISK_OK"))}


# -- owner auth

@app.get("/api/auth")
def auth_state(request: Request):
    return {"password_set": bool(S().get("password_hash")), "signed_in": is_owner(request)}


@app.post("/api/auth/setup")
async def auth_setup(request: Request):
    data = await body(request)
    pw = str(data.get("password") or "")
    if len(pw) < MIN_PASSWORD:
        raise HTTPException(400, f"Use at least {MIN_PASSWORD} characters.")
    with S().tx() as db:
        if db.execute("SELECT 1 FROM settings WHERE key='password_hash'").fetchone():
            raise HTTPException(409, "A password is already set.")
        db.execute("INSERT INTO settings(key,value) VALUES('password_hash',?)", (hash_password(pw),))
        S().event(db, "password_set")
    resp = JSONResponse({"ok": True})
    set_cookie(resp, request)
    return resp


@app.post("/api/auth/login")
async def auth_login(request: Request):
    throttle(request)
    data = await body(request)
    stored = S().get("password_hash")
    if not stored:
        raise HTTPException(409, "No password yet.")
    if not check_password(str(data.get("password") or ""), stored):
        _fails.setdefault(client_ip(request), []).append(time.time())
        raise HTTPException(401, "That's not it.")
    _fails.pop(client_ip(request), None)
    resp = JSONResponse({"ok": True})
    set_cookie(resp, request)
    return resp


@app.post("/api/auth/logout")
def auth_logout():
    resp = JSONResponse({"ok": True})
    resp.delete_cookie(COOKIE, path="/")
    return resp


@app.post("/api/auth/change")
async def auth_change(request: Request):
    if not is_owner(request):
        raise HTTPException(401, "sign in")
    throttle(request)
    data = await body(request)
    if not check_password(str(data.get("current") or ""), S().get("password_hash") or ""):
        _fails.setdefault(client_ip(request), []).append(time.time())
        raise HTTPException(401, "The current password is wrong.")
    new = str(data.get("new") or "")
    if len(new) < MIN_PASSWORD:
        raise HTTPException(400, f"Use at least {MIN_PASSWORD} characters.")
    S().put("password_hash", hash_password(new))
    resp = JSONResponse({"ok": True})
    set_cookie(resp, request)  # this device stays signed in; every other one is signed out
    return resp


@app.get("/api/settings")
def settings(request: Request):
    if not is_owner(request):
        raise HTTPException(401, "sign in")
    usage = shutil.disk_usage(DATA)
    size = sum(r["size"] for r in S().q("SELECT size FROM media"))
    return {
        "publish_token": publish_token(),
        "token_from_env": bool(os.environ.get("STUDIO_PUBLISH_TOKEN")),
        "data_dir": str(DATA),
        "persistent": DATA.is_mount() or bool(os.environ.get("STUDIO_DISK_OK")),
        "disk_free": usage.free, "disk_total": usage.total, "media_bytes": size,
        "host": request.headers.get("host", ""),
    }


# -- reading

def media_url(m: sqlite3.Row) -> str:
    return f"/media/{m['id']}/{m['filename']}"


def media_json(m: sqlite3.Row | None) -> dict | None:
    if not m:
        return None
    return {"id": m["id"], "url": media_url(m), "filename": m["filename"], "size": m["size"], "version": m["version"],
            "duration": m["duration"], "width": m["width"], "height": m["height"], "created_at": m["created_at"]}


def latest_metrics(post_id: str) -> dict[str, dict]:
    out: dict[str, dict] = {}
    for r in S().q("SELECT variant,data,at,source FROM metrics WHERE post_id=? ORDER BY at", post_id):
        out[r["variant"]] = {**json.loads(r["data"]), "at": r["at"], "source": r["source"]}
    return out


def post_json(p: sqlite3.Row, full: bool = True) -> dict:
    pid = p["id"]
    media = S().q("SELECT * FROM media WHERE post_id=? ORDER BY created_at DESC", pid)
    cur = {(m["variant"], m["kind"]): m for m in media if m["current"]}
    trials = []
    for t in S().q("SELECT * FROM trials WHERE post_id=? AND removed=0 ORDER BY sort, label", pid):
        trials.append({
            "id": t["id"], "label": t["label"], "story": t["story"], "version": t["version"], "hook": t["hook"],
            "super_hook": t["super_hook"], "idea": t["idea"], "state": t["state"], "posted_at": t["posted_at"],
            "posted_url": t["posted_url"], "video": media_json(cur.get((t["id"], "video"))),
            "cover": media_json(cur.get((t["id"], "cover"))),
        })
    fb = [dict(r) for r in S().q("SELECT * FROM feedback WHERE post_id=? ORDER BY created_at DESC", pid)]
    out = {
        "id": pid, "title": p["title"], "series": p["series"], "episode": p["episode"], "story": p["story"],
        "version": p["version"], "made": p["made"], "hook": p["hook"], "caption": p["caption"],
        "tags": json.loads(p["tags"] or "[]"), "comment_prompt": p["comment_prompt"], "notes": p["notes"],
        "extra": json.loads(p["extra"] or "{}"), "state": p["state"], "posted_at": p["posted_at"],
        "posted_url": p["posted_url"], "created_at": p["created_at"], "updated_at": p["updated_at"],
        "video": media_json(cur.get((VARIANT_MAIN, "video"))), "cover": media_json(cur.get((VARIANT_MAIN, "cover"))),
        "trials": trials, "feedback": fb, "metrics": latest_metrics(pid),
        "history": [media_json(m) for m in media if not m["current"] and m["kind"] == "video" and m["variant"] == VARIANT_MAIN],
        "images": sorted(({**media_json(m), "slot": m["variant"], "group": m["version"]}
                          for m in media if m["current"] and m["kind"] == "image"), key=lambda i: i["slot"]),
    }
    return out


@app.get("/api/board")
def board(request: Request):
    need_owner(request)
    series = [dict(r) for r in S().q("SELECT * FROM series ORDER BY sort, name")]
    posts = [post_json(p) for p in S().q("SELECT * FROM posts ORDER BY made DESC, created_at DESC")]
    events = [{**dict(r), "data": json.loads(r["data"] or "{}")}
              for r in S().q("SELECT * FROM events ORDER BY at DESC LIMIT 40")]
    return {"series": series, "posts": posts, "events": events, "now": time.time()}


@app.get("/api/posts/{pid}")
def get_post(pid: str, request: Request):
    need_owner(request)
    p = S().one("SELECT * FROM posts WHERE id=?", pid)
    if not p:
        raise HTTPException(404, "no such post")
    return post_json(p)


# -- owner actions

def _variant_row(pid: str, variant: str):
    if variant == VARIANT_MAIN:
        row = S().one("SELECT * FROM posts WHERE id=?", pid)
    else:
        row = S().one("SELECT * FROM trials WHERE id=? AND post_id=?", variant, pid)
    if not row:
        raise HTTPException(404, "no such post or trial reel")
    return row


@app.post("/api/posts/{pid}/state")
async def set_state(pid: str, request: Request):
    who = need_owner(request, write=True)
    data = await body(request)
    variant = str(data.get("variant") or VARIANT_MAIN)
    state = str(data.get("state") or "")
    if state not in STATES:
        raise HTTPException(400, f"state must be one of {sorted(STATES)}")
    _variant_row(pid, variant)
    url = str(data.get("url") or "")[:500]
    at = float(data["posted_at"]) if data.get("posted_at") else time.time()
    posted_at = at if state == "posted" else None
    table = "posts" if variant == VARIANT_MAIN else "trials"
    with S().tx() as db:
        if state == "posted" and url:
            db.execute(f"UPDATE {table} SET state=?, posted_at=?, posted_url=?, updated_at=? WHERE id=?",
                       (state, posted_at, url, time.time(), pid if variant == VARIANT_MAIN else variant))
        else:
            db.execute(f"UPDATE {table} SET state=?, posted_at=?, updated_at=? WHERE id=?",
                       (state, posted_at, time.time(), pid if variant == VARIANT_MAIN else variant))
        S().event(db, f"state_{state}", pid, variant, by=who)
    return get_post(pid, request)


@app.post("/api/posts/{pid}/link")
async def set_link(pid: str, request: Request):
    need_owner(request, write=True)
    data = await body(request)
    variant = str(data.get("variant") or VARIANT_MAIN)
    _variant_row(pid, variant)
    table = "posts" if variant == VARIANT_MAIN else "trials"
    with S().tx() as db:
        db.execute(f"UPDATE {table} SET posted_url=?, updated_at=? WHERE id=?",
                   (str(data.get("url") or "")[:500], time.time(), pid if variant == VARIANT_MAIN else variant))
    return get_post(pid, request)


@app.post("/api/posts/{pid}/feedback")
async def add_feedback(pid: str, request: Request):
    who = need_owner(request, write=True)
    data = await body(request)
    text = str(data.get("text") or "").strip()
    if not text:
        raise HTTPException(400, "Write the note first.")
    variant = str(data.get("variant") or VARIANT_MAIN)
    _variant_row(pid, variant)
    with S().tx() as db:
        db.execute("INSERT INTO feedback(post_id,variant,text,created_at) VALUES(?,?,?,?)",
                   (pid, variant, text[:5000], time.time()))
        S().event(db, "feedback", pid, variant, by=who, text=text[:200])
    return get_post(pid, request)


@app.post("/api/feedback/{fid}")
async def update_feedback(fid: int, request: Request):
    """Owner: reopen / resolve / delete one note. Sessions: resolve with a reply (what changed)."""
    who = need_owner(request, write=True)
    data = await body(request)
    row = S().one("SELECT * FROM feedback WHERE id=?", fid)
    if not row:
        raise HTTPException(404, "no such note")
    action = data.get("action")
    with S().tx() as db:
        if action == "delete":
            db.execute("DELETE FROM feedback WHERE id=?", (fid,))
        elif action == "reopen":
            db.execute("UPDATE feedback SET status='open', resolved_at=NULL WHERE id=?", (fid,))
        elif action == "resolve":
            db.execute("UPDATE feedback SET status='done', reply=?, resolved_at=? WHERE id=?",
                       (str(data.get("reply") or row["reply"] or "")[:5000], time.time(), fid))
            S().event(db, "feedback_done", row["post_id"], row["variant"], by=who, reply=str(data.get("reply") or "")[:200])
        else:
            raise HTTPException(400, "action: resolve | reopen | delete")
    return get_post(row["post_id"], request)


def _num(v: Any) -> float | None:
    if v is None or v == "":
        return None
    try:
        s = str(v).strip().replace(",", "").replace("%", "")
        mult = 1.0
        if s[-1:].lower() == "k":
            s, mult = s[:-1], 1e3
        elif s[-1:].lower() == "m":
            s, mult = s[:-1], 1e6
        return float(s) * mult
    except Exception:
        raise HTTPException(400, f"not a number: {v}")


@app.post("/api/posts/{pid}/metrics")
async def add_metrics(pid: str, request: Request):
    who = need_owner(request, write=True)
    data = await body(request)
    variant = str(data.get("variant") or VARIANT_MAIN)
    _variant_row(pid, variant)
    vals = {k: _num(data.get(k)) for k in METRIC_FIELDS}
    vals = {k: v for k, v in vals.items() if v is not None}
    if not vals:
        raise HTTPException(400, "Enter at least one number.")
    with S().tx() as db:
        db.execute("INSERT INTO metrics(post_id,variant,data,source,at) VALUES(?,?,?,?,?)",
                   (pid, variant, json.dumps(vals), "owner" if who == "owner" else str(data.get("source") or "session"),
                    time.time()))
        S().event(db, "metrics", pid, variant, by=who)
    return get_post(pid, request)


def import_seeds(st: Store, seed_dir: Path | None = None) -> int:
    """Load image sets shipped in studio/seed/<post-id>/post.json (+ the images it names) into the store. Idempotent:
    an image whose bytes are already current in its slot is skipped, and the owner's state on the post is kept."""
    seed_dir = seed_dir or SEED
    added = 0
    for pj in sorted(seed_dir.glob("*/post.json")):
        pid = pj.parent.name
        if not ID_RE.match(pid):
            continue
        p = json.loads(pj.read_text())
        with st.tx() as db:
            upsert_post(db, pid, p)
        for im in p.get("images") or []:
            slot, fname = str(im.get("slot") or ""), str(im.get("file") or "")
            src = pj.parent / fname
            if not ID_RE.match(slot) or not FILE_RE.match(fname) or src.suffix.lower() not in IMAGE_TYPES or not src.is_file():
                continue
            data = src.read_bytes()
            sha = hashlib.sha256(data).hexdigest()
            if st.one("SELECT 1 FROM media WHERE post_id=? AND variant=? AND kind='image' AND current=1 AND sha256=?",
                      pid, slot, sha):
                continue
            rel = Path("media") / pid / f"{slot}-image-{sha[:10]}-{fname}"
            (st.data / rel).parent.mkdir(parents=True, exist_ok=True)
            (st.data / rel).write_bytes(data)
            with st.tx() as db:
                db.execute("UPDATE media SET current=0 WHERE post_id=? AND variant=? AND kind='image'", (pid, slot))
                db.execute("INSERT INTO media(post_id,variant,kind,version,filename,path,size,sha256,duration,width,height,"
                           "current,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,1,?)",
                           (pid, slot, "image", str(im.get("group") or ""), fname, str(rel), len(data), sha, None,
                            im.get("width"), im.get("height"), time.time()))
            added += 1
    return added


# -- media

@app.get("/media/{mid}/{filename}")
def media(mid: int, filename: str, request: Request, dl: int = 0):
    need_owner(request)
    m = S().one("SELECT * FROM media WHERE id=?", mid)
    if not m or m["filename"] != filename:
        raise HTTPException(404, "not found")
    path = DATA / m["path"]
    if not path.exists():
        raise HTTPException(410, "file missing on disk")
    resp = FileResponse(path, filename=filename if dl else None,
                        content_disposition_type="attachment" if dl else "inline")
    resp.headers["Cache-Control"] = "private, max-age=31536000, immutable"
    return resp


# -- publishing (sessions, bearer token)

@app.put("/api/publish/series")
async def publish_series(request: Request):
    need_token(request)
    try:
        items = await request.json()
    except Exception:
        raise HTTPException(400, "JSON list expected")
    if not isinstance(items, list):
        raise HTTPException(400, "JSON list expected")
    with S().tx() as db:
        for i, s in enumerate(items):
            sid = str(s.get("id") or "")
            if not ID_RE.match(sid):
                raise HTTPException(400, f"bad series id {sid!r}")
            db.execute("INSERT INTO series(id,name,promise,sort) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET "
                       "name=excluded.name, promise=excluded.promise, sort=excluded.sort",
                       (sid, str(s.get("name") or sid), str(s.get("promise") or ""), int(s.get("sort", i))))
    return {"ok": True, "series": len(items)}


KNOWN = {"id", "title", "series", "episode", "made", "story", "version", "hook", "caption", "tags", "comment_prompt",
         "notes", "trials", "video", "cover", "images"}


@app.put("/api/publish/posts/{pid}")
async def publish_post(pid: str, request: Request):
    need_token(request)
    if not ID_RE.match(pid):
        raise HTTPException(400, "bad post id")
    p = await body(request)
    with S().tx() as db:
        upsert_post(db, pid, p)
    return {"ok": True, "post": pid}


def upsert_post(db, pid: str, p: dict) -> None:
    now = time.time()
    extra = {k: v for k, v in p.items() if k not in KNOWN}
    old = db.execute("SELECT * FROM posts WHERE id=?", (pid,)).fetchone()
    vals = (str(p.get("title") or pid), str(p.get("series") or "standalone"), p.get("episode"),
            str(p.get("story") or pid), str(p.get("version") or ""), str(p.get("made") or ""),
            str(p.get("hook") or ""), str(p.get("caption") or ""), json.dumps(p.get("tags") or []),
            str(p.get("comment_prompt") or ""), str(p.get("notes") or ""), json.dumps(extra))
    if old:
        db.execute("UPDATE posts SET title=?, series=?, episode=?, story=?, version=?, made=?, hook=?, caption=?, "
                   "tags=?, comment_prompt=?, notes=?, extra=?, updated_at=? WHERE id=?", (*vals, now, pid))
        if old["version"] != vals[4]:
            S().event(db, "new_version", pid, VARIANT_MAIN, version=vals[4], was=old["version"])
    else:
        db.execute("INSERT INTO posts(title,series,episode,story,version,made,hook,caption,tags,comment_prompt,"
                   "notes,extra,id,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
                   (*vals, pid, now, now))
        S().event(db, "published", pid, VARIANT_MAIN, title=vals[0])
    keep = []
    for i, t in enumerate(p.get("trials") or []):
        tid = str(t.get("id") or "")
        if not ID_RE.match(tid):
            raise HTTPException(400, f"bad trial id {tid!r}")
        keep.append(tid)
        tv = (pid, str(t.get("label") or chr(65 + i)), str(t.get("story") or tid), str(t.get("version") or ""),
              str(t.get("hook") or ""), str(t.get("super_hook") or ""), str(t.get("idea") or ""), i)
        if db.execute("SELECT 1 FROM trials WHERE id=?", (tid,)).fetchone():
            db.execute("UPDATE trials SET post_id=?, label=?, story=?, version=?, hook=?, super_hook=?, idea=?, "
                       "sort=?, removed=0, updated_at=? WHERE id=?", (*tv, now, tid))
        else:
            db.execute("INSERT INTO trials(post_id,label,story,version,hook,super_hook,idea,sort,id,created_at,"
                       "updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)", (*tv, tid, now, now))
            S().event(db, "trial_added", pid, tid, label=tv[1])
    db.execute(f"UPDATE trials SET removed=1 WHERE post_id=? AND id NOT IN ({','.join('?' * len(keep)) or 'NULL'})",
               (pid, *keep))


@app.put("/api/publish/media/{pid}")
async def publish_media(pid: str, request: Request, variant: str = VARIANT_MAIN, kind: str = "video",
                        filename: str = "", version: str = "", duration: float | None = None,
                        width: int | None = None, height: int | None = None):
    need_token(request)
    if kind not in {"video", "cover", "image"}:
        raise HTTPException(400, "kind: video | cover | image")
    if not FILE_RE.match(filename or ""):
        raise HTTPException(400, "bad filename")
    if kind == "image":  # a post's image set (carousel slides, stories): variant = the image's slot, version = its group
        if not ID_RE.match(variant) or not S().one("SELECT 1 FROM posts WHERE id=?", pid):
            raise HTTPException(400, "image: needs an existing post and a slot id as variant")
    else:
        _variant_row(pid, variant)
    tmp = S().data / "tmp" / f"up-{secrets.token_hex(8)}"
    h, size = hashlib.sha256(), 0
    try:
        with open(tmp, "wb") as f:
            async for chunk in request.stream():
                size += len(chunk)
                if size > MAX_UPLOAD:
                    raise HTTPException(413, "file too large")
                h.update(chunk)
                f.write(chunk)
        if size == 0:
            raise HTTPException(400, "empty upload")
        sha = h.hexdigest()
        same = S().one("SELECT * FROM media WHERE post_id=? AND variant=? AND kind=? AND current=1 AND sha256=?",
                       pid, variant, kind, sha)
        if same:
            return {"ok": True, "unchanged": True, "media": media_json(same)}
        rel = Path("media") / pid / f"{variant}-{kind}-{sha[:10]}-{filename}"
        dest = S().data / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        os.replace(tmp, dest)
    finally:
        if tmp.exists():
            tmp.unlink()
    with S().tx() as db:
        db.execute("UPDATE media SET current=0 WHERE post_id=? AND variant=? AND kind=?", (pid, variant, kind))
        cur = db.execute("INSERT INTO media(post_id,variant,kind,version,filename,path,size,sha256,duration,width,height,"
                         "current,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,1,?)",
                         (pid, variant, kind, version, filename, str(rel), size, sha, duration, width, height, time.time()))
        S().event(db, f"{kind}_uploaded", pid, variant, version=version, size=size)
        mid = cur.lastrowid
    return {"ok": True, "unchanged": False, "media": media_json(S().one("SELECT * FROM media WHERE id=?", mid))}


@app.get("/api/publish/feedback")
def session_feedback(request: Request, status: str = "open"):
    """What the owner asked for: the next session reads this and acts on it."""
    need_token(request)
    rows = S().q("SELECT f.*, p.title FROM feedback f JOIN posts p ON p.id=f.post_id WHERE f.status=? "
                 "ORDER BY f.created_at", status)
    return [dict(r) for r in rows]


@app.get("/api/export")
@app.get("/api/publish/export")
def export(request: Request):
    """Everything (posts, trials, states, notes, results, events) for analysis or a backup."""
    need_owner(request)
    return {
        "series": [dict(r) for r in S().q("SELECT * FROM series ORDER BY sort")],
        "posts": [post_json(p) for p in S().q("SELECT * FROM posts ORDER BY made")],
        "metrics": [{**dict(r), "data": json.loads(r["data"])} for r in S().q("SELECT * FROM metrics ORDER BY at")],
        "events": [{**dict(r), "data": json.loads(r["data"] or "{}")} for r in S().q("SELECT * FROM events ORDER BY at")],
        "ideas": [idea_json(r) for r in S().q("SELECT * FROM ideas ORDER BY sort, created_at")],
    }


@app.post("/api/publish/reset-password")
def reset_password(request: Request):
    """The owner forgot it: a session clears it, and the next visit asks for a new one."""
    need_token(request)
    S().put("password_hash", None)
    with S().tx() as db:
        S().event(db, "password_reset")
    return {"ok": True}


@app.delete("/api/publish/posts/{pid}")
def delete_post(pid: str, request: Request):
    need_token(request)
    with S().tx() as db:
        files = [r["path"] for r in db.execute("SELECT path FROM media WHERE post_id=?", (pid,)).fetchall()]
        for t in ("media", "trials", "feedback", "metrics"):
            db.execute(f"DELETE FROM {t} WHERE post_id=?", (pid,))
        db.execute("DELETE FROM posts WHERE id=?", (pid,))
        S().event(db, "deleted", pid)
    for f in files:
        (S().data / f).unlink(missing_ok=True)
    return {"ok": True}


# -- the idea bucket: every idea (Claude's and the owner's), with a tiny visual and a breakdown. Sessions push the idea
# bank here (`studio.py ideas-push`) and read it back at the start of a session (`studio.py ideas`); the owner adds
# ideas, picks or drops them, and leaves a note on any of them.

IDEA_STATUS = {"idea", "picked", "making", "made", "dropped"}
OWNER_STATUS = {"idea", "picked", "dropped"}  # what the owner sets; a session's push never overrides picked/dropped
THUMB_TYPES = {b"\x89PNG": ".png", b"\xff\xd8\xff": ".jpg", b"RIFF": ".webp"}
MAX_THUMB = 2 * 1024 * 1024


def idea_json(r: sqlite3.Row) -> dict:
    d = dict(r)
    d["thumb_url"] = f"/idea-thumb/{r['id']}?v={Path(r['thumb']).stem[-10:]}" if r["thumb"] else None
    d.pop("thumb", None)
    return d


@app.get("/api/ideas")
@app.get("/api/publish/ideas")
def list_ideas(request: Request):
    need_owner(request)
    return [idea_json(r) for r in S().q("SELECT * FROM ideas ORDER BY sort, created_at")]


@app.get("/idea-thumb/{iid}")
def idea_thumb(iid: str, request: Request):
    need_owner(request)
    r = S().one("SELECT thumb FROM ideas WHERE id=?", iid)
    if not r or not r["thumb"] or not (DATA / r["thumb"]).exists():
        raise HTTPException(404, "no thumbnail")
    resp = FileResponse(DATA / r["thumb"])
    resp.headers["Cache-Control"] = "private, max-age=31536000, immutable"
    return resp


IDEA_FIELDS = ("title", "category", "series", "summary", "breakdown", "hook", "story")


@app.put("/api/publish/ideas")
async def publish_ideas(request: Request):
    """Upsert a list of ideas (a session's idea bank). Owner notes, owner-added ideas and the owner's picked/dropped
    choices are kept."""
    need_token(request)
    try:
        items = await request.json()
    except Exception:
        raise HTTPException(400, "JSON list expected")
    if not isinstance(items, list):
        raise HTTPException(400, "JSON list expected")
    now, added, updated = time.time(), 0, 0
    with S().tx() as db:
        for i, it in enumerate(items):
            iid = str(it.get("id") or "").lower()
            if not ID_RE.match(iid):
                raise HTTPException(400, f"bad idea id {iid!r}")
            status = str(it.get("status") or "idea")
            if status not in IDEA_STATUS:
                raise HTTPException(400, f"bad status {status!r}")
            vals = {k: str(it.get(k) or "") for k in IDEA_FIELDS}
            vals["title"] = vals["title"] or iid
            sort = int(it.get("sort", i))
            old = db.execute("SELECT * FROM ideas WHERE id=?", (iid,)).fetchone()
            if old:
                # a session's "made"/"making" wins; otherwise the owner's pick/drop stays
                if old["status"] in {"picked", "dropped"} and status not in {"making", "made"}:
                    status = old["status"]
                db.execute(f"UPDATE ideas SET {', '.join(f'{k}=?' for k in IDEA_FIELDS)}, status=?, sort=?, updated_at=? WHERE id=?",
                           (*vals.values(), status, sort, now, iid))
                updated += 1
            else:
                db.execute(f"INSERT INTO ideas(id, {', '.join(IDEA_FIELDS)}, status, sort, source, created_at, updated_at) "
                           f"VALUES(?, {', '.join('?' * len(IDEA_FIELDS))}, ?, ?, 'claude', ?, ?)",
                           (iid, *vals.values(), status, sort, now, now))
                added += 1
        if added:
            S().event(db, "ideas_added", None, None, count=added)
    return {"ok": True, "added": added, "updated": updated}


@app.put("/api/publish/ideas/{iid}/thumb")
async def publish_idea_thumb(iid: str, request: Request):
    need_token(request)
    if not S().one("SELECT 1 FROM ideas WHERE id=?", iid):
        raise HTTPException(404, "no such idea")
    data = await request.body()
    if not data or len(data) > MAX_THUMB:
        raise HTTPException(400, "thumbnail: 1 byte to 2 MB")
    ext = next((e for sig, e in THUMB_TYPES.items() if data.startswith(sig)), None)
    if not ext:
        raise HTTPException(400, "thumbnail: png, jpg or webp")
    sha = hashlib.sha256(data).hexdigest()
    rel = Path("media") / "ideas" / f"{iid}-{sha[:10]}{ext}"
    dest = S().data / rel
    dest.parent.mkdir(parents=True, exist_ok=True)
    old = S().one("SELECT thumb FROM ideas WHERE id=?", iid)["thumb"]
    if old != str(rel):
        dest.write_bytes(data)
        with S().tx() as db:
            db.execute("UPDATE ideas SET thumb=? WHERE id=?", (str(rel), iid))
        if old:
            (S().data / old).unlink(missing_ok=True)
    return {"ok": True, "thumb": str(rel)}


@app.post("/api/ideas")
async def add_idea(request: Request):
    """The owner drops an idea in the bucket."""
    need_owner(request, write=True)
    b = await body(request)
    title = str(b.get("title") or "").strip()[:200]
    if not title:
        raise HTTPException(400, "a title is needed")
    now = time.time()
    iid = f"own-{int(now * 1000):x}"
    with S().tx() as db:
        db.execute("INSERT INTO ideas(id,title,category,status,breakdown,source,sort,created_at,updated_at) "
                   "VALUES(?,?,?,?,?,?,?,?,?)", (iid, title, "yours", "picked" if b.get("picked") else "idea",
                                                str(b.get("breakdown") or "")[:8000], "owner", -1, now, now))
        S().event(db, "idea_owner", None, None, title=title)
    return idea_json(S().one("SELECT * FROM ideas WHERE id=?", iid))


@app.post("/api/ideas/{iid}")
async def update_idea(iid: str, request: Request):
    """The owner picks / drops / resets an idea, leaves a note, or edits an idea they added."""
    need_owner(request, write=True)
    b = await body(request)
    r = S().one("SELECT * FROM ideas WHERE id=?", iid)
    if not r:
        raise HTTPException(404, "no such idea")
    sets: dict[str, Any] = {}
    if "status" in b:
        if b["status"] not in OWNER_STATUS:
            raise HTTPException(400, "status: idea | picked | dropped")
        sets["status"] = b["status"]
    if "owner_note" in b:
        sets["owner_note"] = str(b["owner_note"] or "")[:8000]
    if r["source"] == "owner":
        for k in ("title", "breakdown"):
            if k in b:
                sets[k] = str(b[k] or "")[:8000]
    if not sets:
        raise HTTPException(400, "nothing to change")
    with S().tx() as db:
        db.execute(f"UPDATE ideas SET {', '.join(f'{k}=?' for k in sets)}, updated_at=? WHERE id=?", (*sets.values(), time.time(), iid))
        S().event(db, "idea_" + str(sets.get("status", "note")), None, None, idea=iid)
    return idea_json(S().one("SELECT * FROM ideas WHERE id=?", iid))


@app.delete("/api/ideas/{iid}")
def delete_idea(iid: str, request: Request):
    """Only the owner's own ideas can be deleted (Claude's are dropped instead)."""
    need_owner(request, write=True)
    r = S().one("SELECT * FROM ideas WHERE id=?", iid)
    if not r:
        raise HTTPException(404, "no such idea")
    if r["source"] != "owner" and not bearer_ok(request):
        raise HTTPException(400, "drop Claude's ideas instead of deleting them")
    with S().tx() as db:
        db.execute("DELETE FROM ideas WHERE id=?", (iid,))
    if r["thumb"]:
        (S().data / r["thumb"]).unlink(missing_ok=True)
    return {"ok": True}


# -- the page

INDEX = (STATIC / "index.html")


@app.get("/", response_class=HTMLResponse)
def index():
    return HTMLResponse(INDEX.read_text(), headers={"Cache-Control": "no-cache"})


app.mount("/static", StaticFiles(directory=STATIC), name="static")


@app.get("/manifest.webmanifest")
def manifest():
    return FileResponse(STATIC / "manifest.webmanifest", media_type="application/manifest+json")
