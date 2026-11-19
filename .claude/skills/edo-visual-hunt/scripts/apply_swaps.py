"""Point stand-in shots at the real clips once they land (0 Kino calls; import + rebuild afterwards).

  python -I apply_swaps.py <reel_dir> [--dry]

A shot planned before its footage arrived carries "swap": "M#" (and "swapIn": seconds, "swapNote") in
04-visuals/shotlist.json while a stand-in fills it. When 04-visuals/approved/stock_M#.mp4 exists (H.264, 30 fps), this
sets asset.path to it, asset.in to swapIn (clamped so the shot never runs past the clip's end; later uses of the same
clip get later in-points, so no two shots repeat frames), drops the stand-in's crop, and keeps the stand-in under
"standIn" so the swap can be undone. Missing files are listed and left alone. Then:
  python -I edo-first-cut/scripts/import_media.py <reel> --project <id>     (1 Kino call, new files only)
  node edo-first-cut/scripts/build_kino.mjs <reel>                          (0 calls)
"""
import json
import os
import subprocess
import sys


def dur(p):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p],
                         capture_output=True, text=True).stdout.strip()
    return float(out or 0)


def main(a):
    if len(a) < 2:
        print(__doc__)
        return 1
    reel = os.path.abspath(a[1])
    sl = os.path.join(reel, "04-visuals", "shotlist.json")
    shots = json.load(open(sl, encoding="utf-8"))
    durs, done, missing = {}, [], {}
    for s in shots:
        m = s.get("swap")
        if not m:
            continue
        rel = f"approved/stock_{m}.mp4"
        f = os.path.join(reel, "04-visuals", rel)
        if not os.path.exists(f):
            missing.setdefault(m, []).append(s["shot"])
            continue
        if (s.get("asset") or {}).get("path") == rel:
            continue  # already swapped
        if m not in durs:
            durs[m] = dur(f)
        length = s["t1"] - s["t0"]
        tin = max(0.0, min(float(s.get("swapIn", 0.5)), durs[m] - length - 0.05))
        s["standIn"] = s.get("asset")
        s["asset"] = {"path": rel, "in": round(tin, 2)}
        if s.get("swapCrop"):  # a crop meant for the real clip (the stand-in's crop is dropped: different framing)
            s["asset"]["crop"] = s["swapCrop"]
        s["status"] = "approved"
        done.append(f"{s['shot']}→{m}@{tin:.1f}")
    if "--dry" not in a:
        json.dump(shots, open(sl, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print(f"swapped {len(done)}: {' '.join(done)}")
    if missing:
        print("still on stand-ins (no file yet): " + "; ".join(f"{m}: {' '.join(v)}" for m, v in sorted(missing.items())))
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
