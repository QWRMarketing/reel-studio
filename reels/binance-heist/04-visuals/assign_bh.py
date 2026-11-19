"""Shot assignment v1 for "binance-heist" (assembly track, 2026-11-06).

  python -I assign_bh.py <reel_dir>

Writes 04-visuals/shotlist.json from the plan below (cuts on word onsets, 80 ms lead) and registers the Kino-library
picks (already imported by Kino's own agent) in 06-cut/kino.json media as "kino/<mediaId>" so import_media.py skips
them. The old plan_shots list is kept as shotlist.plan_shots.json.

House rule for this cut (the user, 2026-11-06): "most of the stock is very crowded, it will not look great". Every
full-frame shot is ONE clean subject with room for the caption, so most picks carry a crop {cx, cy, z} in source px.
Clips still busy after the crop carry "swap": "TILE" (TileShot gfx will put them small on a clean page).
Motion pages that don't exist yet are reserved: "gfx": "<Name>", "gfxPending": true, with a footage stand-in.
"""
import json
import os
import shutil
import sys

sys.stdout.reconfigure(encoding="utf-8")
reel = os.path.abspath(sys.argv[1])
LEAD = 0.08
END = 97.40

# Kino-library picks (04-visuals/kino-agent-picks.json): key -> (mediaId, w, h, pick in, pick out, channel)
K = {
    "A01": ("9a817d6d-024b-45b4-ba29-5502cd4aac60", 1920, 1080, 0.5, 2.2, "Reuters"),
    "A03": ("d4df2fb7-2b9a-4ec9-a03b-ac8aa9a33a08", 1920, 1080, 63.4, 65.0, "KBS News"),
    "A04": ("9a817d6d-024b-45b4-ba29-5502cd4aac60", 1920, 1080, 111.0, 113.5, "Reuters"),
    "A05": ("9a817d6d-024b-45b4-ba29-5502cd4aac60", 1920, 1080, 117.0, 119.5, "Reuters"),
    "A06": ("d4df2fb7-2b9a-4ec9-a03b-ac8aa9a33a08", 1920, 1080, 83.3, 85.5, "KBS News"),
    "A07": ("d4df2fb7-2b9a-4ec9-a03b-ac8aa9a33a08", 1920, 1080, 98.5, 100.0, "KBS News"),
    "A08": ("fd2233fb-d7d3-426f-96c7-236830313262", 1920, 1080, 13.0, 15.5, "Sky News"),
    "A09": ("9a817d6d-024b-45b4-ba29-5502cd4aac60", 1920, 1080, 153.0, 155.5, "Reuters"),
    "A10": ("d4df2fb7-2b9a-4ec9-a03b-ac8aa9a33a08", 1920, 1080, 122.6, 124.8, "KBS News"),
    "A11": ("d4df2fb7-2b9a-4ec9-a03b-ac8aa9a33a08", 1920, 1080, 21.7, 23.7, "KBS News"),
    "A12": ("24a6688b-0a1b-4258-94e0-74891e0d109f", 1920, 1080, 1.0, 3.5, "US Department of Justice"),
    "A13": ("6217bc36-7656-4ad4-96e1-96e7985d1b53", 1920, 1080, 2.3, 3.6, "7 News Spotlight"),
    "A14": ("d9be1df6-bec1-44a2-9008-a93b741eb94f", 1920, 1080, 2.5, 3.7, "7 News Spotlight"),
    "A15": ("52ef807d-ddd4-4def-aa1b-2a297dc7bebe", 854, 478, 52.0, 54.0, "Associated Press"),
    "A17": ("add64940-8d47-48b2-8774-e3ad71fe915f", 1920, 1080, 141.8, 143.4, "YouTube (nk-hackers receipt r3)"),
    "A18": ("add64940-8d47-48b2-8774-e3ad71fe915f", 1920, 1080, 110.5, 112.5, "YouTube (nk-hackers receipt r3)"),
}
# Claude picks (04-visuals/claude-footage-picks.json): key -> file under 04-visuals/raw (clips start at the pick's in)
C = {
    "B1": ("raw/B_60min-anthropic-report.mp4", 2.4, "60 Minutes (CBS News)"),
    "B2": ("raw/B_60min-claude-code-terminal.mp4", 1.4, "60 Minutes (CBS News)"),
    "B3": ("raw/B_xbow-traffic-map.mp4", 2.8, "XBOW"),
    "B4": ("raw/B_xbow-findings.mp4", 2.0, "XBOW"),
    "B5": ("raw/B_xbow-exploit-code.mp4", 2.4, "XBOW"),
    "B6": ("raw/B_60ot-terminal-scroll.mp4", 3.0, "60 Minutes Overtime (CBS News)"),
    "B7": ("raw/B_aixcc-orchestrator.mp4", 3.0, "DARPAtv / DEF CON 33"),
    "B8": ("raw/B_taiwanplus-server-room.mp4", 3.0, "TaiwanPlus News"),
    "C1": ("raw/C_silentpush-fake-job-ad.mp4", 2.5, "Silent Push"),
    "C2": ("raw/C_hutchins-recruiter-message.mp4", 3.0, "Marcus Hutchins"),
    "C4": ("raw/C_cbs-suspect-on-call.mp4", 2.0, "CBS News"),
    "C5": ("raw/C_hutchins-assessment-repo.mp4", 3.3, "Marcus Hutchins"),
    "C6": ("raw/C_hutchins-payload-running.mp4", 3.6, "Marcus Hutchins"),
    "D1": ("raw/D_bloomberg-bengaluru-aerial.mp4", 2.2, "Bloomberg Television"),
    "D2": ("raw/D_cdac-soc-analyst.mp4", 1.93, "C-DAC (Govt of India)"),
    "D4": ("raw/D_officechai-hcl-walkin-queue.mp4", 1.7, "OfficeChai"),
    "D5": ("raw/D_iitpatna-students-waiting.mp4", 2.0, "IIT Patna"),
    "D6": ("raw/D_bloomberg-youth-phones.mp4", 1.6, "Bloomberg Television"),
}
# Lift-out receipts: key -> (page, sentence (trimmed to the key clause, exact page wording), phrase)
R = {
    "R01": ("R01", None, "hackers used fake job interviews"),
    "R02": ("R02", "most of it in about 20 minutes starting at 20:05 UTC.", "about 20 minutes"),
    "R03": ("R03", "downloaded a tampered Homebrew installation in order to install a popular AI coding tool", "downloaded a tampered Homebrew installation"),
    "R04": ("R04", "contacted through a legitimate job-hunting platform by an individual posing as a Project Director.", "legitimate job-hunting platform"),
    "R05": ("R05", "The attacker leveraged the compromised computer of engineer B and used an internal AI tool to gain control", "used an internal AI tool to gain control"),
    "R06": ("R06", "moved approximately USD 6.36 billion out of Binance wallets on ten blockchains", "ten blockchains"),
    "R07": ("R07", None, None),
    "R09": ("R09", "Candidate selection begins in middle school as early as 11 or 12 years of age", "as early as 11 or 12 years of age"),
    "R10": ("R10", "broke into websites belonging to more than 100 companies", "more than 100 companies"),
    "R11": ("R11", "roughly US$5,000 worth of tokens, or about US$50 per successful hack.", "about US$50 per successful hack"),
    "R12": ("R12", "74% described those needs as critical or significant.", "74% described those needs as critical or significant"),
    "R13": ("R13", "Budget cuts fell from 51% to 39%, while hiring freezes declined from 54% to 44%.", "hiring freezes declined from 54% to 44%"),
    "R14": ("R14", "WaterPlum actors have infected at least 30,000 devices in more than 100 countries", "infected at least 30,000 devices in more than 100 countries"),
}
NIGHT_TOP = "kino:bb5a4e8e-03e0-4103-9c27-26fc657e5790"  # Korea at night (NASA), from the 31 Oct NK build

# (onset s, src, kind, in (s, offset into the pick / clip), extras)
P = [
    # B01–B04 hook
    (0.00, "A01", "literal", 0.0, {"crop": {"cx": 1000, "cy": 520, "z": 1.0}}),
    (0.93, "gfx", "gfx", 0, {"gfx": {"use": "BinanceDrain", "file": "pages", "props": {"land": 64, "thief": False, "paper": False}}, "quiet": True,
                             "note": "the opening animation (the user's HeistDrain, re-made for Binance); thief hidden until the FBI line"}),
    (4.51, "R02", "receipt", 0, {}),
    (6.29, "A04", "literal", 0.0, {"crop": {"cx": 960, "cy": 520, "z": 1.1}}),
    (7.04, "R01", "receipt", 0, {}),
    (8.36, "R03page", "ui", 0, {"note": "Binance's own report page ('I read their report')"}),
    (9.22, "A08", "literal", 0.0, {"crop": {"cx": 420, "cy": 230, "z": 2.4}, "note": "Sky's CRYPTO HEIST title only"}),
    # B05–B06 June
    (11.56, "A03", "literal", 0.0, {"crop": {"cx": 1100, "cy": 820, "z": 2.0}, "gfx": "HeistTimeline", "gfxPending": True, "note": "June marker; hands on keyboard, interpreter cropped out"}),
    (12.22, "A04", "literal", 1.2, {"crop": {"cx": 1000, "cy": 500, "z": 1.3}}),
    (14.64, "R03", "receipt", 0, {}),
    (16.44, "A10", "archival", 0.0, {"crop": {"cx": 1260, "cy": 330, "z": 2.2}, "note": "Binance co-CEO Richard Teng, tight above the Korean subtitles"}),
    (17.68, "A05", "literal", 0.0, {"crop": {"cx": 900, "cy": 560, "z": 1.2}}),
    (18.80, "A07", "ui", 0.0, {"crop": {"cx": 900, "cy": 400, "z": 2.4}, "note": "two or three rows of the Binance outflow list"}),
    # B07–B08 September
    (20.26, "C2", "ui", 0.0, {"crop": {"cx": 385, "cy": 289, "z": 1.87}, "gfx": "HeistTimeline", "gfxPending": True, "note": "September marker; recruiter chat panel only (no face)"}),
    (21.04, "R04", "receipt", 0, {}),
    (23.20, "C5", "ui", 0.0, {"crop": {"cx": 960, "cy": 520, "z": 1.25}, "note": "the take-home test README"}),
    (25.23, "C6", "ui", 0.0, {"crop": {"cx": 900, "cy": 350, "z": 1.6}, "note": "the hidden 'API key' that is the attacker's address"}),
    # B09 October
    (26.73, "B2", "ui", 0.0, {"gfx": "HeistTimeline", "gfxPending": True, "note": "October marker; an AI coding agent working"}),
    (27.41, "R05", "receipt", 0, {}),
    (29.77, "B6", "literal", 0.0, {"crop": {"cx": 1200, "cy": 540, "z": 1.0}, "note": "60 Overtime bug cropped"}),
    # B10–B13 the night
    (31.03, "B5", "ui", 0.0, {"crop": {"cx": 700, "cy": 450, "z": 1.7}}),
    (31.97, "A03", "literal", 0.4, {"crop": {"cx": 700, "cy": 380, "z": 1.6}, "note": "the two trading monitors only"}),
    (34.73, "A06", "literal", 0.0, {"crop": {"cx": 700, "cy": 450, "z": 1.3}, "gfx": "SignedPrint", "gfxPending": True, "note": "code reflected in glasses"}),
    (35.93, "A07", "ui", 0.2, {"crop": {"cx": 900, "cy": 520, "z": 2.4}, "gfx": "SignedPrint", "gfxPending": True}),
    (38.69, "A09", "ui", 0.0, {"crop": {"cx": 800, "cy": 520, "z": 1.4}, "note": "Reuters BTC chart"}),
    (40.07, "R06", "receipt", 0, {}),
    (41.73, "A08", "ui", 0.8, {"crop": {"cx": 590, "cy": 420, "z": 1.9}, "note": "'Deposits and withdrawals have been suspended'"}),
    (43.40, "A09", "ui", 1.2, {"crop": {"cx": 1100, "cy": 600, "z": 1.6}, "note": "the falling end of the chart ('draining')"}),
    # B14–B17 the thief
    (45.28, "R07", "receipt", 0, {}),
    (46.88, "gfx", "gfx", 0, {"gfx": {"use": "NightMap", "file": "pages", "props": {"name": "North Korea at night", "src": NIGHT_TOP, "view": "top", "paper": False}},
                              "note": "Korea at night (from the 31 Oct opening); caption: THE THIEF / North Korea in red"}),
    (47.82, "A13", "archival", 0.0, {"crop": {"cx": 1080, "cy": 380, "z": 1.9}, "cap": "lower", "note": "Kim Jong Un; 7News bug cropped; caption low, off his face"}),
    (49.42, "A14", "archival", 0.0, {"crop": {"cx": 900, "cy": 470, "z": 1.2}, "note": "Pyongyang street; bug cropped"}),
    (50.02, "A15", "archival", 0.0, {"note": "AP 2013, Kim Il Sung University e-library (854x478 source)"}),
    (51.02, "A17", "archival", 0.0, {}),
    (52.18, "R09", "receipt", 0, {}),
    # B18–B25 the twist
    (53.62, "slate", "slate", 0, {"punch": "crazy"}),
    (55.15, "A18", "archival", 0.0, {"crop": {"cx": 960, "cy": 520, "z": 1.3}, "swap": "TILE", "note": "kids around a CRT: crowded, TileShot later"}),
    (56.57, "B1", "ui", 0.0, {"note": "Anthropic's report on the AI-orchestrated espionage campaign"}),
    (57.37, "B3", "ui", 0.0, {"crop": {"cx": 900, "cy": 330, "z": 1.8}, "gfx": "SwarmNodes", "gfxPending": True}),
    (59.45, "B4", "ui", 0.0, {"gfx": "SwarmNodes", "gfxPending": True}),
    (61.01, "B5", "ui", 0.8, {"crop": {"cx": 760, "cy": 500, "z": 1.8}, "gfx": "SwarmNodes", "gfxPending": True}),
    (62.51, "B6", "literal", 0.8, {"crop": {"cx": 1200, "cy": 540, "z": 1.0}, "gfx": "SwarmNodes", "gfxPending": True}),
    (63.75, "B7", "ui", 0.0, {"crop": {"cx": 835, "cy": 490, "z": 1.43}, "gfx": "SwarmNodes", "gfxPending": True, "note": "visualiser only, speaker PiP cropped"}),
    (66.00, "B8", "literal", 0.0, {"crop": {"cx": 960, "cy": 600, "z": 1.1}}),
    (68.14, "R10", "receipt", 0, {}),
    (70.28, "R11", "receipt", 0, {"gfx": "PriceTag", "gfxPending": True}),
    # B26–B31 the paradox
    (71.98, "D1", "literal", 0.0, {"crop": {"cx": 700, "cy": 400, "z": 1.6}, "swap": "TILE", "note": "Bengaluru aerial: still busy (clutter 0.72), TileShot later"}),
    (73.46, "D2", "literal", 0.0, {"crop": {"cx": 960, "cy": 520, "z": 1.05}}),
    (75.18, "R12", "receipt", 0, {"gfx": "SplitBar", "gfxPending": True}),
    (78.11, "R13", "receipt", 0, {"gfx": "SplitBar", "gfxPending": True}),
    (80.25, "D4", "literal", 0.0, {"crop": {"cx": 1000, "cy": 480, "z": 1.5}, "swap": "TILE", "note": "HCL walk-in queue: blurry 2016 phone crowd, TileShot later"}),
    (81.09, "D5", "literal", 0.0, {"crop": {"cx": 1000, "cy": 540, "z": 1.1}}),
    (81.99, "C1", "ui", 0.0, {"crop": {"cx": 960, "cy": 310, "z": 1.75}, "swap": "TILE", "note": "headline + donut only; contact block never shown; busy infographic, TileShot later"}),
    (84.25, "A11", "literal", 0.0, {"crop": {"cx": 900, "cy": 520, "z": 1.4}, "note": "flag in code; interpreter cropped"}),
    (85.30, "C4", "archival", 0.0, {"note": "CBS: suspected North Korean applicant on a video call"}),
    (86.22, "C5", "ui", 1.6, {"crop": {"cx": 960, "cy": 520, "z": 1.25}}),
    (87.22, "C6", "ui", 1.8, {"crop": {"cx": 900, "cy": 350, "z": 1.6}}),
    (88.89, "R14", "receipt", 0, {"gfx": "MultiplyLaptops", "gfxPending": True}),
    # B32–B33 close
    (90.17, "C2", "ui", 1.0, {"crop": {"cx": 385, "cy": 289, "z": 1.87}}),
    (92.35, "A12", "archival", 0.0, {"crop": {"cx": 1600, "cy": 270, "z": 2.2}, "cap": "lower", "note": "one FBI poster (Park Jin Hyok), generic 'North Korea's hackers', not a Binance suspect"}),
    (94.24, "A01", "literal", 0.9, {"crop": {"cx": 900, "cy": 470, "z": 1.3}}),
    (95.46, "gfx", "gfx", 0, {"gfx": {"use": "BinanceDrain", "file": "pages", "props": {"land": 24, "thief": True, "paper": False}}, "quiet": True,
                              "gfxPending": True, "gfxName": "CrackClose", "note": "loops to the opening drain, now with the thief named"}),
]

words = json.load(open(os.path.join(reel, "03-voice", "words.json"), encoding="utf-8"))
beats = json.load(open(os.path.join(reel, "03-voice", "beats-timed.json"), encoding="utf-8"))
sl = os.path.join(reel, "04-visuals", "shotlist.json")
bk = os.path.join(reel, "04-visuals", "shotlist.plan_shots.json")
if os.path.exists(sl) and not os.path.exists(bk):
    shutil.copy(sl, bk)


def beat_at(t):
    wi = next((i for i, w in enumerate(words) if w["s"] >= t - 0.02), len(words) - 1)
    for b in beats:
        if "words" in b and b["words"][0] <= wi <= b["words"][1]:
            return b["id"]
    return beats[-1]["id"]


shots = []
for i, (t, src, kind, tin, ex) in enumerate(P):
    t0 = 0.0 if i == 0 else round(t - LEAD, 3)
    t1 = END if i + 1 == len(P) else round(P[i + 1][0] - LEAD, 3)
    spoken = " ".join(w["w"] for w in words if t0 <= w["s"] < t1)
    s = {"shot": f"S{i + 1:03d}", "beat": beat_at(t + 0.05), "t0": t0, "t1": t1, "kind": kind, "type": "none", "spoken": spoken}
    dur = t1 - t0
    if src == "gfx":
        s.update({"asset": None, "status": "built", "gfx": ex["gfx"]})
    elif src == "slate":
        s.update({"asset": None, "status": "built", "punch": ex.get("punch")})
    elif src in R:
        rid, sentence, phrase = R[src]
        a = {"path": f"05-receipts/pages/{rid}.png", "licence": "screenshot of a public page (receipt)"}
        if sentence:
            a["sentence"] = sentence
        if phrase:
            a["phrase"] = phrase
        s.update({"asset": a, "status": "approved"})
    elif src == "R03page":
        s.update({"asset": {"path": "05-receipts/pages/R03.png", "licence": "screenshot of Binance's report"}, "status": "approved", "look": "none"})
    elif src in K:
        mid, w, h, pin, pout, ch = K[src]
        start = pin + tin
        if start + dur > pout + 0.6:  # stay inside the approved moment (a little run-on is fine)
            start = max(pin, pout + 0.6 - dur)
        s.update({"asset": {"path": f"kino/{mid}", "in": round(start, 2), "source": src, "licence": f"editorial excerpt, credit {ch}"}, "status": "approved"})
    elif src in C:
        f, ln, ch = C[src]
        start = max(0.0, min(tin, ln - dur - 0.03))
        s.update({"asset": {"path": f, "in": round(start, 2), "source": src, "licence": f"editorial excerpt, credit {ch}"}, "status": "approved"})
        if dur > ln + 0.05:
            s["short"] = round(dur - ln, 2)  # the clip runs out: it freezes on its last frame for this long
    else:
        raise SystemExit(f"unknown source {src}")
    for k in ("crop",):
        if k in ex and s.get("asset"):
            s["asset"]["crop"] = ex[k]
    for k in ("swap", "note", "quiet", "look", "cap"):
        if k in ex:
            s[k] = ex[k]
    if isinstance(ex.get("gfx"), str) or ex.get("gfxName"):
        s["gfxSlot"] = ex.get("gfxName") or ex["gfx"]
    if ex.get("gfxPending"):
        s["gfxPending"] = True
    shots.append(s)
json.dump(shots, open(sl, "w", encoding="utf-8"), indent=1, ensure_ascii=False)

kp = os.path.join(reel, "06-cut", "kino.json")
kino = json.load(open(kp, encoding="utf-8"))
kino.setdefault("media", {})
for mid, w, h, *_ in K.values():
    kino["media"][f"kino/{mid}"] = {"id": mid, "w": w, "h": h}
json.dump(kino, open(kp, "w", encoding="utf-8"), indent=1, ensure_ascii=False)

short = [(s["shot"], s["short"]) for s in shots if s.get("short")]
print(f"{len(shots)} shots · {sum(1 for s in shots if s.get('gfxPending'))} gfx-pending · {sum(1 for s in shots if s.get('swap') == 'TILE')} TILE"
      f" · {60 * len(shots) / END:.0f} cuts/min · clips too short: {short or 'none'}")
