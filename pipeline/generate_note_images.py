"""Generate one image per fragrance note with OpenAI's image API: a fixed house style + the note's subject line
(data/note_images/subjects.json, written by note_image_subjects.py).

Output (in the repository, deployed with the site, no storage service needed):
  data/note_images/<slug>.webp     512 x 512, ~20-40 KB
  data/note_images/manifest.json   slug -> {subject, model, created}  (which prompt made which image)
Resumable: notes that already have an image are skipped unless named with --redo, so an interrupted run never pays
twice. Paced for OpenAI's rate limits: a few requests at a time, and on 429 / 5xx it waits as told (Retry-After).

Usage:  python pipeline/generate_note_images.py [--only slug,slug] [--redo slug,slug] [--limit N] [--workers 4]
The API key is read from OPENAI_API_KEY (or injected by the environment's network proxy).
"""
from __future__ import annotations

import argparse
import base64
import io
import json
import os
import sys
import threading
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DIR = ROOT / "data" / "note_images"
MODEL = "gpt-image-2.6-flare"
SIZE = 512
STYLE = ("Studio product photograph, centered, isolated on a pure white seamless background, soft even daylight, "
         "gentle contact shadow, photorealistic, sharp focus, square composition with generous white space around the "
         "subject. Nothing else in the frame: no props, no containers unless named, no text, no logos, no hands.")

class OutOfCredits(Exception):
    """The account has no API credit left: retrying cannot help, so the whole run stops."""


lock = threading.Lock()
stop = threading.Event()
gate = threading.Semaphore(1)        # closed while a rate-limit pause is in force, so all workers wait together


def prompt_for(subject: str) -> str:
    return f"{STYLE} Subject: {subject}."


def generate(slug: str, subject: str, tries: int = 8) -> bytes:
    body = {"model": MODEL, "size": "1024x1024", "quality": "medium", "n": 1, "prompt": prompt_for(subject)}
    key = os.environ.get("OPENAI_API_KEY") or "proxy-injected"
    wait = 10.0
    for _ in range(tries):
        with gate:
            pass
        req = urllib.request.Request("https://api.openai.com/v1/images/generations", data=json.dumps(body).encode(),
                                     headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                d = json.loads(r.read())
            return base64.b64decode(d["data"][0]["b64_json"])
        except urllib.error.HTTPError as e:
            msg = e.read()[:300].decode(errors="replace")
            if "insufficient_quota" in msg or "credit_balance_exhausted" in msg:
                raise OutOfCredits(msg)
            if e.code in (429, 500, 502, 503, 504):
                ra = e.headers.get("retry-after")
                pause = float(ra) if ra else wait
                print(f"  {slug}: {e.code}, everyone waits {pause:.0f}s", file=sys.stderr)
                with gate:
                    time.sleep(pause)
                wait = min(wait * 2, 300)
                continue
            raise RuntimeError(f"{e.code}: {msg}")
        except (urllib.error.URLError, TimeoutError, KeyError, ValueError):
            time.sleep(wait)
            wait = min(wait * 2, 300)
    raise RuntimeError("gave up after retries")


def save(slug: str, png: bytes):
    im = Image.open(io.BytesIO(png)).convert("RGB").resize((SIZE, SIZE), Image.LANCZOS)
    tmp = DIR / f".{slug}.webp.tmp"
    im.save(tmp, "WEBP", quality=80, method=6)
    os.replace(tmp, DIR / f"{slug}.webp")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="", help="comma-separated slugs")
    ap.add_argument("--redo", default="", help="comma-separated slugs to generate again")
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--workers", type=int, default=4)
    a = ap.parse_args()
    subjects = json.loads((DIR / "subjects.json").read_text())
    mpath = DIR / "manifest.json"
    manifest = json.loads(mpath.read_text()) if mpath.exists() else {}
    redo = {s for s in a.redo.split(",") if s}
    only = {s for s in a.only.split(",") if s} | redo
    todo = [s for s in subjects if (not only or s in only) and (s in redo or not (DIR / f"{s}.webp").exists())]
    if a.limit:
        todo = todo[:a.limit]
    print(f"{len(subjects)} subjects, {len(todo)} to generate with {MODEL}", file=sys.stderr)
    done = failed = 0
    t0 = time.time()

    def work(slug):
        nonlocal done, failed
        if stop.is_set():
            return
        try:
            save(slug, generate(slug, subjects[slug]))
        except OutOfCredits:
            if not stop.is_set():
                print("  OpenAI says the account has no credits left; stopping (rerun after topping up)", file=sys.stderr)
            stop.set()
            return
        except Exception as e:  # noqa: BLE001  one failed note never stops the run
            with lock:
                failed += 1
            print(f"  {slug}: FAILED {e}", file=sys.stderr)
            return
        with lock:
            done += 1
            manifest[slug] = {"subject": subjects[slug], "model": MODEL, "created": time.strftime("%Y-%m-%d")}
            if done % 25 == 0 or done == len(todo):
                mpath.write_text(json.dumps(dict(sorted(manifest.items())), ensure_ascii=False, indent=0))
                rate = done / max(1, time.time() - t0) * 60
                print(f"  {done}/{len(todo)} done, {failed} failed, {rate:.0f}/min", file=sys.stderr)

    with ThreadPoolExecutor(a.workers) as ex:
        list(ex.map(work, todo))
    mpath.write_text(json.dumps(dict(sorted(manifest.items())), ensure_ascii=False, indent=0))
    print(f"finished: {done} generated, {failed} failed", file=sys.stderr)


if __name__ == "__main__":
    main()
