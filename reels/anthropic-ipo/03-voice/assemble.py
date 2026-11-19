"""Build the dialogue track: Dario clip 1 -> VO part A -> Dario clip 2 -> VO close.
Every piece is cut by word timings, loudness-matched (ffmpeg loudnorm, 2-pass-free: dynaudnorm off, measured gain),
sped up only on the voice (atempo), joined with short fades. Writes dialog.wav + timeline.json (piece positions and
every word re-timed onto the reel's clock, for captions and the cut).
"""
import json, os, subprocess, re
import numpy as np
import soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
REC = r"reels\dario-trillion\receipts"
ASR = os.path.join(HERE, "..", "05-receipts", "asr")
SR = 48000
TEMPO = 1.07
TARGET = -18.0  # LUFS per piece before the mix (the master normalises the whole reel later)

def ff_pcm(src, a, b, extra=None):
    af = ["aresample=48000"] + (extra or [])
    cmd = ["ffmpeg", "-v", "error", "-ss", f"{a:.3f}", "-t", f"{b - a:.3f}", "-i", src, "-ac", "1", "-af", ",".join(af), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, dtype=np.float32).copy()

def lufs(x):
    tmp = os.path.join(HERE, "_tmp.wav"); sf.write(tmp, x, SR)
    out = subprocess.run(["ffmpeg", "-hide_banner", "-i", tmp, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    os.remove(tmp)
    m = re.findall(r"I:\s+(-?[\d.]+) LUFS", out)
    return float(m[-1]) if m else -23.0

def fade(x, ms=12):
    n = int(SR * ms / 1000)
    if len(x) > 2 * n:
        x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    return x

def match(x):
    g = TARGET - lufs(x)
    return x * (10 ** (g / 20))

def words_of(asr_json, a, b):
    rows = json.load(open(os.path.join(ASR, asr_json), encoding="utf-8"))
    return [w for r in rows for w in r["words"] if w[0] >= a - 0.05 and w[1] <= b + 0.05]

vo = os.path.join(HERE, "vo.wav")
spoken = json.load(open(os.path.join(HERE, "words_spoken.json"), encoding="utf-8"))
spoken = spoken.get("words", spoken) if isinstance(spoken, dict) else spoken

# pieces: (kind, label, source, [(a, b), ...], tempo)
P = [
    ("clip", "CLIP 1 Dwarkesh: So in 2017, I wrote a doc called the Big Blob of Compute Hypothesis",
     os.path.join(REC, "dwarkesh_n1E9IZfvGMA.mp4"), "dwarkesh_n1E9IZfvGMA.json", [(125.56, 126.42), (127.88, 131.36)], 1.0),
    ("vo", "VO A", vo, None, [(1.42, 46.05)], TEMPO),
    ("clip", "CLIP 2 Bloomberg: we'll probably become the AI company with the most revenue and the most valuation / indeed, it has happened",
     os.path.join(REC, "bloomberg_x2VHFgyawPE.mp4"), "bloomberg_x2VHFgyawPE.json", [(170.545, 175.80), (178.93, 180.45)], 1.0),
    ("vo", "VO close", vo, None, [(46.30, 50.72)], TEMPO),
]
GAP = {0: 0.12, 1: 0.22, 2: 0.22}  # silence after piece i
TAIL = 1.4

out, t, timeline, words = [], 0.0, [], []
for i, (kind, label, src, asrj, ranges, tempo) in enumerate(P):
    seg_pos = []
    chunks = []
    for (a, b) in ranges:
        x = ff_pcm(src, a, b, [f"atempo={tempo}"] if tempo != 1.0 else None)
        x = fade(x)
        seg_pos.append({"src_in": a, "src_out": b, "at": round(t + sum(len(c) for c in chunks) / SR, 3), "dur": round(len(x) / SR, 3)})
        # words on the reel clock
        if kind == "vo":
            for w in spoken:
                if w["start"] >= a and w["end"] <= b + 0.05:
                    words.append({"w": w["text"], "s": round(seg_pos[-1]["at"] + (w["start"] - a) / tempo, 3), "e": round(seg_pos[-1]["at"] + (w["end"] - a) / tempo, 3), "src": "vo"})
        else:
            for w in words_of(asrj, a, b):
                words.append({"w": w[2].strip(), "s": round(seg_pos[-1]["at"] + (w[0] - a), 3), "e": round(seg_pos[-1]["at"] + (w[1] - a), 3), "src": label.split(":")[0]})
        chunks.append(x)
    x = match(np.concatenate(chunks))
    timeline.append({"kind": kind, "label": label, "source": src, "at": round(t, 3), "dur": round(len(x) / SR, 3), "pieces": seg_pos})
    out.append(x); t += len(x) / SR
    g = GAP.get(i, 0.0)
    if g: out.append(np.zeros(int(SR * g), dtype=np.float32)); t += g
out.append(np.zeros(int(SR * TAIL), dtype=np.float32)); t += TAIL
y = np.concatenate(out)
peak = np.abs(y).max()
if peak > 0.97: y *= 0.97 / peak
sf.write(os.path.join(HERE, "dialog.wav"), y, SR)
json.dump({"duration": round(t, 3), "tempo": TEMPO, "pieces": timeline, "words": words}, open(os.path.join(HERE, "timeline.json"), "w", encoding="utf-8"), indent=1)
print(f"dialog.wav {t:.2f} s · {len(words)} words")
for p in timeline: print(f"  {p['at']:6.2f} +{p['dur']:5.2f}  {p['label'][:70]}")
