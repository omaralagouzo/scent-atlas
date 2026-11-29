"""Speeds up (or slows down) a rendered voiceover take without regenerating it: each line through ffmpeg's atempo
(WSOLA, the same family of time-stretch a video player uses for playback speed - light, natural on speech) and the
word timings scaled to match. Sound effects are not touched; the video is then rebuilt on the faster voice.

    python3 video/scripts/retempo.py bujairami@asher bujairami@asher-1.2 1.2
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

VO = Path(__file__).resolve().parent.parent / "public" / "vo"
src, dst, factor = VO / sys.argv[1], VO / sys.argv[2], float(sys.argv[3])
dst.mkdir(parents=True, exist_ok=True)
man = json.loads((src / "manifest.json").read_text())
out = {}
for beat, e in man.items():
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src / f"{beat}.mp3"), "-filter:a", f"atempo={factor}",
                    "-c:a", "libmp3lame", "-b:a", "160k", str(dst / f"{beat}.mp3")], check=True)
    if isinstance(e, dict):
        out[beat] = {"sec": round(e["sec"] / factor, 3),
                     "words": [{**w, "start": w["start"] / factor, "end": w["end"] / factor} for w in e["words"]]}
    else:
        out[beat] = round(e / factor, 3)
(dst / "manifest.json").write_text(json.dumps(out, indent=1))
print(f"{dst.name}: {sum((v['sec'] if isinstance(v, dict) else v) for v in out.values()):.1f}s of voice")
