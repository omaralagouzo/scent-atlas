"""Cut bottle photos out of their backgrounds -> public/img/cut/<id>.png (RGBA, trimmed, 1px-safe edges).
Bottles then stand in a scene as real objects (own shadow and reflection, free to move in 3D) instead of sitting on a
tile with a multiply blend. Uses rembg (isnet-general-use); falls back to keeping the photo's own alpha.

    python3 scripts/cutout.py 18471 126365 ...      (ids of images in public/img/p/)
"""
import sys
from pathlib import Path
from PIL import Image, ImageFilter
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "public/img/p", ROOT / "public/img/cut"
OUT.mkdir(parents=True, exist_ok=True)
session = new_session("isnet-general-use")
for pid in sys.argv[1:]:
    src = SRC / f"{pid}.jpg"
    im = Image.open(src)
    if im.mode == "RGBA" and im.getextrema()[3][0] < 10:  # already transparent
        rgba = im
    else:
        rgb = im.convert("RGB")
        if max(rgb.size) < 1200:  # cut at a larger size for cleaner edges
            s = 1200 / max(rgb.size)
            rgb = rgb.resize((round(rgb.width * s), round(rgb.height * s)), Image.LANCZOS)
        rgba = remove(rgb, session=session, post_process_mask=True)
    a = rgba.getchannel("A").filter(ImageFilter.GaussianBlur(0.6))
    rgba.putalpha(a)
    box = a.point(lambda v: 255 if v > 8 else 0).getbbox()
    rgba = rgba.crop(box)
    rgba.save(OUT / f"{pid}.png")
    print(pid, rgba.size)
# sizes of every cutout, so scenes can lay bottles out at the right aspect without loading them first
import json
# merged with the committed sizes: cutouts are not committed, so a fresh container only has this story's PNGs
cj = ROOT / "src/data/cuts.json"
sizes = json.loads(cj.read_text()) if cj.exists() else {}
sizes.update({p.stem: list(Image.open(p).size) for p in sorted(OUT.glob("*.png"))})
cj.write_text(json.dumps(dict(sorted(sizes.items())), indent=0))
