"""Shot assignment v2 for "binance-heist": storyboard-driven (04-visuals/STORYBOARD.md), 2026-11-06.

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
    "C3": ("raw/C_cbs-interviewers-call.mp4", 1.4, "CBS News"),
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
    "R08": ("R08", None, "absurd rhetoric and nothing new"),
    "R09": ("R09", "Candidate selection begins in middle school as early as 11 or 12 years of age", "as early as 11 or 12 years of age"),
    "R10": ("R10", "broke into websites belonging to more than 100 companies", "more than 100 companies"),
    "R11": ("R11", "roughly US$5,000 worth of tokens, or about US$50 per successful hack.", "about US$50 per successful hack"),
    "R12": ("R12", "74% described those needs as critical or significant.", "74% described those needs as critical or significant"),
    "R13": ("R13", "Budget cuts fell from 51% to 39%, while hiring freezes declined from 54% to 44%.", "hiring freezes declined from 54% to 44%"),
    "R14": ("R14", "WaterPlum actors have infected at least 30,000 devices in more than 100 countries", "infected at least 30,000 devices in more than 100 countries"),
}
NIGHT_TOP = "kino:bb5a4e8e-03e0-4103-9c27-26fc657e5790"  # Korea at night (NASA), from the 31 Oct NK build

# Motion inserts (motionmaxxing, 04-visuals/motion/SPEC.md): name -> the line it starts on. Each clip begins 0.2 s
# before its line, so the in-point for a shot starting at t is (t - line start) + 0.2.
M = {"05_search-install": "B05", "06_team-chart": "B06", "07_recruiter": "B07", "09_ai-tool": "B09",
     "10_approval-queue": "B10", "11_signed": "B11", "13_still-draining": "B13", "20-24_swarm": "B20",
     "25_price": "B25", "30_call": "B30", "31_laptops": "B31", "32_zip": "B32"}
_words = json.load(open(os.path.join(reel, "03-voice", "words.json"), encoding="utf-8"))
_beats = {b["id"]: b for b in json.load(open(os.path.join(reel, "03-voice", "beats-timed.json"), encoding="utf-8"))}


def L(bid):
    return round(_beats[bid]["start"], 2)


def W(bid, word):
    """Onset of the first word in line bid that starts with `word` (case-insensitive)."""
    a, b = _beats[bid]["words"]
    for w in _words[a:b + 1]:
        if w["w"].lower().strip(".,:;!?\"'").startswith(word.lower()):
            return round(w["s"], 2)
    raise SystemExit(f"{word!r} not in {bid}")


# The 31 Oct North Korea build's footage, already in the Kino library (user, 2026-11-06: "we have made the north
# korea videos before, take stock from there"). key -> (mediaId, w, h, in s, out s, credit); in-points from that build.
K.update({
    "PY_STREET": ("7e292c0b-03c2-4c47-a1fb-537cf2ae1951", 1920, 1080, 46.0, 48.0, "BBC News (r1)"),
    "PY_HELI": ("c6820980-8236-4811-a94b-97e90b26ec5e", 1920, 1080, 8.0, 10.0, "Donny Ferguson, CC BY 3.0"),
    "KIDS_DESKS": ("add64940-8d47-48b2-8774-e3ad71fe915f", 1920, 1080, 30.5, 32.0, "YouTube (nk-hackers r3)"),
    "FLAG_CRT": ("add64940-8d47-48b2-8774-e3ad71fe915f", 1920, 1080, 83.5, 85.0, "YouTube (nk-hackers r3)"),
    "LAB_ROWS": ("add64940-8d47-48b2-8774-e3ad71fe915f", 1920, 1080, 181.0, 182.5, "YouTube (nk-hackers r3)"),
    "SOLDIERS": ("e93ecc6f-948f-464a-9d3e-a794cad50622", 1920, 1080, 82.5, 84.0, "National Geographic (r6)"),
    "VIDEO_CALL": ("d854fd2e-5eb2-4066-8fe7-48e481a75c7a", 1920, 1080, 5.0, 7.0, "stock (S06)"),
    "FLIP_CLOCK": ("3859d4ea-22b9-4a50-b3ea-489d1528b2b3", 1920, 1080, 0.5, 2.0, "archive"),
    "CASH": ("4eb20fba-5c9a-4327-b4d2-d001411124da", 1920, 1080, 6.0, 7.5, "stock (S08)"),
    "STARLINGS": ("4ba4b12e-8428-454c-b864-6ed0290b1928", 1440, 810, 3.6, 5.5, "Karen Roe, CC BY 2.0"),
    "GLASS": ("f020a6ae-05fa-4b87-87a5-15a54d80da38", 1920, 1080, 2.0, 3.0, "stock"),
})
NIGHT = {"use": "NightMap", "file": "pages", "props": {"name": "North Korea at night", "src": NIGHT_TOP, "view": "top", "paper": False}}
# (onset s, src, kind, in (s, offset into the pick / clip; None for motion), extras)
P = [
    # 1 hook: the Binance mark, then the drain
    (0.00, "A01", "literal", 0.0, {"crop": {"cx": 1000, "cy": 520, "z": 1.0}}),
    (W("B01", "hackers"), "gfx", "gfx", 0, {"gfx": {"use": "BinanceDrain", "file": "pages", "props": {"land": 64, "thief": False, "paper": False}}, "quiet": True}),
    # 2 twenty minutes: TRM receipt
    (L("B02"), "R02", "receipt", 0, {}),
    # 3 the way in: the real video-call interview, then CNBC
    (L("B03"), "C3", "literal", 0.0, {"note": "CBS: interviewers on a laptop video call"}),
    (W("B03", "was"), "VIDEO_CALL", "literal", 0.0, {"note": "a remote video interview (old NK build)"}),
    (W("B03", "fake"), "R01", "receipt", 0, {}),
    # 4 the report, plays like a heist
    (L("B04"), "R03page", "ui", 0, {"note": "Binance's own report"}),
    (W("B04", "plays"), "A08", "literal", 0.0, {"crop": {"cx": 420, "cy": 230, "z": 2.4}, "note": "Sky's CRYPTO HEIST title (film beat only if approved)"}),
    (W("B04", "heist"), "CASH", "literal", 0.0, {"note": "a counting machine: the heist feeling"}),
    # 5 June: search -> install (motion)
    (L("B05"), "M:05_search-install", "gfx", None, {}),
    # 6 Binance catches it (receipt), who runs the wallets (team chart)
    (L("B06"), "R03", "receipt", 0, {}),
    (W("B06", "who"), "M:06_team-chart", "gfx", None, {}),
    # 7 September: receipt, then the recruiter / interviews / README (motion)
    (L("B07"), "R04", "receipt", 0, {}),
    (W("B07", "another"), "M:07_recruiter", "gfx", None, {}),
    # 8 the test is the hack: the hidden key decoding
    (L("B08"), "C6", "ui", 0.0, {"crop": {"cx": 900, "cy": 350, "z": 1.6}}),
    # 9 October: receipt, then the AI tool taking two laptops (motion)
    (L("B09"), "R05", "receipt", 0, {}),
    (W("B09", "take"), "M:09_ai-tool", "gfx", None, {}),
    # 10–11 the script in the approval queue, signed transfers (motion)
    (L("B10"), "M:10_approval-queue", "gfx", None, {}),
    (L("B11"), "M:11_signed", "gfx", None, {}),
    # 12 billions leave: the real on-chain list, then TRM "ten blockchains"
    (L("B12"), "A07", "ui", 0.0, {"crop": {"cx": 900, "cy": 400, "z": 2.4}, "note": "two or three rows of the Binance outflow list"}),
    (W("B12", "across"), "R06", "receipt", 0, {}),
    # 13 withdrawals off (Sky), still draining (motion)
    (L("B13"), "A08", "ui", 0.8, {"crop": {"cx": 590, "cy": 420, "z": 1.9}, "note": "'Deposits and withdrawals have been suspended'"}),
    (W("B13", "wallet"), "M:13_still-draining", "gfx", None, {}),
    (W("B13", "hours"), "FLIP_CLOCK", "literal", 0.0, {"note": "hours passing"}),
    # 14 the FBI names the thief
    (L("B14"), "R07", "receipt", 0, {}),
    (W("B14", "north"), "gfx", "gfx", 0, {"gfx": NIGHT}),
    # 15 absurd: Kim Yo Jong's statement
    (L("B15"), "R08", "receipt", 0, {}),
    # 16 this is a job: the morning commute, the computer lab
    (L("B16"), "PY_HELI", "archival", 0.0, {}),
    (W("B16", "this"), "A14", "archival", 0.0, {"crop": {"cx": 900, "cy": 470, "z": 1.2}, "note": "Pyongyang, people cycling to work"}),
    (W("B16", "job"), "LAB_ROWS", "archival", 0.0, {"note": "a North Korean computer lab"}),
    # 17 maths kids at eleven: Reuters, the schoolboy
    (L("B17"), "R09", "receipt", 0, {}),
    (W("B17", "maths"), "A17", "archival", 0.0, {}),
    (W("B17", "eleven"), "KIDS_DESKS", "archival", 0.0, {}),
    # 18 the pivot
    (L("B18"), "slate", "slate", 0, {"punch": "crazy"}),
    # 19 no prodigies: Anthropic's report, a real agent working
    (L("B19"), "B1", "ui", 0.0, {"note": "Anthropic's report on the AI-orchestrated campaign"}),
    (W("B19", "prodigies"), "B2", "ui", 0.0, {}),
    # 20–24 the swarm (motion, one clip, nodes light per line)
    (L("B20"), "M:20-24_swarm", "gfx", None, {}),
    (W("B22", "break"), "GLASS", "literal", 0.0, {"note": "glass shattering on 'break-in' (0.5 s)"}),
    (W("B23", "one"), "M:20-24_swarm", "gfx", None, {}),
    # 25 one hacker, 100 sites (Reuters), $50 each (motion)
    (L("B25"), "STARLINGS", "literal", 0.0, {"note": "a murmuration: the swarm"}),
    (W("B25", "broke"), "R10", "receipt", 0, {}),
    (W("B25", "for"), "M:25_price", "gfx", None, {}),
    # 26–27 India: a quiet security centre, then ISC2 74 %
    (L("B26"), "D2", "literal", 0.0, {"crop": {"cx": 960, "cy": 520, "z": 1.05}}),
    (W("B27", "three"), "R12", "receipt", 0, {}),
    # 28 hiring freezes 44 %
    (L("B28"), "R13", "receipt", 0, {}),
    # 29 job hunting: students with CVs
    (L("B29"), "D5", "literal", 0.0, {"crop": {"cx": 1000, "cy": 540, "z": 1.1}}),
    # 30 the recruiter calls (motion)
    (L("B30"), "M:30_call", "gfx", None, {}),
    # 31 fake interview, fake test, hacked laptop, 30,000
    (L("B31"), "C4", "archival", 0.0, {"note": "CBS: suspected North Korean applicant on a video call"}),
    (W("B31", "coding"), "C5", "ui", 0.0, {"crop": {"cx": 960, "cy": 520, "z": 1.25}}),
    (W("B31", "hacked"), "M:31_laptops", "gfx", None, {}),
    (W("B31", "so"), "R14", "receipt", 0, {}),
    # 32 the .zip (motion)
    (L("B32"), "M:32_zip", "gfx", None, {}),
    # 33 the drain again, thief named
    (L("B33"), "A01", "literal", 0.9, {"crop": {"cx": 900, "cy": 470, "z": 1.3}}),
    (W("B33", "walked"), "gfx", "gfx", 0, {"gfx": {"use": "BinanceDrain", "file": "pages", "props": {"land": 24, "thief": True, "paper": False}}, "quiet": True}),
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
    elif src.startswith("M:"):
        name = src[2:]
        f = os.path.join(reel, "04-visuals", "motion", name + ".mp4")
        line0 = L(M[name])
        s.update({"asset": {"path": f"motion/{name}.mp4", "in": round(max(0.0, t - line0) + 0.2, 2),
                            "licence": "built (motionmaxxing insert)"},
                  "status": "approved" if os.path.exists(f) else "missing", "motion": True})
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
