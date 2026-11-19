"""Reel workspace + state for the edo pipeline.

  python -I reel.py new <slug> "<title>"            create reels/<slug>/ with stage folders, STATE.json, LOG.md
  python -I reel.py status <slug>                   stage table + exit checks that fail
  python -I reel.py set <slug> <stage> <status> "<note>"   update a stage (and append to LOG.md)
  python -I reel.py log <slug> <stage> <KIND> "<text>"     append a LOG entry (DECISION/PROBLEM/FIX/WAIVER/NOTE)
  python -I reel.py list                            all reels and their current stage

Python: .venv/Scripts/python.exe (the bare `python` on this machine is the Store stub).
"""
import datetime as dt
import json
import os
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", ".."))
REELS = os.path.join(ROOT, "reels")
STAGES = ["topic", "script", "voice", "visuals", "receipts", "cut", "captions", "sound", "mix", "grade", "publish"]
DIRS = {"topic": "01-topic", "script": "02-script", "voice": "03-voice", "visuals": "04-visuals",
        "receipts": "05-receipts", "cut": "06-cut", "captions": "07-captions", "sound": "08-post", "mix": "08-post",
        "grade": "08-post", "publish": "08-post"}
STATUSES = {"todo", "running", "needs-approval", "done", "failed", "skipped"}


def now():
    return dt.datetime.now().strftime("%Y-%m-%d %H:%M")


def path(slug, *p):
    return os.path.join(REELS, slug, *p)


def load(slug):
    with open(path(slug, "STATE.json"), encoding="utf-8") as f:
        return json.load(f)


def save(slug, st):
    with open(path(slug, "STATE.json"), "w", encoding="utf-8") as f:
        json.dump(st, f, indent=1)


def log(slug, stage, kind, text):
    with open(path(slug, "LOG.md"), "a", encoding="utf-8") as f:
        f.write(f"\n## {now()} · {stage} · {kind}\n{text.strip()}\n")


def first_line(p):
    try:
        with open(p, encoding="utf-8") as f:
            return f.readline().strip()
    except OSError:
        return ""


def jload(p):
    try:
        with open(p, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, json.JSONDecodeError):
        return None


def checks(slug):
    """Cheap exit checks per stage: (stage, ok, message). Detailed checks live in each block's own scripts."""
    out = []
    b = path(slug, "01-topic", "BRIEF.md")
    fx = path(slug, "01-topic", "FACTS.md")
    out.append(("topic", os.path.exists(b) and "APPROVED" in first_line(b), "BRIEF.md first line says STATUS: APPROVED"))
    out.append(("topic", os.path.exists(fx) and os.path.getsize(fx) > 200, "FACTS.md has sourced rows"))
    s = path(slug, "02-script", "SCRIPT.md")
    out.append(("script", os.path.exists(s) and "APPROVED" in first_line(s), "SCRIPT.md first line says STATUS: APPROVED"))
    beats = jload(path(slug, "02-script", "beats.json"))
    out.append(("script", bool(beats), "beats.json parses"))
    if beats:
        kinds = {x.get("beat") for x in beats}
        out.append(("script", {"hook", "pivot", "cta"} <= kinds, "beats include hook, pivot and cta"))
    w = jload(path(slug, "03-voice", "words.json"))
    out.append(("voice", bool(w), "words.json exists"))
    bt = jload(path(slug, "03-voice", "beats-timed.json"))
    out.append(("voice", bool(bt) and all("start" in x for x in bt), "every beat has start/end"))
    sl = jload(path(slug, "04-visuals", "shotlist.json"))
    if sl:
        open_ = [x["shot"] for x in sl if x.get("status") not in ("approved", "built", "dropped")]
        out.append(("visuals", not open_, f"all shots approved/built ({len(open_)} open: {', '.join(open_[:8])})"))
    else:
        out.append(("visuals", False, "shotlist.json exists"))
    r = path(slug, "05-receipts", "RECEIPTS.md")
    if os.path.exists(r):
        txt = open(r, encoding="utf-8").read()
        out.append(("receipts", "PROPOSED" not in txt, "no receipt left PROPOSED"))
    k = jload(path(slug, "06-cut", "kino.json"))
    out.append(("cut", bool(k and k.get("projectId")), "kino.json has projectId"))
    m = jload(path(slug, "06-cut", "metrics.json"))
    if m:
        cpm = m.get("cuts_per_min", 0)
        med = m.get("median_shot", 9)
        # bands from style-bible.md §3: case file 75–97 cuts/min, median 0.43–0.68 s; investigation 47–70, 0.73–0.85 s
        mode = m.get("mode", "case")
        lo, hi, mlo, mhi = (45, 75, 0.65, 0.95) if mode == "investigation" else (72, 100, 0.42, 0.72)
        out.append(("cut", lo <= cpm <= hi and mlo <= med <= mhi, f"{mode} pacing in band (cuts/min {cpm}, median {med})"))
    p = jload(path(slug, "07-captions", "captions.kino.json"))
    out.append(("captions", bool(p), "captions.kino.json exists"))
    out.append(("sound", os.path.exists(path(slug, "08-post", "audioplan.json")), "08-post/audioplan.json exists"))
    out.append(("mix", os.path.exists(path(slug, "08-post", "audio-render.json")), "08-post/audio-render.json exists"))
    exports = [f for f in os.listdir(path(slug, "08-post", "export"))] if os.path.isdir(path(slug, "08-post", "export")) else []
    out.append(("mix", any("_raw_" not in f and f.endswith(".mp4") for f in exports), "a mastered export in 08-post/export"))
    out.append(("grade", os.path.exists(path(slug, "08-post", "look-report.md")), "08-post/look-report.md exists"))
    qa = path(slug, "08-post", "QA.md")
    out.append(("publish", os.path.exists(qa) and "→ PASS" in open(qa, encoding="utf-8").read(), "QA.md says PASS"))
    return out


def cmd_new(slug, title):
    if os.path.exists(path(slug)):
        print(f"reels/{slug} already exists")
        return 1
    for d in DIRS.values():
        os.makedirs(path(slug, d), exist_ok=True)
    for sub in ("04-visuals/raw", "04-visuals/approved", "04-visuals/sheets", "05-receipts/clips", "08-post/export"):
        os.makedirs(path(slug, sub), exist_ok=True)
    st = {"slug": slug, "title": title, "created": now(),
          "stages": {s: {"status": "todo"} for s in STAGES}, "kino": {"projectId": None}}
    save(slug, st)
    with open(path(slug, "LOG.md"), "w", encoding="utf-8") as f:
        f.write(f"# {title} — machine log\n")
    log(slug, "pipeline", "NOTE", f"Reel created: {title}")
    print(f"created reels/{slug}")
    return 0


def cmd_status(slug):
    st = load(slug)
    for s_ in STAGES:  # reels created before the post stages were split get them as todo
        st["stages"].setdefault(s_, {"status": "todo"})
    print(f"{st['title']}  ({slug})")
    res = checks(slug)
    for s in STAGES:
        info = st["stages"][s]
        fails = [m for (stg, ok, m) in res if stg == s and not ok]
        mark = "✓" if info["status"] == "done" else ("…" if info["status"] in ("running", "needs-approval") else " ")
        print(f" {mark} {s:9} {info['status']:15} {info.get('note', '')[:60]}")
        if info["status"] != "todo":
            for m in fails:
                print(f"      ✗ {m}")
    nxt = next((s for s in STAGES if st["stages"][s]["status"] not in ("done", "skipped")), None)
    print(f"next: {nxt or 'all done'}")
    return 0


def cmd_set(slug, stage, status, note=""):
    assert stage in STAGES, f"stage must be one of {STAGES}"
    assert status in STATUSES, f"status must be one of {sorted(STATUSES)}"
    st = load(slug)
    for s_ in STAGES:
        st["stages"].setdefault(s_, {"status": "todo"})
    st["stages"][stage] = {"status": status, "updated": now(), "note": note}
    save(slug, st)
    log(slug, stage, "NOTE", f"status → {status}. {note}")
    print(f"{stage} → {status}")
    return 0


def cmd_list():
    if not os.path.isdir(REELS):
        print("no reels yet")
        return 0
    for slug in sorted(os.listdir(REELS)):
        try:
            st = load(slug)
        except OSError:
            continue
        cur = next((s for s in STAGES if st["stages"][s]["status"] not in ("done", "skipped")), "done")
        print(f"{slug:28} {cur:9} {st['stages'].get(cur, {}).get('status', '')}")
    return 0


def main(a):
    if len(a) < 2:
        print(__doc__)
        return 1
    c = a[1]
    if c == "new":
        return cmd_new(a[2], a[3] if len(a) > 3 else a[2])
    if c == "status":
        return cmd_status(a[2])
    if c == "set":
        return cmd_set(a[2], a[3], a[4], a[5] if len(a) > 5 else "")
    if c == "log":
        log(a[2], a[3], a[4].upper(), a[5])
        return 0
    if c == "list":
        return cmd_list()
    print(__doc__)
    return 1


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
