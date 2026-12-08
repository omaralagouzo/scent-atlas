#!/usr/bin/env python3
"""Tiny visuals for the Studio's Idea Bucket (160x160 PNG per idea), from the idea's `thumb` spec in ideas.json:

  perfume:<fragrantica id>  the bottle: our cut-out (public/img/cut/<id>.png) or the Fragrantica photo
  note:<slug>               the note's photo (catalogue notes table, if a catalogue DB is around), else a leaf icon
  icon:<name>               a small drawn icon in our colours (series and format icons below)

    python3 scripts/idea_thumbs.py perfume:9828 out.png      # one, to look at
Used by `scripts/studio.py ideas-push`. Downloads are cached in out/idea-thumbs/src (never committed).
"""
from __future__ import annotations

import io
import math
import os
import sqlite3
import ssl
import sys
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / "out" / "idea-thumbs" / "src"
S = 640                      # drawn at 4x, saved at 160
BG = (247, 241, 233)
BG2 = (236, 228, 213)
EMBER = (224, 101, 31)
EMBER_L = (255, 210, 175)
INK = (85, 77, 70)
DBS = [os.environ.get("CATALOG_DB", ""), "/tmp/claude-0/catalog.db", str(ROOT.parent / "data" / "catalog.db")]


def _ctx():
    ca = "/root/.ccr/ca-bundle.crt"
    return ssl.create_default_context(cafile=ca) if os.path.exists(ca) else None


def fetch(url: str, name: str) -> Image.Image | None:
    CACHE.mkdir(parents=True, exist_ok=True)
    f = CACHE / name
    if not f.exists():
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (scent-atlas idea thumbs)"})
            with urllib.request.urlopen(req, timeout=30, context=_ctx()) as r:
                f.write_bytes(r.read())
        except Exception as e:  # noqa: BLE001
            print(f"  ! {url}: {e}", file=sys.stderr)
            return None
    try:
        return Image.open(f).convert("RGBA")
    except Exception:  # noqa: BLE001
        return None


def tile() -> Image.Image:
    """The warm 'mat' the Studio uses: a soft radial from the top-centre."""
    im = Image.new("RGB", (S, S), BG2)
    g = Image.radial_gradient("L").resize((S * 2, S * 2))
    g = g.crop((S // 2, int(S * 0.62), S // 2 + S, int(S * 0.62) + S))
    return Image.composite(im, Image.new("RGB", (S, S), BG), g).convert("RGBA")


def fit(base: Image.Image, img: Image.Image, box: float = 0.84, white_bg: bool = False) -> Image.Image:
    if white_bg:  # a product photo on white: knock the white out so it stands on our tile
        px = img.convert("RGB")
        mask = Image.eval(px.convert("L"), lambda v: 255 if v < 244 else 0).filter(ImageFilter.MaxFilter(3))
        img.putalpha(mask.filter(ImageFilter.GaussianBlur(1)))
    bb = img.getbbox()
    if bb:
        img = img.crop(bb)
    k = min(S * box / img.width, S * box / img.height)
    img = img.resize((max(1, int(img.width * k)), max(1, int(img.height * k))), Image.LANCZOS)
    x, y = (S - img.width) // 2, int(S * 0.94) - img.height
    sh = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ImageDraw.Draw(sh).ellipse((S / 2 - img.width * 0.42, S * 0.91, S / 2 + img.width * 0.42, S * 0.97), fill=(80, 50, 20, 70))
    base = Image.alpha_composite(base, sh.filter(ImageFilter.GaussianBlur(14)))
    base.alpha_composite(img, (x, max(0, y)))
    return base


def perfume(pid: int) -> Image.Image | None:
    cut = ROOT / "public" / "img" / "cut" / f"{pid}.png"
    if cut.exists():
        return fit(tile(), Image.open(cut).convert("RGBA"))
    img = fetch(f"https://fimgs.net/mdimg/perfume/o.{pid}.jpg", f"p{pid}.jpg")
    return fit(tile(), img, white_bg=True) if img else None


def note(slug: str) -> Image.Image | None:
    for db in DBS:
        if db and Path(db).exists():
            row = sqlite3.connect(db).execute("select image_remote from notes where slug=? or lower(name)=?", (slug, slug)).fetchone()
            if row and row[0]:
                img = fetch(row[0].replace("/t.", "/o."), f"n-{slug}.jpg")
                if img:
                    img = img.convert("RGB")
                    s = min(img.size)
                    img = img.crop(((img.width - s) // 2, (img.height - s) // 2, (img.width + s) // 2, (img.height + s) // 2))
                    return img.resize((S, S), Image.LANCZOS).convert("RGBA")
            break
    return None


# ------------------------------------------------------------------------------------------------- drawn icons
W = 22  # line width at 4x


def _bottle(d, cx, base, w, h, fill=EMBER_L, line=EMBER):
    d.rounded_rectangle((cx - w / 2, base - h, cx + w / 2, base), radius=w * 0.22, fill=fill, outline=line, width=W)
    d.rectangle((cx - w * 0.18, base - h - h * 0.16, cx + w * 0.18, base - h), fill=line)


def icon(name: str) -> Image.Image:
    im = tile()
    d = ImageDraw.Draw(im)
    c = S / 2
    n = name
    if n in {"house", "open-house"}:
        if n == "open-house":
            d.polygon([(c - 200, 300), (c, 140), (c + 200, 300)], fill=EMBER_L, outline=EMBER)
            d.line([(c - 210, 305), (c, 135), (c + 210, 305)], fill=EMBER, width=W, joint="curve")
            d.rectangle((c - 165, 300, c + 165, 520), fill=(255, 250, 244), outline=EMBER, width=W)
            for y in (330, 420):
                for x in (c - 120, c + 40):
                    d.rectangle((x, y, x + 80, y + 60), fill=EMBER_L, outline=EMBER, width=12)
            d.line([(c - 165, 405), (c + 165, 405)], fill=EMBER, width=10)
        else:  # the full shelf of bottles
            d.line([(90, 470), (550, 470)], fill=INK, width=W)
            for i, (w, h) in enumerate([(70, 150), (90, 200), (78, 170), (96, 230), (70, 160)]):
                _bottle(d, 140 + i * 90, 462, w, h, fill=EMBER_L if i != 3 else EMBER, line=EMBER)
    elif n in {"nose"}:
        d.ellipse((c - 95, 150, c + 95, 340), fill=EMBER_L, outline=EMBER, width=W)
        d.chord((c - 190, 370, c + 190, 700), 180, 360, fill=EMBER_L, outline=EMBER, width=W)
    elif n in {"rising"}:
        for i, h in enumerate([110, 180, 270, 380]):
            d.rounded_rectangle((120 + i * 105, 500 - h, 195 + i * 105, 500), radius=14, fill=EMBER_L if i < 3 else EMBER, outline=EMBER, width=14)
        d.line([(130, 330), (300, 250), (380, 280), (520, 130)], fill=INK, width=W, joint="curve")
        d.polygon([(530, 110), (470, 130), (520, 175)], fill=INK)
    elif n in {"icon"}:
        _bottle(d, c, 400, 170, 220, fill=EMBER_L)
        d.rectangle((c - 150, 410, c + 150, 450), fill=(255, 250, 244), outline=INK, width=14)
        d.rectangle((c - 120, 450, c + 120, 520), fill=(255, 250, 244), outline=INK, width=14)
    elif n in {"inside", "science"}:
        d.line([(c - 60, 130), (c - 60, 290), (c - 200, 510), (c + 200, 510), (c + 60, 290), (c + 60, 130)], fill=EMBER, width=W, joint="curve")
        d.polygon([(c - 150, 430), (c + 150, 430), (c + 195, 505), (c - 195, 505)], fill=EMBER_L)
        d.line([(c - 90, 130), (c + 90, 130)], fill=EMBER, width=W)
        for x, y, r in ((c - 40, 390, 16), (c + 30, 350, 11), (c - 5, 300, 8)):
            d.ellipse((x - r, y - r, x + r, y + r), fill=EMBER)
    elif n in {"numbers"}:
        for i, h in enumerate([170, 300, 230, 380]):
            d.rounded_rectangle((110 + i * 110, 520 - h, 190 + i * 110, 520), radius=16, fill=EMBER if i == 3 else EMBER_L, outline=EMBER, width=14)
    elif n in {"note"}:
        d.ellipse((c - 120, 130, c + 120, 470), fill=EMBER_L, outline=EMBER, width=W)
        d.line([(c, 150), (c, 540)], fill=EMBER, width=W)
    elif n in {"perfumer"}:
        d.line([(200, 470), (430, 170)], fill=EMBER, width=60)
        d.ellipse((400, 110, 480, 190), fill=EMBER)
        d.ellipse((170, 500, 210, 560), fill=EMBER_L, outline=EMBER, width=10)
    elif n in {"history"}:
        d.rounded_rectangle((140, 160, 500, 500), radius=30, fill=(255, 250, 244), outline=EMBER, width=W)
        d.rectangle((140, 160, 500, 250), fill=EMBER)
        for x in (220, 420):
            d.line([(x, 120), (x, 200)], fill=INK, width=W)
        d.text((c - 60, 290), "", fill=INK)
        for r in range(2):
            for k in range(4):
                d.rectangle((185 + k * 75, 295 + r * 95, 235 + k * 75, 345 + r * 95), fill=EMBER_L if (r, k) != (1, 2) else EMBER)
    elif n in {"twin", "the-lineup"}:
        if n == "the-lineup":
            for y in (170, 260, 350, 440):
                d.line([(90, y), (550, y)], fill=BG2 if y % 180 else (220, 210, 196), width=8)
            for i, (w, h) in enumerate([(84, 230), (100, 300), (84, 250)]):
                _bottle(d, 170 + i * 150, 520, w, h, fill=EMBER if i == 1 else EMBER_L)
        else:
            _bottle(d, c - 90, 500, 130, 280)
            _bottle(d, c + 90, 500, 130, 280, fill=EMBER)
    elif n in {"layer"}:
        d.ellipse((120, 180, 400, 460), fill=EMBER_L, outline=EMBER, width=W)
        d.ellipse((240, 180, 520, 460), outline=EMBER, width=W)
    elif n in {"arabia"}:
        d.rounded_rectangle((c - 130, 420, c + 130, 520), radius=20, fill=EMBER_L, outline=EMBER, width=W)
        for k, dx in enumerate((-60, 10, 80)):
            pts = [(c + dx + 30 * math.sin(t / 10), 400 - t * 9) for t in range(0, 30)]
            d.line(pts, fill=INK if k != 1 else EMBER, width=14, joint="curve")
    elif n in {"the-bouncer"}:
        d.rounded_rectangle((180, 110, 460, 540), radius=20, fill=(255, 250, 244), outline=INK, width=W)
        d.ellipse((400, 320, 430, 350), fill=EMBER)
        d.line([(120, 330), (520, 330)], fill=EMBER, width=W)
    elif n in {"my-tier-list"}:
        for i, (lab, w) in enumerate([("S", 380), ("A", 300), ("B", 220), ("C", 150)]):
            y = 130 + i * 100
            d.rounded_rectangle((110, y, 190, y + 80), radius=14, fill=EMBER if i == 0 else EMBER_L)
            d.rounded_rectangle((210, y + 10, 210 + w - 60, y + 70), radius=12, fill=(255, 250, 244), outline=(220, 210, 196), width=8)
    elif n in {"your-drink-your-perfume"}:
        d.polygon([(150, 170), (490, 170), (c, 400)], fill=EMBER_L, outline=EMBER)
        d.line([(150, 170), (490, 170), (c, 400), (150, 170)], fill=EMBER, width=W, joint="curve")
        d.line([(c, 400), (c, 520)], fill=EMBER, width=W)
        d.line([(c - 90, 525), (c + 90, 525)], fill=EMBER, width=W)
        d.ellipse((380, 120, 450, 190), fill=EMBER)
    elif n in {"the-draft"}:
        for i, ang in enumerate((-12, 0, 12)):
            card = Image.new("RGBA", (220, 320), (0, 0, 0, 0))
            cd = ImageDraw.Draw(card)
            cd.rounded_rectangle((8, 8, 212, 312), radius=24, fill=EMBER if i == 1 else (255, 250, 244), outline=EMBER, width=14)
            _bottle(cd, 110, 260, 70, 120, fill=EMBER_L)
            card = card.rotate(-ang, expand=True, resample=Image.BICUBIC)
            im.alpha_composite(card, (int(c - card.width / 2 + (i - 1) * 120), 140))
    elif n in {"the-skill-tree"}:
        nodes = [(c, 500), (c - 140, 340), (c + 140, 340), (c - 200, 170), (c - 60, 170), (c + 140, 170)]
        for a, b in ((0, 1), (0, 2), (1, 3), (1, 4), (2, 5)):
            d.line([nodes[a], nodes[b]], fill=INK, width=14)
        for k, (x, y) in enumerate(nodes):
            d.ellipse((x - 46, y - 46, x + 46, y + 46), fill=EMBER if k == 5 else EMBER_L, outline=EMBER, width=14)
    elif n in {"if-it-was-a-car"}:
        d.rounded_rectangle((90, 300, 550, 430), radius=50, fill=EMBER_L, outline=EMBER, width=W)
        d.polygon([(190, 305), (250, 200), (420, 200), (480, 305)], fill=(255, 250, 244), outline=EMBER)
        d.line([(190, 305), (250, 200), (420, 200), (480, 305)], fill=EMBER, width=W, joint="curve")
        for x in (190, 450):
            d.ellipse((x - 55, 385, x + 55, 495), fill=INK)
    elif n in {"rate-your-signature"}:
        pts = [(c + 210 * math.cos(math.radians(-90 + k * 36)) * (1 if k % 2 == 0 else 0.45),
                330 + 210 * math.sin(math.radians(-90 + k * 36)) * (1 if k % 2 == 0 else 0.45)) for k in range(10)]
        d.polygon(pts, fill=EMBER_L, outline=EMBER)
        d.line(pts + [pts[0]], fill=EMBER, width=W, joint="curve")
    else:  # an idea of its own: a bulb
        d.ellipse((c - 140, 120, c + 140, 400), fill=EMBER_L, outline=EMBER, width=W)
        d.rounded_rectangle((c - 70, 400, c + 70, 470), radius=14, fill=(255, 250, 244), outline=EMBER, width=W)
        d.line([(c - 50, 510), (c + 50, 510)], fill=EMBER, width=W)
    return im


def make(spec: str, out: Path) -> bool:
    kind, _, val = (spec or "icon:idea").partition(":")
    img = None
    if kind == "perfume":
        img = perfume(int(val))
    elif kind == "note":
        img = note(val) or icon("note")
    if img is None:
        img = icon(val if kind == "icon" else "idea")
    out.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").resize((160, 160), Image.LANCZOS).save(out, optimize=True)
    return True


if __name__ == "__main__":
    make(sys.argv[1], Path(sys.argv[2]))
