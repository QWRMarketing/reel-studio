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
    share="509d70c2-6d85-4bd4-a91d-f4c88c30a4c0", filing="6da3bddf-a995-4ac5-ab79-2b0da4f8bc17", ticker="06c75152-6ffc-4bc9-8eef-1c9044494e71",
    ipo="0c128845-9ab5-4da7-837c-5a0d569b3a17", rev="ada69335-6663-466b-8313-ff128e2aed06", wordmark="b07c9143-a7e6-4835-92a9-78b0df5af084",
    dwarkesh="be27693e-e731-42e0-8a81-99644e263941", bloomberg="078703f6-7720-491e-a007-adae5891928e", m60="b2026058-ab53-4612-a336-898e59764c19",
    redline="1e606692-dd7d-45ed-9c17-4253feafcdd1", cpu="12da2a77-e5c0-4d28-ac5d-6f72b7cde23f", flip="3859d4ea-22b9-4a50-b3ea-489d1528b2b3",
    redaisle="2d55d375-d1cf-449d-ac43-a1b00655b206", fibre="31a1c638-c00d-4b47-b461-03ba5fc49088",
)
clip = {p["label"].split(":")[0]: p for p in TL["pieces"] if p["kind"] == "clip"}
c1, c2 = clip["CLIP 1 Dwarkesh"]["pieces"], clip["CLIP 2 Bloomberg"]["pieces"]
vo_close = [p for p in TL["pieces"] if p["label"] == "VO close"][0]["at"]

# shots: (start s, kind, name, props). Ends are the next shot's start; the last runs to TOTAL.
# kind v = footage Shot (src id, trim seconds into the source at the shot start), mm = motion piece (trim frames), card, black, red
S = [
    (0.00, "v", "Dario on the Dwarkesh Podcast (2026): 'So in 2017,'", dict(id="dwarkesh", ss=c1[0]["src_in"], cx=50, move="in", rate=0.02)),
    (c1[1]["at"], "v", "Dario, Dwarkesh, punch-in: 'I wrote a doc called'", dict(id="dwarkesh", ss=c1[1]["src_in"], cx=50, zoom=1.14, move="in", rate=0.02)),
    (2.40, "mm", "MOTION the 2017 memo + the blob is born (Claude-made)", dict(id="blob", tf=3)),
    (4.46, "v", "red price line (Wall Street)", dict(id="redline", ss=6.7, cx=60, move="in")),
    (5.45, "mm", "MOTION ANT price board + $1 trillion (Claude-made)", dict(id="ticker", tf=0)),
    (7.74, "v", "Dario, Bloomberg 4K", dict(id="bloomberg", ss=145.0, cx=46, zoom=1.14, move="in", rate=0.02)),
    (9.25, "card", "CARD Anthropic", dict(id="wordmark", lw=1100)),
    (10.30, "mm", "MOTION the biggest IPOs, to scale (Claude-made)", dict(id="ipo", tf=4)),
    (12.55, "v", "CPU macro (more chips in)", dict(id="cpu", ss=5 / 24, cx=50, move="in")),
    (13.60, "v", "Claude on a laptop (60 Minutes)", dict(id="m60", ss=2808 / 24, cx=58, cy=62, zoom=1.32, move="out")),
    (15.00, "mm", "MOTION feeding the blob (Claude-made)", dict(id="blob", tf=49)),
    (16.50, "v", "flip clock + 2023 stamp", dict(id="flip", ss=0.5, cx=42, move="in", year="2023", year_at=16.71)),
    (18.10, "mm", "MOTION $41M a year vs $17B a quarter (Claude-made)", dict(id="rev", tf=3)),
    (22.60, "mm", "MOTION the blob at $900B (Claude-made)", dict(id="blob", tf=85)),
    (24.40, "v", "red server aisle (chips)", dict(id="redaisle", ss=3.0, cx=50, move="in")),
    (25.40, "v", "fibre and LEDs (data centers)", dict(id="fibre", ss=1.0, cx=30, move="out")),
    (26.30, "black", "BLACK SLATE And this is where it gets crazy.", {}),
    (27.80, "mm", "MOTION the loop: chips in, shares out, no votes (Claude-made)", dict(id="loop", tf=0)),
    (35.88, "mm", "MOTION one share, the founders (Claude-made cut-out collage)", dict(id="share", tf=0)),
    (39.88, "red", "RED SLATE I'll say it.", {}),
    (40.58, "mm", "MOTION the filing, Lift-out receipt (Claude-made)", dict(id="filing", tf=0)),
    (c2[0]["at"], "v", "Dario, Bloomberg The Circuit (2026)", dict(id="bloomberg", ss=c2[0]["src_in"], cx=50, zoom=1.13, move="in", rate=0.015)),
    (c2[1]["at"], "v", "Dario, Bloomberg, punch-in: 'indeed, it has happened'", dict(id="bloomberg", ss=c2[1]["src_in"], cx=52, zoom=1.2, move="in", rate=0.015)),
    (vo_close, "mm", "MOTION the close: Dario feeds the blob (Claude-made)", dict(id="blob", tf=127)),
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
starts = [fr(s[0]) for s in S]
for i, (t0, k, name, p) in enumerate(S):
    a = starts[i]; b = starts[i + 1] if i + 1 < len(S) else TOTAL
    nm = f'{i + 1:02d} {esc(name)}'
    if k == "v":
        props = [f'src="kino:{M[p["id"]]}"', f'trimBefore={{{int(round(p["ss"] * FPS))}}}', f'cx={{{p.get("cx", 50)}}}', f'cy={{{p.get("cy", 50)}}}', f'move="{p.get("move", "in")}"']
        for key in ("zoom", "rate", "dim"):
            if key in p: props.append(f'{key}={{{p[key]}}}')
        body = f'<Shot {" ".join(props)} style={{{{ zIndex: 1 }}}} />'
    elif k == "mm":
        body = f'<Shot src="kino:{M[p["id"]]}" trimBefore={{{p["tf"]}}} move="none" style={{{{ zIndex: 1 }}}} />'
    elif k == "card": body = f'<Card src="kino:{M[p["id"]]}" width={{{p["lw"]}}} style={{{{ zIndex: 2 }}}} />'
    elif k == "red": body = '<Slate color={RED} style={{ zIndex: 2 }} />'
    else: body = '<Slate color="#0B0A09" style={{ zIndex: 2 }} />'
    L.append(f'    <Sequence name="{nm}" from={{{a}}} durationInFrames={{{b - a}}} layout="none">\n      {body}\n    </Sequence>\n')
    if p.get("year"):
        L.append(f'    <Sequence name="{i + 1:02d}b YEAR {p["year"]}" from={{{a}}} durationInFrames={{{b - a}}} layout="none">\n      <Year year="{p["year"]}" at={{{fr(p["year_at"]) - a}}} style={{{{ zIndex: 3 }}}} />\n    </Sequence>\n')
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
