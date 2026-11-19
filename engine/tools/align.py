"""Word timings for a recorded voice (or a receipt clip) with WhisperX on the GPU.

Usage (from the engine folder):
  ../.venv/Scripts/python.exe -I tools/align.py <audio> <out words.json> [--script script.txt] [--model small.en]

--script feeds the known script as the initial prompt so names (Palantir, Thylmann, XREAL…) are spelled right.
Output: [{"text": "...", "start": s, "end": s}], same shape as tools/tts.mjs, ready for storyboard.words.
"""
import json
import re
import sys

import whisperx


def main() -> None:
    audio_path, out_path = sys.argv[1], sys.argv[2]
    model_name = sys.argv[sys.argv.index("--model") + 1] if "--model" in sys.argv else "small.en"
    prompt = None
    if "--script" in sys.argv:
        text = open(sys.argv[sys.argv.index("--script") + 1], encoding="utf-8").read()
        text = re.sub(r"^\[INSERT[^\]]*\]\s*$", "", text, flags=re.M)
        prompt = " ".join(text.split())[:800]
    device = "cuda"
    audio = whisperx.load_audio(audio_path)
    model = whisperx.load_model(model_name, device, compute_type="float16", language="en",
                                asr_options={"initial_prompt": prompt} if prompt else None)
    result = model.transcribe(audio, batch_size=8)
    align_model, meta = whisperx.load_align_model(language_code="en", device=device)
    aligned = whisperx.align(result["segments"], align_model, meta, audio, device, return_char_alignments=False)
    words = []
    for w in aligned["word_segments"]:
        if "start" not in w:  # numbers/symbols the aligner couldn't place: borrow the neighbour's time
            if words:
                words.append({"text": w["word"], "start": words[-1]["end"], "end": words[-1]["end"] + 0.2})
            continue
        words.append({"text": w["word"], "start": round(w["start"], 3), "end": round(w["end"], 3)})
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(words, f, indent=1)
    print(f"{len(words)} words -> {out_path}")


if __name__ == "__main__":
    main()
