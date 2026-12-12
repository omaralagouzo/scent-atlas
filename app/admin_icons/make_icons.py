"""Draw Scent Atlas home-screen icons (moth + a small letter) as full-bleed PNGs.

Coordinates follow the Studio icon.svg: viewBox -100..100, moth scaled 0.64 and moved up 6,
letter cap height 22 sitting at y 60..82.
"""
import re
import sys
from PIL import Image, ImageDraw

MOTH = [
    "M8 -8C13 -68 49 -118 99 -126C95 -68 63 -22 8 -8Z",
    "M8 8C11.3 47.6 35.06 80.6 68.06 85.88C65.42 47.6 44.3 17.24 8 8Z",
    "M-8 -8C-13 -68 -49 -118 -99 -126C-95 -68 -63 -22 -8 -8Z",
    "M-8 8C-11.3 47.6 -35.06 80.6 -68.06 85.88C-65.42 47.6 -44.3 17.24 -8 8Z",
]
S_PATH = open(sys.argv[3]).read().strip() if len(sys.argv) > 3 else None

# bold geometric "A", cap height 22 (y 60..82), centred on x=0
A_OUTER = [(-1.9, 60), (1.9, 60), (9.6, 82), (5.0, 82), (3.32, 77.2), (-3.32, 77.2), (-5.0, 82), (-9.6, 82)]
A_HOLE = [(0, 67.7), (2.06, 73.6), (-2.06, 73.6)]


def flatten(d, steps=40):
    toks = re.findall(r"[MCQLZ]|-?\d*\.?\d+", d)
    polys, cur, pt, i = [], [], (0, 0), 0
    def num():
        nonlocal i
        v = float(toks[i]); i += 1; return v
    cmd = None
    while i < len(toks):
        if toks[i] in "MCQLZ":
            cmd = toks[i]; i += 1
        if cmd == "M":
            if cur: polys.append(cur)
            pt = (num(), num()); cur = [pt]; cmd = "L"
        elif cmd == "L":
            pt = (num(), num()); cur.append(pt)
        elif cmd == "C":
            p1, p2, p3 = (num(), num()), (num(), num()), (num(), num())
            p0 = pt
            for k in range(1, steps + 1):
                t = k / steps; u = 1 - t
                cur.append((u**3*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t**3*p3[0],
                            u**3*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t**3*p3[1]))
            pt = p3
        elif cmd == "Q":
            p1, p2 = (num(), num()), (num(), num())
            p0 = pt
            for k in range(1, steps + 1):
                t = k / steps; u = 1 - t
                cur.append((u*u*p0[0] + 2*u*t*p1[0] + t*t*p2[0], u*u*p0[1] + 2*u*t*p1[1] + t*t*p2[1]))
            pt = p2
        elif cmd == "Z":
            if cur: polys.append(cur)
            cur = []
    if cur: polys.append(cur)
    return polys


def render(size, letter, content_scale=1.0, ss=4):
    W = size * ss
    # diagonal gradient #FF9A4D -> #F77F2F -> #E0651F
    stops = [(0, (0xFF, 0x9A, 0x4D)), (.5, (0xF7, 0x7F, 0x2F)), (1, (0xE0, 0x65, 0x1F))]
    grad = Image.new("RGB", (W, W))
    px = grad.load()
    lut = []
    for k in range(2 * W - 1):
        t = k / (2 * W - 2)
        for (a, ca), (b, cb) in zip(stops, stops[1:]):
            if t <= b:
                f = (t - a) / (b - a)
                lut.append(tuple(round(ca[j] + (cb[j] - ca[j]) * f) for j in range(3)))
                break
    for y in range(W):
        for x in range(W):
            px[x, y] = lut[x + y]
    mask = Image.new("L", (W, W), 0)
    dr = ImageDraw.Draw(mask)
    def to_px(x, y):
        x, y = x * content_scale, y * content_scale
        return ((x + 100) / 200 * W, (y + 100) / 200 * W)
    for d in MOTH:
        for poly in flatten(d):
            dr.polygon([to_px(x * 0.64, y * 0.64 - 6) for x, y in poly], fill=255)
    if letter == "A":
        dr.polygon([to_px(*p) for p in A_OUTER], fill=255)
        dr.polygon([to_px(*p) for p in A_HOLE], fill=0)
    elif letter == "S":
        for poly in flatten(S_PATH):
            dr.polygon([to_px(*p) for p in poly], fill=255)
    white = Image.new("RGB", (W, W), (255, 255, 255))
    out = Image.composite(white, grad, mask)
    return out.resize((size, size), Image.LANCZOS)


if __name__ == "__main__":
    letter, outdir = sys.argv[1], sys.argv[2]
    prefix = "" if letter == "A" else "check-"   # python make_icons.py A app/admin_icons
    render(180, letter).save(f"{outdir}/{prefix}apple-touch-icon.png", optimize=True)
    render(192, letter).save(f"{outdir}/{prefix}icon-192.png", optimize=True)
    render(512, letter).save(f"{outdir}/{prefix}icon-512.png", optimize=True)
    render(512, letter, content_scale=0.74).save(f"{outdir}/{prefix}icon-maskable-512.png", optimize=True)
