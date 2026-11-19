"""Cut a subject out of a photo or video frame (BiRefNet via rembg, GPU).

Usage (run with the docu-reel Python env):
  ../.venv/Scripts/python.exe -I tools/cutout.py <in.jpg|png> <out.png> [--frame-size]

--frame-size keeps the full 1920x1080 canvas (subject in place, transparent elsewhere), which is what the
cutout-swap shot expects when the photo is already framed 16:9. Without it the PNG is cropped to the subject.
"""
import sys

import torch  # noqa: F401  (loads the CUDA/cuDNN DLLs that onnxruntime-gpu needs on Windows)
import onnxruntime

from PIL import Image
from rembg import new_session, remove

if hasattr(onnxruntime, "preload_dlls"):
    onnxruntime.preload_dlls()


def main() -> None:
    src, dst = sys.argv[1], sys.argv[2]
    keep_canvas = "--frame-size" in sys.argv
    session = new_session("birefnet-general", providers=["CUDAExecutionProvider", "CPUExecutionProvider"])
    img = Image.open(src).convert("RGB")
    if keep_canvas:
        # Fit to 1920x1080 cover so the cut-out lines up with the background plates.
        w, h = img.size
        scale = max(1920 / w, 1080 / h)
        img = img.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
        left = (img.width - 1920) // 2
        top = (img.height - 1080) // 2
        img = img.crop((left, top, left + 1920, top + 1080))
    out = remove(img, session=session, post_process_mask=True)
    if not keep_canvas:
        out = out.crop(out.getbbox())
    out.save(dst)
    print(f"saved {dst} {out.size}")


if __name__ == "__main__":
    main()
