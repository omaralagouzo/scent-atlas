"""Hear an accent without ears: print the IPA phonemes the voice actually said, line by line (a wav2vec2 phoneme
recogniser, facebook/wav2vec2-xlsr-53-espeak-cv-ft). Whisper writes "Imagination" either way; this shows whether it
came out English (ɪ m æ dʒ ɪ n eɪ ʃ ə n) or French (i m a ʒ i n a s j ɔ̃). Added 2026-12-09.

    python3 scripts/phonemes.py <story> [beat ...]          # every voice clip of a story, or some beats
    python3 scripts/phonemes.py --files a.mp3 b.mp3          # any clips (auditions from voiceover.mts --say)

Needs torch (CPU) + transformers, not installed by default:
    pip install --index-url https://download.pytorch.org/whl/cpu torch && pip install transformers
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import torch
from transformers import AutoProcessor, Wav2Vec2ForCTC

ROOT = Path(__file__).resolve().parent.parent
NAME = "facebook/wav2vec2-xlsr-53-espeak-cv-ft"
args = sys.argv[1:]
if not args:
    sys.exit(__doc__)
if args[0] == "--files":
    files = [Path(f) for f in args[1:]]
else:
    vo = ROOT / "public" / "vo" / args[0]
    beats = args[1:] or list(json.loads((vo / "manifest.json").read_text()))
    files = [vo / f"{b}.mp3" for b in beats]

proc = AutoProcessor.from_pretrained(NAME)
model = Wav2Vec2ForCTC.from_pretrained(NAME).eval()
for f in files:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
    audio = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    with torch.no_grad():
        ids = model(proc(audio, sampling_rate=16000, return_tensors="pt").input_values).logits.argmax(-1)
    print(f"{f.stem:12s} {proc.batch_decode(ids)[0]}")
