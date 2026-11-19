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
