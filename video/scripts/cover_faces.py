"""Cut the heroes of the covers (creator faces, an animal) out of a clip frame or a photo, with a white sticker
outline baked in -> public/img/covers/<key>.png. Config: src/covers/faces.json. Not committed (re-made by this script).

    python3 scripts/cover_faces.py            (all)
    python3 scripts/cover_faces.py noel flan  (some)
"""
import io
import json
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageFilter
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parent.parent
CFG = json.loads((ROOT / "src/covers/faces.json").read_text())
OUT = ROOT / "public/img/covers"
OUT.mkdir(parents=True, exist_ok=True)
sessions = {}


def frame(src: Path, t: float) -> Image.Image:
    png = subprocess.run(["ffmpeg", "-loglevel", "error", "-ss", str(t), "-i", str(src), "-frames:v", "1", "-f", "image2pipe",
                          "-vcodec", "png", "-"], check=True, capture_output=True).stdout
    return Image.open(io.BytesIO(png)).convert("RGB")


def sticker(rgba: Image.Image, stroke: int) -> Image.Image:
    """White outline around the cutout (alpha dilated by `stroke` px), with the open bottom edge left flat."""
    pad = stroke * 2
    w, h = rgba.size
    canvas = Image.new("RGBA", (w + pad * 2, h + pad), (0, 0, 0, 0))
    canvas.paste(rgba, (pad, pad), rgba)
    a = canvas.getchannel("A").point(lambda v: 255 if v > 90 else 0)
    grown = a.filter(ImageFilter.MaxFilter(stroke * 2 + 1)).filter(ImageFilter.GaussianBlur(1.2))
    white = Image.new("RGBA", canvas.size, (255, 255, 255, 255))
    white.putalpha(grown)
    white.alpha_composite(canvas)
    return white.crop(white.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox())


for key in sys.argv[1:] or [k for k in CFG if not k.startswith("_")]:
    c = CFG[key]
    src = ROOT / "public" / c["src"]
    im = frame(src, c.get("t", 0)) if src.suffix == ".mp4" else Image.open(src).convert("RGB")
    ox, oy = 0, 0
    if c.get("crop"):
        im = im.crop(tuple(c["crop"]))
        ox, oy = c["crop"][:2]
    s = 1500 / max(im.size)  # cut at a large size: smoother edges; upscale small video frames
    if s <= 1:
        s = 1
    else:
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 60, 2))
    model = c.get("model", "u2net_human_seg")
    sessions.setdefault(model, new_session(model))
    cut = remove(im, session=sessions[model], post_process_mask=True)
    a = cut.getchannel("A")
    for x0, y0, x1, y1 in c.get("clear", []):
        a.paste(0, (round((x0 - ox) * s), round((y0 - oy) * s), round((x1 - ox) * s), round((y1 - oy) * s)))
    a = a.filter(ImageFilter.GaussianBlur(0.8))
    cut.putalpha(a)
    cut = cut.crop(a.point(lambda v: 255 if v > 8 else 0).getbbox())
    out = sticker(cut, stroke=max(8, round(max(cut.size) * 0.011)))
    out.save(OUT / f"{key}.png")
    print(key, out.size)
