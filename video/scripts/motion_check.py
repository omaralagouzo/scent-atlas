"""Measures vertical motion between consecutive frames inside a region, to check that a scroll is smooth.

    python3 video/scripts/motion_check.py video/out/<id>.mp4 <first>-<last> [--rows 720-1920]

Prints the per-frame shift in pixels. A smooth scroll rises and falls evenly (5, 9, 14, 20...); a judder shows up as
uneven steps (15, 39, 25) - usually a recording played at a non-whole speed (see src/engine/components/screenrec.tsx).
"""
import argparse
import subprocess

import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("video")
ap.add_argument("frames")
ap.add_argument("--rows", default="720-1920")
a = ap.parse_args()
f0, f1 = map(int, a.frames.split("-"))
r0, r1 = (int(x) // 4 for x in a.rows.split("-"))
W, H = 270, 480
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", a.video, "-vf", f"select=between(n\\,{f0}\\,{f1}),scale={W}:{H},format=gray",
                      "-vsync", "0", "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)[:, r0:r1, :]
out = []
for i in range(1, len(fr)):
    x, y = fr[i - 1], fr[i]
    d = min(range(-80, 81), key=lambda d: np.mean(np.abs(x[max(0, d):x.shape[0] + min(0, d)] - y[max(0, -d):y.shape[0] - max(0, d)])))
    out.append(d * 4)
print(" ".join(str(v) for v in out))
