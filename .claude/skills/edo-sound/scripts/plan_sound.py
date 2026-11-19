"""Plan the sound of an edo reel: one music bed (with its drop and slam-back), level targets, and every SFX hit.

  python -I plan_sound.py <reel_dir> [--music "<library name>"] [--style drop|continuous] [--slam <s into track>]

Reads  06-cut/cutplan.json (built shots), 04-visuals/shotlist.json, 03-voice/beats-timed.json, 03-voice/words.json,
       07-captions/type-events.json, 02-script/SCRIPT.md, edo-sound/library.json
Writes 08-post/audioplan.json (for mix.py) and 08-post/SOUND.md (cue sheet the user approves)

Rules (style-bible "Sound", measured on the edo reels and proven in the Fei-Fei Kino cut):
  bed     a dark minor bed ~5–7 dB under the voice, building in layers; hook sits a little forward (gap 4 dB)
  pivot   style "drop": the bed cuts to silence under the black pivot slate and slams back on the first word after it
          from the track's fullest section (+ a low hit); style "continuous": it never drops (the 853K PayPal reel)
  hits    soft low hits on big type: money/count land (thud), year (thud), coined title (hollow), wordmark (thud);
          a low drop on the hook's first frame; a reverse whoosh into each lift-out's page fall; whooshes sparingly
  density never two hits within 1.5 s (the more important one wins); at most ~1 hit per 4 s overall
  close   the bed rises as the last word ends and holds under the CTA to the last frame
Levels are written as dB relative to the voice; mix.py turns them into Kino volumes (all ≤ 1).
"""
import json
import os
import re
import sys

FPS = 30
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = json.load(open(os.path.join(HERE, "..", "library.json"), encoding="utf-8"))
PRIORITY = {"hook": 5, "money": 4, "title": 4, "slam": 5, "count": 3, "year": 3, "logo": 3, "liftout": 2, "cta": 2}


def J(p, d=None):
    return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else d


def main(a):
    if len(a) < 2:
        print(__doc__)
        return 1
    reel = a[1]
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    cut = J(os.path.join(reel, "06-cut", "cutplan.json"), [])
    shots = J(os.path.join(reel, "04-visuals", "shotlist.json"), [])
    beats = J(os.path.join(reel, "03-voice", "beats-timed.json"), [])
    words = J(os.path.join(reel, "03-voice", "words.json"), [])
    events = J(os.path.join(reel, "07-captions", "type-events.json"), [])
    script = open(os.path.join(reel, "02-script", "SCRIPT.md"), encoding="utf-8").read()
    mode = "investigation" if re.search(r"^mode\s*:\s*inv", script, re.I | re.M) else "case"
    if not cut:
        print("06-cut/cutplan.json missing: build the cut first (edo-first-cut)")
        return 2
    END = round((cut[-1]["start"] + cut[-1]["dur"]) * FPS)
    music_name = opt("--music", "darkdimensions")
    m = LIB["music"].get(music_name)
    if not m:
        print(f"no music '{music_name}' in library.json; choose from {list(LIB['music'])}")
        return 2
    style = opt("--style", "drop")

    # pivot slate span (frames) from the built cut
    slate = next(((round(c["start"] * FPS), round((c["start"] + c["dur"]) * FPS)) for c in cut if c["kind"] == "slate"), None)
    first_word_after = None
    if slate:
        # the slam lands on the first word after the whole pivot LINE, not after the slate shot: a cut can follow the
        # slate with a picture for the line's last words ("…pick up the phone." on an old telephone, memory makers)
        piv = next((b for b in beats if b.get("beat") == "pivot" and "words" in b), None)
        after = slate[1] - 3
        if piv and piv["words"][1] + 1 < len(words):
            after = max(after, round(words[piv["words"][1] + 1]["s"] * FPS) - 1)
        nxt = next((w for w in words if w["s"] * FPS >= after), None)
        first_word_after = round(nxt["s"] * FPS) if nxt else slate[1]
    slam_src = float(opt("--slam", m["build"]))

    segs = []
    if style == "drop" and slate:
        segs.append({"name": f"Music – {music_name}", "from": 0, "to": slate[0], "trim": 0, "fadeOut": 1})
        segs.append({"name": f"Music – {music_name} (slam back)", "from": first_word_after, "to": END,
                     "trim": round(slam_src * FPS), "fadeOut": 6})
    else:
        segs.append({"name": f"Music – {music_name}", "from": 0, "to": END, "trim": 0, "fadeOut": 8})
    if segs[-1]["trim"] / FPS + (segs[-1]["to"] - segs[-1]["from"]) / FPS > m["seconds"]:
        # the slam section must not run out before the end: start it earlier in the track
        segs[-1]["trim"] = max(0, round((m["seconds"] - (segs[-1]["to"] - segs[-1]["from"]) / FPS - 1) * FPS))

    # level targets: dB of the bed BELOW the voice, keyed by frame (mix.py interpolates)
    hook_end = next((round(b["end"] * FPS) for b in beats if b["beat"] != "hook"), 150)
    hook_end = min(hook_end, next((round(b["start"] * FPS) for b in beats if b["beat"] != "hook"), 150))
    last_word = round(words[-1]["e"] * FPS) if words else END
    gap = [[0, 4.0], [hook_end, 4.0], [hook_end + 20, 6.0]]
    if slate and style == "drop":
        gap += [[slate[0] - 45, 6.0], [slate[0], 7.5], [first_word_after, 2.5], [first_word_after + 12, 2.5], [first_word_after + 40, 6.0]]
    cta = next((round(b["start"] * FPS) for b in beats if b["beat"] == "cta"), last_word - 90)
    gap += [[max(cta, gap[-1][0] + 1), 5.5], [last_word, 5.5], [min(END, last_word + 12), 1.5], [END, 1.5]]
    gap = sorted(gap)

    hits = []

    def add(at, role, db, label, kind):
        if role in LIB["sfx"] and 0 <= at < END:
            hits.append({"at": int(at), "role": role, "db": db, "label": label, "kind": kind})

    add(1, "drop", -14, "hook", "hook")
    for e in events:
        st = round(e["start"] * FPS)
        if e["kind"] in ("money", "count"):
            add(st + e.get("at", 3) + 8, "thud", -13, f"{e.get('prefix', '')}{e.get('value')} lands", e["kind"])
        elif e["kind"] == "year":
            add(st + e.get("at", 3), "thud", -15, f"year {e.get('value')}", "year")
        elif e["kind"] == "title":
            add(st + 3, "hollow", -12, "title " + " ".join(e.get("lines", [])), "title")
        elif e["kind"] == "logo":
            add(st + e.get("at", 3), "thud", -16, f"wordmark {e.get('value')}", "logo")
    if slate and style == "drop":
        add(first_word_after, "depth_hit", -9, "slam back after the pivot", "slam")
    # lift-outs: a reverse whoosh cresting as the page falls back (6 frames into the clip)
    for c in cut:
        if c.get("look") == "liftout":
            add(round(c["start"] * FPS) + 6, "whoosh_reverse", -20, f"lift-out page falls ({c['shot']})", "liftout")

    # density guard: drop the lower-priority hit when two land within 45 frames; then thin to ≤ 1 per 4 s
    hits.sort(key=lambda h: h["at"])
    kept = []
    for h in hits:
        if kept and h["at"] - kept[-1]["at"] < 45:
            if PRIORITY.get(h["kind"], 1) > PRIORITY.get(kept[-1]["kind"], 1):
                kept[-1] = h
            continue
        kept.append(h)
    max_hits = max(3, int(END / FPS / 4))
    while len(kept) > max_hits:
        kept.remove(min(kept, key=lambda h: PRIORITY.get(h["kind"], 1)))

    plan = {"mode": mode, "style": style, "end": END,
            "music": {"name": music_name, "file": m["file"], "kinoId": m.get("kinoId"), "segs": segs, "gap": gap,
                      "credit": m.get("credit")},
            "hits": [{**h, "file": LIB["sfx"][h["role"]]["file"], "kinoId": LIB["sfx"][h["role"]].get("kinoId"),
                      "peak": LIB["sfx"][h["role"]]["peak"], "dur": LIB["sfx"][h["role"]]["dur"]} for h in kept]}
    os.makedirs(os.path.join(reel, "08-post"), exist_ok=True)
    json.dump(plan, open(os.path.join(reel, "08-post", "audioplan.json"), "w", encoding="utf-8"), indent=1)

    t = lambda f: f"{f / FPS:5.1f}s"
    md = [f"# Sound cue sheet: {os.path.basename(os.path.abspath(reel))}", "",
          f"**Bed:** {m.get('credit')} ({m['seconds']} s, build section at {m['build']} s) · style **{style}**", ""]
    for s in segs:
        md.append(f"- {s['name']}: {t(s['from'])} → {t(s['to'])}, from {s['trim'] / FPS:.1f} s into the track")
    md += ["", "**Bed level under the voice (dB):** " + ", ".join(f"{t(f)} {g:g}" for f, g in gap), "",
           "| at | sound | level vs voice | why |", "|---|---|---|---|"]
    md += [f"| {t(h['at'])} | {h['role']} | {h['db']} dB | {h['label']} |" for h in kept]
    md += ["", f"{len(kept)} hits in {END / FPS:.0f} s. Approve, or say what to change (another bed, no drop, fewer hits)."]
    open(os.path.join(reel, "08-post", "SOUND.md"), "w", encoding="utf-8").write("\n".join(md) + "\n")
    print("\n".join(md))
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
