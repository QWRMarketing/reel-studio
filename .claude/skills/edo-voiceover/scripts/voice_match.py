"""Find the TTS voice that sounds closest to a reference speaker, and check a generated take against it.

  python -I voice_match.py print <reference.wav|mp4> [<words.json>] ...      voice print of the reference (speech only)
  python -I voice_match.py rank <voices.json> --ref-f0 134 --ref-range 12.5 --ref-centroid 1545 [--top 8]
  python -I voice_match.py check <take.mp3> [--ref-f0 134 ...]                 pace/pitch/range of a generated take

voices.json: the saved result of Artlist `list_voices` (gender MALE/FEMALE, perPage 100), i.e. {"voices": [{voiceId,
name, age, accents, languages, previewUrl}, ...]} (the MCP saves big results to a file; pass that file).
rank downloads each eligible preview (English, adult ages, American accent unless --any-accent), measures it, and ranks by
distance: |pitch diff in semitones| + |range diff|/2.5 + |brightness diff|/250. Numbers shortlist; the user's ear picks.

Measured on edo (3 reels): pitch median 119–148 Hz (mean ~134), range 11–14 semitones (p10–p90), centroid ~1545 Hz,
2.75–3.12 words/s. TTS with low stability reads higher than its preview: if a take's pitch sits above the reference,
shift it in post (ffmpeg rubberband=pitch=<ratio>:formant=preserved, ratio = 2^(semitones/12)) instead of re-generating.
Python: .venv/Scripts/python.exe; ffmpeg on PATH.
"""
import json
import os
import subprocess
import sys
import tempfile
import urllib.request

import librosa
import numpy as np

SR = 16000


def to_wav(path):
    out = os.path.join(tempfile.gettempdir(), "vm_" + os.path.basename(path) + ".wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", path, "-vn", "-ac", "1", "-ar", str(SR), out], check=True)
    return out


def speech(y, words=None):
    if words:
        return np.concatenate([y[int(w.get("start", w.get("s")) * SR):int(w.get("end", w.get("e")) * SR)] for w in words])
    iv = librosa.effects.split(y, top_db=30)
    return np.concatenate([y[a:b] for a, b in iv]) if len(iv) else y


def vprint(path, words_json=None):
    y, _ = librosa.load(to_wav(path), sr=SR)
    words = json.load(open(words_json, encoding="utf-8")) if words_json else None
    sp = speech(y, words)
    f0, _, _ = librosa.pyin(sp, fmin=60, fmax=350, sr=SR, frame_length=1024)
    f0 = f0[~np.isnan(f0)]
    st = 12 * np.log2(f0 / np.median(f0))
    out = {"f0": round(float(np.median(f0)), 1), "range": round(float(np.percentile(st, 90) - np.percentile(st, 10)), 1),
           "centroid": round(float(np.median(librosa.feature.spectral_centroid(y=sp, sr=SR)[0])))}
    if words:
        out["wps"] = round(len(words) / (words[-1].get("end", words[-1].get("e")) - words[0].get("start", words[0].get("s"))), 2)
    return out


def dist(p, ref):
    return abs(12 * np.log2(p["f0"] / ref["f0"])) + abs(p["range"] - ref["range"]) / 2.5 + abs(p["centroid"] - ref["centroid"]) / 250


def main(a):
    if len(a) < 3:
        print(__doc__)
        return 1
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    ref = {"f0": float(opt("--ref-f0", 134)), "range": float(opt("--ref-range", 12.5)), "centroid": float(opt("--ref-centroid", 1545))}
    if a[1] == "print":
        files = [x for x in a[2:] if not x.startswith("--")]
        i = 0
        while i < len(files):
            wj = files[i + 1] if i + 1 < len(files) and files[i + 1].endswith(".json") else None
            print(os.path.basename(files[i]), vprint(files[i], wj))
            i += 2 if wj else 1
    elif a[1] == "rank":
        raw = open(a[2], encoding="utf-8").read()
        voices = json.loads(raw[raw.find("{"):])["voices"]
        ok = [v for v in voices if "English" in v.get("languages", []) and v.get("previewUrl")
              and v.get("age") in ("YOUNG_ADULT", "ADULT", "MIDDLE_AGED")
              and ("--any-accent" in a or "American" in (v.get("accents") or []))]
        cache = os.path.join(tempfile.gettempdir(), "voice_previews")
        os.makedirs(cache, exist_ok=True)
        rows = []
        for v in ok:
            fn = os.path.join(cache, f"{v['voiceId']}.aac")
            if not os.path.exists(fn):
                urllib.request.urlretrieve(v["previewUrl"], fn)
            p = vprint(fn)
            rows.append((round(dist(p, ref), 2), v["name"], v.get("age"), p))
        rows.sort(key=lambda r: r[0])
        for r in rows[:int(opt("--top", 8))]:
            print(f"{r[0]:>5}  {r[1][:40]:40} {r[2]:12} pitch {r[3]['f0']:>5} Hz  range {r[3]['range']:>4} st  bright {r[3]['centroid']:>5}")
        print(f"previews cached in {cache} (named by voiceId)")
    elif a[1] == "check":
        p = vprint(a[2])
        st = 12 * np.log2(ref["f0"] / p["f0"])
        print(f"take: pitch {p['f0']} Hz, range {p['range']} st, brightness {p['centroid']} Hz")
        print(f"reference: pitch {ref['f0']} Hz → shift {st:+.1f} semitones: ffmpeg -af \"rubberband=pitch={2 ** (st / 12):.3f}:formant=preserved\"")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
