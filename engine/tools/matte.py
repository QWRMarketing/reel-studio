"""Subject matte for a clip: every frame cut out (rembg BiRefNet on CUDA) into an alpha WebM aligned
frame-for-frame with the source. Used by `media.matte` so a phrase with `behind: true` sits behind the person.

Usage (from the engine folder):
  ../.venv/Scripts/python.exe -I tools/matte.py <clip.mp4> <out.webm> [--model birefnet-general-lite]

Keep clips short (receipt sections of 1-6 s): ~4 s per frame on an RTX 4060 (lite model).
For a still, use tools/cutout.py --frame-size instead (the PNG works as a matte).
"""
import os
import shutil
import subprocess
import sys
import tempfile

import torch  # noqa: F401  (loads the CUDA/cuDNN DLLs that onnxruntime-gpu needs on Windows)
import onnxruntime

from PIL import Image
from rembg import new_session, remove

if hasattr(onnxruntime, "preload_dlls"):
    onnxruntime.preload_dlls()


def main() -> None:
    src, dst = sys.argv[1], sys.argv[2]
    model = sys.argv[sys.argv.index("--model") + 1] if "--model" in sys.argv else "birefnet-general-lite"
    fps = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", src],
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    work = tempfile.mkdtemp(prefix="matte_", dir=os.environ.get("SHORT_TMP") or None)  # set SHORT_TMP to a short folder if paths pass: Windows 260-char limit
    try:
        subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", src, os.path.join(work, "f%05d.png")], check=True)
        # Heuristic conv search + exact-size arena: the default exhaustive search fails with "bad allocation"
        # from the second frame on an 8 GB laptop GPU.
        cuda = ("CUDAExecutionProvider", {"arena_extend_strategy": "kSameAsRequested", "cudnn_conv_algo_search": "HEURISTIC"})
        session = new_session(model, providers=[cuda, "CPUExecutionProvider"])
        frames = sorted(p for p in os.listdir(work) if p.startswith("f"))
        for i, name in enumerate(frames):
            img = Image.open(os.path.join(work, name)).convert("RGB")
            remove(img, session=session, post_process_mask=True).save(os.path.join(work, "m" + name[1:]))
            if i % 25 == 0:
                print(f"{i + 1}/{len(frames)}", flush=True)
        subprocess.run(
            ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-framerate", fps, "-i", os.path.join(work, "m%05d.png"),
             "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", "28", "-row-mt", "1", "-auto-alt-ref", "0", dst],
            check=True,
        )
        print(f"saved {dst} ({len(frames)} frames)")
    finally:
        shutil.rmtree(work, ignore_errors=True)


if __name__ == "__main__":
    main()
