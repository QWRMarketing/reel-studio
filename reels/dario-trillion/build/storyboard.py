"""Dario Amodei reel (@founded style): word-timed storyboard -> Kino App.tsx (unrolled Sequences).
Run: .venv/Scripts/python.exe -I storyboard.py
"""
import json, os

FPS = 24
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.expandvars(os.environ.get("KINO_APP", r"%USERPROFILE%\.kino\Projects.nosync\S3CpFx2l0P\App.tsx"))  # set KINO_APP to your Kino project mountDirApp.tsx
W = json.load(open(os.path.join(ROOT, "vo", "words.json")))
TOTAL = 1726  # 71.9 s voice incl. tail

def fr(t): return int(round(t * FPS))
def wf(i): return fr(W[i]["start"])

# ---------- media ----------
M = dict(
    vo="8f6f91fc-b8b9-4f55-ac0f-ce1afb359ab8", music="f9896557-7e23-4c5a-9a2f-34865ec8cf1c",
    m60="39d9f740-cd01-4231-85b7-f3443b1e7f5c", bloom="078703f6-7720-491e-a007-adae5891928e", cbs="9782b17e-a127-46d7-8952-b8c444dcf196",
    cof="f862f338-9642-4d3d-a4d6-6c674c01ef5e", dwar="be27693e-e731-42e0-8a81-99644e263941",
    thunder="1d26f27a-d167-4e38-91f1-4d9e8955b8f5", ocean="af63c48a-9cfe-4f6a-9a16-a3ada3aa88a4", clouds="d1ee26ee-fdac-48de-ba00-a9d691230e9c",
    dice="1aa1fb2a-776a-4311-aab5-ab0ec699c112", p1="3c5d69bd-72e5-4076-a27c-5b21665ef210", p3="09b1d0e0-03f5-4fd0-ad9b-f0c3ee17f0ff",
    l_anth="6930698c-c5a4-4513-9f04-ddd68356287b", l_oai="0410c464-c05c-4981-bae6-4ef68108e80c", l_gpt="a95e14b6-a899-45b1-afdd-da9e0f0fcf4f",
    l_claude="3b92e453-e76c-448c-8403-68034e634d32", l_seal="c001b58a-9f5c-4010-a83b-c68f027a125d",
    bulb="10d1c1a1-a67c-4360-98e2-15eb3221e97f", fire="b6a0eefa-452d-473c-b0f7-c23a03990874", sunrise="1c6f54c2-33b2-4b8e-89c8-394530fd282e",
    cash="4eb20fba-5c9a-4327-b4d2-d001411124da", cash2="d685fafd-958a-43ca-87f2-26d4ba1c9e96", tree="b7b6a1ec-4bff-46c3-8e48-0d37afa02f17",
    rocket="30ac7f1b-f81c-4258-8d90-f5694b0835fb", cpu="12da2a77-e5c0-4d28-ac5d-6f72b7cde23f", fiber="31a1c638-c00d-4b47-b461-03ba5fc49088",
    robot="2b499ea4-66c5-458a-b90e-02fa72a27783", flip="3859d4ea-22b9-4a50-b3ea-489d1528b2b3", taipei="03967af9-ea6e-4d65-b754-24f5e74aab31",
    tsmc="64851191-28c1-48f8-a8b3-cd6108b56078", gear="ee2b5b16-afc0-4ecb-a0e3-777a2e0274ca", hand="6603c3fc-8ead-4b21-a7a7-d42a5d8c5a6c",
    jen20="e0c06742-0452-435f-9f83-e7274787cd9e", computex="01096f97-82c6-42f7-94af-e9fa48583999", jenint="d35f752f-1041-446f-b547-1c04b4d062f0",
    archive="3cbbc7ec-74f4-418c-9a41-55057c602829", tokyo="89b4ddbe-6497-444b-a55f-8ae29d51ae15", stamp="3b1073ca-96d6-443c-a49e-06c1f86d8be3",
    money="1b955132-f76d-4d1d-9896-877772d194e2", pentagon="b0edf554-8881-4f49-b5c0-8ad21cd92577", redserver="2d55d375-d1cf-449d-ac43-a1b00655b206",
    hdef="cba813c5-bead-4b00-b7e8-d928b1da73b6", phone="f0f039d7-366d-4285-88e0-c1824b6ba02e", port="93db8830-6589-40c6-9db2-17d8054aac21",
    glass="f020a6ae-05fa-4b87-87a5-15a54d80da38", mumbai="b8f9fc72-cf58-4d9d-a36b-ae843664aeb6", beijing="d2df0aed-8be4-43f9-bf1b-d4bb37109dc0",
    earth="2b5ce7e2-5175-46b2-9b9b-d1c8aa3cc7fd", gavel="bd1dfb6c-265f-4422-a177-240f93c5bc13", eye="869737e9-6f24-4c54-bed3-e0ece663c778",
)

# ---------- shots: cut on the word index (1 frame early) ----------
# kind v=video, card=logo, red/black=slate, paper=document receipt
S = [
    dict(w=0,   n="poker chips and dice", k="v", id="dice", ss=0.2, cx=50, move="in"),
    dict(w=3,   n="dice, tighter", k="v", id="dice", ss=3.0, cx=55, zoom=1.12, move="in"),
    dict(w=6,   n="dice, closer", k="v", id="dice", ss=6.0, cx=56, zoom=1.15, move="out"),
    dict(w=7,   n="flash bulb igniting", k="v", id="bulb", ss=1.2, cx=48, move="in"),
    dict(w=10,  n="fire, frame collapsing", k="v", id="fire", ss=5.5, cx=40, move="in", punch=7),
    dict(w=11,  n="Dario, 60 Minutes close-up", k="v", id="m60", ss=80.0, cx=50, move="in", rate=0.02),
    dict(w=16,  n="Claude on a phone (60 Minutes)", k="v", id="m60", ss=110.0, cx=55, move="in"),
    dict(w=20,  n="city sunrise", k="v", id="sunrise", ss=1.0, cx=55, move="in"),
    dict(w=22,  n="CARD Anthropic", k="card", id="l_anth", lw=560),
    dict(w=25,  n="counting cash + $64B", k="v", id="cash", ss=0.5, cx=45, move="in", dim=0.8),
    dict(w=28,  n="cash, second angle", k="v", id="money", ss=5.5, cx=55, move="out", dim=0.85),
    dict(w=30,  n="Dario, Bloomberg 4K hero", k="v", id="bloom", ss=145.0, cx=60, move="in", rate=0.02, win=[215, 30, 780, 1080], winw=31),
    dict(w=33,  n="PAPER date stamp 23 Jan 2020", k="paper", id="p1", region=[0, 560, 980, 1320], marks=[[40, 779, 136, 1128, 4]]),
    dict(w=37,  n="PAPER title + Dario byline", k="paper", id="p1", region=[420, 300, 1880, 1220], marks=[[1557, 1036, 1774, 1069, "w40"]]),
    dict(w=41,  n="PAPER abstract: power-law", k="paper", id="p1", region=[640, 1290, 1860, 1640], marks=[[753, 1434, 1755, 1467, "w42", "line"]]),
    dict(w=44,  n="rocket lift-off", k="v", id="rocket", ss=24.5, cx=48, move="in"),
    dict(w=48,  n="CPU macro (compute)", k="v", id="cpu", ss=0.2, cx=50, move="in"),
    dict(w=50,  n="fibre and LEDs (data)", k="v", id="fiber", ss=1.0, cx=30, move="out"),
    dict(w=52,  n="robot gripper (model)", k="v", id="robot", ss=0.0, cx=38, move="in"),
    dict(w=54,  n="PAPER Figure 1: on a curve", k="paper", id="p3", region=[300, 200, 1940, 720], marks=[[339, 249, 1900, 693, 6]], capy=70),
    dict(w=57,  n="flip clock", k="v", id="flip", ss=0.5, cx=42, move="in"),
    dict(w=60,  n="lone figure walking away, night", k="v", id="taipei", ss=6336.0, cx=50, move="in"),
    dict(w=63,  n="CARD OpenAI", k="card", id="l_oai", lw=600),
    dict(w=68,  n="Daniela Amodei (60 Minutes)", k="v", id="m60", ss=220.0, cx=45, move="in", rate=0.02),
    dict(w=72,  n="co-founders round table", k="v", id="cof", ss=61.0, cx=50, move="out"),
    dict(w=75,  n="tree through the seasons", k="v", id="tree", ss=61.0, cx=48, move="in"),
    dict(w=78,  n="CARD ChatGPT", k="card", id="l_gpt", lw=300),
    dict(w=79,  n="RED SLATE now watch the pattern", k="red"),
    dict(w=83,  n="Dario, CBS bookshelf", k="v", id="cbs", ss=15.0, cx=32, move="in", rate=0.02, punchw=85),
    dict(w=87,  n="bulb dying to embers", k="v", id="bulb", ss=12.8, cx=47, move="in"),
    dict(w=89,  n="salarymen from behind", k="v", id="tsmc", ss=2.4, cx=50, move="in"),
    dict(w=92,  n="office tower windows at night", k="v", id="taipei", ss=4825.0, cx=50, move="in"),
    dict(w=94,  n="clockwork gears", k="v", id="gear", ss=13.0, cx=52, move="out"),
    dict(w=97,  n="handshake", k="v", id="hand", ss=2.6, cx=52, move="in"),
    dict(w=100, n="Claude on a laptop (60 Minutes)", k="v", id="m60", ss=117.0, cx=45, dim=0.75, move="in"),
    dict(w=102, n="Jensen on stage", k="v", id="jen20", ss=7.0, cx=60, move="in"),
    dict(w=104, n="Jensen, COMPUTEX stage", k="v", id="computex", ss=1625.6, cx=48, move="in"),
    dict(w=106, n="Jensen, COMPUTEX, later", k="v", id="computex", ss=1636.4, cx=48, move="out"),
    dict(w=108, n="Jensen, sit-down", k="v", id="jenint", ss=1.0, cx=55, move="in"),
    dict(w=111, n="Dario, Dwarkesh 4K", k="v", id="dwar", ss=46.0, cx=50, move="in"),
    dict(w=113, n="papers under a lamp", k="v", id="archive", ss=1.0, cx=55, move="in", dim=0.9),
    dict(w=115, n="Capitol aerial (CBS b-roll)", k="v", id="cbs", ss=142.5, cx=48, move="in"),
    dict(w=120, n="Earth at night from orbit", k="v", id="earth", ss=43.0, cx=55, move="in"),
    dict(w=123, n="Tokyo crossing", k="v", id="tokyo", ss=1.0, cx=50, move="in"),
    dict(w=125, n="APPROVED stamp", k="v", id="stamp", ss=2.3, cx=44, cy=40, move="in", dim=0.85),
    dict(w=128, n="money macro + $1 trillion", k="v", id="cash", ss=1.8, cx=55, move="out", dim=0.75, punchw=130),
    dict(w=132, n="cold sky", k="v", id="clouds", ss=2.0, cx=50, move="in"),
    dict(w=134, n="the Pentagon, dusk aerial", k="v", id="pentagon", ss=0.5, cx=47, move="in"),
    dict(w=137, n="red server aisle", k="v", id="redserver", ss=3.0, cx=50, move="in"),
    dict(w=142, n="BLACK SLATE He refused.", k="black"),
    dict(w=144, n="drone silhouette at dusk", k="v", id="hdef", ss=9.4, cx=57, move="in", pr=0.5),
    dict(w=147, n="sensor tower (surveillance)", k="v", id="hdef", ss=24.2, cx=50, cy=45, move="in"),
    dict(w=150, n="phone hung up", k="v", id="phone", ss=4.9, cx=42, move="in"),
    dict(w=154, n="port cranes at sunset", k="v", id="port", ss=111.2, cx=68, move="in"),
    dict(w=158, n="CARD Presidential seal", k="card", id="l_seal", lw=520),
    dict(w=161, n="grand facade at night", k="v", id="taipei", ss=3741.0, cx=50, move="in"),
    dict(w=163, n="glass drops and shatters", k="v", id="glass", ss=1.4, cx=33, cy=60, move="none"),
    dict(w=166, n="city day to night", k="v", id="mumbai", ss=6.0, cx=78, move="in", pr=2.0),
    dict(w=169, n="Dario at his desk (60 Minutes)", k="v", id="m60", ss=250.0, cx=45, move="in"),
    dict(w=171, n="city lights, curving road", k="v", id="beijing", ss=82.5, cx=50, move="in"),
    dict(w=175, n="Dario, Bloomberg 4K later", k="v", id="bloom", ss=271.0, cx=58, move="in", rate=0.02),
    dict(w=178, n="engineer at a Claude Code screen (60 Minutes)", k="v", id="m60", ss=126.0, cx=62, move="in"),
    dict(w=182, n="gavel", k="v", id="gavel", ss=0.3, cx=45, cy=55, move="in"),
    dict(w=185, n="eye opening", k="v", id="eye", ss=0.6, cx=57, cy=40, move="in"),
    dict(w=188, n="storm over the sea, lightning", k="v", id="ocean", ss=14.1, cx=50, move="in"),
    dict(w=192, n="Dario, warm room (60 Minutes)", k="v", id="m60", ss=160.0, cx=55, move="in", rate=0.025),
    dict(w=195, n="Dario, Dwarkesh 4K, later", k="v", id="dwar", ss=20.0, cx=50, move="in", rate=0.03),
    dict(w=198, n="crowd from behind", k="v", id="tsmc", ss=5.7, cx=50, move="in"),
    dict(w=201, n="empty boulevard in the rain", k="v", id="taipei", ss=1726.0, cx=42, move="in", rate=0.02, punchw=203),
]

# ---------- caption phrases: (first, last, styles per word b/s, overrides, opts) ----------
P = [
    (0, 2, "sss"), (3, 6, "bbbs"), (7, 9, "sss"), (10, 10, "b"),
    (11, 15, "sssbs"), (16, 19, "sssb"),
    (20, 21, "sb"), (22, 24, "sbs", {}, {"card": True}), (28, 29, "sb"),
    ("NAME", 30, 32),
    (33, 36, "sbbb", {35: "2020", 36: ""}), (37, 40, "sssb"), (41, 43, "sbb"), (44, 47, "sssb"),
    (48, 49, "sb"), (50, 51, "sb"), (52, 53, "sb"), (54, 56, "ssb", {}, {"y": 70}),
    (57, 59, "bbs"), (60, 62, "sbb"), (63, 67, "ssbss", {}, {"card": True}),
    (68, 71, "sssb", {}, {"y": 74}), (72, 74, "sbb"), (75, 77, "bbs"), (78, 78, "b", {}, {"card": True}),
    (79, 82, "sssb"),
    (83, 86, "ssbs"), (87, 88, "bb"), (89, 91, "ssb"), (92, 93, "bb"), (94, 96, "sbb"),
    (97, 99, "sbs"), (100, 101, "sb", {}, {"box": True}),
    (102, 103, "bb"), (104, 105, "sb"), (106, 107, "sb"), (108, 110, "ssb", {}, {"y": 64}), (111, 112, "bs"),
    (113, 114, "sb"), (115, 119, "ssbbb", {117: "SEC", 118: "", 119: ""}), (120, 122, "sbb", {}, {"box": True}), (123, 124, "sb"),
    (125, 127, "sbs"), (128, 129, "ss"),
    (132, 133, "sb"), (134, 135, "sb"), (136, 137, "sb"), (138, 141, "sssb"),
    (142, 143, "sb"), (144, 146, "sbb"), (147, 149, "sbb"),
    (150, 153, "sbsb"), (154, 157, "ssbb"), (158, 160, "ssb", {}, {"card": True}), (161, 162, "sb"), (163, 165, "sbs"),
    (166, 168, "bbs"), (169, 170, "sb"), (171, 174, "ssbb"),
    (175, 177, "ssb"), (178, 181, "sbbs"), (182, 184, "ssb"), (185, 187, "ssb"), (188, 191, "sssb"),
    (192, 194, "sbb"), (195, 197, "ssb"), (198, 200, "sbs"), (201, 204, "ssbb"),
]
COUNTS = [  # (word index where the count lands, from, to, unit, commas, until-word)
    (25, 0, 64, "BILLION", False, 28),
    (130, 0, 1_000_000_000_000, "", True, 132),
]
PAPER_WORDS = set(range(33, 44)) | set(range(54, 57))

def esc(t): return t.replace("\\", "\\\\").replace('"', '\\"')

shots = []
for i, s in enumerate(S):
    start = max(0, wf(s["w"]) - 1) if i else 0
    end = (max(0, wf(S[i + 1]["w"]) - 1)) if i + 1 < len(S) else TOTAL
    shots.append((start, end, s))

L = []
L.append('import React from "react";\nimport { Sequence, interpolate } from "remotion";\nimport { Audio } from "@remotion/media";\n'
         'import { Shot, Finish, Cap, Name, Slate, Card, Count, Paper, RED } from "./founded";\n\n'
         '/* "Dario Amodei - founded cut (9:16)". Generated by C:\\Users\\Asus\\Videos\\Kino\\dario-trillion\\build\\storyboard.py\n'
         '   (edit there and re-run, or edit freely here). Voice: Artlist "Focus" (Cartesia Sonic 2). Music: Artlist "Dark Silence". */\n'
         'export default function App() {\n  return <>\n')
L.append(f'    <Sequence name="VO (Focus)" from={{0}} durationInFrames={{{TOTAL}}} layout="none">\n      <Audio src="kino:{M["vo"]}" />\n    </Sequence>\n')
L.append(f'    <Sequence name="MUSIC Dark Silence (from its 8 s pulse)" from={{0}} durationInFrames={{{TOTAL}}} layout="none">\n'
         f'      <Audio src="kino:{M["music"]}" trimBefore={{192}} volume={{(f: number) => interpolate(f, [0, 10, {TOTAL - 40}, {TOTAL}], [0, 0.2, 0.2, 0], {{ extrapolateLeft: "clamp", extrapolateRight: "clamp" }})}} />\n    </Sequence>\n')

for idx, (a, b, s) in enumerate(shots):
    d = b - a
    name = f'{idx + 1:02d} {esc(s["n"])}'
    k = s["k"]
    if k == "v":
        tb = int(round(s["ss"] * FPS))
        props = [f'src="kino:{M[s["id"]]}"', f'trimBefore={{{tb}}}', f'cx={{{s.get("cx", 50)}}}', f'cy={{{s.get("cy", 50)}}}', f'move="{s.get("move", "in")}"']
        if "zoom" in s: props.append(f'zoom={{{s["zoom"]}}}')
        if "rate" in s: props.append(f'rate={{{s["rate"]}}}')
        if "dim" in s: props.append(f'dim={{{s["dim"]}}}')
        if "pr" in s: props.append(f'playbackRate={{{s["pr"]}}}')
        if "punch" in s: props.append(f'punch={{{s["punch"]}}}')
        if "punchw" in s: props.append(f'punch={{{wf(s["punchw"]) - 1 - a}}}')
        if "win" in s:
            x, y, ww, hh = s['win']; props.append(f'win={{{{ x: {x}, y: {y}, w: {ww}, h: {hh}, at: {wf(s["winw"]) - 1 - a} }}}}')
        body = f'<Shot {" ".join(props)} style={{{{ zIndex: 1 }}}} />'
    elif k == "card":
        body = f'<Card src="kino:{M[s["id"]]}" width={{{s["lw"]}}} style={{{{ zIndex: 2 }}}} />'
    elif k == "red":
        body = '<Slate color={RED} style={{ zIndex: 2 }} />'
    elif k == "black":
        body = '<Slate color="#0B0A09" style={{ zIndex: 2 }} />'
    elif k == "paper":
        marks = []
        for m in s["marks"]:
            x0, y0, x1, y1, at = m[:5]
            kind = m[5] if len(m) > 5 else "box"
            atf = (wf(int(at[1:])) - a) if isinstance(at, str) else at
            marks.append(f'{{ x0: {x0}, y0: {y0}, x1: {x1}, y1: {y1}, at: {atf}, kind: "{kind}" }}')
        body = (f'<Paper src="kino:{M[s["id"]]}" pw={{2210}} ph={{2860}} region={{[{", ".join(map(str, s["region"]))}]}} '
                f'marks={{[{", ".join(marks)}]}} style={{{{ zIndex: 2 }}}} />')
    L.append(f'    <Sequence name="{name}" from={{{a}}} durationInFrames={{{d}}} layout="none">\n      {body}\n    </Sequence>\n')

# captions
starts = []
for p in P:
    starts.append(p[1] if p[0] == "NAME" else p[0])
for j, p in enumerate(P):
    if p[0] == "NAME":
        _, i0, i1 = p
        a = wf(i0) - 1
        nxt = starts[j + 1] if j + 1 < len(P) else None
        b = (wf(nxt) - 1) if nxt is not None else TOTAL
        L.append(f'    <Sequence name="CAP Meet Dario Amodei." from={{{a}}} durationInFrames={{{b - a}}} layout="none">\n'
                 f'      <Name pre="Meet" name="Dario Amodei." preAt={{1}} nameAt={{{wf(i0 + 1) - a}}} y={{62}} />\n    </Sequence>\n')
        continue
    i0, i1, sty = p[0], p[1], p[2]
    ov = p[3] if len(p) > 3 else {}
    opt = p[4] if len(p) > 4 else {}
    if opt.get("card"):
        continue  # white logo cards carry no caption (the logo is the word)
    a = wf(i0) - 1
    nxt = starts[j + 1] if j + 1 < len(P) else None
    b = (wf(nxt) - 1) if nxt is not None else TOTAL
    # a count beat that sits inside this phrase's span ends it early
    for (cw, *_rest) in COUNTS:
        if i1 < cw and (nxt is None or cw < nxt):
            b = min(b, wf(cw) - 1)
    words = []
    for k, i in enumerate(range(i0, i1 + 1)):
        t = ov.get(i, W[i]["text"])
        words.append(f'{{ t: "{esc(t)}"{", b: true" if sty[k] == "b" else ""}, at: {max(0, wf(i) - a)} }}')
    dark = False
    if all(i in PAPER_WORDS for i in range(i0, i1 + 1)): opt = {**opt, "box": True}
    extra = ""
    if "y" in opt: extra += f' y={{{opt["y"]}}}'
    if opt.get("box"): extra += " box"
    if dark: extra += " dark"
    label = " ".join(ov.get(i, W[i]["text"]) for i in range(i0, i1 + 1)).strip()
    L.append(f'    <Sequence name="CAP {esc(label)}" from={{{a}}} durationInFrames={{{b - a}}} layout="none">\n'
             f'      <Cap words={{[{", ".join(words)}]}}{extra} style={{{{ zIndex: 4 }}}} />\n    </Sequence>\n')

for (cw, f0, f1, unit, commas, until) in COUNTS:
    a = wf(cw) - 1
    b = wf(until) - 1
    L.append(f'    <Sequence name="COUNT {unit or "trillion"}" from={{{a}}} durationInFrames={{{b - a}}} layout="none">\n'
             f'      <Count from={{{f0}}} to={{{f1}}} unit="{unit}"{" commas size={84}" if commas else ""} dur={{{14 if not commas else 22}}} style={{{{ zIndex: 4 }}}} />\n    </Sequence>\n')

L.append(f'    <Sequence name="FINISH scanlines + grain" from={{0}} durationInFrames={{{TOTAL}}} layout="none">\n      <Finish style={{{{ zIndex: 9 }}}} />\n    </Sequence>\n')
L.append('  </>;\n}\n')
open(OUT, "w", encoding="utf-8").write("".join(L))
print("shots", len(shots), "phrases", len(P), "-> ", OUT)
lens = sorted((b - a) / FPS for a, b, _ in shots)
print("shot length median %.2f s, min %.2f, max %.2f" % (lens[len(lens) // 2], lens[0], lens[-1]))
