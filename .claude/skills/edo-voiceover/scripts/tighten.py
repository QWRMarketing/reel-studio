"""Tighten a voice-over's pauses to edo's rhythm using the word timings (no time-stretching, so no artefacts).

  python -I tighten.py <reel_dir> [--max-gap 0.22] [--breath 0.45]

Reads  03-voice/vo.wav, 03-voice/words.json, 03-voice/beats-timed.json   (run align.py first)
Writes 03-voice/vo.wav (tightened; the original is kept as vo_untightened.wav), then re-run align.py.

Every pause between words longer than --max-gap is cut down to --max-gap, except before the [pivot] line and before
the first [cta] line, which keep a breath of --breath seconds (edo breathes there and almost nowhere else). Cuts land in
the middle of each pause with 10 ms crossfades. TTS voices (Eleven v3) pause 0.6–0.9 s between sentences; edo's longest
gaps are ~0.4 s outside the pivot.
"""
import json
import os
import shutil
import sys

import numpy as np
import soundfile as sf


def main(a):
    if len(a) < 2:
        print(__doc__)
        return 1
    reel = a[1]
    opt = lambda k, d: float(a[a.index(k) + 1]) if k in a else d
    max_gap, breath = opt("--max-gap", 0.22), opt("--breath", 0.45)
    v = os.path.join(reel, "03-voice")
    src = os.path.join(v, "vo_untightened.wav")
    if not os.path.exists(src):
        shutil.copy(os.path.join(v, "vo.wav"), src)
    y, sr = sf.read(src, always_2d=True)
    words = json.load(open(os.path.join(v, "words.json"), encoding="utf-8"))
    beats = json.load(open(os.path.join(v, "beats-timed.json"), encoding="utf-8"))
    keep_before = {b["words"][0] for b in beats if b.get("beat") == "pivot" and "words" in b}
    first_cta = next((b["words"][0] for b in beats if b.get("beat") == "cta" and "words" in b), None)
    if first_cta is not None:
        keep_before.add(first_cta)
    fade = int(0.01 * sr)
    # Cut on the audio's own silences, not on word timings: numbers ("87%", "$300") get approximate timings from the
    # aligner, and cutting by them clipped "eighty" and "three hundred" (seen on the first reel). A silence counts only
    # if it is 40 dB under the take's peak; stop consonants inside words are far shorter than the 0.3 s threshold.
    import librosa
    mono = y.mean(axis=1)
    voiced = librosa.effects.split(mono, top_db=40, frame_length=1024, hop_length=128)
    protect = [words[i]["s"] for i in keep_before]  # breath kept before the pivot and the first CTA line
    pieces, cut_total = [], 0.0
    start = max(0, int(voiced[0][0] - 0.12 * sr))
    for k in range(len(voiced) - 1):
        e, s_next = voiced[k][1], voiced[k + 1][0]
        gap = (s_next - e) / sr
        allow = breath if any(abs(s_next / sr - p) < 0.6 for p in protect) else max_gap
        if gap > max(allow, 0.3):
            a0 = int(e + allow / 2 * sr)
            b0 = int(s_next - allow / 2 * sr)
            pieces.append(y[start:a0])
            start = b0
            cut_total += gap - allow
    pieces.append(y[start:min(len(y), int(voiced[-1][1] + 0.5 * sr))])
    out = pieces[0]
    for p in pieces[1:]:
        if len(out) > fade and len(p) > fade:
            ramp = np.linspace(0, 1, fade)[:, None]
            out[-fade:] = out[-fade:] * (1 - ramp) + p[:fade] * ramp
            out = np.concatenate([out, p[fade:]])
        else:
            out = np.concatenate([out, p])
    sf.write(os.path.join(v, "vo.wav"), out, sr)
    for f in ("whisperx.json",):  # timings changed: force a fresh alignment
        if os.path.exists(os.path.join(v, f)):
            os.remove(os.path.join(v, f))
    print(f"removed {cut_total:.1f} s of pauses: {len(y) / sr:.1f} s → {len(out) / sr:.1f} s. Now re-run align.py.")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
