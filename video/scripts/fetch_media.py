"""Re-fetch a story's third-party media (src/stories/<id>/media.json): social clips cut to short segments (muted unless "audio": true)
(public/clips/<id>/) and brand images (public/img/<id-prefix>/). Needs yt-dlp and ffmpeg.

    python3 video/scripts/fetch_media.py bujairami [--img-dir bj]
"""
import argparse
import json
import subprocess
import tempfile
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser()
ap.add_argument("story")
ap.add_argument("--img-dir", default=None, help="folder under public/img (default: the story id)")
a = ap.parse_args()
spec = json.loads((ROOT / "src" / "stories" / a.story / "media.json").read_text())
clips = ROOT / "public" / "clips" / a.story
imgs = ROOT / "public" / "img" / (a.img_dir or a.story)
clips.mkdir(parents=True, exist_ok=True)
imgs.mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
    sources: dict[str, Path] = {}
    for c in spec.get("clips", []):
        if c["url"] not in sources:
            out = Path(tmp) / f"src{len(sources)}.mp4"
            subprocess.run(["yt-dlp", "-q", "--no-warnings", "-f", "best[ext=mp4]/best", "-o", str(out), c["url"]], check=True)
            sources[c["url"]] = out
        dest = clips / f"{c['id']}.mp4"
        # muted by default; "audio": true keeps the sound (a catchphrase montage plays their own voice)
        audio = ["-c:a", "aac", "-b:a", "160k", "-af", "loudnorm=I=-16:TP=-1.5"] if c.get("audio") else ["-an"]
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(c["start"]), "-t", str(c["dur"]), "-i", str(sources[c["url"]]), *audio,
                        # "stretch": seconds plays a very short window slowed down (frame-blended) to fill a longer shot
                        "-vf", "scale=720:-2,fps=30" + (f",setpts={c['stretch'] / c['dur']}*PTS,minterpolate=fps=30:mi_mode=blend" if c.get("stretch") else ""), "-c:v", "libx264", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(dest)], check=True)
        print("clip", dest)
for i in spec.get("images", []):
    dest = imgs / f"{i['id']}.jpg"
    dest.write_bytes(urllib.request.urlopen(urllib.request.Request(i["url"], headers={"User-Agent": "scent-atlas-video"}), timeout=60).read())
    print("image", dest)
