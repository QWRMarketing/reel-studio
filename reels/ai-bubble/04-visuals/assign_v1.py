"""Shot assignment v1 for "The memory makers" (written by the Kino track, 2026-11-06).

  python -I assign_v1.py <reel_dir>

Rebuilds 04-visuals/shotlist.json from the plan below (cuts on word onsets, 80 ms lead), writes 07-captions/type-events
(final, after phrases.py) and moves subtitles to 82 % wherever big type is on screen. The old plan_shots list is kept as
shotlist.plan_shots.json. Shots with "swap": "M#" use a stand-in now; apply_swaps.py points them at stock_M#.mp4.
"""
import json
import os
import shutil
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")
reel = os.path.abspath(sys.argv[1])
PY = sys.executable
SK = os.path.join(reel, "..", "..", ".claude", "skills")
LEAD = 0.08
DUR = {"L1": 14.6, "L2": 26.6, "L3": 19.87, "L4": 21.37, "L5": 14.63, "L6": 10.8, "L7": 15.4, "L8": 21.53, "L9": 7.87,
       "L10": 9.13, "C01": 2.87, "C02": 3.37, "C03": 2.8}
PATH = {f"L{i}": f"approved/stock_L{i}.mp4" for i in range(1, 11)}
PATH.update({"C01": "05-receipts/clips/C01_wolf_office_erupts.mp4", "C02": "05-receipts/clips/C02_goodfellas_witness_stand.mp4",
             "C03": "05-receipts/clips/C03_bloomberg_circuit_breaker.mp4"})
LIC = {"C01": "fair-use commentary (The Wolf of Wall Street, 2013), muted", "C02": "fair-use commentary (Goodfellas, 1990), muted",
       "C03": "editorial, credit Bloomberg Television (6 Nov 2026)"}

# Lift-out pages: sentence = exact page wording (a substring where the captured one is long); phrase = the marker.
PAGE = {
    "R01a": ("R01", "Samsung Agrees to Plead Guilty and to Pay $300 Million Criminal Fine for Role in Price Fixing Conspiracy", "Plead Guilty"),
    "R01b": ("R01", "Samsung Agrees to Plead Guilty and to Pay $300 Million Criminal Fine for Role in Price Fixing Conspiracy", "$300 Million"),
    "R02": ("R02", "Il Ung Kim, a Korean executive, has agreed to serve 14 months in a United States prison", "14 months"),
    "R03": ("R03", None, "managing its product mix"),
    "R04": ("R04", "exit the Crucial consumer business in order to improve supply and support for our larger, strategic customers", "larger, strategic customers"),
    "R05": ("R05", "Samsung, SK hynix, and Micron sued over alleged DRAM price fixing amid record memory costs — lawsuit claims coordinated HBM shift was cover to curtail DDR3 and DDR4 production", "HBM shift was cover to curtail DDR3 and DDR4 production"),
    "R06": ("R06", None, None),
    "R07": ("R07", "Apple is hiking the prices of MacBooks and iPads due to the memory chip shortage", "memory chip shortage"),
    "R08": ("R08", None, "cheap smartphone"),
    "R09": ("R09", "32GB of DDR5 6000 RAM now costs $450 — AI-induced shortage reaches worst milestone yet", "$450"),
    "R10": ("R10", "83.3338 trillion won in operating profit (with an operating margin of 80%)", "operating margin of 80%"),
    "R11": ("R11", "Micron Technology dropped 17.46 percent", "Micron Technology dropped 17.46 percent"),
}

# (t0 = onset of the first word, src, kind, in, extras). t1 = next t0. Last shot ends at END.
END = 97.08
P = [
    # B01 hook
    (0.00, "L7", "literal", 4.0, {"swapIn": 0.5, "swap": "M2", "note": "phone being bought"}),
    (0.71, "R08", "receipt", 0, {}),
    (2.23, "L2", "stock", 2.0, {}),
    # B02
    (3.03, "L9", "metaphor-film", 1.0, {"swapIn": 2.2, "swap": "M11", "note": "secret handshake"}),
    (3.67, "R01a", "receipt", 0, {}),
    # B03 reveal: wordmarks over the fabs, then 87 %
    (6.54, "L4", "stock", 13.5, {}),
    (6.78, "L1", "stock", 2.0, {}),
    (7.68, "L2", "stock", 9.0, {}),
    (8.82, "L3", "stock", 6.0, {}),
    (9.98, "L5", "stock", 3.0, {}),
    (11.44, "L4", "stock", 9.5, {}),
    # B04 opinion
    (12.52, "L6", "stock", 1.0, {"swapIn": 0.5, "swap": "M1", "note": "RAM module"}),
    (13.14, "L6", "stock", 4.0, {"swapIn": 2.0, "swap": "M1", "crop": {"cx": 1100, "cy": 600, "z": 1.35}}),
    (13.68, "C01", "metaphor-film", 0.2, {}),
    (14.78, "C01", "metaphor-film", 1.3, {"swapIn": 3.8, "swap": "M3", "note": "money counter (or keep the Wolf cheer)"}),
    # B05 framework
    (15.56, "L8", "archival", 2.0, {}),
    (16.26, "L8", "archival", 9.0, {"crop": {"cx": 800, "cy": 560, "z": 1.3}}),
    (17.07, "L9", "archival", 0.5, {}),
    # B06 story 1999
    (17.89, "L8", "archival", 14.0, {"swapIn": 0.5, "swap": "M4", "note": "90s office PCs"}),
    (19.19, "L9", "archival", 3.0, {"swapIn": 3.6, "swap": "M11", "note": "handshake / quiet deal"}),
    (20.55, "L7", "stock", 3.5, {}),
    (21.63, "L8", "archival", 17.0, {"swapIn": 2.6, "swap": "M4"}),
    (22.25, "L6", "archival", 6.0, {"swapIn": 4.2, "swap": "M4"}),
    (22.83, "L3", "archival", 14.0, {"swapIn": 6.0, "swap": "M4"}),
    # B07 evidence: $300M (page), $185M (count), 14 months (page), prison
    (23.57, "R01b", "receipt", 0, {}),
    (26.09, "L6", "stock", 8.0, {"swapIn": 6.4, "swap": "M3"}),
    (27.23, "L5", "stock", 9.0, {"swapIn": 13.8, "swap": "M3"}),
    (28.69, "R02", "receipt", 0, {}),
    (31.11, "L9", "archival", 6.0, {"swapIn": 1.2, "swap": "M5", "note": "prison corridor"}),
    # B08 Micron went to the government first
    (31.71, "L3", "stock", 2.0, {}),
    (32.31, "L4", "stock", 16.0, {}),
    (33.07, "C02", "metaphor-film", 0.0, {"capLow": True}),
    # B09 pivot
    (35.05, None, "slate", 0, {}),
    (36.49, "L8", "metaphor-film", 19.0, {"swapIn": 0.5, "swap": "M12", "note": "old telephone nobody picks up"}),
    # B10 HBM
    (37.47, "L6", "stock", 2.0, {"swapIn": 1.0, "swap": "M6", "note": "AI GPU board / HBM"}),
    (38.76, "L7", "stock", 1.0, {"swapIn": 5.0, "swap": "M6"}),
    (39.30, "L5", "stock", 6.0, {}),
    (40.64, "L3", "stock", 9.0, {}),
    (41.62, "L2", "stock", 14.0, {}),
    (42.22, "L1", "stock", 4.0, {"crop": {"cx": 1000, "cy": 520, "z": 1.3}}),
    # B11 factories went to AI → Samsung page
    (43.32, "L2", "stock", 20.0, {}),
    (44.00, "L1", "stock", 9.0, {"swapIn": 1.0, "swap": "M7", "note": "data-center racks"}),
    (44.88, "R03", "receipt", 0, {}),
    # B12 Crucial
    (47.98, "L7", "stock", 6.0, {"swapIn": 3.0, "swap": "M1"}),
    (49.68, "L6", "stock", 2.0, {"note": "Crucial's brand: dark board (keeps the store couple to fewer shots)"}),
    (50.28, "L7", "literal", 12.5, {"swapIn": 5.5, "swap": "M2"}),
    (51.20, "R04", "receipt", 0, {}),
    # B13 That's not you
    (54.63, "L7", "literal", 12.0, {"swapIn": 1.6, "swap": "M2", "swapCrop": {"cx": 1150, "cy": 520, "z": 1.7}, "note": "M8 not sourced: tight on the shopper's face (one person)"}),
    # B14 price almost doubled
    (55.49, "L6", "stock", 3.0, {"swapIn": 4.6, "swap": "M1", "crop": {"cx": 700, "cy": 500, "z": 1.3}}),
    (56.89, "L4", "stock", 11.0, {}),
    (57.97, "L1", "stock", 6.0, {}),
    (58.85, "L5", "stock", 12.0, {}),
    # B15 Mac, Switch, phone
    (59.83, "R07", "receipt", 0, {}),
    (62.03, "L7", "literal", 9.0, {"swapIn": 8.0, "swap": "M2", "swapCrop": {"cx": 1220, "cy": 720, "z": 1.6}, "note": "tight on the phone in her hands"}),
    (62.83, "L8", "literal", 4.0, {"swapIn": 9.5, "swap": "M2", "note": "M8 not sourced"}),
    # B16 80 cents
    (64.09, "R10", "receipt", 0, {}),
    (66.52, "L5", "stock", 9.0, {"swapIn": 9.0, "swap": "M3"}),
    (67.82, "L4", "stock", 18.0, {"swapIn": 11.5, "swap": "M3"}),
    # B17 lawsuit
    (68.62, "L9", "archival", 6.0, {}),
    (69.46, "L8", "archival", 11.0, {"swapIn": 2.4, "swap": "M9", "note": "gavel"}),
    (70.34, "R05", "receipt", 0, {}),
    # B18 play fair
    (74.59, "L2", "stock", 17.0, {"swapIn": 4.0, "swap": "M7"}),
    (75.45, "L9", "archival", 2.5, {}),
    (76.15, "L8", "archival", 15.0, {}),
    (77.51, "L1", "stock", 12.0, {"swapIn": 8.0, "swap": "M7"}),
    (78.50, "L6", "stock", 9.0, {"swapIn": 9.0, "swap": "M6"}),
    # B19 the court
    (79.60, "L9", "archival", 4.5, {"swapIn": 0.2, "swap": "M9"}),
    (81.00, "R06", "receipt", 0, {}),
    # B20 this week
    (85.35, "C03", "archival", 0.1, {"swapIn": 3.0, "swap": "M10", "note": "red market screen", "crop": {"cx": 620, "cy": 720, "z": 1.2}}),
    (86.13, "C03", "archival", 1.0, {"crop": {"cx": 620, "cy": 720, "z": 1.2}, "dim": 0.3}),
    (87.53, "R11", "receipt", 0, {}),
    (89.29, "C03", "archival", 1.4, {"swapIn": 5.5, "swap": "M10", "crop": {"cx": 620, "cy": 720, "z": 1.2}}),
    # B21 the question
    (90.59, "L1", "stock", 11.0, {}),
    (91.72, "L2", "stock", 23.0, {"swapIn": 12.0, "swap": "M7"}),
    (92.62, "C02", "metaphor-film", 1.6, {"capLow": True}),
    # B22 send prompt, held to the end
    (94.34, "R09", "receipt", 0, {}),
]

TYPE = [
    {"kind": "logo", "beat": "B03", "start": 6.70, "end": 7.60, "value": "SAMSUNG"},
    {"kind": "logo", "beat": "B03", "start": 7.60, "end": 8.74, "value": "SK hynix"},
    {"kind": "logo", "beat": "B03", "start": 8.74, "end": 9.90, "value": "Micron"},
    {"kind": "count", "beat": "B03", "start": 10.40, "end": 12.44, "value": 87, "prefix": "", "unit": "% of the world's memory", "from": 74},
    {"kind": "year", "beat": "B06", "start": 17.95, "end": 20.47, "value": 1999},
    {"kind": "logo", "beat": "B06", "start": 21.55, "end": 22.17, "value": "DELL"},
    {"kind": "logo", "beat": "B06", "start": 22.17, "end": 22.75, "value": "APPLE"},
    {"kind": "logo", "beat": "B06", "start": 22.75, "end": 23.49, "value": "HP"},
    {"kind": "money", "beat": "B07", "start": 26.20, "end": 28.61, "value": 185, "prefix": "$", "unit": "million", "from": 157},
    {"kind": "title", "beat": "B08", "start": 32.35, "end": 32.99, "lines": ["$0"]},
    {"kind": "count", "beat": "B10", "start": 40.90, "end": 43.24, "value": 3, "prefix": "", "unit": "× the factory space", "from": 1},
    {"kind": "strike", "beat": "B12", "start": 48.92, "end": 49.60, "value": "CRUCIAL"},
    {"kind": "count", "beat": "B14", "start": 57.40, "end": 59.75, "value": 98, "prefix": "+", "unit": "% in 3 months", "from": 80},
    {"kind": "count", "beat": "B16", "start": 66.50, "end": 68.54, "value": 80, "prefix": "", "unit": "cents of every $1", "from": 60},
    {"kind": "count", "beat": "B20", "start": 89.30, "end": 90.51, "value": 17, "prefix": "−", "unit": "% in a day", "from": 12},
]

words = json.load(open(os.path.join(reel, "03-voice", "words.json"), encoding="utf-8"))
beats = json.load(open(os.path.join(reel, "03-voice", "beats-timed.json"), encoding="utf-8"))
sl = os.path.join(reel, "04-visuals", "shotlist.json")
old = json.load(open(sl, encoding="utf-8"))
bk = os.path.join(reel, "04-visuals", "shotlist.plan_shots.json")
if not os.path.exists(bk):
    shutil.copy(sl, bk)
want_by_beat = {}
for s in old:
    if s.get("want"):
        want_by_beat.setdefault(s["beat"], s["want"])


def beat_at(t):
    """the beat that holds the first word spoken at or after t"""
    wi = next((i for i, w in enumerate(words) if w["s"] >= t - 0.02), len(words) - 1)
    for b in beats:
        if "words" in b and b["words"][0] <= wi <= b["words"][1]:
            return b["id"]
    return beats[-1]["id"]


swap_n = {}
shots = []
for i, (t, src, kind, tin, ex) in enumerate(P):
    t0 = 0.0 if i == 0 else round(t - LEAD, 3)
    t1 = END if i + 1 == len(P) else round(P[i + 1][0] - LEAD, 3)
    spoken = " ".join(w["w"] for w in words if t0 <= w["s"] - 0.0 < t1 and not (w["s"] >= t1))
    b = beat_at(t + 0.05)
    first = not shots or shots[-1]["beat"] != b
    s = {"shot": f"S{i + 1:03d}", "beat": b, "t0": t0, "t1": t1, "kind": kind, "type": "none", "spoken": spoken,
         "want": want_by_beat.get(b, "") if first else ""}
    if src is None:
        s.update({"asset": None, "status": "built"})
    elif src in PAGE:
        rid, sentence, phrase = PAGE[src]
        a = {"path": f"05-receipts/pages/{rid}.png", "licence": "screenshot of a public page (receipt)"}
        if sentence:
            a["sentence"] = sentence
        if phrase:
            a["phrase"] = phrase
        s.update({"asset": a, "status": "approved"})
    else:
        dur = t1 - t0
        tin = max(0.0, min(tin, DUR[src] - dur - 0.05))
        a = {"path": PATH[src], "in": round(tin, 2)}
        if src in LIC:
            a["licence"] = LIC[src]
        if "crop" in ex:
            a["crop"] = ex["crop"]
        if "dim" in ex:
            s["dim"] = ex["dim"]
        if ex.get("capLow"):
            s["capLow"] = True  # a face fills the middle: the subtitle sits low (82 %) for this shot
        s.update({"asset": a, "status": "approved"})
        if "swap" in ex:
            m = ex["swap"]
            k = swap_n.get(m, 0)
            swap_n[m] = k + 1
            s["swap"] = m
            s["swapIn"] = ex.get("swapIn", [0.5, 3.0, 5.5, 8.0, 10.5, 13.0][k % 6])
            if ex.get("note"):
                s["swapNote"] = ex["note"]
            if ex.get("swapCrop"):
                s["swapCrop"] = ex["swapCrop"]
    shots.append(s)
json.dump(shots, open(sl, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print(f"{len(shots)} shots, {sum(1 for s in shots if s.get('swap'))} with swap → {sl}")

# captions: phrases.py (Lift-out spans from the new shotlist), then our final type events, then move subtitles under big type
cap = os.path.join(reel, "07-captions")
r = subprocess.run([PY, "-I", os.path.join(SK, "edo-captions", "scripts", "phrases.py"), reel], capture_output=True, text=True, encoding="utf-8")
print(r.stdout.strip()[-600:], r.stderr.strip()[-600:])
json.dump(TYPE, open(os.path.join(cap, "type-events.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
cj = json.load(open(os.path.join(cap, "captions.kino.json"), encoding="utf-8"))
moved = 0
for g in cj["segments"]:
    if g["style"].get("display") == "none":
        continue
    a, b = g["from"] / 30, (g["from"] + g["durationInFrames"]) / 30
    low = [(x["t0"], x["t1"]) for x in shots if x.get("capLow")] + [(e["start"], e["end"]) for e in TYPE]
    if any(s0 < b - 0.05 and a < s1 - 0.05 for s0, s1 in low):
        if g["style"].get("top") != "82%":
            g["style"] = {"top": "82%"}
            moved += 1
json.dump(cj, open(os.path.join(cap, "captions.kino.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print(f"type events: {len(TYPE)} · subtitles moved under big type: {moved}")

# re-running this plan must not undo swaps that already landed: point stand-ins at any stock_M#.mp4 that exists
subprocess.run([PY, "-I", os.path.join(SK, "edo-visual-hunt", "scripts", "apply_swaps.py"), reel])
