"""Compare the hero's silhouette with the owner's reference, row by row.

    cd video && node scripts/render.mjs hero-matte --stills 0 && python3 persona/hero/compare.py [out.png]

The reference silhouette (persona/reference/hero-at-desk-silhouette.png, 941x1672) was cut from the owner's reference
image by differencing it with the empty plate. The render (out/hero-matte-0.jpg, 1080x1920 on magenta) is scaled to the
plate's pixels. Prints the landmarks of both and writes an overlay: reference outline in cyan over our silhouette.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
VIDEO = HERE.parent.parent
ref = np.asarray(Image.open(HERE.parent / 'reference' / 'hero-at-desk-silhouette.png')) > 127
W, H = ref.shape[1], ref.shape[0]
img = np.asarray(Image.open(VIDEO / 'out' / 'hero-matte-0.jpg').convert('RGB').resize((W, H), Image.LANCZOS)).astype(int)
ours = (np.abs(img - np.array([255, 0, 255])).sum(-1) > 90)
ours[:300] = False   # the progress rail
ref = ref.copy()
ref[:300] = False


def widths(m):
    out = np.zeros(H, int)
    lo = np.zeros(H, int)
    for y in range(H):
        xs = np.where(m[y])[0]
        if len(xs) > 3:
            out[y] = xs.max() - xs.min()
            lo[y] = xs.min()
    return out, lo


def landmarks(m):
    w, _ = widths(m)
    rows = np.where(w > 0)[0]
    top = rows.min()
    head = w[top:top + 400]
    hy = top + int(np.argmax(head[:330]))
    # neck: narrowest row between the widest head row and 450 px below the top
    seg = w[hy:top + 450]
    ny = hy + int(np.argmin(np.where(seg > 0, seg, 9999)))
    return {
        'head_top': int(top), 'head_w': int(w[hy]), 'head_w_y': hy,
        'neck_w': int(w[ny]), 'neck_y': ny,
        'traps_w@+80': int(w[ny + 80]), 'shoulders_w@+220': int(w[min(H - 1, ny + 220)]),
        'width@1150': int(w[1150]), 'bottom': int(rows.max()),
    }


a, b = landmarks(ref), landmarks(ours)
print(f"{'':18}{'reference':>10}{'ours':>8}{'ratio':>8}")
for k in a:
    print(f"{k:18}{a[k]:>10}{b[k]:>8}{(b[k] / a[k] if a[k] else 0):>8.2f}")
print(f"{'head_w/neck_w':18}{a['head_w'] / a['neck_w']:>10.2f}{b['head_w'] / max(1, b['neck_w']):>8.2f}")
print(f"{'shoulders/head_w':18}{a['shoulders_w@+220'] / a['head_w']:>10.2f}{b['shoulders_w@+220'] / max(1, b['head_w']):>8.2f}")
inter = (ref & ours).sum()
print(f"IoU {inter / (ref | ours).sum():.3f}")

# overlay
vis = np.zeros((H, W, 3), np.uint8)
vis[ours] = (230, 230, 230)
edge = ref & ~np.roll(ref, 2, 0) | ref & ~np.roll(ref, -2, 0) | ref & ~np.roll(ref, 2, 1) | ref & ~np.roll(ref, -2, 1)
vis[edge] = (0, 220, 255)
Image.fromarray(vis).resize((W // 2, H // 2)).save(sys.argv[1] if len(sys.argv) > 1 else str(VIDEO / 'out' / 'hero-compare.png'))
