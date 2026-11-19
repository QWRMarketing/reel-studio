"""Forced-align a KNOWN text to a voice recording (WhisperX wav2vec2, GPU). Unlike align.py (which transcribes),
the output has exactly one entry per whitespace-separated word of the text, so caption indices never shift.

Usage (from the engine folder):
  ../.venv/Scripts/python.exe -I tools/align_known.py <audio> <text.txt> <out words.json>
Words the aligner cannot place (digits like "1.03") get times interpolated from their neighbours.
"""
import json
import sys

import whisperx


def main() -> None:
    audio_path, text_path, out_path = sys.argv[1], sys.argv[2], sys.argv[3]
    text = " ".join(open(text_path, encoding="utf-8").read().split())
    tokens = text.split(" ")
    device = "cuda"
    audio = whisperx.load_audio(audio_path)
    dur = len(audio) / 16000
    model, meta = whisperx.load_align_model(language_code="en", device=device)
    aligned = whisperx.align([{"text": text, "start": 0.0, "end": dur}], model, meta, audio, device, return_char_alignments=False)
    segs = aligned["word_segments"]
    if len(segs) != len(tokens):
        print(f"warning: aligner returned {len(segs)} words for {len(tokens)} tokens; mapping in order", file=sys.stderr)
    words = []
    for i, tok in enumerate(tokens):
        s = segs[i] if i < len(segs) else {}
        words.append({"text": tok, "start": s.get("start"), "end": s.get("end")})
    # Interpolate unplaced words between their placed neighbours.
    for i, w in enumerate(words):
        if w["start"] is not None:
            continue
        prev_end = next((words[j]["end"] for j in range(i - 1, -1, -1) if words[j]["end"] is not None), 0.0)
        nxt = next((j for j in range(i + 1, len(words)) if words[j]["start"] is not None), None)
        next_start = words[nxt]["start"] if nxt is not None else dur
        gap_words = (nxt if nxt is not None else len(words)) - i
        step = max(0.08, (next_start - prev_end) / max(1, gap_words))
        w["start"] = prev_end + 0.02
        w["end"] = min(next_start, w["start"] + step)
        w["est"] = True  # interpolated: don't cut audio right next to it
    for w in words:
        w["start"] = round(float(w["start"]), 3)
        w["end"] = round(float(w["end"]), 3)
        w.setdefault("est", False)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(words, f, indent=1)
    print(f"{len(words)} words aligned -> {out_path}")


if __name__ == "__main__":
    main()
