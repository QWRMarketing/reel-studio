"""Machine critic, pass 1: measure a reel so abrupt or wrong moments can be found and compared with references.

Usage (from the engine folder):
  ../.venv/Scripts/python.exe -I tools/critic/analyze.py <video> --name <id>
      [--words words.json] [--storyboard storyboard.json] [--clip] [--out out/critic]

What it measures (all from pixels/audio, no storyboard needed):
  cuts      PySceneDetect-style adaptive content detector on HSV + edges (or the storyboard cut list when given)
  per cut   brightness jump, colour-histogram distance, eye-trace jump (spectral-residual saliency centroid moving
            across the cut), motion continuity (Farneback optical flow before vs after: speed ratio, direction flip)
  per shot  length, motion energy (frozen = no micro-motion), zoom rate (flow divergence), brightness, saturation,
            detail (edge density), CLIP similarity between the frame and the words spoken over it (--clip)
  audio     RMS curve, dead air, sudden rises/drops, click transients, onsets/beats, and how cuts sit on them
  speech    cut distance to the nearest word onset, cuts that land inside a word, VO gaps (--words)
Writes <out>/<name>.json; tools/critic/report.py turns several of these into a ranked report.
"""
import argparse
import json
import math
import os
import subprocess
import sys

import cv2
import numpy as np

W_SMALL = 160  # analysis width (height follows the active picture's aspect)


def active_box(path):
    """Crop away letterbox / pillarbox bars (rows/cols that stay black across sampled frames)."""
    cap = cv2.VideoCapture(path)
    n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)) or 1
    acc = None
    for i in np.linspace(0, n - 1, 24).astype(int):
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(i))
        ok, f = cap.read()
        if not ok:
            continue
        g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY).astype(np.float32)
        acc = g if acc is None else np.maximum(acc, g)
    cap.release()
    rows = np.where(acc.max(axis=1) > 28)[0]
    cols = np.where(acc.max(axis=0) > 28)[0]
    h, w = acc.shape
    y0, y1 = (rows[0], rows[-1] + 1) if len(rows) else (0, h)
    x0, x1 = (cols[0], cols[-1] + 1) if len(cols) else (0, w)
    # Ignore tiny crops (grain, logos in the bar).
    if (y1 - y0) > 0.97 * h:
        y0, y1 = 0, h
    if (x1 - x0) > 0.97 * w:
        x0, x1 = 0, w
    return int(x0), int(y0), int(x1), int(y1)


def saliency_centroid(gray):
    """Spectral-residual saliency (Hou & Zhang 2007) on a small grey frame → normalised (x, y) centroid."""
    g = cv2.resize(gray, (64, max(8, int(64 * gray.shape[0] / gray.shape[1])))).astype(np.float32) + 1
    f = np.fft.fft2(g)
    log_amp = np.log(np.abs(f) + 1e-9)
    phase = np.angle(f)
    resid = log_amp - cv2.blur(log_amp, (3, 3))
    sal = np.abs(np.fft.ifft2(np.exp(resid + 1j * phase))) ** 2
    sal = cv2.GaussianBlur(sal, (0, 0), 2.5)
    sal = sal / (sal.sum() + 1e-9)
    ys, xs = np.mgrid[0 : sal.shape[0], 0 : sal.shape[1]]
    return float((sal * xs).sum() / sal.shape[1]), float((sal * ys).sum() / sal.shape[0])


def frames_pass(path, box):
    x0, y0, x1, y1 = box
    cap = cv2.VideoCapture(path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 25
    aw = x1 - x0
    ah = y1 - y0
    H_SMALL = max(32, int(round(W_SMALL * ah / aw / 2) * 2))
    feats = []
    prev_small = None
    prev_hsv = None
    prev_edges = None
    prev_gray_flow = None
    idx = 0
    while True:
        ok, f = cap.read()
        if not ok:
            break
        f = f[y0:y1, x0:x1]
        small = cv2.resize(f, (W_SMALL, H_SMALL), interpolation=cv2.INTER_AREA)
        hsv = cv2.cvtColor(small, cv2.COLOR_BGR2HSV).astype(np.float32)
        gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY)
        edges = cv2.Canny(gray, 80, 160).astype(np.float32) / 255
        hist = cv2.calcHist([small], [0, 1, 2], None, [8, 8, 8], [0, 256, 0, 256, 0, 256]).flatten()
        hist /= hist.sum() + 1e-9
        flow_g = cv2.resize(gray, (W_SMALL // 2, H_SMALL // 2))
        ycc = cv2.cvtColor(small, cv2.COLOR_BGR2YCrCb).astype(np.float32)
        rec = {
            "luma": float(gray.mean()),
            # Chroma magnitude, comparable to ffmpeg signalstats SATAVG (HSV S is unstable on dark frames).
            "sat": float(np.hypot(ycc[..., 1] - 128, ycc[..., 2] - 128).mean()),
            "edge": float(edges.mean()),
            "sal": saliency_centroid(gray),
        }
        if prev_small is not None:
            # Content score like PySceneDetect's ContentDetector: mean |Δ| over H, S, V and edges (0–255 scale).
            dh = np.abs(hsv[..., 0] - prev_hsv[..., 0])
            dh = np.minimum(dh, 180 - dh) * (255 / 90)
            ds = np.abs(hsv[..., 1] - prev_hsv[..., 1])
            dv = np.abs(hsv[..., 2] - prev_hsv[..., 2])
            de = np.abs(edges - prev_edges) * 255
            rec["content"] = float((dh.mean() + ds.mean() + dv.mean() + de.mean()) / 4)
            rec["hist"] = float(cv2.compareHist(hist.astype(np.float32), prev_hist.astype(np.float32), cv2.HISTCMP_BHATTACHARYYA))
            fl = cv2.calcOpticalFlowFarneback(prev_gray_flow, flow_g, None, 0.5, 2, 9, 2, 5, 1.1, 0)
            mag = np.linalg.norm(fl, axis=2)
            hh, ww = flow_g.shape
            ys, xs = np.mgrid[0:hh, 0:ww]
            rx, ry = (xs - ww / 2) / (ww / 2), (ys - hh / 2) / (hh / 2)
            # Divergence proxy: mean radial component of the flow → + zooming in, − zooming out (px/frame at half-res).
            rec["flow"] = float(np.median(mag))
            rec["flow_dx"] = float(fl[..., 0].mean())
            rec["flow_dy"] = float(fl[..., 1].mean())
            rec["div"] = float((fl[..., 0] * rx + fl[..., 1] * ry).mean())
        else:
            rec.update(content=0.0, hist=0.0, flow=0.0, flow_dx=0.0, flow_dy=0.0, div=0.0)
        feats.append(rec)
        prev_small, prev_hsv, prev_edges, prev_hist, prev_gray_flow = small, hsv, edges, hist, flow_g
        idx += 1
    cap.release()
    return fps, feats, (W_SMALL, H_SMALL)


def detect_cuts(feats, fps, threshold=3.0, min_score=9.0, min_len=2):
    """Adaptive detector: a frame is a cut when its content score is ≥ `threshold`× the rolling average of its
    neighbours (±4 frames, excluding itself) and above `min_score`."""
    c = np.array([f["content"] for f in feats])
    cuts = []
    last = -min_len
    for i in range(1, len(c)):
        lo, hi = max(1, i - 4), min(len(c), i + 5)
        nb = np.concatenate([c[lo:i], c[i + 1 : hi]])
        avg = nb.mean() if len(nb) else 0
        if c[i] >= min_score and c[i] >= threshold * (avg + 1.0) and i - last >= min_len:
            cuts.append(i)
            last = i
    return cuts


def audio_pass(path, sr=22050):
    import librosa

    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vn", "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True).stdout
    y = np.frombuffer(raw, dtype=np.float32)
    if len(y) < sr:
        return None, None
    hop = 512
    rms = librosa.feature.rms(y=y, frame_length=2048, hop_length=hop)[0]
    rms_db = 20 * np.log10(rms + 1e-6)
    t_rms = librosa.frames_to_time(np.arange(len(rms)), sr=sr, hop_length=hop)
    onset_env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
    onsets = librosa.onset.onset_detect(onset_envelope=onset_env, sr=sr, hop_length=hop, units="time", backtrack=False)
    tempo, beats = librosa.beat.beat_track(onset_envelope=onset_env, sr=sr, hop_length=hop, units="time")
    # Click transients: 2 ms high-passed energy spikes far above their local level (edit pops, hard audio cuts).
    hp = np.diff(y, prepend=y[0])
    blk = int(sr * 0.002)
    e = np.array([np.mean(hp[i : i + blk] ** 2) for i in range(0, len(hp) - blk, blk)])
    loc = np.convolve(e, np.ones(250) / 250, mode="same") + 1e-9
    clicks = [i * blk / sr for i in np.where((e / loc > 40) & (e > 1e-5))[0]]
    merged = []
    for t in clicks:
        if not merged or t - merged[-1] > 0.05:
            merged.append(t)
    # Dead air: ≥ 0.25 s below −45 dBFS RMS; sudden level changes over 100 ms.
    dead = []
    quiet = rms_db < -45
    i = 0
    while i < len(quiet):
        if quiet[i]:
            j = i
            while j < len(quiet) and quiet[j]:
                j += 1
            if t_rms[min(j, len(t_rms) - 1)] - t_rms[i] >= 0.25:
                dead.append([float(t_rms[i]), float(t_rms[min(j, len(t_rms) - 1)])])
            i = j
        else:
            i += 1
    step = max(1, int(0.1 * sr / hop))
    jumps = []
    smooth = np.convolve(rms_db, np.ones(3) / 3, mode="same")
    for k in range(step, len(smooth)):
        d = smooth[k] - smooth[k - step]
        if abs(d) >= 12 and smooth[max(k, k - step)] > -50:
            if not jumps or t_rms[k] - jumps[-1][0] > 0.3:
                jumps.append([float(t_rms[k]), float(d)])
    dur = len(y) / sr
    return {
        "duration": dur,
        "rms_db_p50": float(np.median(rms_db)),
        "rms_db_p10": float(np.percentile(rms_db, 10)),
        "rms_curve": [[round(float(t), 2), round(float(v), 1)] for t, v in zip(t_rms[::4], rms_db[::4])],
        "onsets": [round(float(t), 3) for t in onsets],
        "beats": [round(float(t), 3) for t in beats],
        "tempo": float(np.atleast_1d(tempo)[0]),
        "clicks": [round(t, 3) for t in merged],
        "dead_air": dead,
        "level_jumps": jumps,
    }, y


def load_words(path):
    if not path or not os.path.exists(path):
        return None
    d = json.load(open(path, encoding="utf-8"))
    if isinstance(d, list):  # our words.json: [{text, start, end}]
        return [{"text": w["text"], "start": float(w["start"]), "end": float(w["end"])} for w in d]
    words = []  # whisper.cpp JSON (one entry per token/word)
    for t in d.get("transcription", []):
        txt = t.get("text", "").strip()
        if not txt or txt.startswith("["):
            continue
        a, b = t["offsets"]["from"] / 1000, t["offsets"]["to"] / 1000
        if words and not t.get("text", " ").startswith(" ") and a - words[-1]["end"] < 0.02:
            words[-1]["text"] += txt
            words[-1]["end"] = b
        else:
            words.append({"text": txt, "start": a, "end": b})
    return words


def clip_scores(path, box, shots, words, fps):
    import torch
    from transformers import CLIPModel, CLIPProcessor

    dev = "cuda" if torch.cuda.is_available() else "cpu"
    model = CLIPModel.from_pretrained("openai/clip-vit-base-patch32").to(dev).eval()
    proc = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")
    cap = cv2.VideoCapture(path)
    x0, y0, x1, y1 = box
    imgs, texts, keep = [], [], []
    for k, s in enumerate(shots):
        a, b = s["start"], s["end"]
        spoken = [w["text"] for w in words if w["end"] > a - 0.15 and w["start"] < b + 0.15]
        if not spoken:
            continue
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(((a + b) / 2) * fps))
        ok, f = cap.read()
        if not ok:
            continue
        imgs.append(cv2.cvtColor(f[y0:y1, x0:x1], cv2.COLOR_BGR2RGB))
        texts.append(" ".join(spoken)[:200])
        keep.append(k)
    cap.release()
    out = {}
    with torch.no_grad():
        for i in range(0, len(imgs), 32):
            inp = proc(text=texts[i : i + 32], images=imgs[i : i + 32], return_tensors="pt", padding=True, truncation=True).to(dev)
            ie = model.get_image_features(pixel_values=inp["pixel_values"])
            te = model.get_text_features(input_ids=inp["input_ids"], attention_mask=inp["attention_mask"])
            ie = ie / ie.norm(dim=-1, keepdim=True)
            te = te / te.norm(dim=-1, keepdim=True)
            sims = (ie * te).sum(-1).cpu().numpy()
            for j, sv in enumerate(sims):
                out[keep[i + j]] = (float(sv), texts[i + j])
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--name", required=True)
    ap.add_argument("--words")
    ap.add_argument("--storyboard")
    ap.add_argument("--clip", action="store_true")
    ap.add_argument("--out", default="out/critic")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)

    box = active_box(a.video)
    fps, feats, size = frames_pass(a.video, box)
    n = len(feats)
    sb = json.load(open(a.storyboard, encoding="utf-8")) if a.storyboard else None
    detected = detect_cuts(feats, fps)
    if sb:
        # Every visual change the storyboard makes: shot starts plus the sub-cuts inside bursts.
        ts = set()
        for s in sb["shots"]:
            if s["start"] > 0.01:
                ts.add(s["start"])
            if s.get("kind") == "burst":
                k = len(s["items"])
                ts.update(s["start"] + i * (s["end"] - s["start"]) / k for i in range(1, k))
        cuts = sorted({int(round(t * fps)) for t in ts})
    else:
        cuts = detected
    bounds = [0] + cuts + [n]
    shots = []
    for k in range(len(bounds) - 1):
        f0, f1 = bounds[k], bounds[k + 1]
        if f1 - f0 < 1:
            continue
        inner = feats[f0 + 1 : f1] if f1 - f0 > 2 else feats[f0:f1]
        div = np.array([q["div"] for q in inner]) if inner else np.zeros(1)
        shots.append({
            "start": f0 / fps, "end": f1 / fps, "len": (f1 - f0) / fps,
            "motion": float(np.mean([q["flow"] for q in inner])) if inner else 0.0,
            "zoom_rate": float(div.mean()),
            "luma": float(np.mean([q["luma"] for q in feats[f0:f1]])),
            "sat": float(np.mean([q["sat"] for q in feats[f0:f1]])),
            "edge": float(np.mean([q["edge"] for q in feats[f0:f1]])),
        })

    def window(i0, i1):
        i0, i1 = max(0, i0), min(n, i1)
        return feats[i0:i1]

    cut_recs = []
    for c in cuts:
        if c < 2 or c > n - 3:
            continue
        pre = window(c - 6, c - 1)
        post = window(c + 1, c + 6)
        a_ = feats[c - 2]
        b_ = feats[min(n - 1, c + 1)]
        sp = np.mean([q["flow"] for q in pre]) if pre else 0
        so = np.mean([q["flow"] for q in post]) if post else 0
        vp = np.array([np.mean([q["flow_dx"] for q in pre]), np.mean([q["flow_dy"] for q in pre])]) if pre else np.zeros(2)
        vo = np.array([np.mean([q["flow_dx"] for q in post]), np.mean([q["flow_dy"] for q in post])]) if post else np.zeros(2)
        cos = float(vp @ vo / (np.linalg.norm(vp) * np.linalg.norm(vo) + 1e-6)) if np.linalg.norm(vp) > 0.15 and np.linalg.norm(vo) > 0.15 else None
        ex = math.dist(a_["sal"], b_["sal"])
        cut_recs.append({
            "t": c / fps,
            "d_luma": float(b_["luma"] - a_["luma"]),
            "hist": float(feats[c]["hist"]),
            "content": float(feats[c]["content"]),
            "eye_jump": float(ex),
            "speed_pre": float(sp), "speed_post": float(so),
            "speed_ratio": float((so + 0.05) / (sp + 0.05)),
            "dir_cos": cos,
            "flash": bool(b_["luma"] > 215 or b_["luma"] < 12),
        })

    audio, y = audio_pass(a.video)
    words = load_words(a.words)
    speech = None
    if audio:
        onsets = np.array(audio["onsets"]) if audio["onsets"] else np.array([1e9])
        beats = np.array(audio["beats"]) if audio["beats"] else np.array([1e9])
        for r in cut_recs:
            r["to_onset"] = float(np.min(np.abs(onsets - r["t"])))
            r["to_beat"] = float(np.min(np.abs(beats - r["t"])))
            r["click_near"] = any(abs(c - r["t"]) < 0.06 for c in audio["clicks"])
    if words:
        ws = np.array([w["start"] for w in words])
        for r in cut_recs:
            r["to_word"] = float(np.min(np.abs(ws - r["t"])))
            inside = [w for w in words if w["start"] + 0.08 < r["t"] < w["end"] - 0.08]
            r["mid_word"] = inside[0]["text"] if inside else None
        gaps = [words[i + 1]["start"] - words[i]["end"] for i in range(len(words) - 1)]
        span = words[-1]["end"] - words[0]["start"]
        speech = {"n": len(words), "wps": len(words) / max(1, span), "gap_max": max(gaps) if gaps else 0,
                  "gaps_over_0_5": int(sum(g > 0.5 for g in gaps))}
        # Bed-under-voice estimate without stems: energy inside words (voice + bed) vs inside word gaps of 80–600 ms
        # (bed + SFX only, trimmed 20 ms each side). bed_db ≈ 10·log10(E_gap / (E_word − E_gap)).
        if y is not None:
            sr = 22050
            e = lambda a, b: float(np.mean(y[int(a * sr) : int(b * sr)] ** 2)) if b > a else None
            ew = [e(w["start"], w["end"]) for w in words if w["end"] - w["start"] > 0.08]
            eg = [e(words[i]["end"] + 0.02, words[i + 1]["start"] - 0.02) for i in range(len(words) - 1) if 0.08 <= gaps[i] <= 0.6]
            ew = [v for v in ew if v]
            eg = [v for v in eg if v]
            if ew and len(eg) >= 8:
                Ew, Eg = np.median(ew), np.median(eg)
                speech["bed_under_voice_db"] = float(10 * np.log10(max(Ew - Eg, 1e-12) / max(Eg, 1e-12)))
                speech["gap_level_db"] = float(10 * np.log10(Eg + 1e-12))
                speech["n_gaps"] = len(eg)
    if a.clip and words:
        cs = clip_scores(a.video, box, shots, words, fps)
        for k, (sv, txt) in cs.items():
            shots[k]["clip"] = sv
            shots[k]["said"] = txt

    rec = {"name": a.name, "video": a.video, "fps": fps, "frames": n, "duration": n / fps, "box": box, "analysis_size": size,
           "cut_source": "storyboard" if sb else "detected", "detected_cuts": [c / fps for c in detected],
           "cuts": cut_recs, "shots": shots, "audio": {k: v for k, v in (audio or {}).items()}, "speech": speech,
           "luma_curve": [round(f["luma"], 1) for f in feats[:: max(1, int(fps // 5))]]}
    with open(os.path.join(a.out, f"{a.name}.json"), "w", encoding="utf-8") as f:
        json.dump(rec, f)
    lens = [s["len"] for s in shots]
    print(f"{a.name}: {n / fps:.1f}s, {len(cuts)} cuts ({rec['cut_source']}; detector found {len(detected)}), median shot {np.median(lens):.2f}s, "
          f"clicks {len(audio['clicks']) if audio else '-'}, dead air {len(audio['dead_air']) if audio else '-'}")


if __name__ == "__main__":
    main()
