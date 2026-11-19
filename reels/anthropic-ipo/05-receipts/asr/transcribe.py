import json, sys, os, subprocess
import numpy as np
from faster_whisper import WhisperModel
m = WhisperModel("medium.en", device="cpu", compute_type="int8")
out = sys.argv[1]
for src in sys.argv[2:]:
    name = os.path.splitext(os.path.basename(src))[0]
    dst = os.path.join(out, name + ".json")
    if os.path.exists(dst): continue
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    audio = np.frombuffer(raw, dtype=np.float32)
    segs, info = m.transcribe(audio, word_timestamps=True, vad_filter=True, language="en")
    rows = []
    for s in segs:
        rows.append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip(),
                     "words": [[round(w.start, 2), round(w.end, 2), w.word] for w in (s.words or [])]})
    json.dump(rows, open(dst, "w", encoding="utf-8"), indent=0)
    with open(os.path.join(out, name + ".txt"), "w", encoding="utf-8") as f:
        for r in rows: f.write(f"[{r['start']:8.2f}-{r['end']:8.2f}] {r['text']}\n")
    print("done", name, flush=True)
