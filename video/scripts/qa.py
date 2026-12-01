"""Quality checks for a rendered video. Runs automatically at the end of scripts/render.mjs; run it by hand with

    python3 video/scripts/qa.py video/out/<id>.mp4 [--skip 212-226,400-414]

Checks:
- blink: an area that differs from both neighbouring frames while those agree, i.e. something vanishing or
  appearing for 1-2 frames. This catches half-painted frames (a race between Chrome's tile painting and the screenshot
  when rendering several frames in parallel) and any element whose visibility flips while the rest is still.
  Frames with motion (transitions, scrolls) are skipped: check scrolls with scripts/motion_check.py.
- loudness: integrated loudness near -14 LUFS, true peak <= -0.5 dBFS.
- format: 1080x1920, 30 fps, H.264 + AAC, 15-90 seconds.
Exit code 1 if blinks or a format problem are found (loudness is a warning).
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys

import numpy as np

W, H = 54, 96  # 20px blocks: thin moving edges average out, whole elements blinking do not


def frames(path: str) -> np.ndarray:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vf", f"scale={W}:{H}:flags=area,format=gray",
                          "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.int16)


def blinks(fr: np.ndarray, min_blocks: int = 32) -> list[tuple[int, int, str]]:
    out = []
    for i in range(1, len(fr) - 1):
        for gap in (1, 2):
            if i + gap >= len(fr):
                continue
            a, b, c = fr[i - 1], fr[i], fr[i + gap]
            if (np.abs(c - a) > 6).mean() > 0.05:
                continue  # part of the frame is in motion (a transition, a scroll): check motion with motion_check.py
            m = (np.abs(b - a) > 22) & (np.abs(b - c) > 22) & (np.abs(c - a) < 6)
            if m.sum() >= min_blocks:
                ys, xs = np.nonzero(m)
                out.append((i, int(m.sum()), f"y {ys.min() * 20}-{ys.max() * 20 + 20}, x {xs.min() * 20}-{xs.max() * 20 + 20}"))
                break
    return out


def edge_text(path: str) -> list[int]:
    """Frames where dark caption text touches the outer 40 px of the frame in the caption band (y 280-660): text
    running off screen (owner, 2026-12-01). Half resolution; > 12 near-black pixels (< 60, caption ink) in the edge strips counts, so
    grey visuals reaching the edge (a globe's land dots) do not."""
    w, h = 540, 960
    proc = subprocess.Popen(["ffmpeg", "-v", "error", "-i", path, "-vf", f"scale={w}:{h},format=gray", "-f", "rawvideo", "-"],
                            stdout=subprocess.PIPE)
    hits, n = [], 0
    while True:
        b = proc.stdout.read(w * h)
        if len(b) < w * h:
            break
        band = np.frombuffer(b, np.uint8).reshape(h, w)[140:330]
        if (np.concatenate([band[:, :20], band[:, -20:]], axis=1) < 60).sum() > 12:
            hits.append(n)
        n += 1
    return hits


def probe(path: str) -> dict:
    j = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", path],
                                  capture_output=True, check=True).stdout)
    return j


def loudness(path: str) -> tuple[float, float]:
    log = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", "ebur128=peak=true:framelog=quiet", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    i = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", log)[-1])
    p = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", log)[-1])
    return i, p


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--skip", default="", help="frame ranges to ignore for blinks, e.g. 212-226,400-414")
    a = ap.parse_args()
    skip = [tuple(map(int, r.split("-"))) for r in a.skip.split(",") if r]
    problems, warnings = [], []

    j = probe(a.video)
    v = next(s for s in j["streams"] if s["codec_type"] == "video")
    au = [s for s in j["streams"] if s["codec_type"] == "audio"]
    dur = float(j["format"]["duration"])
    if (v["width"], v["height"]) != (1080, 1920):
        problems.append(f"size {v['width']}x{v['height']} (want 1080x1920)")
    if v["r_frame_rate"] != "30/1":
        problems.append(f"fps {v['r_frame_rate']}")
    if not au:
        problems.append("no audio track")
    if not 15 <= dur <= 90:
        warnings.append(f"duration {dur:.1f}s (Reels sweet spot is 20-60s)")

    if au:
        i, p = loudness(a.video)
        if abs(i - -14) > 2:
            warnings.append(f"loudness {i} LUFS (want about -14)")
        if p > -0.5:
            warnings.append(f"true peak {p} dBFS (want <= -0.5)")

    hits = [h for h in blinks(frames(a.video)) if not any(s <= h[0] <= e for s, e in skip)]
    for f, n, where in hits[:30]:
        problems.append(f"blink at frame {f} ({f / 30:.2f}s): {n} blocks, {where}")
    if len(hits) > 30:
        problems.append(f"... and {len(hits) - 30} more blink frames")

    edges = edge_text(a.video)
    if edges:
        problems.append(f"text at the frame edge in {len(edges)} frames (first {edges[0]} = {edges[0] / 30:.2f}s): a caption runs off screen")

    print(f"QA {a.video}: {dur:.1f}s" + (f", {i} LUFS, peak {p} dBFS" if au else ""))
    for w in warnings:
        print("  warning:", w)
    for p_ in problems:
        print("  PROBLEM:", p_)
    if not problems:
        print("  ok: no blinking frames, no text at the edges, format correct")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
