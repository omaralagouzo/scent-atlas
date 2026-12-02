#!/usr/bin/env bash
# One-time setup for building the Atlas Hero: headless Blender (the bpy wheel) + MPFB (MakeHuman for Blender, CC0
# assets), installed as a Blender extension. Idempotent. Needs Python 3.13 (bpy 5.3) and ~1.5 GB of disk.
#   bash video/persona/hero/setup.sh
#   python3 -I video/persona/hero/build_hero.py [--preview]
set -euo pipefail
CACHE="${HERO_CACHE:-/tmp/claude-0}"
BPY="$CACHE/pybpy"
MPFB="$CACHE/mpfb2"
MPFB_COMMIT=d9648f3257a0b9712281d466245f30d656250154   # 2026-11-26, the build the hero was made with

mkdir -p "$CACHE"
if [ ! -f "$BPY/bpy/__init__.py" ]; then
  pip download bpy==5.3.0 --no-deps -d "$CACHE/bpy-wheel" --quiet
  pip install --quiet --target "$BPY" "$CACHE"/bpy-wheel/bpy-5.3.0-*.whl
fi
if [ ! -d "$MPFB/.git" ]; then
  git clone --quiet https://github.com/makehumancommunity/mpfb2.git "$MPFB"
fi
git -C "$MPFB" fetch --quiet --depth 1 origin "$MPFB_COMMIT" 2>/dev/null || true
git -C "$MPFB" checkout --quiet "$MPFB_COMMIT" 2>/dev/null || echo "note: could not pin MPFB to $MPFB_COMMIT; using the checked-out version"

EXT="$HOME/.config/blender/5.3/extensions/user_default"
mkdir -p "$EXT"
ln -sfn "$MPFB/src/mpfb" "$EXT/mpfb"
echo "ready: BPY_PATH=$BPY (default in build_hero.py), MPFB linked at $EXT/mpfb"
