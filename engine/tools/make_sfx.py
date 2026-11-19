"""Synthesize a trailer-SFX kit in numpy: zero licensing, reproducible, several takes per sound so repeated hits
don't sound copy-pasted (one whoosh ×9 was a measured tell in the GTA cut).

Adapted from the user's video-editing-skills pack (scripts/make_sfx.py, MIT); adds seeded takes and a 2-ms
start/end fade so no file starts or stops with a click.

Usage (from the engine folder):
  ../.venv/Scripts/python.exe -I tools/make_sfx.py --out public/projects/<slug>/sfx --all --takes 3
  ... --only whoosh impact
Writes <name>_<k>.wav (k = 1..takes). Licensed Artlist SFX stay first choice; these fill gaps and add variety.
Peak times (for build.mjs SFX placement): whoosh ≈ 0.55 × length, riser = end, impact/thud/pop/subdrop ≈ 0.
"""
import argparse
import os
import wave

import numpy as np

SR = 44100


def write_wav(path, x):
    n = int(0.002 * SR)
    x = np.clip(x, -1, 1)
    x[:n] *= np.linspace(0, 1, n)
    x[-n:] *= np.linspace(1, 0, n)
    pcm = (x * 32767).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def bandpass_chunk(chunk, fc, bw):
    n = len(chunk)
    X = np.fft.rfft(chunk)
    freqs = np.fft.rfftfreq(n, 1 / SR)
    return np.fft.irfft(X * np.exp(-0.5 * ((freqs - fc) / bw) ** 2), n)


def swept_noise(dur, f0, f1, rng, bw_ratio=0.5, chunk_ms=64):
    """Noise swept from f0 to f1 Hz (exponential), overlap-added in Hann windows: the whoosh engine."""
    n = int(dur * SR)
    noise = rng.standard_normal(n)
    cs = int(chunk_ms * SR / 1000)
    hop = cs // 2
    out = np.zeros(n + cs)
    win = np.hanning(cs)
    for i in range(max(1, (n - cs) // hop) + 1):
        s = i * hop
        seg = noise[s : s + cs]
        if len(seg) < cs:
            seg = np.pad(seg, (0, cs - len(seg)))
        fc = f0 * (f1 / f0) ** (s / n)
        out[s : s + cs] += bandpass_chunk(seg * win, fc, max(80.0, fc * bw_ratio))
    return out[:n] / (np.max(np.abs(out)) or 1.0)


def env_arc(n, attack=0.7):
    t = np.linspace(0, 1, n)
    a = int(attack * n)
    e = np.ones(n)
    e[:a] = np.sin(0.5 * np.pi * t[:a] / attack) ** 2
    e[a:] = np.cos(0.5 * np.pi * (t[a:] - attack) / (1 - attack)) ** 2
    return e


def whoosh(rng, k):
    dur = 0.5 + 0.08 * k
    x = swept_noise(dur, 260 + 40 * k, 2800 + 300 * k, rng)
    return x * env_arc(len(x), 0.55) * 0.9


def riser(rng, k):
    dur = 1.6 + 0.3 * k
    n = int(dur * SR)
    t = np.arange(n) / SR
    f0, f1 = 170 + 15 * k, 1700 + 150 * k
    tone = np.sin(np.cumsum(2 * np.pi * (f0 * (f1 / f0) ** (t / dur))) / SR)
    return (0.45 * tone + 0.55 * swept_noise(dur, 400, 4000, rng)) * np.linspace(0, 1, n) ** 1.6 * 0.85


def impact(rng, k):
    dur = 1.3 + 0.1 * k
    n = int(dur * SR)
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * (52 + 4 * k) * t) * np.exp(-t * 5.5)
    sub = np.sin(2 * np.pi * 38 * t) * np.exp(-t * 4.0)
    trans = rng.standard_normal(n) * np.exp(-t * 60)
    rumble = swept_noise(dur, 120, 60, rng) * np.exp(-t * 3.5)
    x = 0.65 * body + 0.5 * sub + 0.5 * trans + 0.5 * rumble
    return x / (np.max(np.abs(x)) or 1) * 0.95


def thud(rng, k):
    n = int(0.45 * SR)
    t = np.arange(n) / SR
    f = 78 + 6 * k
    x = np.sin(2 * np.pi * f * t) * np.exp(-t * 12) + 0.3 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 22)
    return x / (np.max(np.abs(x)) or 1) * 0.9


def pop(rng, k):
    n = int(0.16 * SR)
    t = np.arange(n) / SR
    f = 460 + 30 * k
    x = np.sin(2 * np.pi * f * t) * np.exp(-t * 40) + 0.4 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 70)
    return x / (np.max(np.abs(x)) or 1) * 0.85


def subdrop(rng, k):
    dur = 0.8 + 0.1 * k
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = (66 - 2 * k) * (35 / 66) ** (t / dur)
    x = np.sin(np.cumsum(2 * np.pi * f) / SR) * np.exp(-t * 2.2)
    return x / (np.max(np.abs(x)) or 1) * 0.9


SOUNDS = {"whoosh": whoosh, "riser": riser, "impact": impact, "thud": thud, "pop": pop, "subdrop": subdrop}

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--only", nargs="*", default=[])
    ap.add_argument("--takes", type=int, default=3)
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    for name in list(SOUNDS) if a.all else a.only:
        for k in range(1, a.takes + 1):
            p = os.path.join(a.out, f"{name}_{k}.wav")
            write_wav(p, SOUNDS[name](np.random.default_rng(1000 * k + len(name)), k))
            print(f"wrote {p}")
