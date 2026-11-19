"""Lint an edo SCRIPT.md against the measured style bible, and (optionally) write the beats.json skeleton.

  python -I lint_script.py <reel>/02-script/SCRIPT.md [--beats]     prints PASS/WARN/FAIL lines; --beats writes beats.json

SCRIPT.md format (one sentence per line; beat tag first; fact ids in braces; lines starting with # or blank ignored):
  STATUS: DRAFT
  mode: investigation            (or: case)
  [hook] Dead internet theory is getting real, and it's hiding in the captions you never read.
  [reveal] That's McKinsey, and it might be the smartest business model ever built. {F1}
  [pivot] And this is where it gets crazy.
  [cta] So is that genius, or just a very expensive club that keeps hiring itself?
Beat tags: hook, reveal, framework, story, evidence, pivot, turn, cta  (aliases: name→reveal, escalation→evidence,
callback→turn). Bracketed stage directions for the voice go in (( double parens )) and are not counted.
"""
import json
import os
import re
import statistics as st
import sys

WPS = 2.95  # measured median of the 10 reels (2.68–3.12)
HOUSE_WPS = 2.7  # house (QWR/HUMBL page) reading pace: seconds = words / 2.7
BEATS = {"hook", "reveal", "framework", "story", "evidence", "pivot", "turn", "cta",
         "how", "twist", "paradox", "us", "close"}  # last five: the house pattern (house-guide.md)
# words that start sentences but are not names (house proper-noun count)
STARTERS = {"The", "A", "An", "And", "But", "So", "Or", "Then", "Now", "Here", "Here's", "Last", "This", "That", "These",
            "Those", "It", "Its", "It's", "They", "Their", "Them", "We", "Our", "You", "Your", "One", "Two", "Three", "Four",
            "Five", "Top", "Most", "Some", "Almost", "About", "Years", "In", "On", "At", "By", "For", "From", "With", "If",
            "When", "What", "Who", "Why", "How", "Is", "Are", "Was", "Every", "Each", "No", "Not", "Only", "Just", "Even",
            "Meanwhile", "Still", "Yes", "Fake", "Young", "Companies", "Hackers", "AI", "I", "I'm", "I've", "I'll", "I'd", "OK", "Question",
            "Probably", "Defectors", "Experts", "Investigators", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday",
            "Saturday", "Sunday", "January", "February", "March", "April", "May", "June", "July", "August", "September",
            "October", "November", "December"}
ALIAS = {"name": "reveal", "escalation": "evidence", "callback": "turn", "close": "cta"}
BANNED = ["in a world where", "let that sink in", "this changes everything", "here's why", "most people don't know",
          "game-changer", "game changer", "follow for more", "smash that", "you won't believe", "buckle up",
          "plot twist", "but here's the thing", "the truth is", "the answer may surprise you", "delve"]
NUM = re.compile(r"(\$?\d[\d,.]*\s?(%|percent|million|billion|trillion|k\b)?|\b(one|two|three|four|five|six|seven|eight|nine|ten|"
                 r"twenty|thirty|hundred|thousand|million|billion)\b)", re.I)
YEAR = re.compile(r"\b(19|20)\d{2}\b")
PROPER = re.compile(r"(?<!^)(?<![.?!]\s)\b[A-Z][a-zA-Z]+")


def parse(path):
    meta, lines = {}, []
    for raw in open(path, encoding="utf-8"):
        s = raw.strip()
        if not s or s.startswith("#"):
            continue
        m = re.match(r"^(STATUS|mode|title|voice|target)\s*:\s*(.+)$", s, re.I)
        if m and not lines:
            meta[m.group(1).lower()] = m.group(2).strip()
            continue
        m = re.match(r"^\[(\w+)\]\s*(.+)$", s)
        beat, text = (m.group(1).lower(), m.group(2)) if m else ("story", s)
        beat = ALIAS.get(beat, beat)
        facts = re.findall(r"\{([^}]*)\}", text)
        facts = [f.strip() for grp in facts for f in grp.split(",") if f.strip()]
        clean = re.sub(r"\{[^}]*\}", "", text)
        clean = re.sub(r"\(\([^)]*\)\)", "", clean)
        clean = re.sub(r"\[label:[^\]]*\]", "", clean).strip()  # on-screen attribution labels are not spoken
        lines.append({"beat": beat, "text": clean, "facts": facts, "raw": text})
    return meta, lines


def words(s):
    return re.findall(r"[A-Za-z0-9$%][A-Za-z0-9$%,.'’-]*", s)


def names_in(L):
    """Proper nouns (multi-word names joined) across the script, a heuristic the writer double-checks."""
    lower = {w.lower() for x in L for w in re.findall(r"\b[a-z][a-z']+\b", x["text"])}
    found = []
    for x in L:
        for sent in re.split(r"(?<=[.?!:])\s+", x["text"]):
            toks = re.findall(r"[A-Za-z][A-Za-z'’.-]*", sent)
            i = 0
            while i < len(toks):
                t = toks[i].rstrip(".")
                if t[:1].isupper() and t not in STARTERS and not t.startswith("AI-") and not (i == 0 and t.lower() in lower):
                    j = i + 1
                    while j < len(toks) and toks[j][:1].isupper() and toks[j].rstrip(".") not in STARTERS:
                        j += 1
                    found.append(" ".join(z.rstrip(".") for z in toks[i:j]).replace("’s", "").replace("'s", ""))
                    i = j
                else:
                    i += 1
    seen = []
    for f in found:
        if f not in seen:
            seen.append(f)
    return seen


def house_checks(L, meta, n, say):
    """The 10-second check from house-guide.md, as numbers. It flags; the writer decides."""
    target = float(meta.get("target", 90))
    secs = n / HOUSE_WPS
    say("PASS" if secs <= target else "WARN", f"{n} words ≈ {secs:.0f} s at {HOUSE_WPS} w/s (target {target:.0f} s; 55 s ≈ 150 words, 1:45 ≈ 290)")
    lens = [len(words(x["text"])) for x in L]
    med = st.median(lens) if lens else 0
    say("PASS" if med <= 12 else "WARN", f"median line {med:.0f} words (one idea per line; read in under 2 s)")
    long_ = [(i + 1, l) for i, l in enumerate(lens) if l > 16]
    say("WARN" if long_ else "PASS", f"lines over 16 words: {long_ or 'none'}")
    first = L[0]["text"] if L else ""
    say("PASS" if (NUM.search(first) or PROPER.search(first) or re.search(r"\b[A-Z][a-z]+", first)) else "WARN",
        f"first line carries a number, name or place: {first[:80]}")
    nm = names_in(L)
    say("PASS" if len(nm) <= 4 else "WARN", f"proper nouns {len(nm)} (≤ 4): {', '.join(nm) or 'none'}  (check the list by eye)")
    low = " ".join(x["text"].lower() for x in L)
    me_lines = [i + 1 for i, x in enumerate(L) if re.search(r"\b(i|i'm|i've|i'll|my|me)\b", x["text"].lower())]
    say("PASS" if 1 <= len(me_lines) <= 3 else "WARN",
        f"first-person opinion lines {me_lines or 'none'} (1–3 is the sweet spot: edo's 'I'll say it' makes the opinion land)")
    cites = [i + 1 for i, x in enumerate(L) if re.search(r"\b(according to|says|said|per|reported|found|study|report|estimates?)\b", x["text"], re.I)
             and (PROPER.search(x["text"]) or re.search(r"\b(Reuters|FBI|Stanford|Elliptic|Anthropic)\b", x["text"]))]
    say("WARN" if cites else "PASS", f"citations spoken in the voice (move to an on-screen label): lines {cites or 'none'}")
    notx = [i + 1 for i, x in enumerate(L[:-2]) if re.search(r"\b(isn't|is not|wasn't|not|didn't|doesn't)\b[^.?!]{0,40}[,.]\s*(it's|it is|it was|they're|but)\b", x["text"], re.I)]
    say("WARN" if notx else "PASS", f"'not X, it's Y' outside the close: lines {notx or 'none'}")
    kinds = {x["beat"] for x in L}
    for beat, alt in (("how", "story/evidence"), ("twist", "pivot"), ("paradox", "turn")):
        ok = beat in kinds or any(k in kinds for k in alt.split("/"))
        say("PASS" if ok else "WARN", f"has a [{beat}] beat (signpost words optional: edo's own phrasing is fine)")
    frags = [i + 1 for i, x in enumerate(L) if len(re.findall(r"(?:^|[.?!]\s)\w+[.?!]", x["text"])) >= 2]
    say("PASS" if len(frags) <= 1 else "WARN", f"one-word fragment chains: lines {frags or 'none'} (once, where it hits hardest)")
    if len(L) >= 2:
        stop = {"the", "a", "an", "and", "of", "in", "to", "is", "it", "for", "that", "this", "was", "on", "or", "so", "are", "just"}
        hw = {w for w in re.findall(r"[a-z0-9.]+", L[0]["text"].lower() + " " + L[1]["text"].lower()) if w not in stop and len(w) > 2}
        cw = {w for w in re.findall(r"[a-z0-9.]+", " ".join(x["text"].lower() for x in L[-2:])) if w not in stop and len(w) > 2}
        shared = sorted(hw & cw)
        last = L[-1]["text"].strip()
        say("PASS" if shared or last.endswith("?") else "WARN",
            f"close pays off the hook (shared words {shared or 'none'}) or asks a question: {last[:80]}")
    untagged = [i + 1 for i, x in enumerate(L) if re.search(r"\d|\$|percent|million|billion", x["text"], re.I) and not x["facts"]]
    say("FAIL" if untagged else "PASS", f"lines with numbers but no {{F#}} fact id: {untagged or 'none'}")
    labels = sum(1 for x in L if "[label:" in x.get("raw", ""))
    say("PASS", f"on-screen attribution labels marked: {labels} (write them as [label: defectors say] after the line)")


def write_beats(a, path, L):
    if "--beats" in a:
        beats = [{"id": f"B{i + 1:02d}", "beat": x["beat"], "text": x["text"], "facts": x["facts"],
                  "visual": {"mode": "", "want": ""}, "type": {"kind": "none"}} for i, x in enumerate(L)]
        bp = os.path.join(os.path.dirname(path), "beats.json")
        if os.path.exists(bp):
            old = {b["text"]: b for b in json.load(open(bp, encoding="utf-8"))}
            for b in beats:  # keep visual/type already planned for unchanged lines
                if b["text"] in old:
                    b["visual"], b["type"] = old[b["text"]].get("visual", b["visual"]), old[b["text"]].get("type", b["type"])
        json.dump(beats, open(bp, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
        print(f"wrote {bp} ({len(beats)} beats)")


def main(a):
    if len(a) < 2:
        print(__doc__)
        return 1
    path = a[1]
    meta, L = parse(path)
    out, fails, warns = [], 0, 0

    def say(level, msg):
        nonlocal fails, warns
        fails += level == "FAIL"
        warns += level == "WARN"
        out.append(f"{level:4} {msg}")

    mode = meta.get("mode", "case").lower()
    n = sum(len(words(x["text"])) for x in L)
    est = n / WPS
    if "--house" in a or meta.get("voice", "").lower() in ("house", "qwr", "humbl"):
        house_checks(L, meta, n, say)
        print(f"lint {os.path.basename(path)} · house voice (house-guide.md) · {len(L)} lines")
        print("\n".join(out))
        print(f"→ {fails} FAIL, {warns} WARN")
        write_beats(a, path, L)
        return 1 if fails else 0
    lo, hi = (190, 340) if mode.startswith("inv") else (180, 290)
    say("PASS" if lo <= n <= hi else "WARN", f"{n} words ≈ {est:.0f} s at {WPS} w/s (edo {mode}: {lo}–{hi} words, 64–112 s)")

    lens = [len(words(x["text"])) for x in L]
    med = st.median(lens) if lens else 0
    say("PASS" if med <= 21 else "WARN", f"median sentence {med:.0f} words (edo 9–21)")
    long_ = [(i + 1, l) for i, l in enumerate(lens) if l > 30]
    say("WARN" if long_ else "PASS", f"sentences over 30 words: {long_ or 'none'}")

    kinds = [x["beat"] for x in L]
    unknown = sorted({k for k in kinds if k not in BEATS})
    if unknown:
        say("WARN", f"unknown beat tags {unknown} (use {sorted(BEATS)})")
    for need in ("hook", "pivot", "cta"):
        say("PASS" if need in kinds else "FAIL", f"has a [{need}] line")
    if "reveal" not in kinds:
        say("WARN", "no [reveal] line: name the subject and state the thesis by ~8 s")

    hook = [x for x in L if x["beat"] == "hook"]
    if hook:
        h1 = hook[0]["text"]
        hw = len(words(h1))
        say("PASS" if hw <= 22 else "WARN", f"first hook sentence {hw} words (≤ 22): {h1[:90]}")
        block = " ".join(x["text"] for x in hook)
        contrast = re.search(r",\s*(and|but)\b|\bbut\b|\byet\b|\band\b", block, re.I)
        say("PASS" if contrast else "WARN", "hook block has a two-clause contrast (X, and/but Y)")
        hook_words = sum(len(words(x["text"])) for x in hook)
        say("PASS" if hook_words / WPS <= 8 else "WARN", f"hook block ≈ {hook_words / WPS:.1f} s (edo hooks 3–8 s)")

    piv = [x for x in L if x["beat"] == "pivot"]
    for p in piv:
        pw = len(words(p["text"]))
        say("PASS" if pw <= 9 else "WARN", f"pivot line {pw} words (3–7 is the edo norm): {p['text'][:70]}")
    if piv and L:
        i = kinds.index("pivot")
        before = sum(lens[:i]) / max(1, n)
        say("PASS" if 0.2 <= before <= 0.65 else "WARN", f"first pivot at {before:.0%} of the words (edo 25–60 %)")

    cta = [x for x in L if x["beat"] == "cta"]
    if cta:
        last = cta[-1]["text"]
        action = last.strip().endswith("?") or re.search(r"\b(send|share|tag|ask yourself|comment|tell me|read the)\b", last, re.I)
        say("PASS" if action else "FAIL", f"close hands the viewer an action or a two-sided question: {last[:90]}")
        if last.strip().endswith("?") and not re.search(r"\bor\b", last, re.I):
            say("WARN", "closing question is not two-sided (edo: 'X or Y?')")
        if L[-1]["beat"] != "cta":
            say("WARN", "the last line is not the [cta]")

    dense = sum(1 for x in L if NUM.search(x["text"]) or YEAR.search(x["text"]) or PROPER.search(x["text"]))
    say("PASS" if dense / max(1, len(L)) >= 0.6 else "WARN",
        f"{dense}/{len(L)} sentences carry a number, year or name ({dense / max(1, len(L)):.0%}, edo ≥ 60 %)")

    untagged = [i + 1 for i, x in enumerate(L) if (NUM.search(x["text"]) and re.search(r"\d|\$|percent|million|billion", x["text"], re.I)
                                                   or YEAR.search(x["text"])) and not x["facts"]]
    say("FAIL" if untagged else "PASS", f"lines with numbers/years but no {{F#}} fact id: {untagged or 'none'}")

    low = " ".join(x["text"].lower() for x in L)
    hits = [b for b in BANNED if b in low]
    say("FAIL" if hits else "PASS", f"banned phrases: {hits or 'none'}")
    you = len(re.findall(r"\byou(r|'re|'d|'ll)?\b", low))
    me = len(re.findall(r"\b(i|i'm|i'll|my|me)\b", low))
    say("PASS" if (you + me) >= 2 else "WARN", f"personal layer: 'you' ×{you}, 'I/my' ×{me} (Nov hits use one or both)")

    print(f"lint {os.path.basename(path)} · mode {mode} · {len(L)} lines")
    print("\n".join(out))
    print(f"→ {fails} FAIL, {warns} WARN")

    write_beats(a, path, L)
    return 1 if fails else 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
