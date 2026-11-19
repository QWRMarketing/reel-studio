"""Turn timed beats into an edo-paced shot list: how many shots, where each cut falls, what each shot must show.

  python -I plan_shots.py <reel_dir> [--mode case|investigation] [--seed N] [--force]

Reads  02-script/SCRIPT.md (mode line), 03-voice/beats-timed.json, 03-voice/words.json
Writes 04-visuals/shotlist.json (keeps every shot's asset/status when re-run on the same beats unless --force)

Rhythm rules (style-bible.md §3, measured):
  case file      median shot ~0.57 s, 80–91 % under 1 s, 75–97 cuts/min, CV 0.6–1.0
  investigation  median shot ~0.8 s, 60–67 % under 1 s, 47–70 cuts/min, longer holds on receipts/UI
  slate (pivot) = one shot for the line · receipt/ui = 0.8–2.4 s re-crops of the same page · type = ≥1.2 s plate
  lists of names = one flash shot per name on its onset · CTA = one shot held to the end
  cuts land near word onsets (≈ 0.03–0.10 s before), never mid-syllable when a word boundary is within 0.15 s
The cut times here are the edit: edo-first-cut uses them as is and only adjusts after review.
"""
import json
import math
import os
import random
import re
import statistics as st
import sys

MODES = {"case": {"median": 0.57, "sigma": 0.55, "lo": 0.27, "hi": 1.9},
         "investigation": {"median": 0.8, "sigma": 0.6, "lo": 0.33, "hi": 2.6}}
FR = 1 / 30


def mode_of(reel):
    try:
        for line in open(os.path.join(reel, "02-script", "SCRIPT.md"), encoding="utf-8"):
            m = re.match(r"^mode\s*:\s*(\w+)", line.strip(), re.I)
            if m:
                return "investigation" if m.group(1).lower().startswith("inv") else "case"
    except OSError:
        pass
    return "case"


def snap(t, onsets, lo, hi):
    """Move a cut to just before the nearest word onset within 0.15 s, staying inside (lo, hi)."""
    near = min(onsets, key=lambda o: abs(o - t)) if onsets else t
    if abs(near - t) <= 0.15:
        t = near - random.uniform(0.03, 0.10)
    return min(max(t, lo), hi)


def list_names(text):
    """Names in a run like 'Then came Yelp, Palantir, Yammer, and Affirm.' → ['Yelp', 'Palantir', 'Yammer', 'Affirm']."""
    parts = [p.strip(" .") for p in re.split(r",\s*(?:and\s+)?|\s+and\s+", text)]
    names = [p.split()[-1] for p in parts if p and p.split()[-1][:1].isupper()]
    return names if len(names) >= 3 else []


def main(a):
    if len(a) < 2:
        print(__doc__)
        return 1
    reel = a[1]
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    mode = opt("--mode") or mode_of(reel)
    P = MODES[mode]
    random.seed(int(opt("--seed", 7)))
    beats = json.load(open(os.path.join(reel, "03-voice", "beats-timed.json"), encoding="utf-8"))
    words = json.load(open(os.path.join(reel, "03-voice", "words.json"), encoding="utf-8"))
    onsets = [w["s"] for w in words]
    end_all = words[-1]["e"] + 0.9  # the CTA holds ~0.9 s past the last word, no end card

    def plan(scale):
        random.seed(int(opt("--seed", 7)))
        return build(beats, words, onsets, end_all, mode, P, scale)

    # self-calibrate: snapping to words and absorbing beat remainders lengthen shots, so search the rhythm scale whose
    # median free-cut shot lands on the measured target
    best = None
    for k in range(30):
        scale = 0.45 + k * 0.03
        shots = plan(scale)
        body = [x["t1"] - x["t0"] for x in shots if x["kind"] != "slate"][:-1] or [1]  # all but slate and the CTA
        err = abs(st.median(body) - P["median"])
        if best is None or err < best[0]:
            best = (err, scale, shots)
    _, scale, shots = best
    print(f"rhythm scale {scale:.2f}")
    for i, s in enumerate(shots):
        s["shot"] = f"S{i + 1:03d}"
    return write(reel, shots, end_all, mode, a)


def build(beats, words, onsets, end_all, mode, P, scale):
    # beat boundaries: each beat's picture starts a hair before its first word (the first starts at 0)
    starts = [0.0] + [max(0.0, b["start"] - random.uniform(0.03, 0.08)) for b in beats[1:]]
    ends = starts[1:] + [end_all]
    shots = []
    for b, s0, e0 in zip(beats, starts, ends):
        vm = (b.get("visual") or {}).get("mode") or ("slate" if b["beat"] == "pivot" else "literal")
        tk = (b.get("type") or {}).get("kind", "none")
        d = e0 - s0
        cuts = [s0]
        w0, w1 = b.get("words", [0, 0])
        beat_onsets = [w["s"] for w in words[w0:w1 + 1]]
        if b["beat"] == "cta" or vm == "slate":
            pass  # one shot
        elif list_names(b["text"]):
            names = list_names(b["text"])
            for w in words[w0:w1 + 1]:
                if re.sub(r"[^\w]", "", w["w"]) in names and w["s"] - cuts[-1] >= 0.22:
                    cuts.append(w["s"] - 0.04)
        else:
            t = s0
            first = True
            while True:
                if vm in ("receipt", "ui"):
                    # edo re-crops one document several times (page → key phrase → next phrase): 0.8–2.4 s each
                    L = random.uniform(0.8, 2.4 if mode == "investigation" else 1.8) * min(1.0, scale)
                elif first and tk in ("money", "count", "title", "year", "strike", "logo"):
                    L = random.uniform(1.2, 2.0)
                else:
                    L = min(P["hi"], max(P["lo"] * scale, random.lognormvariate(math.log(P["median"] * scale), P["sigma"])))
                first = False
                t = snap(t + L, beat_onsets, t + 0.23, e0)
                if e0 - t < max(0.22, P["lo"] * 0.6):
                    break
                cuts.append(t)
        cuts.append(e0)
        for i in range(len(cuts) - 1):
            t0, t1 = cuts[i], cuts[i + 1]
            spoken = " ".join(w["w"] for w in words if t0 <= w["s"] < t1)
            shots.append({"beat": b["id"], "t0": round(t0, 3), "t1": round(t1, 3), "kind": vm,
                          "type": tk if i == 0 else "none", "spoken": spoken,
                          "want": (b.get("visual") or {}).get("want", "") if i == 0 else "",
                          "query": [], "asset": None, "status": "wanted"})
    return shots


def write(reel, shots, end_all, mode, a):
    out_path = os.path.join(reel, "04-visuals", "shotlist.json")
    if os.path.exists(out_path) and "--force" not in a:
        old = json.load(open(out_path, encoding="utf-8"))
        same = [o for o in old if o.get("asset")]
        if same:
            print(f"{len(same)} shots already have assets; re-run with --force to replace the plan, or edit shotlist.json by hand")
            return 2
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    json.dump([{k: s[k] for k in ("shot", "beat", "t0", "t1", "kind", "type", "spoken", "want", "query", "asset", "status")}
               for s in shots], open(out_path, "w", encoding="utf-8"), indent=1, ensure_ascii=False)

    L = [s["t1"] - s["t0"] for s in shots]
    mean = sum(L) / len(L)
    cv = (sum((x - mean) ** 2 for x in L) / len(L)) ** 0.5 / mean
    print(f"{mode}: {len(L)} shots over {end_all:.1f} s · cuts/min {(len(L) - 1) / (end_all / 60):.0f} · median {st.median(L):.2f} s · "
          f"under 1 s {sum(x < 1 for x in L) / len(L):.0%} · CV {cv:.2f} · longest {max(L):.1f} s")
    kinds = {}
    for s in shots:
        kinds[s["kind"]] = kinds.get(s["kind"], 0) + 1
    print("by kind:", kinds)
    print(f"wrote {out_path}")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
