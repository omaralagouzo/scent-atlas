"""Synthesises the sound kit (no samples, no licences): one-shots + a music bed, into video/public/sfx/.

    python3 video/scripts/sfx.py [--bed-seconds 60] [--bpm 100]

Kit: hit (sub thump), whoosh (filtered-noise sweep), tick, ticks (accelerating counter run), pop (bottle lands),
rise (short riser), shimmer (logo sparkle), bed (warm minor pad + soft kick/hat groove, loopable bars).
"""
from __future__ import annotations

import argparse
import wave
from pathlib import Path

import numpy as np

SR = 48000
OUT = Path(__file__).resolve().parent.parent / "public" / "sfx"
rng = np.random.default_rng(7)


def t(sec: float) -> np.ndarray:
    return np.arange(int(SR * sec)) / SR


def env(n: int, a: float, d: float, curve: float = 4.0) -> np.ndarray:
    """attack seconds, then exponential-ish decay over the rest."""
    x = np.arange(n) / SR
    att = np.clip(x / max(a, 1e-4), 0, 1)
    dec = np.exp(-curve * np.clip(x - a, 0, None) / max(d, 1e-4))
    return att * dec


def lowpass(x: np.ndarray, cutoff: np.ndarray | float) -> np.ndarray:
    """one-pole low-pass with a (possibly time-varying) cutoff in Hz."""
    c = np.broadcast_to(np.asarray(cutoff, dtype=float), x.shape)
    a = 1 - np.exp(-2 * np.pi * c / SR)
    y = np.zeros_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc += a[i] * (x[i] - acc)
        y[i] = acc
    return y


def highpass(x, cutoff):
    return x - lowpass(x, cutoff)


def norm(x: np.ndarray, peak: float = 0.9) -> np.ndarray:
    m = np.max(np.abs(x)) or 1
    return x / m * peak


def save(name: str, x: np.ndarray) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    if x.ndim == 1:
        x = np.stack([x, x], axis=1)
    data = (np.clip(x, -1, 1) * 32767).astype("<i2")
    with wave.open(str(OUT / f"{name}.wav"), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())
    print("wrote", OUT / f"{name}.wav")


# ----------------------------------------------------------------------------------------------- one-shots
def kick(sec=0.5, f0=120, f1=42, drive=1.0):
    x = t(sec)
    f = f1 + (f0 - f1) * np.exp(-x * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.tanh(drive * np.sin(ph)) * env(len(x), 0.002, sec * 0.9, 5)


def hit():
    k = kick(0.9, 140, 38, 1.6)
    n = highpass(rng.standard_normal(len(k)), 3000) * env(len(k), 0.001, 0.05, 6) * 0.25
    return norm(k + n, 0.95)


def whoosh(sec=0.55):
    x = t(sec)
    n = rng.standard_normal(len(x))
    sweep = 400 + 5200 * np.sin(np.pi * np.clip(x / sec, 0, 1)) ** 2
    body = lowpass(n, sweep) - lowpass(n, sweep * 0.35)
    shape = np.sin(np.pi * np.clip(x / sec, 0, 1)) ** 1.6
    L = body * shape * (0.6 + 0.4 * np.cos(np.pi * x / sec))
    R = body * shape * (0.6 - 0.4 * np.cos(np.pi * x / sec))
    return norm(np.stack([L, R], axis=1), 0.8)


def tick(freq=2600):
    x = t(0.06)
    s = np.sin(2 * np.pi * freq * x) * env(len(x), 0.0005, 0.02, 5)
    s += highpass(rng.standard_normal(len(x)), 4000) * env(len(x), 0.0002, 0.008, 6) * 0.3
    return norm(s, 0.7)


def ticks(sec=1.3, n=16):
    out = np.zeros(int(SR * sec))
    times = (np.linspace(0, 1, n) ** 1.7) * (sec - 0.1)  # decelerating like a counter settling
    for i, tt in enumerate(times):
        tk = tick(2200 + 40 * i) * (0.5 + 0.5 * i / n)
        s = int(tt * SR)
        out[s:s + len(tk)] += tk[: len(out) - s]
    return norm(out, 0.7)


def pop():
    x = t(0.35)
    f = 180 + 520 * np.exp(-x * 30)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(x), 0.001, 0.25, 5)
    s += kick(0.35, 110, 55, 1.0) * 0.5
    return norm(s, 0.85)


def rise(sec=1.4):
    x = t(sec)
    n = rng.standard_normal(len(x))
    cut = 300 + 6000 * (x / sec) ** 2
    s = lowpass(n, cut) * (x / sec) ** 2 * 0.7
    tone = np.sin(2 * np.pi * np.cumsum(220 + 440 * (x / sec) ** 2) / SR) * (x / sec) ** 3 * 0.25
    fade = np.clip((sec - x) / 0.04, 0, 1)
    return norm((s + tone) * fade, 0.7)


def shimmer():
    x = t(1.6)
    out = np.zeros(len(x))
    for i, f in enumerate([1318.5, 1567.98, 1975.53, 2637.0]):  # E6 G6 B6 E7
        d = int(i * 0.07 * SR)
        seg = np.sin(2 * np.pi * f * x[: len(x) - d]) * env(len(x) - d, 0.003, 1.2, 4)
        out[d:] += seg * (0.8 - i * 0.12)
    return norm(out, 0.6)


# ----------------------------------------------------------------------------------------------- the bed
def bed(seconds=60, bpm=100):
    n = int(SR * seconds)
    x = np.arange(n) / SR
    beat = 60 / bpm
    bar = beat * 4
    # i - VI - III - VII in A minor-ish, warm and unobtrusive: (root, third, fifth) in Hz
    chords = [(110.0, 130.81, 164.81), (87.31, 110.0, 130.81), (130.81, 164.81, 196.0), (98.0, 123.47, 146.83)]
    pad = np.zeros(n)
    for b in range(int(seconds / bar) + 1):
        ch = chords[b % 4]
        s0 = int(b * bar * SR)
        s1 = min(n, int((b + 1) * bar * SR) + int(0.4 * SR))
        if s0 >= n:
            break
        seg = x[s0:s1] - x[s0]
        tone = np.zeros(len(seg))
        for k, f in enumerate(ch):
            for det in (-0.6, 0.6):  # slight detune: chorus warmth
                tone += np.sin(2 * np.pi * (f * 2) * seg + det * seg) * (0.5 if k == 0 else 0.35)
            tone += np.sin(2 * np.pi * f * seg) * 0.25
        a = np.clip(seg / 0.4, 0, 1) * np.clip((seg[-1] - seg) / 0.4, 0, 1)
        pad[s0:s1] += tone * a
    pad = lowpass(pad, 1400) * 0.22
    sub = np.zeros(n)
    groove = np.zeros(n)
    k = kick(0.4, 110, 45, 1.1) * 0.55
    hat_len = int(0.05 * SR)
    for i in range(int(seconds / beat) + 1):
        s = int(i * beat * SR)
        if s >= n:
            break
        if i % 4 in (0, 2) and i >= 8:  # groove starts after two bars, so the hook is quieter
            groove[s:s + len(k)] += k[: n - s]
        hs = int((i + 0.5) * beat * SR)
        if hs < n and i >= 4:
            h = highpass(rng.standard_normal(hat_len), 7000) * env(hat_len, 0.0005, 0.03, 6) * 0.12
            groove[hs:hs + hat_len] += h[: n - hs]
        root = chords[(i // 4) % 4][0] / 2
        seg = x[s:min(n, s + int(beat * SR))] - x[s]
        sub[s:s + len(seg)] += np.sin(2 * np.pi * root * seg) * env(len(seg), 0.01, beat, 2.5) * 0.25
    mix = pad + sub + groove
    fade = np.clip(x / 1.0, 0, 1) * np.clip((seconds - x) / 2.0, 0, 1)
    return norm(mix * fade, 0.8)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--bed-seconds", type=float, default=62)
    ap.add_argument("--bpm", type=float, default=100)
    a = ap.parse_args()
    save("hit", hit())
    save("whoosh", whoosh())
    save("tick", tick())
    save("ticks", ticks())
    save("pop", pop())
    save("rise", rise())
    save("shimmer", shimmer())
    save("bed", bed(a.bed_seconds, a.bpm))


if __name__ == "__main__":
    main()
