"""Local Kokoro TTS (kokoro-onnx, int8 model; free, offline, CPU) for scratch voiceovers.

Usage (from the engine folder):
  ../.venv/Scripts/python.exe -I tools/kokoro_say.py <text.txt> <out.wav> [voice] [speed]
Voices: bm_george (default, the user's pick), am_michael, am_onyx, am_adam, bm_lewis, af_heart, bf_emma, ... (Kokoro v1.0 set).
Model files live in $KOKORO_DIR (default ~/tools/kokoro/) (kokoro-v1.0.int8.onnx, voices-v1.0.bin).
"""
import re
import sys
import time

import os

import numpy as np
import soundfile as sf

if os.environ.get("KOKORO_GPU") == "1":
    import torch  # noqa: F401  (loads the CUDA DLLs onnxruntime-gpu needs on Windows)
import onnxruntime as ort
from kokoro_onnx import Kokoro

MODEL_DIR = os.environ.get("KOKORO_DIR", os.path.expanduser("~/tools/kokoro/"))


def load() -> Kokoro:
    # CPU by default: the int8 model runs ~real time on CPU and measured no faster on CUDA (2026-10-22),
    # and CPU keeps the GPU free for renders and mattes. KOKORO_GPU=1 to try CUDA.
    providers = ["CPUExecutionProvider"]
    if os.environ.get("KOKORO_GPU") == "1" and "CUDAExecutionProvider" in ort.get_available_providers():
        providers = ["CUDAExecutionProvider", "CPUExecutionProvider"]
    session = ort.InferenceSession(MODEL_DIR + "kokoro-v1.0.int8.onnx", providers=providers)
    return Kokoro.from_session(session, MODEL_DIR + "voices-v1.0.bin")


def main() -> None:
    text_path, out = sys.argv[1], sys.argv[2]
    voice = sys.argv[3] if len(sys.argv) > 3 else "bm_george"
    speed = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
    kokoro = load()
    text = open(text_path, encoding="utf-8").read().replace("\n", " ")
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", text) if s.strip()]
    t0 = time.time()
    chunks, sr = [], 24000
    for s in sentences:
        audio, sr = kokoro.create(s, voice=voice, speed=speed, lang="en-us")
        chunks.append(audio)
        chunks.append(np.zeros(int(sr * 0.2), dtype=audio.dtype))  # voice-from-file tightens pauses afterwards
    sf.write(out, np.concatenate(chunks), sr)
    secs = sum(len(c) for c in chunks) / sr
    print(f"kokoro {voice}: {len(sentences)} sentences, {secs:.1f} s audio in {time.time() - t0:.1f} s")


if __name__ == "__main__":
    main()
