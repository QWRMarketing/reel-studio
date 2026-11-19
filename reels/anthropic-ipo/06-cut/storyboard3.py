"""Film 3 "Anthropic IPO: the blob" (edo writing, @founded look, 16:9): timeline -> Kino App.tsx (unrolled Sequences).
Run: .venv/Scripts/python.exe -I storyboard3.py
Reads 03-voice/timeline.json (the dialogue clock: Dario clips + voice). Writes the Kino project's App.tsx.
"""
import json, os

FPS = 24
HERE = os.path.dirname(os.path.abspath(__file__))
REEL = os.path.dirname(HERE)
OUT = os.path.expandvars(os.environ.get("KINO_APP", r"%USERPROFILE%\.kino\Projects.nosync\Yh8h8tJDym\App.tsx"))  # set KINO_APP to your Kino project mountDirApp.tsx
TL = json.load(open(os.path.join(REEL, "03-voice", "timeline.json"), encoding="utf-8"))
W = TL["words"]
TOTAL = int(round(TL["duration"] * FPS))
fr = lambda s: int(round(s * FPS))

M = dict(
    mix="7c629fb4-3c45-454a-947f-f99c14653734", blob="14d42198-1bf1-467e-a9c3-efc3fd35a035", loop="eb2640e7-71f3-41b1-8a94-1875bb1d72a4",
    share="509d70c2-6d85-4bd4-a91d-f4c88c30a4c0", filing="6da3bddf-a995-4ac5-ab79-2b0da4f8bc17", ticker="0bbe896a-8363-4a4f-9312-3d40762ccb99", money="4eb20fba-5c9a-4327-b4d2-d001411124da",
    ipo="0c128845-9ab5-4da7-837c-5a0d569b3a17", rev="ada69335-6663-466b-8313-ff128e2aed06", wordmark="b07c9143-a7e6-4835-92a9-78b0df5af084",
    dwarkesh="be27693e-e731-42e0-8a81-99644e263941", bloomberg="078703f6-7720-491e-a007-adae5891928e", m60="b2026058-ab53-4612-a336-898e59764c19",
    redline="1e606692-dd7d-45ed-9c17-4253feafcdd1", cpu="12da2a77-e5c0-4d28-ac5d-6f72b7cde23f", flip="3859d4ea-22b9-4a50-b3ea-489d1528b2b3",
    redaisle="2d55d375-d1cf-449d-ac43-a1b00655b206", fibre="31a1c638-c00d-4b47-b461-03ba5fc49088",
)
clip = {p["label"].split(":")[0]: p for p in TL["pieces"] if p["kind"] == "clip"}
c1, c2 = clip["CLIP 1 Dwarkesh"]["pieces"], clip["CLIP 2 Bloomberg"]["pieces"]
vo_close = [p for p in TL["pieces"] if p["label"] == "VO close"][0]["at"]

# shots: (start in FRAMES or seconds as float, kind, name, props). Ends are the next shot's start; the last runs to TOTAL.
# kind v = footage Shot (src id, ss = seconds into the source at the shot start), mm = motion piece (tf = its frame at the
# shot start). Motion pieces are anchored to the reel: ANCHOR[id] = (reel frame, piece frame) of their first beat, so a
# reframe later in the same piece continues its clock. Reframes (zoom + ox/cy) on word onsets give edo's cut rate
# without new material; no segment of the blob film may run past its end (A 0-48, B 49-84, C 85-126, D 127-255).
ANCHOR = {"blobA": (58, 0), "blobB": (360, 49), "blobC": (542, 85), "blobD": (fr(vo_close), 127), "ticker": (131, 0),
          "ipo": (247, 0), "rev": (434, 0), "loop": (667, 0), "share": (861, 0), "filing": (974, 0)}
SRC = {"blobA": "blob", "blobB": "blob", "blobC": "blob", "blobD": "blob"}
def F(x): return x if isinstance(x, int) else fr(x)
def MM(at, piece, name, **kw):
    a = F(at); ra, la = ANCHOR[piece]
    return (a, "mm", name, dict(id=SRC.get(piece, piece), tf=la + a - ra, **kw))
def V(at, name, id, ss, **kw): return (F(at), "v", name, dict(id=id, ss=ss, **kw))
def VC(at, base, name, **kw):  # continue footage shot `base` (same source, its clock) with a new framing
    a = F(at); b = dict(base[3]); b.update(kw); b["ss"] = base[3]["ss"] + (a - base[0]) / FPS
    for k in ("year", "year_at", "year_to"): b.pop(k, None)
    return (a, "v", name, b)
d1 = V(0.0, "Dario on the Dwarkesh Podcast (2026): 'So in 2017,'", "dwarkesh", c1[0]["src_in"], cx=50, move="in", rate=0.02)
d2 = V(c1[1]["at"], "Dario, Dwarkesh, punch-in: 'I wrote a doc called'", "dwarkesh", c1[1]["src_in"], cx=50, zoom=1.14, move="in", rate=0.02)
rl = V(4.46, "red price line (Wall Street)", "redline", 6.7, cx=60, move="in")
bh = V(7.74, "Dario, Bloomberg 4K", "bloomberg", 145.0, cx=46, zoom=1.14, move="in", rate=0.02)
cpu = V(12.55, "CPU macro (more chips in)", "cpu", 5 / 24, cx=50, move="in")
lap = V(13.60, "Claude on a laptop (60 Minutes)", "m60", 2808 / 24, cx=58, cy=62, zoom=1.32, move="out")
flip = V(16.50, "flip clock + 2023 stamp", "flip", 0.5, cx=42, move="in", year="2023", year_at=16.71, year_to=437)
b1 = V(c2[0]["at"], "Dario, Bloomberg The Circuit (2026)", "bloomberg", c2[0]["src_in"], cx=50, zoom=1.13, move="in", rate=0.015)
S = [
    d1, d2,
    MM(61, "blobA", "MOTION the 2017 memo + the blob is born (Claude-made)"),
    rl, VC(4.95, rl, "red price line, closer (Wall Street)", zoom=1.35, ox=30, cy=40),
    MM(5.45, "ticker", "MOTION ANT price board (Claude-made)"),
    MM(6.40, "ticker", "MOTION ANT price board, push to $1 trillion", zoom=1.18, ox=50, cy=72),
    bh, VC(8.40, bh, "Dario, Bloomberg 4K, punch-in", zoom=1.36, ox=55, cy=40),
    (fr(9.25), "card", "CARD Anthropic", dict(id="wordmark", lw=1100)),
    MM(251, "ipo", "MOTION the biggest IPOs, to scale (Claude-made)"),
    MM(10.98, "ipo", "MOTION the biggest IPOs, on Anthropic", zoom=1.15, ox=82, cy=50),
    cpu, VC(13.05, cpu, "CPU macro, closer (chips in)", zoom=1.45, ox=62, cy=42),
    lap, V(14.55, "engineer at a Claude Code screen (60 Minutes)", "m60", 3024 / 24, cx=62, cy=62, zoom=1.32, move="in"),
    MM(15.00, "blobB", "MOTION feeding the blob (Claude-made)"),
    MM(15.80, "blobB", "MOTION feeding the blob, closer", zoom=1.22, ox=50, cy=48),
    flip, VC(17.60, flip, "flip clock, closer", zoom=1.3, ox=30, cy=50),
    MM(437, "rev", "MOTION $41M a year vs $17B a quarter (Claude-made)"),
    MM(20.08, "rev", "MOTION the quarter bar launches", zoom=1.12, ox=60, cy=55),
    MM(542, "blobC", "MOTION the blob at $900B (Claude-made)"),
    MM(23.85, "blobC", "MOTION the blob at $900B, on the count", zoom=1.18, ox=50, cy=80),
    V(584, "red server aisle (chips)", "redaisle", 3.0, cx=50, move="in"),
    V(25.40, "fibre and LEDs (data centers)", "fibre", 1.0, cx=30, move="out"),
    (fr(26.30), "black", "BLACK SLATE And this is where it gets crazy.", {}),
    MM(27.80, "loop", "MOTION the loop: seven suppliers (Claude-made)"),
    MM(28.92, "loop", "MOTION the loop: $26 billion", zoom=1.18, ox=50, cy=88),
    MM(31.50, "loop", "MOTION the loop: chips in", zoom=1.0),
    MM(32.58, "loop", "MOTION the loop: shares out (left)", zoom=1.22, ox=28, cy=85),
    MM(33.97, "loop", "MOTION the loop: no votes (right)", zoom=1.22, ox=74, cy=50),
    MM(35.09, "loop", "MOTION the loop: NON-VOTING", zoom=1.0),
    MM(35.88, "share", "MOTION one share (Claude-made cut-out collage)"),
    MM(36.80, "share", "MOTION one share: the founders", zoom=1.3, ox=38, cy=85),
    MM(37.48, "share", "MOTION one share: the vote", zoom=1.0),
    MM(39.20, "share", "MOTION one share: 50.1%", zoom=1.25, ox=76, cy=88),
    (fr(39.88), "red", "RED SLATE I'll say it.", {}),
    MM(40.58, "filing", "MOTION the filing, Lift-out receipt (Claude-made)"),
    MM(42.12, "filing", "MOTION the filing: the passage", zoom=1.25, ox=40, cy=60),
    MM(44.29, "filing", "MOTION the filing: existential", zoom=1.12, ox=45, cy=40),
    b1, VC(47.87, b1, "Dario, Bloomberg, punch-in", zoom=2.2, ox=66, cy=24),
    V(50.05, "money counter (cutaway: revenue)", "money", 12 / 24, cx=45, move="in", dim=0.8),
    VC(50.81, b1, "Dario, Bloomberg, punch-in again", zoom=2.2, ox=66, cy=24),
    V(c2[1]["at"], "Dario, Bloomberg, punch-in: 'indeed, it has happened'", "bloomberg", c2[1]["src_in"], cx=52, zoom=1.2, move="in", rate=0.015),
    MM(vo_close, "blobD", "MOTION the close: the blob (Claude-made)"),
    MM(54.93, "blobD", "MOTION the close: Dario", zoom=1.8, ox=85, cy=70),
    MM(56.70, "blobD", "MOTION the close: Dario feeds the blob", zoom=1.0),
]

# caption phrases: (first, last, overrides, opts)  opts: y, hide, size
P = [
    (0, 2, {}, {}), (3, 7, {}, {}), (8, 13, {}, {"hide": True}),
    (14, 17, {}, {}), (18, 24, {22: "", 23: "$1 trillion.", 24: ""}, {}),
    (25, 27, {}, {}), (28, 31, {}, {"dark": True}), (32, 38, {}, {}),
    (39, 41, {}, {}), (42, 44, {}, {}), (45, 50, {}, {}),
    (51, 56, {52: "2023", 53: ""}, {}), (57, 59, {57: "$41", 58: "million.", 59: ""}, {}),
    (60, 63, {62: "$17", 63: "billion."}, {}), (64, 70, {}, {"hide": True}), (71, 75, {}, {}),
    (76, 82, {}, {"y": 50, "size": 72}),
    (83, 87, {}, {}), (88, 93, {88: "$26", 90: ""}, {"hide": True}), (94, 97, {}, {}), (98, 101, {}, {}), (102, 105, {}, {}),
    (106, 111, {}, {"dark": True}), (112, 119, {113: "50.1%", 114: "", 115: "", 116: ""}, {"dark": True}),
    (120, 122, {}, {"y": 50, "size": 72}),
    (123, 129, {}, {"dark": True}), (130, 135, {}, {}), (136, 139, {}, {}),
    (140, 145, {140: "We'll"}, {}), (146, 153, {153: "valuation…"}, {}), (154, 157, {154: "Indeed,"}, {}),
    (158, 163, {}, {}), (164, 171, {}, {}),
]
BOLD = {"2017,", "Big", "Blob", "Compute", "Hypothesis.", "Wall", "Street", "blob", "blob.", "trillion", "Dario", "Amodei,", "Anthropic",
        "biggest", "IPOs", "chips", "chips.", "AI", "smarter", "feeding", "2023", "$41", "million.", "$17", "billion.", "$900", "centers.",
        "crazy.", "suppliers", "$26", "billion", "stock.", "shares.", "Shares", "can't", "vote.", "One", "share,", "founders,", "50.1%",
        "wildest", "filing.", "existential", "risk", "humanity.", "revenue", "valuation…", "happened.", "company", "safe,", "it?", "say", "it."}

def esc(t): return t.replace("\\", "\\\\").replace('"', '\\"')
L = ['import React from "react";\nimport { Sequence, interpolate } from "remotion";\nimport { Audio } from "@remotion/media";\n'
     'import { Shot, Finish, Cap, Slate, Card, NameTag, Year, RED } from "./founded";\n\n'
     '/* "Anthropic IPO - the blob" (edo writing, @founded look, 16:9). Generated by\n'
     '   C:\\Users\\Asus\\Downloads\\edo growth\\reels\\anthropic-ipo\\06-cut\\storyboard3.py from 03-voice/timeline.json.\n'
     '   Audio: one mix (Dario clips + Artlist "Explore" voice + Artlist "darkdimensions" bed). Motion pieces: motionmaxxing (Claude-made). */\n'
     'export default function App() {\n  return <>\n']
L.append(f'    <Sequence name="MIX dialogue + music" from={{0}} durationInFrames={{{TOTAL}}} layout="none">\n      <Audio src="kino:{M["mix"]}" />\n    </Sequence>\n')
starts = [F(s[0]) for s in S]
for i, (t0, k, name, p) in enumerate(S):
    a = starts[i]; b = starts[i + 1] if i + 1 < len(S) else TOTAL
    nm = f'{i + 1:02d} {esc(name)}'
    if k == "v":
        props = [f'src="kino:{M[p["id"]]}"', f'trimBefore={{{int(round(p["ss"] * FPS))}}}', f'cx={{{p.get("cx", 50)}}}', f'cy={{{p.get("cy", 50)}}}', f'move="{p.get("move", "in")}"']
        for key in ("zoom", "rate", "dim", "ox"):
            if key in p: props.append(f'{"orx" if key == "ox" else key}={{{p[key]}}}')
        body = f'<Shot {" ".join(props)} style={{{{ zIndex: 1 }}}} />'
    elif k == "mm":
        body = f'<Shot src="kino:{M[p["id"]]}" trimBefore={{{p["tf"]}}} move="none"' + (f' zoom={{{p["zoom"]}}} orx={{{p.get("ox", 50)}}} cy={{{p.get("cy", 50)}}}' if "zoom" in p else "") + ' style={{ zIndex: 1 }} />'
    elif k == "card": body = f'<Card src="kino:{M[p["id"]]}" width={{{p["lw"]}}} style={{{{ zIndex: 2 }}}} />'
    elif k == "red": body = '<Slate color={RED} style={{ zIndex: 2 }} />'
    else: body = '<Slate color="#0B0A09" style={{ zIndex: 2 }} />'
    L.append(f'    <Sequence name="{nm}" from={{{a}}} durationInFrames={{{b - a}}} layout="none">\n      {body}\n    </Sequence>\n')
    if p.get("year"):
        L.append(f'    <Sequence name="{i + 1:02d}b YEAR {p["year"]}" from={{{a}}} durationInFrames={{{p.get("year_to", b) - a}}} layout="none">\n      <Year year="{p["year"]}" at={{{fr(p["year_at"]) - a}}} style={{{{ zIndex: 3 }}}} />\n    </Sequence>\n')
# name tags on the two Dario clips and the Bloomberg portrait
for (t0, t1, n, ctx) in [(0.0, 2.40, "Dario Amodei", "on the Dwarkesh Podcast, 2026"), (7.74, 9.25, "Dario Amodei", "CEO, Anthropic"),
                         (c2[0]["at"], vo_close, "Dario Amodei", "on Bloomberg, 2026")]:
    a, b = fr(t0), fr(t1)
    L.append(f'    <Sequence name="NAME {esc(ctx)}" from={{{a}}} durationInFrames={{{b - a}}} layout="none">\n      <NameTag name="{n}" ctx="{esc(ctx)}" at={{2}} style={{{{ zIndex: 5 }}}} />\n    </Sequence>\n')
pstarts = [p[0] for p in P]
for j, (i0, i1, ov, opt) in enumerate(P):
    if opt.get("hide"): continue
    a = fr(W[i0]["s"]) - 1
    nxt = pstarts[j + 1] if j + 1 < len(P) else None
    b = (fr(W[nxt]["s"]) - 1) if nxt is not None else TOTAL
    b = min(b, fr(W[i1]["e"]) + 14) if nxt is None else b
    words = []
    for i in range(i0, i1 + 1):
        t = ov.get(i, W[i]["w"])
        if not t: continue
        if i == i0 and t[:1].islower() and W[i]["src"] != "vo": t = t[:1].upper() + t[1:]
        bold = t in BOLD
        words.append(f'{{ t: "{esc(t)}"{", b: true" if bold else ""}, at: {max(0, fr(W[i]["s"]) - a)} }}')
    extra = (f' y={{{opt["y"]}}}' if "y" in opt else "") + (f' size={{{opt["size"]}}}' if "size" in opt else "") + (" dark" if opt.get("dark") else "")
    label = " ".join(ov.get(i, W[i]["w"]) for i in range(i0, i1 + 1)).strip()
    L.append(f'    <Sequence name="CAP {esc(label)[:60]}" from={{{a}}} durationInFrames={{{b - a}}} layout="none">\n'
             f'      <Cap words={{[{", ".join(words)}]}}{extra} style={{{{ zIndex: 4 }}}} />\n    </Sequence>\n')
L.append(f'    <Sequence name="FINISH scanlines + grain" from={{0}} durationInFrames={{{TOTAL}}} layout="none">\n      <Finish style={{{{ zIndex: 9 }}}} />\n    </Sequence>\n')
L.append('  </>;\n}\n')
open(OUT, "w", encoding="utf-8").write("".join(L))
print(f"App.tsx: {len(S)} shots, {sum(1 for p in P if not p[3].get('hide'))} caption phrases, {TOTAL} frames ({TOTAL / FPS:.2f} s)")
d = [(starts[i + 1] if i + 1 < len(S) else TOTAL) - starts[i] for i in range(len(S))]
print("shot lengths (s):", " ".join(f"{x / FPS:.2f}" for x in d))
