"""Align a voice-over to the approved SCRIPT.md: word timings in the script's own spelling, timed beats, a pace check.

  python -I align.py <reel_dir> [--audio <file>] [--whisperx <existing whisperx.json>] [--model large-v3]

Reads   <reel>/02-script/SCRIPT.md, <reel>/02-script/beats.json, <reel>/03-voice/vo.wav (or --audio)
Writes  <reel>/03-voice/words.json        [{"w": "McKinsey,", "s": 1.23, "e": 1.71}]  (script spelling, VO timing)
        <reel>/03-voice/beats-timed.json  beats.json + start/end/words per beat
        <reel>/03-voice/vo-check.txt      pace, gaps, deviations from the script
        <reel>/03-voice/whisperx.json     raw recognizer output (cached; delete to re-run)

Why script spelling: captions must show "$14,810" and "Palantir", not what the recognizer heard. Timings come from
WhisperX forced alignment (wav2vec2), typically within ~30 ms; number words and names are the usual misses, so the
check lists every script word that had to be interpolated.
"""
import difflib
import json
import os
import re
import statistics as st
import subprocess
import sys

WHISPERX = os.path.join(os.path.dirname(sys.executable), "whisperx.exe")  # next to the .venv python


def script_lines(path):
    lines = []
    for raw in open(path, encoding="utf-8"):
        s = raw.strip()
        if not s or s.startswith("#") or re.match(r"^(STATUS|mode|title|voice|target)\s*:", s, re.I):
            continue
        s = re.sub(r"^\[\w+\]\s*", "", s)
        s = re.sub(r"\{[^}]*\}|\[label:[^\]]*\]", "", s)  # fact ids and on-screen labels are not spoken
        s = re.sub(r"\(\([^)]*\)\)", "", s).strip()
        if s:
            lines.append(s)
    return lines


def norm(w):
    w = w.lower().replace("’", "'")
    w = re.sub(r"[^a-z0-9']", "", w)
    return w


def run_whisperx(audio, out_dir, model):
    os.makedirs(out_dir, exist_ok=True)
    subprocess.run([WHISPERX, audio, "--model", model, "--language", "en", "--compute_type", "float16",
                    "--output_format", "json", "--output_dir", out_dir], check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    base = os.path.splitext(os.path.basename(audio))[0]
    return os.path.join(out_dir, base + ".json")


def main(a):
    if len(a) < 2:
        print(__doc__)
        return 1
    reel = a[1]
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    vdir = os.path.join(reel, "03-voice")
    audio = opt("--audio", os.path.join(vdir, "vo.wav"))
    cache = os.path.join(vdir, "whisperx.json")
    wx = opt("--whisperx")
    if not wx:
        if not os.path.exists(cache):
            produced = run_whisperx(audio, vdir, opt("--model", "large-v3"))
            os.replace(produced, cache)
        wx = cache
    d = json.load(open(wx, encoding="utf-8"))
    rec = [x for s in d["segments"] for x in s.get("words", [])]
    # words without timestamps (numbers, symbols) get neighbours' times below
    rec_tokens = [norm(x["word"]) for x in rec]

    lines = script_lines(os.path.join(reel, "02-script", "SCRIPT.md"))
    sw, line_of = [], []
    for li, ln in enumerate(lines):
        for w in ln.split():
            sw.append(w)
            line_of.append(li)
    st_tokens = [norm(w) for w in sw]

    times = [None] * len(sw)
    dev = {"replace": [], "missing": [], "extra": []}
    sm = difflib.SequenceMatcher(None, st_tokens, rec_tokens, autojunk=False)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                r = rec[j1 + k]
                if "start" in r:
                    times[i1 + k] = (r["start"], r["end"])
        elif tag == "replace":
            span = [r for r in rec[j1:j2] if "start" in r]
            dev["replace"].append((" ".join(sw[i1:i2]), " ".join(r["word"] for r in rec[j1:j2])))
            if span:
                s0, e0 = span[0]["start"], span[-1]["end"]
                n = i2 - i1
                for k in range(n):
                    times[i1 + k] = (s0 + (e0 - s0) * k / n, s0 + (e0 - s0) * (k + 1) / n)
        elif tag == "delete":
            dev["missing"].append(" ".join(sw[i1:i2]))
        elif tag == "insert":
            dev["extra"].append(" ".join(r["word"] for r in rec[j1:j2]))
    interpolated = []
    for i in range(len(times)):  # fill holes between known neighbours
        if times[i] is None:
            interpolated.append(sw[i])
            prev_e = next((times[k][1] for k in range(i - 1, -1, -1) if times[k]), 0.0)
            nxt = next((k for k in range(i + 1, len(times)) if times[k]), None)
            next_s = times[nxt][0] if nxt is not None else prev_e + 0.3
            gap = [k for k in range(i, nxt if nxt is not None else len(times)) if times[k] is None]
            step = max(0.05, (next_s - prev_e) / max(1, len(gap)))
            for n_, k in enumerate(gap):
                times[k] = (prev_e + n_ * step, prev_e + (n_ + 1) * step)
    words = [{"w": w, "s": round(t[0], 3), "e": round(t[1], 3)} for w, t in zip(sw, times)]
    json.dump(words, open(os.path.join(vdir, "words.json"), "w", encoding="utf-8"), indent=0, ensure_ascii=False)

    beats = json.load(open(os.path.join(reel, "02-script", "beats.json"), encoding="utf-8"))
    if len(beats) != len(lines):
        print(f"WARNING: beats.json has {len(beats)} beats but SCRIPT.md has {len(lines)} lines; re-run lint_script.py --beats")
    for li, b in enumerate(beats[:len(lines)]):
        idx = [i for i, x in enumerate(line_of) if x == li]
        if idx:
            b["words"] = [idx[0], idx[-1]]
            b["start"], b["end"] = words[idx[0]]["s"], words[idx[-1]]["e"]
    json.dump(beats, open(os.path.join(vdir, "beats-timed.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)

    # pace check against the style bible
    dur = words[-1]["e"] - words[0]["s"]
    wps = len(words) / dur
    gaps = sorted(((words[i + 1]["s"] - words[i]["e"], i) for i in range(len(words) - 1)), reverse=True)
    hook_end = max((b.get("end", 0) for b in beats if b.get("beat") == "hook"), default=0)
    hook_gaps = [(round(g, 2), sw[i]) for g, i in gaps if g > 0.35 and words[i]["e"] < hook_end]
    lines_out = [
        f"words {len(words)} · speech {dur:.1f} s · {wps:.2f} words/s (edo 2.7–3.1; the two biggest 3.02 / 3.12)",
        f"longest gaps: " + ", ".join(f"{g:.2f}s after '{sw[i]}' @{words[i]['e']:.1f}" for g, i in gaps[:5]),
        f"gaps over 0.5 s: {sum(1 for g, _ in gaps if g > 0.5)} (edo: a few, at the pivot slate or before the CTA)",
        f"hook gaps over 0.35 s: {hook_gaps or 'none'} (edo hook is gap-free)",
        f"script words re-timed by interpolation: {len(interpolated)} {interpolated[:12]}",
        f"said differently: {dev['replace'][:8]}",
        f"in script but not heard: {dev['missing'][:8]}",
        f"heard but not in script: {dev['extra'][:8]}",
    ]
    verdict = "PASS" if 2.6 <= wps <= 3.25 and not hook_gaps and not dev["missing"] else "CHECK"
    lines_out.append(f"→ {verdict}")
    open(os.path.join(vdir, "vo-check.txt"), "w", encoding="utf-8").write("\n".join(lines_out) + "\n")
    print("\n".join(lines_out))
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
