"""House baseline for a reference style: the p10 / median / p90 of every critic metric across measured reels.

Usage (from the engine folder, after analyze.py has measured each reference reel into <refs-dir>):
  ../.venv/Scripts/python.exe -I tools/critic/baseline.py <refs-dir> [--refs id id ...] [--title "..."]

Prints the per-reel table and writes <refs-dir>/BASELINE.md. report.py --style <id> compares a draft with it.
"""
import argparse
import math
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from report import LABELS, load, summary  # noqa: E402

sys.stdout.reconfigure(encoding="utf-8")
ap = argparse.ArgumentParser()
ap.add_argument("refs_dir")
ap.add_argument("--refs", nargs="*")
ap.add_argument("--title", default="House baseline (machine-measured)")
a = ap.parse_args()
ids = a.refs or sorted(f[:-5] for f in os.listdir(a.refs_dir) if f.endswith(".json") and not f.endswith("_events.json"))
S = {i: summary(load(i, a.refs_dir)) for i in ids}

md = [f"# {a.title}", "", f"{len(ids)} reels measured by `engine/tools/critic/analyze.py` (WhisperX words, CLIP): {', '.join(ids)}.", ""]
md += ["| metric | p10 | median | p90 |", "|---|---|---|---|"]
for k, (lab, fmt) in LABELS.items():
    vals = [s[k] for s in S.values() if k in s and not math.isnan(s[k])]
    if vals:
        md.append(f"| {lab} | {fmt.format(np.percentile(vals, 10))} | {fmt.format(np.median(vals))} | {fmt.format(np.percentile(vals, 90))} |")
md += ["", "## Per reel", "", "| metric | " + " | ".join(ids) + " |", "|---|" + "---|" * len(ids)]
for k, (lab, fmt) in LABELS.items():
    if any(k in s for s in S.values()):
        md.append(f"| {lab} | " + " | ".join(fmt.format(S[i][k]) if k in S[i] and not math.isnan(S[i][k]) else "—" for i in ids) + " |")
open(os.path.join(a.refs_dir, "BASELINE.md"), "w", encoding="utf-8").write("\n".join(md) + "\n")
print("\n".join(md))
