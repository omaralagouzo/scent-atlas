"""Cut bottle photos out of their backgrounds -> public/img/cut/<id>.png (RGBA, trimmed, 1px-safe edges).
Bottles then stand in a scene as real objects (own shadow and reflection, free to move in 3D) instead of sitting on a
tile with a multiply blend.

Model: BiRefNet (rembg 'birefnet-general'). The older isnet model cut away white or clear bottle bodies, clear caps and
glare (the 2026-12-16 audit found 64 damaged cut-outs), so it is only a fallback (--fast). BiRefNet peaks near 14 GB, so
each image runs in its own process. After the mask: enclosed holes are filled (labels, glare) and blobs smaller than 15%
of the bottle are dropped (props, specks). Always check new cut-outs on a contact sheet against their source photo.

    python3 scripts/cutout.py 18471 126365 ...      (ids of images in public/img/p/)
    python3 scripts/cutout.py --fast 18471          (isnet, in-process: quicker, worse on glass and white bottles)
"""
import sys, json, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "public/img/p", ROOT / "public/img/cut"
OUT.mkdir(parents=True, exist_ok=True)


def cut_one(pid: str, model: str) -> None:
    import numpy as np
    from PIL import Image, ImageFilter
    from scipy import ndimage
    from rembg import new_session, remove
    im = Image.open(SRC / f"{pid}.jpg")
    if im.mode == "RGBA" and im.getextrema()[3][0] < 10:  # already transparent
        rgb, a = im.convert("RGB"), np.asarray(im.getchannel("A")).copy()
    else:
        rgb = im.convert("RGB")
        if max(rgb.size) < 1200:  # cut at a larger size for cleaner edges
            s = 1200 / max(rgb.size)
            rgb = rgb.resize((round(rgb.width * s), round(rgb.height * s)), Image.LANCZOS)
        a = np.asarray(remove(rgb, session=new_session(model), post_process_mask=False).getchannel("A")).copy()
    m = a > 128
    lab, n = ndimage.label(m)
    if n > 1:  # drop props and specks: keep blobs of at least 15% of the largest
        sizes = ndimage.sum(m, lab, range(1, n + 1))
        keep = np.zeros(n + 1, bool); keep[1:] = sizes >= 0.15 * sizes.max()
        m = keep[lab]
    m = ndimage.binary_fill_holes(m)  # labels and glare the model let through
    a = np.where(m, np.maximum(a, 255 * ndimage.binary_erosion(m, iterations=2)), 0).astype(np.uint8)
    am = Image.fromarray(a).filter(ImageFilter.GaussianBlur(0.6))
    rgba = rgb.copy(); rgba.putalpha(am)
    box = am.point(lambda v: 255 if v > 8 else 0).getbbox()
    rgba = rgba.crop(box)
    rgba.save(OUT / f"{pid}.png")
    print(pid, rgba.size, flush=True)


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if "--one" in sys.argv:  # child process: one image, BiRefNet
        cut_one(args[0], "birefnet-general")
        sys.exit(0)
    for pid in args:
        if "--fast" in sys.argv:
            cut_one(pid, "isnet-general-use")
        else:
            subprocess.run([sys.executable, __file__, "--one", pid], check=True)
    # sizes of every cutout, so scenes can lay bottles out at the right aspect without loading them first
    from PIL import Image
    # merged with the committed sizes: cutouts are not committed, so a fresh container only has this story's PNGs
    cj = ROOT / "src/data/cuts.json"
    sizes = json.loads(cj.read_text()) if cj.exists() else {}
    sizes.update({p.stem: list(Image.open(p).size) for p in sorted(OUT.glob("*.png"))})
    cj.write_text(json.dumps(dict(sorted(sizes.items())), indent=0))
