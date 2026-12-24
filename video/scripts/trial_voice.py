"""Voice the four trial reels of a most-copied episode, recording only the new lines (2026-12-12 lesson: a full run
re-buys every line). For <s>-hook-<k> it copies the episode's clips and manifest, then:
  a: the hook is the shared Althaïr shell-game clip (absav-hook-a/hook), records the super
  b: the hook is the shared copier clip (absav-hook-b/hook), records the super
  c: the super is the episode's own reveal clip, records the hook
  d: records hook and super

    NODE_USE_ENV_PROXY=1 python3 scripts/trial_voice.py twins-the-most-wanted [...]
Stops with exit code 3 when ElevenLabs refuses for quota, so a batch can stop cleanly.
"""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VO = ROOT / "public/vo"
SHARED = {"a": VO / "absav-hook-a", "b": VO / "absav-hook-b"}


def record(story: str, only: str) -> None:
    env = {**os.environ, "NODE_USE_ENV_PROXY": "1", "ELEVENLABS_API_KEY": os.environ.get("ELEVENLABS_API_KEY", "proxy")}
    p = subprocess.run(["npx", "tsx", "scripts/voiceover.mts", story, "--only", only], cwd=ROOT, env=env, capture_output=True, text=True, timeout=900)
    out = p.stdout + p.stderr
    for line in out.splitlines():
        if line.split(":")[0] in only.split(","):
            print("  ", story, line[:150])
    if p.returncode != 0:
        if "quota" in out.lower() or "credits" in out.lower():
            print("QUOTA", story, only)
            sys.exit(3)
        print(out[-1500:])
        raise SystemExit(f"voiceover failed for {story}")


def voice(s: str) -> None:
    src = VO / s
    man = json.loads((src / "manifest.json").read_text())
    for k in "abcd":
        v = f"{s}-hook-{k}"
        dst = VO / v
        dst.mkdir(exist_ok=True)
        for f in src.glob("*.mp3"):
            shutil.copy2(f, dst / f.name)
        m = dict(man)
        if k in SHARED:
            sm = json.loads((SHARED[k] / "manifest.json").read_text())
            shutil.copy2(SHARED[k] / "hook.mp3", dst / "hook.mp3")
            m["hook"] = sm["hook"]
        if k == "c":
            shutil.copy2(src / "reveal.mp3", dst / "super.mp3")
            m["super"] = man["reveal"]
        (dst / "manifest.json").write_text(json.dumps(m, ensure_ascii=False))
        record(v, {"a": "super", "b": "super", "c": "hook", "d": "hook,super"}[k])


if __name__ == "__main__":
    for s in sys.argv[1:]:
        voice(s)
        print("VOICED", s, flush=True)
