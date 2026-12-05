"""Telegram review loop: send a finished video + its posting package to the owner, read their replies.

The bot token comes from the TELEGRAM_BOT_TOKEN environment variable (never the repo). The owner's chat id lives in
video/pipeline.config.json (not secret). Review state lives in video/pipeline/tracker.json (committed).

    python3 video/pipeline/tg.py chat-id                 # find the owner's chat id in the bot's inbox, save it
    python3 video/pipeline/tg.py say "text"              # plain message
    python3 video/pipeline/tg.py send <story> --video out/x.mp4 [--version 2] [--package <posting.json>]
                                                         [--reply-to <video key>] [--note "what changed"]
    python3 video/pipeline/tg.py poll [--wait 3600]      # read replies/buttons into tracker.json, print what's new
                                                         # (--wait: block until the owner writes, max N s)
    python3 video/pipeline/tg.py typing [--action upload_video]   # "working on it" indicator in the chat
    python3 video/pipeline/tg.py status                  # the tracker, one line per video

Only messages from the configured chat are read; anything else that reaches the bot is ignored.
"""
from __future__ import annotations

import argparse
import html
import json
import mimetypes
import os
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
import uuid
from pathlib import Path

VIDEO = Path(__file__).resolve().parent.parent
CONFIG = VIDEO / "pipeline.config.json"
TRACKER = VIDEO / "pipeline" / "tracker.json"
MAX_UPLOAD = 49 * 1024 * 1024   # Bot API upload limit is 50 MB
VERDICTS = {"ok": "approved", "posted": "approved"}   # one button: approved = final, the owner posts it


# ---------------------------------------------------------------------------------------------------------- storage
def load(path: Path, default):
    try:
        return json.loads(path.read_text())
    except (OSError, ValueError):
        return default


def save(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n")


def tracker() -> dict:
    t = load(TRACKER, {})
    t.setdefault("offset", 0)
    t.setdefault("videos", {})
    t.setdefault("inbox", [])
    return t


def config() -> dict:
    return load(CONFIG, {})


def chat_id() -> int:
    cid = config().get("chat_id")
    if not cid:
        sys.exit("No chat id yet: message the bot from Telegram, then run `tg.py chat-id`.")
    return int(cid)


# ------------------------------------------------------------------------------------------------------- Bot API
def api(method: str, params: dict | None = None, files: dict[str, Path] | None = None, timeout: float = 120):
    token = os.environ.get("TELEGRAM_BOT_TOKEN")
    if not token:
        sys.exit("TELEGRAM_BOT_TOKEN is not set (an environment variable on the cloud environment).")
    url = f"https://api.telegram.org/bot{token}/{method}"
    params = {k: (json.dumps(v) if isinstance(v, (dict, list)) else str(v)) for k, v in (params or {}).items()
              if v is not None}
    if files:
        boundary = uuid.uuid4().hex
        body = bytearray()
        for k, v in params.items():
            body += f'--{boundary}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
        for k, p in files.items():
            ctype = mimetypes.guess_type(p.name)[0] or "application/octet-stream"
            body += (f'--{boundary}\r\nContent-Disposition: form-data; name="{k}"; filename="{p.name}"\r\n'
                     f"Content-Type: {ctype}\r\n\r\n").encode()
            body += p.read_bytes() + b"\r\n"
        body += f"--{boundary}--\r\n".encode()
        req = urllib.request.Request(url, data=bytes(body),
                                     headers={"Content-Type": f"multipart/form-data; boundary={boundary}"})
    else:
        req = urllib.request.Request(url, data=json.dumps(params).encode() if params else None,
                                     headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            out = json.load(r)
    except urllib.error.HTTPError as e:
        try:
            out = json.loads(e.read() or b"{}")
        except ValueError:
            out = {}
        if e.code >= 500 or e.code == 429 or not out:   # gateway page / overload: transient, the poll loop retries
            raise ConnectionError(f"{method}: HTTP {e.code}") from None
    except ValueError:   # truncated or non-JSON 200 body
        raise ConnectionError(f"{method}: unreadable response") from None
    if not out.get("ok"):
        raise RuntimeError(f"{method}: {out.get('description', out)}")   # the token is never in the message
    return out["result"]


# --------------------------------------------------------------------------------------------------------- videos
def probe(path: Path) -> dict:
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                        "stream=width,height:format=duration", "-of", "json", str(path)],
                       capture_output=True, text=True, check=True)
    d = json.loads(r.stdout)
    s = d["streams"][0]
    return {"width": s["width"], "height": s["height"], "duration": round(float(d["format"]["duration"]))}


def fit(path: Path) -> Path:
    """The file itself if it fits the upload limit, else a review copy re-encoded to fit (same frames and audio)."""
    if path.stat().st_size <= MAX_UPLOAD:
        return path
    dur = probe(path)["duration"] or 60
    kbps = int(MAX_UPLOAD * 8 / 1000 / dur * 0.92) - 192
    out = Path(tempfile.mkdtemp()) / path.name
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(path), "-c:v", "libx264", "-b:v", f"{kbps}k",
                    "-maxrate", f"{kbps}k", "-bufsize", f"{2 * kbps}k", "-c:a", "copy", "-movflags", "+faststart",
                    str(out)], check=True)
    print(f"review copy re-encoded to fit Telegram: {out.stat().st_size / 1e6:.1f} MB")
    return out


def package_html(pkg: dict) -> str:
    """The posting package as one message; each block is a <pre> so it copies with a tap."""
    pre = lambda s: f"<pre>{html.escape(s)}</pre>"  # noqa: E731
    parts = []
    if pkg.get("caption"):
        parts += ["<b>Caption</b>", pre(pkg["caption"] + ("\n\n" + " ".join(pkg["hashtags"]) if pkg.get("hashtags") else ""))]
    if pkg.get("pinned_comment"):
        parts += ["<b>Pinned comment</b>", pre(pkg["pinned_comment"])]
    if pkg.get("tags"):
        parts += ["<b>Tag</b>", pre(" ".join(pkg["tags"]))]
    if pkg.get("credits"):
        parts += ["<b>Credits</b>", html.escape("\n".join(pkg["credits"]))]
    if pkg.get("notes"):
        parts += ["<b>Notes</b>", html.escape(pkg["notes"])]
    return "\n".join(parts)


def buttons(key: str, state: str = "sent") -> dict:
    """One button. Approved means final: the owner posts it. Anything else is a reply with changes."""
    if state == "approved":
        return {"inline_keyboard": [[{"text": "✅ Approved", "callback_data": f"noop:{key}"}]]}
    return {"inline_keyboard": [[{"text": "✅ Approve", "callback_data": f"ok:{key}"}]]}


def send(story: str, video: Path, version: int | None, package: Path | None, reply_to: str | None, note: str | None):
    t = tracker()
    prev = [v for v in t["videos"].values() if v["story"] == story]
    version = version or (max((v["version"] for v in prev), default=0) + 1)
    key = f"{story}-v{version}"
    pkg_path = package or VIDEO / "src" / "stories" / story / "posting.json"
    pkg = load(pkg_path, {})
    title = pkg.get("title") or story
    cid = chat_id()
    reply_msg = None
    if reply_to and reply_to in t["videos"]:
        reply_msg = t["videos"][reply_to]["message_ids"][0]
    elif prev:
        reply_msg = sorted(prev, key=lambda v: v["version"])[-1]["message_ids"][0]
    up = fit(video)
    meta = probe(up)
    head = f"<b>{html.escape(title)}</b> · v{version} · {meta['duration']} s"
    if note:
        head += f"\n<i>{html.escape(note)}</i>"
    head += "\nReply to this video with changes, or tap Approve when it's final."
    m1 = api("sendVideo", {"chat_id": cid, "caption": head, "parse_mode": "HTML", "supports_streaming": True,
                           "width": meta["width"], "height": meta["height"], "duration": meta["duration"],
                           "reply_parameters": {"message_id": reply_msg, "allow_sending_without_reply": True}
                           if reply_msg else None},
             files={"video": up}, timeout=600)
    ids = [m1["message_id"]]
    body = package_html(pkg)
    if body:
        m2 = api("sendMessage", {"chat_id": cid, "text": body, "parse_mode": "HTML",
                                 "reply_parameters": {"message_id": m1["message_id"]},
                                 "reply_markup": buttons(key), "link_preview_options": {"is_disabled": True}})
        ids.append(m2["message_id"])
    else:
        api("editMessageReplyMarkup", {"chat_id": cid, "message_id": m1["message_id"], "reply_markup": buttons(key)})
    t["videos"][key] = {"story": story, "version": version, "title": title, "file": str(video), "sent_at": now(),
                        "message_ids": ids, "state": "sent", "feedback": [], "note": note}
    for v in prev:   # an older version that was waiting on changes is now superseded
        if v["state"] in ("sent", "changes"):
            v["state"] = "superseded"
    save(TRACKER, t)
    print(f"sent {key} (messages {ids})")


def now() -> str:
    return time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())


# ----------------------------------------------------------------------------------------------------------- inbox
def key_of_message(t: dict, mid: int | None) -> str | None:
    for k, v in t["videos"].items():
        if mid in v["message_ids"]:
            return k
    return None


def poll(wait: float = 0, quiet: bool = False) -> list[dict]:
    """Read new updates from the owner's chat into the tracker. Returns the new events.
    wait > 0 long-polls: returns as soon as the owner sends something, or after `wait` seconds.
    Updates are confirmed to Telegram only by the *next* poll's offset, after this one's tracker was saved."""
    deadline = time.time() + wait
    fails = 0
    while True:
        try:
            # 25 s long-polls: the session's proxy resets connections held open much longer
            events = _poll_once(min(25, max(0, deadline - time.time())))
            fails = 0
        except (OSError, urllib.error.URLError) as e:   # connection reset / timeout: retry while waiting
            fails += 1
            if not wait or fails > 20:
                raise
            print(f"  (network: {e!r}; retrying)", file=sys.stderr)
            time.sleep(min(30, 2 ** fails))
            events = []
        if events or time.time() >= deadline:
            break
    for e in events:
        print(json.dumps(e, ensure_ascii=False))
    if not events and not quiet:
        print("nothing new")
    return events


def _poll_once(timeout: float) -> list[dict]:
    t = tracker()
    cid = chat_id()
    seen = {e["update_id"] for e in t["inbox"]} | {f["update_id"] for v in t["videos"].values() for f in v["feedback"]}
    ups = api("getUpdates", {"offset": t["offset"] or None, "timeout": int(timeout),
                             "allowed_updates": ["message", "edited_message", "callback_query"]},
              timeout=timeout + 30)
    events = []
    for u in ups:
        t["offset"] = max(t["offset"], u["update_id"] + 1)
        if u["update_id"] in seen:
            continue
        if "callback_query" in u:
            q = u["callback_query"]
            msg = q.get("message") or {}
            if (msg.get("chat") or {}).get("id") != cid:
                continue
            verb, _, key = (q.get("data") or "").partition(":")
            v = t["videos"].get(key)
            if v and verb in VERDICTS:
                v["state"] = VERDICTS[verb]
                v[f"{v['state']}_at"] = now()
                ev = {"update_id": u["update_id"], "video": key, "kind": v["state"], "at": now()}
                t["inbox"].append(ev)
                events.append(ev)
                for method, params in (("answerCallbackQuery", {"callback_query_id": q["id"],
                                                                 "text": f"{v['title']} v{v['version']}: {v['state']}"}),
                                       ("editMessageReplyMarkup", {"chat_id": cid, "message_id": msg["message_id"],
                                                                   "reply_markup": buttons(key, v["state"])})):
                    try:
                        api(method, params)
                    except RuntimeError as e:   # a tap answered late (> ~15 s) can't be acknowledged; harmless
                        print(f"  ({method}: {e})")
            else:
                try:
                    api("answerCallbackQuery", {"callback_query_id": q["id"]})
                except RuntimeError:
                    pass
            continue
        m = u.get("message") or u.get("edited_message")
        if not m or (m.get("chat") or {}).get("id") != cid:
            continue
        text = m.get("text") or m.get("caption") or ""
        reply = (m.get("reply_to_message") or {}).get("message_id")
        key = key_of_message(t, reply)
        ev = {"update_id": u["update_id"], "message_id": m["message_id"], "at": now(),
              "sent": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(m.get("date", 0))), "text": text}
        if m.get("voice") or m.get("audio"):
            ev["voice_note"] = True   # transcribe with Whisper after downloading (getFile) if it matters
        if key:
            v = t["videos"][key]
            ev["video"] = key
            v["feedback"].append(ev)
            if v["state"] != "posted":
                v["state"] = "changes"
            ev = {**ev, "kind": "feedback"}
        else:
            ev["kind"] = "message"
            t["inbox"].append(ev)
        events.append(ev)
    save(TRACKER, t)
    return events


def find_chat_id():
    """The owner's private chat: the first private chat in the bot's pending updates (not confirmed, so the
    messages are still there for poll)."""
    ups = api("getUpdates", {"timeout": 0})
    chats = {}
    for u in ups:
        m = u.get("message") or u.get("edited_message") or {}
        c = m.get("chat") or {}
        if c.get("type") == "private":
            chats[c["id"]] = c.get("first_name") or c.get("username") or ""
    if not chats:
        sys.exit("The bot has no messages waiting. Send it any message from Telegram (they're kept for 24 h), then retry.")
    if len(chats) > 1:
        sys.exit(f"Several people messaged the bot: {chats}. Set chat_id in {CONFIG} by hand.")
    cid = next(iter(chats))
    cfg = config()
    cfg["chat_id"] = cid
    cfg.setdefault("bot", "@" + api("getMe")["username"])
    save(CONFIG, cfg)
    print(f"chat id {cid} saved to {CONFIG.relative_to(VIDEO.parent)}")


def status():
    t = tracker()
    for k, v in t["videos"].items():
        print(f"{k:28} {v['state']:10} sent {v['sent_at']}  feedback: {len(v['feedback'])}")
    print(f"offset {t['offset']}, inbox {len(t['inbox'])}")


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("chat-id")
    s = sub.add_parser("poll")
    s.add_argument("--wait", type=float, default=0, help="long-poll: return when the owner writes, or after N seconds")
    s = sub.add_parser("typing")
    s.add_argument("--action", default="typing", help="typing | upload_video | record_video")
    s = sub.add_parser("rebutton")
    s.add_argument("key")
    sub.add_parser("status")
    s = sub.add_parser("say")
    s.add_argument("text")
    s = sub.add_parser("send")
    s.add_argument("story")
    s.add_argument("--video", required=True, type=Path)
    s.add_argument("--version", type=int)
    s.add_argument("--package", type=Path)
    s.add_argument("--reply-to")
    s.add_argument("--note")
    a = ap.parse_args()
    if a.cmd == "chat-id":
        find_chat_id()
    elif a.cmd == "say":
        api("sendMessage", {"chat_id": chat_id(), "text": a.text})
    elif a.cmd == "send":
        send(a.story, a.video, a.version, a.package, a.reply_to, a.note)
    elif a.cmd == "poll":
        poll(a.wait)
    elif a.cmd == "typing":
        api("sendChatAction", {"chat_id": chat_id(), "action": a.action})
    elif a.cmd == "rebutton":   # redraw a video's button (e.g. after the button set changed)
        v = tracker()["videos"][a.key]
        api("editMessageReplyMarkup", {"chat_id": chat_id(), "message_id": v["message_ids"][-1],
                                       "reply_markup": buttons(a.key, v["state"])})
    elif a.cmd == "status":
        status()


if __name__ == "__main__":
    main()
