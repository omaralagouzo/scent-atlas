#!/usr/bin/env python3
"""Put finished videos on the Studio (the owner's private posting site, studio/ at the repo root).

  python3 scripts/studio.py publish <post-id> [<post-id> ...]   # posts/<id>.json + its video, cover and trial reels
  python3 scripts/studio.py publish --all                       # every posts/*.json
  python3 scripts/studio.py notes                               # the owner's open notes (act on them first)
  python3 scripts/studio.py resolve <note-id> "what changed"    # answer a note once it is done
  python3 scripts/studio.py results [<post-id>]                 # logged numbers (views, skip rate...) per hook
  python3 scripts/studio.py status                              # what is posted / ready
  python3 scripts/studio.py export > studio.json                # everything, for analysis
  python3 scripts/studio.py reset-password                      # the owner forgot it: next visit sets a new one

Run from video/. The package (caption, tags, trials) is video/posts/<id>.json (see posts/README.md); files are read
from the paths in it (out/...). Uploads skip files the Studio already has (same SHA-256), so re-running is cheap.

Auth: the Studio key is a network secret on the cloud environment (host = the Studio's host, header
Authorization: Bearer). The proxy replaces the placeholder below; outside the cloud, set STUDIO_PUBLISH_TOKEN.
"""
from __future__ import annotations

import hashlib
import json
import os
import ssl
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "posts"
URL = os.environ.get("STUDIO_URL", "https://scent-atlas-studio.onrender.com").rstrip("/")
TOKEN = os.environ.get("STUDIO_PUBLISH_TOKEN", "studio-placeholder")


def _ctx():
    ca = "/root/.ccr/ca-bundle.crt"
    return ssl.create_default_context(cafile=ca) if os.path.exists(ca) and URL.startswith("https") else None


def call(method: str, path: str, data: bytes | None = None, ctype: str = "application/json", timeout: int = 600):
    req = urllib.request.Request(URL + path, data=data, method=method,
                                 headers={"Authorization": f"Bearer {TOKEN}", "Content-Type": ctype,
                                          "User-Agent": "scent-atlas-studio-cli"})
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=_ctx()) as r:
            body = r.read()
            return json.loads(body) if body else None
    except urllib.error.HTTPError as e:
        msg = e.read().decode(errors="replace")[:400]
        if e.code == 401:
            sys.exit(f"401 from the Studio: the publish key is missing or wrong ({msg}). In a cloud session it is the "
                     f"network secret for {urllib.parse.urlparse(URL).hostname} (ask the owner for the 'Studio key').")
        raise SystemExit(f"{method} {path}: HTTP {e.code} {msg}")


def probe(path: Path) -> dict:
    """duration / size of a video (ffprobe), or of an image."""
    try:
        out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                              "stream=width,height:format=duration", "-of", "json", str(path)],
                             capture_output=True, text=True, check=True).stdout
        j = json.loads(out)
        s = (j.get("streams") or [{}])[0]
        d = j.get("format", {}).get("duration")
        return {"width": s.get("width"), "height": s.get("height"),
                **({"duration": round(float(d), 2)} if d and path.suffix.lower() in {".mp4", ".mov"} else {})}
    except Exception:
        return {}


def upload(pid: str, variant: str, kind: str, rel: str | None, version: str = "") -> None:
    if not rel:
        return
    path = (ROOT / rel).resolve()
    if not path.exists():
        print(f"  ! {variant} {kind}: {rel} not found (skipped)")
        return
    blob = path.read_bytes()
    q = {"variant": variant, "kind": kind, "filename": path.name, "version": version,
         **{k: v for k, v in probe(path).items() if v is not None}}
    r = call("PUT", f"/api/publish/media/{pid}?{urllib.parse.urlencode(q)}", blob, "application/octet-stream")
    state = "unchanged" if r.get("unchanged") else f"uploaded {len(blob) / 1048576:.1f} MB" if len(blob) > 1e6 else f"uploaded {len(blob) // 1024} KB"
    print(f"  {variant:>16} {kind:<5} {path.name}: {state}")


def thumb(rel: str | None) -> str | None:
    """A trial reel without its own cover gets a still from its hook (1 s in) as its thumbnail on the Studio."""
    if not rel or not (ROOT / rel).exists():
        return None
    out = ROOT / "out" / "thumbs" / (Path(rel).stem + ".jpg")
    if not out.exists() or out.stat().st_mtime < (ROOT / rel).stat().st_mtime:
        out.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "1.0", "-i", str(ROOT / rel), "-frames:v", "1",
                        "-vf", "scale=540:-2", "-q:v", "3", str(out)], check=True)
    return str(out.relative_to(ROOT))


def load(pid: str) -> dict:
    f = POSTS / f"{pid}.json"
    if not f.exists():
        sys.exit(f"no package {f.relative_to(ROOT)} (write it first: posts/README.md)")
    return json.loads(f.read_text())


def publish(ids: list[str]) -> None:
    series = POSTS / "series.json"
    if series.exists():
        call("PUT", "/api/publish/series", series.read_bytes())
    for pid in ids:
        p = load(pid)
        print(f"{pid}: {p.get('title')} ({p.get('version', '')})")
        call("PUT", f"/api/publish/posts/{pid}", json.dumps(p).encode())
        upload(pid, "main", "video", p.get("video"), p.get("version", ""))
        upload(pid, "main", "cover", p.get("cover"), p.get("version", ""))
        for t in p.get("trials") or []:
            upload(pid, t["id"], "video", t.get("video"), t.get("version", ""))
            upload(pid, t["id"], "cover", t.get("cover") or thumb(t.get("video")), t.get("version", ""))
    print(f"done: {URL}")


def main(argv: list[str]) -> None:
    if not argv or argv[0] in {"-h", "--help"}:
        print(__doc__)
        return
    cmd, rest = argv[0], argv[1:]
    if cmd == "publish":
        ids = sorted(f.stem for f in POSTS.glob("*.json") if f.stem != "series") if rest == ["--all"] else rest
        if not ids:
            sys.exit("publish <post-id> ... | --all")
        publish(ids)
    elif cmd == "notes":
        notes = call("GET", "/api/publish/feedback?status=open")
        if not notes:
            print("No open notes.")
        for n in notes:
            print(f"#{n['id']} {n['title']} [{n['variant']}] ({n['post_id']}): {n['text']}")
    elif cmd == "resolve":
        if len(rest) < 2:
            sys.exit('resolve <note-id> "what changed"')
        call("POST", f"/api/feedback/{int(rest[0])}", json.dumps({"action": "resolve", "reply": rest[1]}).encode())
        print("resolved")
    elif cmd in {"export", "status", "results"}:
        ex = call("GET", "/api/export")
        if cmd == "export":
            print(json.dumps(ex, indent=1))
            return
        for p in ex["posts"]:
            if cmd == "results" and rest and p["id"] not in rest:
                continue
            trials = " ".join(f"{t['label']}:{'✓' if t['state'] == 'posted' else '·'}" for t in p["trials"])
            print(f"{p['state']:>8}  {p['id']:<26} {p.get('version') or '':<4} {trials}")
            if cmd == "results":
                names = {"main": "main", **{t["id"]: f"trial {t['label']}" for t in p["trials"]}}
                hooks = {"main": p["hook"], **{t["id"]: t["hook"] for t in p["trials"]}}
                for v, m in p["metrics"].items():
                    nums = ", ".join(f"{k}={m[k]:g}" for k in ("views", "avg_watch_s", "skip_rate", "likes", "shares",
                                                               "saves", "follows") if m.get(k) is not None)
                    print(f"            {names.get(v, v):<8} {nums}  | {hooks.get(v, '')[:70]}")
    elif cmd == "reset-password":
        call("POST", "/api/publish/reset-password")
        print("Password cleared: the next visit asks the owner to set a new one.")
    else:
        sys.exit(f"unknown command {cmd}\n{__doc__}")


if __name__ == "__main__":
    main(sys.argv[1:])
