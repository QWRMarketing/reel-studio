"""Film 2 "The queue" (@founded style): word-timed storyboard -> Kino App.tsx (unrolled Sequences).
Run: .venv/Scripts/python.exe -I storyboard.py
"""
import json, os

FPS = 24
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.expandvars(os.environ.get("KINO_APP", r"%USERPROFILE%\.kino\Projects.nosync\JbcLWXfDsO\App.tsx"))  # set KINO_APP to your Kino project mountDirApp.tsx
W = json.load(open(os.path.join(ROOT, "vo", "words.json")))
TOTAL = 1705  # 71.02 s

def fr(t): return int(round(t * FPS))
def wf(i): return fr(W[i]["start"])

M = dict(
    vo="b6e80389-9650-4987-b753-038d1ead641e", music="1863d103-fee5-439e-a083-674ec0eeccfb", ticker="a6e4fd8f-d928-4560-9412-1725cb0422cf",
    l_anth="6930698c-c5a4-4513-9f04-ddd68356287b", l_goog="bccd65bf-eb4a-4dcc-ad1b-6d625d5234d9", l_nv="b169366a-050b-464e-b367-8b914749b5a4",
    l_ms="93b238f4-be90-48a8-9da2-dac72541f3fd", l_amd="4fd0541c-a25d-475a-893c-faea7d428bc0", l_bc="f696b91e-f7d2-4a64-bbc4-211c36496dca",
    l_mu="e601796a-5e75-41ea-bdc1-17d9cf613daf", l_tsmc="b76b6aaa-1f64-4147-9eaf-96cf20e5a022", l_amzn="e4d62508-1bf4-4772-b1f5-a1dc16d6340f",
    wafer="21948724-8b99-4647-a973-8c0324c104db", moneym="d29d8a62-677b-4ffa-ae9f-e5889c2b4426", calc="c981acd8-e892-44b3-9c42-2d21c992d627",
    die="785b2465-c362-4845-b53e-4cb5364da29e", pcb="4928c0ba-1312-4c11-8d22-0f39420f8c32", aisle="e458ae48-3a40-4922-abab-90a89e7dd60f",
    bulbs="aca2de43-a3a4-41cf-956a-f572f9163df4", burn="f7cf6be8-9798-44b7-b134-e8d0afa626bd", papers="3cbbc7ec-74f4-418c-9a41-55057c602829",
    redline="1e606692-dd7d-45ed-9c17-4253feafcdd1", crowd="92aba3fb-7028-4cbc-a8e7-508f9486cca3", towers="978e9b36-0788-4b02-b528-b8e47933940e",
    build="e7977df6-f7ac-4d35-96a3-bc8a63c0f235", build2="6e236870-b5e3-4790-99f5-17dcb8f98980", rail="8195304f-d241-49ae-a59b-f6c7ecf19724",
    dock="9bbe1935-3439-4f7a-a160-6303618e4ac1", board="0bfa6241-e7e7-49d9-b27f-8bd2378acda0", computex="01096f97-82c6-42f7-94af-e9fa48583999",
    taipei="03967af9-ea6e-4d65-b754-24f5e74aab31", aerial="b5a85848-7d6e-4b18-abbc-2ed03c06a2df", mgsup="28b0bd22-6a57-4985-926d-9f79b32ccd78", mgtix="3f019604-74e9-47a6-b566-96fb301a56ef", dcbuild="db26c2f8-51a2-4e83-a88a-4223c2525d83", cof="f862f338-9642-4d3d-a4d6-6c674c01ef5e",
)
K = lambda k: f'"kino:{M[k]}"'
SUPPLIERS = ["l_goog", "l_nv", "l_ms", "l_amd", "l_bc", "l_mu", "l_tsmc"]

# shots: cut on the word index (1 frame early). k: v=video, card, red, black, mg (raw JSX body)
S = [
    dict(w=0,   n="ticker in the street (listing)", k="v", id="ticker", ss=3.0, cx=50, dim=0.72),
    dict(w=1,   n="ticker, further along the board (listed)", k="v", id="ticker", ss=8.6, cx=40, move="in", dim=0.72),
    dict(w=4,   n="wafer in a fab tool (suppliers)", k="v", id="wafer", ss=10.0, cx=40),
    dict(w=8,   n="money counting machine + $26B", k="v", id="moneym", ss=6.5, cx=50, dim=0.8, punch_w=10),
    dict(w=12,  n="hand on a calculator, small stacks", k="v", id="calc", ss=0.5, cx=45, move="out", dim=0.85),
    dict(w=15,  n="BLACK None of it votes.", k="black"),
    dict(w=19,  n="MOTIONMAXXING the seven suppliers on the wafer (Claude-made)", k="v", id="mgsup", ss=0.0, cx=50, move="none"),
    dict(w=34,  n="chip die macro (chips)", k="v", id="die", ss=63.0, cx=50),
    dict(w=37,  n="circuit board macro (memory)", k="v", id="pcb", ss=5.5, cx=18),
    dict(w=39,  n="server aisle (cloud)", k="v", id="aisle", ss=30.0, cx=48, dim=0.85),
    dict(w=45,  n="MG 28.4% dot grid fills", k="mg", body=None),
    dict(w=54,  n="fab campus aerial (the company)", k="v", id="aerial", ss=118.5, cx=50, dim=0.85),
    dict(w=59,  n="MG dot grid empties (no votes)", k="mg", body=None),
    dict(w=63,  n="Edison bulbs (the vote went elsewhere)", k="v", id="bulbs", ss=21.2, cx=42, punch_w=67, dim=0.68),
    dict(w=69,  n="MG one share certificate", k="mg", body=None),
    dict(w=73,  n="Anthropic co-founders at the table (held by the founders)", k="v", id="cof", ss=61.0, cx=50),
    dict(w=77,  n="MG certificate + 50.1% vote meter", k="mg", body=None),
    dict(w=86,  n="burning $100 bills + $0", k="v", id="burn", ss=4.0, cx=35),
    dict(w=92,  n="burning bills, full flame (not one dollar)", k="v", id="burn", ss=12.4, cx=50, move="out"),
    dict(w=95,  n="MG the trust: 4 of 7 seats, 0 shares", k="mg", body=None),
    dict(w=108, n="papers under a lamp (the filing)", k="v", id="papers", ss=1.0, cx=55, dim=0.72),
    dict(w=112, n="papers, the red pencil (safety decisions)", k="v", id="papers", ss=10.8, cx=62, dim=0.72, move="in"),
    dict(w=114, n="red price line falling", k="v", id="redline", ss=2.5, cx=60),
    dict(w=117, n="red price line, the drop (stockholder value)", k="v", id="redline", ss=6.7, cx=60, move="out"),
    dict(w=119, n="crowd at night (the public)", k="v", id="crowd", ss=1167.0, cx=40),
    dict(w=122, n="crowd at night, walking in (the economics)", k="v", id="crowd", ss=1173.6, cx=50, move="in"),
    dict(w=124, n="RED SLATE here is the part that matters", k="red"),
    dict(w=130, n="cooling towers, backlit steam (power)", k="v", id="towers", ss=9.5, cx=42, dim=0.85, punch_w=134),
    dict(w=137, n="data centre construction aerial + $895.4B", k="v", id="dcbuild", ss=1.6, cx=55, dim=0.85, punch_w=140),
    dict(w=143, n="construction, second angle", k="v", id="build2", ss=228.0, cx=50, dim=0.85, punch_w=145),
    dict(w=148, n="server aisle (chips and data centres)", k="v", id="aisle", ss=34.0, cx=50, dim=0.85, punch_w=151),
    dict(w=153, n="MG promised vs earned bars", k="mg", body=None),
    dict(w=160, n="queue hall (archive)", k="v", id="rail", ss=115.4, cx=52),
    dict(w=164, n="queue hall, at the counter (a place in line)", k="v", id="rail", ss=123.8, cx=50, move="in"),
    dict(w=167, n="MOTIONMAXXING the ration counter and the ticket (Claude-made)", k="v", id="mgtix", ss=0.0, cx=50, move="none"),
    dict(w=189, n="circuit board + Google pill", k="v", id="board", ss=3.0, cx=50, pill="l_goog"),
    dict(w=192, n="Nvidia GPU board unveiled + Nvidia pill", k="v", id="computex", ss=1943.0, cx=40, pill="l_nv"),
    dict(w=195, n="Jensen beside the board", k="v", id="computex", ss=1960.6, cx=50),
    dict(w=201, n="BLACK never needed a vote.", k="black"),
    dict(w=205, n="money machine (the commodity)", k="v", id="moneym", ss=2.0, cx=45, dim=0.8),
    dict(w=209, n="money machine, a fresh bill (the commodity)", k="v", id="moneym", ss=14.5, cx=50, dim=0.8, move="in"),
    dict(w=211, n="people waiting at a kerb at night (the line)", k="v", id="taipei", ss=6484.5, cx=68, rate=0.02, punch_w=215),
]

shots = []
for i, s in enumerate(S):
    a = max(0, wf(s["w"]) - 1) if i else 0
    b = (max(0, wf(S[i + 1]["w"]) - 1)) if i + 1 < len(S) else TOTAL
    shots.append((a, b, s))
start = {s["w"]: a for a, b, s in shots}
rel = lambda w0, wi: wf(wi) - 1 - start[w0]
for a, b, s in shots:
    if s["k"] != "mg" or s["body"] is not None: continue
    w0 = s["w"]
    if w0 == 59: s["body"] = f'<DotGrid pct={{28.4}} fillAt={{-40}} fillDur={{1}} hollowAt={{{rel(59, 60)}}} plate="kino:{M['aerial']}" trim={{2760}} logos={{[{K("l_amzn")}, {K("l_goog")}]}} style={{{{ zIndex: 2 }}}} />'
    if w0 == 45: s["body"] = f'<DotGrid pct={{28.4}} fillAt={{{rel(45, 50)}}} fillDur={{24}} hollowAt={{9999}} plate="kino:{M['aerial']}" trim={{2640}} logos={{[{K("l_amzn")}, {K("l_goog")}]}} style={{{{ zIndex: 2 }}}} />'
    if w0 == 69: s["body"] = f'<Certificate sealAt={{{rel(69, 71)}}} meterAt={{9999}} plate="kino:{M['papers']}" trim={{24}} style={{{{ zIndex: 2 }}}} />'
    if w0 == 77: s["body"] = f'<Certificate sealAt={{-30}} meterAt={{{rel(77, 79)}}} meterDur={{22}} plate="kino:{M['papers']}" trim={{110}} style={{{{ zIndex: 2 }}}} />'
    if w0 == 95: s["body"] = f'<Seats redAt={{{rel(95, 98)}}} zeroAt={{{rel(95, 105)}}} plate="kino:{M['bulbs']}" trim={{480}} style={{{{ zIndex: 2 }}}} />'
    if w0 == 153: s["body"] = f'<Bars aAt={{1}} bAt={{{rel(153, 157)}}} plate="kino:{M['dcbuild']}" trim={{60}} style={{{{ zIndex: 2 }}}} />'
    if w0 == 177: s["body"] = f'<Ticket number="895" printAt={{{rel(177, 185)}}} logos={{[' + ", ".join(K(x) for x in SUPPLIERS) + ']} style={{ zIndex: 2 }} />'

# caption phrases: (first, last, styles b/s, overrides, opts)  opts: y, box, dark, hide
P = [
    (0, 3, "bsss"), (4, 7, "sssb"), (8, 8, "s"), (12, 14, "ssb"),
    (15, 18, "sssb"),
    (19, 31, "", {}, {"hide": True}),  # logo cards carry the names
    (32, 33, "bb"), (34, 36, "ssb"), (37, 38, "sb"), (39, 44, "ssbsss"),
    (45, 49, "bsbss"), (50, 53, "bbbb", {50: "28.4%", 51: "", 52: "", 53: ""}), (54, 58, "sssss"), (59, 62, "sbss"),
    (63, 68, "ssbsss"), (69, 72, "ssbb"), (73, 76, "sssb"),
    (77, 85, "sssss sss".replace(" ", ""), {79: "50.1%", 80: "", 81: "", 82: ""}, {"bold": [79]}),
    (86, 91, "ssbssb"), (92, 94, "sbb", {}, {"hide": True}),
    (95, 102, "sbsbsssb"), (103, 107, "sbssb"),
    (108, 113, "sbsssb"), (114, 118, "ssbbb"), (119, 123, "sbbsb"),
    (124, 129, "ssssb"), (130, 136, "sbsssbs"),
    (137, 139, "bsb"), (140, 147, "", {}, {"hide": True}), (148, 152, "sbsbb"),
    (153, 159, "bbsbbbb", {157: "$17", 158: "billion.", 159: ""}, {"y": 24}),
    (160, 166, "ssssbsb"), (167, 172, "bssbbb", {}, {"y": 82, "box": True}),
    (173, 176, "bssb", {}, {"y": 82, "box": True}), (177, 182, "sbbsss", {}, {"y": 82, "box": True}), (183, 188, "ssbbsb", {}, {"y": 82, "box": True}),
    (189, 191, "bsb"), (192, 194, "bsb"), (195, 200, "sbssbb", {}, {"y": 72}), (201, 204, "sbsb"),
    (205, 210, "sbbssb"), (211, 217, "sbssssb"),
]
COUNTS = [  # (word index, from, to, unit, decimals, until-word)
    (9, 0, 26, "BILLION", 0, 12),
    (92, 1, 0, "", 0, 95),
    (140, 0, 895.4, "BILLION", 1, 148),
]

def esc(t): return t.replace("\\", "\\\\").replace('"', '\\"')
L = ['import React from "react";\nimport { Sequence, interpolate } from "remotion";\nimport { Audio } from "@remotion/media";\n'
     'import { Shot, Finish, Cap, Slate, Card, Count, RED } from "./founded";\n'
     'import { LogoGrid, DotGrid, Certificate, Seats, Bars, Ticket, NowServing, LogoPill } from "./mg";\n\n'
     '/* "Anthropic - the queue (founded, 9:16)". Generated by C:\\Users\\Asus\\Videos\\Kino\\anthropic-queue\\build\\storyboard.py.\n'
     '   Voice: Artlist "Gloom" (Cartesia Sonic 2). Music: Artlist "God Particle" (Out of Flux). Motion graphics: mg.tsx (Claude-made). */\n'
     'export default function App() {\n  return <>\n']
L.append(f'    <Sequence name="VO (Gloom)" from={{0}} durationInFrames={{{TOTAL}}} layout="none">\n      <Audio src="kino:{M["vo"]}" />\n    </Sequence>\n')
L.append(f'    <Sequence name="MUSIC God Particle" from={{0}} durationInFrames={{{TOTAL}}} layout="none">\n'
         f'      <Audio src="kino:{M["music"]}" volume={{(f: number) => interpolate(f, [0, 10, {TOTAL - 40}, {TOTAL}], [0, 0.38, 0.38, 0], {{ extrapolateLeft: "clamp", extrapolateRight: "clamp" }})}} />\n    </Sequence>\n')
for idx, (a, b, s) in enumerate(shots):
    name = f'{idx + 1:02d} {esc(s["n"])}'
    k = s["k"]
    if k == "v":
        props = [f'src="kino:{M[s["id"]]}"', f'trimBefore={{{int(round(s["ss"] * FPS))}}}', f'cx={{{s.get("cx", 50)}}}', f'cy={{{s.get("cy", 50)}}}', f'move="{s.get("move", "in" if idx % 3 else "out")}"']
        for key in ("zoom", "rate", "dim"):
            if key in s: props.append(f'{key}={{{s[key]}}}')
        if "punch_w" in s: props.append(f'punch={{{max(0, wf(s["punch_w"]) - 1) - a}}}')
        body = f'<Shot {" ".join(props)} style={{{{ zIndex: 1 }}}} />'
    elif k == "card": body = f'<Card src="kino:{M[s["id"]]}" width={{{s["lw"]}}} style={{{{ zIndex: 2 }}}} />'
    elif k == "red": body = '<Slate color={RED} style={{ zIndex: 2 }} />'
    elif k == "black": body = '<Slate color="#0B0A09" style={{ zIndex: 2 }} />'
    else: body = s["body"]
    L.append(f'    <Sequence name="{name}" from={{{a}}} durationInFrames={{{b - a}}} layout="none">\n      {body}\n    </Sequence>\n')
    if s.get("pill"):
        L.append(f'    <Sequence name="{idx + 1:02d}b logo pill" from={{{a}}} durationInFrames={{{b - a}}} layout="none">\n      <LogoPill src="kino:{M[s["pill"]]}" y={{24}} style={{{{ zIndex: 3 }}}} />\n    </Sequence>\n')
# TSMC "partners" stays on screen (owner's note: the placement list names TSMC partners, not TSMC itself)
ts = [x for x in shots if x[2]["w"] == 19][0]
L.append(f'    <Sequence name="CAP partners (dark, on the TSMC card)" from={{{ts[0]}}} durationInFrames={{{ts[1] - ts[0]}}} layout="none">\n'
         f'      <Cap words={{[{{ t: "partners.", at: {max(0, wf(31) - 1 - ts[0])} }}]}} y={{60}} style={{{{ zIndex: 4 }}}} />\n    </Sequence>\n')
starts = [p[0] for p in P]
for j, p in enumerate(P):
    i0, i1, sty = p[0], p[1], p[2]
    ov = p[3] if len(p) > 3 else {}
    opt = p[4] if len(p) > 4 else {}
    if opt.get("hide"): continue
    a = wf(i0) - 1
    nxt = starts[j + 1] if j + 1 < len(P) else None
    b = (wf(nxt) - 1) if nxt is not None else TOTAL
    for (cw, *_r) in COUNTS:
        if i1 < cw and (nxt is None or cw < nxt): b = min(b, wf(cw) - 1)
    words = []
    for kk, i in enumerate(range(i0, i1 + 1)):
        t = ov.get(i, W[i]["text"])
        bold = (sty[kk] == "b") if kk < len(sty) else False
        if i in opt.get("bold", []): bold = True
        words.append(f'{{ t: "{esc(t)}"{", b: true" if bold else ""}, at: {max(0, wf(i) - a)} }}')
    extra = (f' y={{{opt["y"]}}}' if "y" in opt else "") + (" box" if opt.get("box") else "") + (" dark" if opt.get("dark") else "")
    label = " ".join(ov.get(i, W[i]["text"]) for i in range(i0, i1 + 1)).strip()
    L.append(f'    <Sequence name="CAP {esc(label)[:60]}" from={{{a}}} durationInFrames={{{b - a}}} layout="none">\n'
             f'      <Cap words={{[{", ".join(words)}]}}{extra} style={{{{ zIndex: 4 }}}} />\n    </Sequence>\n')
for (cw, f0, f1, unit, dec, until) in COUNTS:
    a = wf(cw) - 1; b = wf(until) - 1
    L.append(f'    <Sequence name="COUNT {unit or "zero"} {f1}" from={{{a}}} durationInFrames={{{b - a}}} layout="none">\n'
             f'      <Count from={{{f0}}} to={{{f1}}} unit="{unit}" decimals={{{dec}}} dur={{{12 if f1 else 8}}} style={{{{ zIndex: 4 }}}} />\n    </Sequence>\n')
L.append(f'    <Sequence name="FINISH scanlines + grain" from={{0}} durationInFrames={{{TOTAL}}} layout="none">\n      <Finish style={{{{ zIndex: 9 }}}} />\n    </Sequence>\n')
L.append('  </>;\n}\n')
open(OUT, "w", encoding="utf-8").write("".join(L))
lens = sorted((b - a) / FPS for a, b, _ in shots)
print("shots", len(shots), "phrases", len(P), "median %.2f s max %.2f" % (lens[len(lens) // 2], lens[-1]))
