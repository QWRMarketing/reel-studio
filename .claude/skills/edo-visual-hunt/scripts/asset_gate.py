"""Quality gate for candidate stills and clips: resolution, blur, faces (one-person rule), CLIP fit to the shot's want.

  python -I asset_gate.py <files or folders…> [--want "<what the shot should show>"] [--one-person] [--min-short 1080]
                          [--sheet out.jpg] [--json out.json]

For each image/video (videos: 3 frames at 20/50/80 %), reports:
  res      WxH and whether the short side ≥ --min-short (stills: 1080 default; ask 1600+ for full-frame photos you push into)
  blur     variance of the Laplacian on a 720-px-wide grey copy (< 60 soft, < 25 unusable unless it is a dark/night shot)
  faces    YuNet face count (score ≥ 0.75) and the biggest face's share of frame height; --one-person fails ≠ 1 face
  textish  CLIP probability that the frame is mostly overlaid text/watermark/UI rather than a photo (≥ 0.6 → look)
  fit      CLIP similarity between the frame and --want (relative ranking only: compare candidates for one shot)
  verdict  PASS / LOOK / FAIL with reasons
--sheet writes a labelled contact sheet so Claude can look at all candidates in one image; Claude makes the final call
(CLIP is a filter, not a judge). Python: .venv/Scripts/python.exe
"""
import json
import os
import sys

import cv2
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
YUNET = os.path.join(HERE, "..", "..", "edo-shared", "models", "face_detection_yunet_2023mar.onnx")
IMG = {".jpg", ".jpeg", ".png", ".webp", ".bmp", ".tif", ".tiff"}
VID = {".mp4", ".mov", ".mkv", ".webm", ".m4v", ".avi"}
_clip = None


def clip():
    global _clip
    if _clip is None:
        import torch
        from transformers import CLIPModel, CLIPProcessor
        name = "openai/clip-vit-base-patch32"
        dev = "cuda" if torch.cuda.is_available() else "cpu"
        _clip = (CLIPModel.from_pretrained(name).to(dev).eval(), CLIPProcessor.from_pretrained(name), dev, torch)
    return _clip


def clip_scores(frame_bgr, texts):
    model, proc, dev, torch = clip()
    rgb = cv2.cvtColor(frame_bgr, cv2.COLOR_BGR2RGB)
    with torch.no_grad():
        inp = proc(text=texts, images=rgb, return_tensors="pt", padding=True).to(dev)
        out = model(**inp)
        sims = (out.image_embeds / out.image_embeds.norm(dim=-1, keepdim=True)) @ \
               (out.text_embeds / out.text_embeds.norm(dim=-1, keepdim=True)).T
        probs = out.logits_per_image.softmax(dim=-1)
    return sims[0].tolist(), probs[0].tolist()


def frames_of(path):
    ext = os.path.splitext(path)[1].lower()
    if ext in IMG:
        data = np.fromfile(path, dtype=np.uint8)  # handles non-ASCII paths on Windows
        im = cv2.imdecode(data, cv2.IMREAD_COLOR)
        return ([im] if im is not None else []), None
    cap = cv2.VideoCapture(path)
    n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)) or 1
    fps = cap.get(cv2.CAP_PROP_FPS) or 30
    out = []
    for p in (0.2, 0.5, 0.8):
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(n * p))
        ok, f = cap.read()
        if ok:
            out.append(f)
    cap.release()
    return out, n / fps


def faces(img, det):
    h, w = img.shape[:2]
    s = 640 / max(h, w)
    small = cv2.resize(img, (int(w * s), int(h * s))) if s < 1 else img
    det.setInputSize((small.shape[1], small.shape[0]))
    _, f = det.detect(small)
    if f is None:
        return 0, 0.0
    f = [x for x in f if x[-1] >= 0.75]
    big = max((x[3] / small.shape[0] for x in f), default=0.0)
    return len(f), float(big)


def blur(img):
    """Sharpness of the sharpest tile of a 3x3 grid, so a sharp subject on a bokeh background still passes."""
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    s = 720 / g.shape[1]
    g = cv2.resize(g, (720, int(g.shape[0] * s)))
    lap = cv2.Laplacian(g, cv2.CV_64F)
    h, w = lap.shape
    return float(max(lap[i * h // 3:(i + 1) * h // 3, j * w // 3:(j + 1) * w // 3].var() for i in range(3) for j in range(3)))


def clutter(img):
    """How crowded a frame is (0–1): the share of 16-px cells (on a 720-px copy, 4:3 centre crop) that carry strong
    edges. Clean frames with one subject and empty space sit ~0.2–0.45; crowds, dashboards, dense pages and busy
    city aerials run 0.6+. The user's rule (2026-11-06): stock that is very crowded "will not look great" under
    captions, so a crowded frame gets punched in to one subject, put small in a TileShot on a clean page, or dropped."""
    h0, w0 = img.shape[:2]
    cw = min(w0, int(h0 * 4 / 3))  # judge what survives the 4:3 crop
    img = img[:, (w0 - cw) // 2:(w0 - cw) // 2 + cw]
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    s = 720 / g.shape[1]
    g = cv2.resize(g, (720, int(g.shape[0] * s)))
    e = cv2.Canny(cv2.GaussianBlur(g, (3, 3), 0), 80, 180)
    H, W = e.shape
    cells = [(e[y:y + 16, x:x + 16] > 0).mean() for y in range(0, H - 15, 16) for x in range(0, W - 15, 16)]
    return float(np.mean([c > 0.08 for c in cells]))


def gate(path, want, one_person, min_short, det):
    fr, dur = frames_of(path)
    if not fr:
        return {"file": path, "verdict": "FAIL", "why": ["unreadable"]}
    h, w = fr[0].shape[:2]
    why, look = [], []
    if min(h, w) < min_short:
        why.append(f"short side {min(h, w)} < {min_short}")
    bl = min(blur(f) for f in fr)
    if bl < 25:
        why.append(f"blurry ({bl:.0f})")
    elif bl < 60:
        look.append(f"soft ({bl:.0f})")
    fc = [faces(f, det) for f in fr]
    nf = max(c for c, _ in fc)
    if one_person and nf != 1:
        (why if nf > 1 else look).append(f"{nf} faces (want exactly 1)")
    elif nf >= 3:  # crowds read as clutter under captions even when the background is soft (edges miss them)
        look.append(f"crowded ({nf} faces): punch in to one person, TileShot, or drop")
    photo = ["a photo of a person", "a photo of a room or a building", "a still from a film", "a news photo of people"]
    textual = ["a screenshot of a news article", "a page of printed text", "a screenshot of a website",
               "a document with paragraphs of text"]
    texts = photo + textual + ([want] if want else [])
    sims, _ = clip_scores(fr[len(fr) // 2], texts)
    logits = np.array(sims[:8]) * 100.0  # CLIP's logit scale
    p = np.exp(logits - logits.max())
    p /= p.sum()
    textish = float(p[4:8].sum())
    if textish >= 0.6:
        look.append(f"mostly text/UI ({textish:.2f})")
    cl = max(clutter(f) for f in fr)
    if cl >= 0.6:
        look.append(f"crowded ({cl:.2f}): punch in to one subject, TileShot, or drop")
    v = "FAIL" if why else ("LOOK" if look else "PASS")
    return {"file": path, "res": f"{w}x{h}", "dur": round(dur, 2) if dur else None, "blur": round(bl),
            "faces": nf, "face_h": round(max(b for _, b in fc), 2), "textish": round(textish, 2), "clutter": round(cl, 2),
            "fit": round(sims[8], 3) if want else None, "verdict": v, "why": why + look, "_frame": fr[len(fr) // 2]}


def sheet(rows, out, cols=4, tw=480):
    tiles = []
    for i, r in enumerate(rows):
        f = r.get("_frame")
        if f is None:
            continue
        h, w = f.shape[:2]
        t = cv2.resize(f, (tw, int(h * tw / w)))
        t = cv2.copyMakeBorder(t, 0, max(0, 360 - t.shape[0]), 0, 0, cv2.BORDER_CONSTANT)[:360]
        lab = f"#{i + 1} {r['verdict']} {r['res']} f{r['faces']} fit{r['fit'] if r['fit'] is not None else '-'}"
        cv2.rectangle(t, (0, 0), (tw, 26), (0, 0, 0), -1)
        cv2.putText(t, lab, (6, 19), cv2.FONT_HERSHEY_SIMPLEX, 0.55, (0, 255, 255), 1, cv2.LINE_AA)
        tiles.append(t)
    if not tiles:
        return
    while len(tiles) % cols:
        tiles.append(np.zeros_like(tiles[0]))
    grid = np.vstack([np.hstack(tiles[i:i + cols]) for i in range(0, len(tiles), cols)])
    cv2.imencode(".jpg", grid)[1].tofile(out)


def main(a):
    if len(a) < 2:
        print(__doc__)
        return 1
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    skip = {opt("--want"), opt("--sheet"), opt("--json"), opt("--min-short")}
    paths = []
    for p in a[1:]:
        if p.startswith("--") or p in skip:
            continue
        if os.path.isdir(p):
            paths += [os.path.join(p, f) for f in sorted(os.listdir(p)) if os.path.splitext(f)[1].lower() in IMG | VID]
        elif os.path.exists(p):
            paths.append(p)
    det = cv2.FaceDetectorYN.create(YUNET, "", (320, 320), 0.75)
    rows = [gate(p, opt("--want"), "--one-person" in a, int(opt("--min-short", 1080)), det) for p in paths]
    if opt("--want"):
        rows.sort(key=lambda r: (r["verdict"] == "FAIL", -(r.get("fit") or 0)))
    for i, r in enumerate(rows):
        print(f"#{i + 1:<2} {r['verdict']:4} {r.get('res', ''):>10} blur {r.get('blur', '-'):>5} faces {r.get('faces', '-')} "
              f"text {r.get('textish', '-')} clutter {r.get('clutter', '-')} fit {r.get('fit', '-')}  {os.path.basename(r['file'])}  {'; '.join(r['why'])}")
    if opt("--sheet"):
        sheet(rows, opt("--sheet"))
        print(f"sheet → {opt('--sheet')}")
    if opt("--json"):
        json.dump([{k: v for k, v in r.items() if k != "_frame"} for r in rows], open(opt("--json"), "w", encoding="utf-8"), indent=1)
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
