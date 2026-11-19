"""Assemble the publish pack for a mastered reel: cover-frame candidates, credits, caption scaffold, results row.

  python -I publish_pack.py <reel_dir> <master.mp4>

Writes 08-post/PUBLISH.md      caption scaffold (Claude writes the final lines), hashtags, credits, checklist
       08-post/covers.jpg      6 cover/thumbnail candidates (the hook frame, big-type moments, the lift-out, the CTA)
       reels/RESULTS.md        appends this reel's row (views/likes/comments/shares filled in after posting)
Caption rule (edo, measured): 1–2 sentences that restate the irony as a standalone line, then 4–6 hashtags (the
subject, the people, the topic, #startupstory-type niche tags). No "link in bio" unless there is a long version.
"""
import json
import os
import re
import subprocess
import sys

import cv2
import numpy as np

FPS = 30


def J(p, d=None):
    return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else d


def grab(video, t):
    cap = cv2.VideoCapture(video)
    cap.set(cv2.CAP_PROP_POS_MSEC, max(0, t) * 1000)
    ok, f = cap.read()
    cap.release()
    return f if ok else None


def main(a):
    if len(a) < 3:
        print(__doc__)
        return 1
    reel, video = a[1], a[2]
    slug = os.path.basename(os.path.abspath(reel))
    post = os.path.join(reel, "08-post")
    os.makedirs(post, exist_ok=True)
    cut = J(os.path.join(reel, "06-cut", "cutplan.json"), [])
    metrics = J(os.path.join(reel, "06-cut", "metrics.json"), {})
    events = J(os.path.join(reel, "07-captions", "type-events.json"), [])
    audio = J(os.path.join(post, "audio-render.json"), {})
    beats = J(os.path.join(reel, "03-voice", "beats-timed.json"), [])
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video],
                               capture_output=True, text=True).stdout.strip() or 0)

    # cover candidates: hook frame, each big-type landing, the first lift-out after its marker, the CTA
    picks = [("hook", 0.4)]
    picks += [(f"{e['kind']} {e.get('value', '')}", e["start"] + 0.6) for e in events[:3]]
    lo = next((c for c in cut if c.get("look") == "liftout"), None)
    if lo:
        picks.append(("lift-out", lo["start"] + lo["dur"] * 0.85))
    picks.append(("CTA", max(0, dur - 1.0)))
    tiles = []
    for label, t in picks[:6]:
        f = grab(video, t)
        if f is None:
            continue
        f = cv2.resize(f, (480, 360))
        cv2.rectangle(f, (0, 0), (480, 30), (0, 0, 0), -1)
        cv2.putText(f, f"{label}  @{t:.1f}s", (8, 21), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 220, 255), 1, cv2.LINE_AA)
        tiles.append(f)
    while len(tiles) % 3:
        tiles.append(np.zeros_like(tiles[0]))
    if tiles:
        grid = np.vstack([np.hstack(tiles[i:i + 3]) for i in range(0, len(tiles), 3)])
        cv2.imencode(".jpg", grid)[1].tofile(os.path.join(post, "covers.jpg"))

    # credits: CC/attribution rows from ASSETS.md, receipts' sources, music + SFX
    credits = []
    ap = os.path.join(reel, "04-visuals", "ASSETS.md")
    if os.path.exists(ap):
        for ln in open(ap, encoding="utf-8"):
            cells = [c.strip() for c in ln.strip().strip("|").split("|")]
            if len(cells) >= 5 and re.search(r"CC|BY|public domain|PD", cells[3], re.I) and "licence" not in cells[3].lower():
                credits.append(f"{cells[4] or 'unknown author'} — {cells[3]} — {cells[2]}")
    for m in audio.get("music", [])[:1]:
        credits.append(f"Music: {os.path.splitext(os.path.basename(m['file']))[0]} (Artlist licence)")
    rp = os.path.join(reel, "05-receipts", "RECEIPTS.md")
    sources = []
    if os.path.exists(rp):
        sources = re.findall(r"https?://[^\s|)]+", open(rp, encoding="utf-8").read())
    for c in cut:
        if c.get("look") == "liftout":
            pass  # page sources are listed via receipts/ASSETS; the on-screen chip already attributes them

    script = open(os.path.join(reel, "02-script", "SCRIPT.md"), encoding="utf-8").read() if os.path.exists(os.path.join(reel, "02-script", "SCRIPT.md")) else ""
    cta = next((b["text"] for b in reversed(beats) if b.get("beat") == "cta"), "")
    hook = next((b["text"] for b in beats if b.get("beat") == "hook"), "")
    framework = next((b["text"] for b in beats if b.get("beat") == "framework"), "")
    names = sorted({w.strip(".,?!’'\"") for w in re.findall(r"\b[A-Z][a-zA-Z]{2,}\b", script)
                    if w not in {"STATUS", "DRAFT", "APPROVED", "The", "And", "But", "This", "That", "So", "It's", "In", "I'll", "Now", "Then", "One", "Finding"}})
    tags = " ".join("#" + re.sub(r"[^a-z0-9]", "", n.lower()) for n in names[:5])

    md = [f"# Publish pack · {slug}", "",
          f"Master: `{os.path.basename(video)}` · {dur:.1f} s · covers: `08-post/covers.jpg`", "",
          "## Caption (Claude writes the final; edo rule: the irony as a standalone line + 4–6 hashtags)",
          f"- Hook said: “{hook}”", f"- Close said: “{cta}”", "",
          "```", "<one or two sentences that restate the irony on their own>", "", f"{tags} #startupstory #business", "```", "",
          "## Credits (put CC-BY ones in the caption or first comment)"] + [f"- {c}" for c in credits or ["(none needed)"]]
    md += ["", "## Sources (keep for replies to 'source?')"] + [f"- {s}" for s in sources[:20]] + ["",
           "## Before posting",
           "- [ ] `final_qa.py` PASS (QA.md)", "- [ ] watched once with sound on a phone, once muted (captions carry it)",
           "- [ ] cover picked from covers.jpg (Instagram: set it in the post editor)",
           "- [ ] caption written, credits added", "- [ ] after 48 h and 7 d: fill the reel's row in reels/RESULTS.md"]
    open(os.path.join(post, "PUBLISH.md"), "w", encoding="utf-8").write("\n".join(md) + "\n")

    vo = open(os.path.join(reel, "03-voice", "vo-check.txt"), encoding="utf-8").read() if os.path.exists(os.path.join(reel, "03-voice", "vo-check.txt")) else ""
    wps = re.search(r"([\d.]+) words/s", vo)
    res = os.path.join(os.path.dirname(os.path.abspath(reel)), "RESULTS.md")
    if not os.path.exists(res):
        open(res, "w", encoding="utf-8").write(
            "# Results: what each reel did (fill views/likes/comments/shares after 48 h and 7 d)\n\n"
            "| slug | posted | views 48h | views 7d | likes | comments | shares | mode | framework | hook | cuts/min | words/s | receipt look | length |\n"
            "|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n")
    if f"| {slug} |" not in open(res, encoding="utf-8").read():
        with open(res, "a", encoding="utf-8") as f:
            f.write(f"| {slug} |  |  |  |  |  |  | {metrics.get('mode', '')} | {framework[:40]} | {hook[:40]} | "
                    f"{metrics.get('cuts_per_min', '')} | {wps.group(1) if wps else ''} | "
                    f"{'lift-out' if any(c.get('look') == 'liftout' for c in cut) else 'plain'} | {dur:.0f}s |\n")
    print("\n".join(md))
    print(f"\nwrote {os.path.join(post, 'PUBLISH.md')}, covers.jpg and a row in {res}")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
