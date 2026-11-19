"""Final gate on the mastered reel: format, loudness, peaks, black/silent stretches, the CTA hold, approvals, credits.

  python -I final_qa.py <reel_dir> <master.mp4>

Writes 08-post/QA.md and prints PASS / FAIL per check; exit 1 on any FAIL.
Checks (each is a real failure mode seen in past cuts):
  format     1440x1080, 30 fps, H.264 + AAC 48 kHz, 60–115 s (edo 64–112 s), duration matches the cut (±0.2 s)
  loudness   -14 ±0.5 LUFS integrated, true peak ≤ -1.0 dBTP (Instagram re-encodes; leave headroom)
  black      no black first frame (the hook must open on picture), no black stretch > 0.5 s except the pivot slate,
             the last frame is not black (the CTA holds to the end; no end card)
  silence    no silence > 1.2 s (the edo VO never stops that long; the pivot breath is shorter)
  approvals  BRIEF.md and SCRIPT.md say APPROVED; no receipt left PROPOSED
  credits    every CC-BY asset in ASSETS.md has an author (goes in the caption/credits)
"""
import json
import os
import re
import subprocess
import sys


def ff(args):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostats"] + args, capture_output=True, text=True,
                          encoding="utf-8", errors="replace").stderr


def main(a):
    if len(a) < 3:
        print(__doc__)
        return 1
    reel, video = a[1], a[2]
    res = []

    def check(name, ok, detail, warn=False):
        res.append(("PASS" if ok else ("WARN" if warn else "FAIL"), name, detail))

    pr = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                                    "stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate:format=duration",
                                    "-of", "json", video], capture_output=True, text=True).stdout)
    v = next((s for s in pr["streams"] if s["codec_type"] == "video"), {})
    au = next((s for s in pr["streams"] if s["codec_type"] == "audio"), {})
    dur = float(pr["format"]["duration"])
    fr = v.get("r_frame_rate", "0/1").split("/")
    fps = float(fr[0]) / float(fr[1] or 1)
    check("frame", (v.get("width"), v.get("height")) == (1440, 1080), f"{v.get('width')}x{v.get('height')} (want 1440x1080)")
    check("fps", abs(fps - 30) < 0.05, f"{fps:.2f} fps (want 30)")
    check("codecs", v.get("codec_name") == "h264" and au.get("codec_name") == "aac" and au.get("sample_rate") == "48000",
          f"{v.get('codec_name')} / {au.get('codec_name')} {au.get('sample_rate')} Hz")
    check("length", 60 <= dur <= 115, f"{dur:.1f} s (edo 64–112 s)", warn=True)
    cp = os.path.join(reel, "06-cut", "cutplan.json")
    if os.path.exists(cp):
        cut = json.load(open(cp, encoding="utf-8"))
        end = cut[-1]["start"] + cut[-1]["dur"]
        check("matches cut", abs(dur - end) <= 0.25, f"export {dur:.2f} s vs cut {end:.2f} s")
        slate = [(c["start"], c["start"] + c["dur"]) for c in cut if c["kind"] == "slate"]
    else:
        slate = []

    s = ff(["-i", video, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"])
    s = s[s.rfind("Summary:"):]
    I = float(re.search(r"I:\s+(-?[\d.]+) LUFS", s).group(1))
    tp = re.search(r"Peak:\s+(-?[\d.]+|-inf) dBFS", s)
    tp = float(tp.group(1)) if tp and tp.group(1) != "-inf" else -99
    check("loudness", abs(I + 14) <= 0.5, f"{I:.1f} LUFS (want -14 ±0.5; run master.py)")
    check("true peak", tp <= -1.0, f"{tp:.1f} dBTP (want ≤ -1.0)")

    bd = ff(["-i", video, "-vf", "blackdetect=d=0.1:pix_th=0.06", "-an", "-f", "null", "-"])
    blacks = [(float(x), float(y)) for x, y in re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", bd)]
    check("opens on picture", not any(b0 < 0.05 for b0, _ in blacks), f"black at start: {[b for b in blacks if b[0] < 0.05]}")
    long_black = [b for b in blacks if b[1] - b[0] > 0.5 and not any(abs(b[0] - s0) < 0.4 for s0, _ in slate)]
    check("no stray black", not long_black, f"black stretches outside the pivot slate: {long_black}")
    check("CTA holds to the end", not any(b1 >= dur - 0.15 and b1 - b0 > 0.3 for b0, b1 in blacks),
          "the last frame is picture (edo has no end card; a ≤ 0.3 s fade is fine)", warn=True)

    sd = ff(["-i", video, "-vn", "-af", "silencedetect=n=-50dB:d=1.2", "-f", "null", "-"])
    sil = re.findall(r"silence_start: ([\d.]+)", sd)
    check("no long silence", not sil, f"silence > 1.2 s at {sil}")

    first = lambda p: open(p, encoding="utf-8").readline() if os.path.exists(p) else ""
    check("topic approved", "APPROVED" in first(os.path.join(reel, "01-topic", "BRIEF.md")), "01-topic/BRIEF.md line 1", warn=True)
    check("script approved", "APPROVED" in first(os.path.join(reel, "02-script", "SCRIPT.md")), "02-script/SCRIPT.md line 1", warn=True)
    rp = os.path.join(reel, "05-receipts", "RECEIPTS.md")
    check("receipts approved", not (os.path.exists(rp) and "PROPOSED" in open(rp, encoding="utf-8").read()), "no PROPOSED rows")
    ap = os.path.join(reel, "04-visuals", "ASSETS.md")
    if os.path.exists(ap):
        bad = [ln for ln in open(ap, encoding="utf-8") if "CC BY" in ln.upper().replace("-", " ") and ln.count("|") >= 6 and not ln.split("|")[5].strip()]
        check("CC-BY credits", not bad, f"{len(bad)} CC-BY rows without an author")

    md = [f"# Final QA · {os.path.basename(video)}", "", "| result | check | detail |", "|---|---|---|"]
    md += [f"| {r} | {n} | {d} |" for r, n, d in res]
    fails = sum(1 for r in res if r[0] == "FAIL")
    md += ["", f"→ {'PASS' if not fails else f'{fails} FAIL'}"]
    os.makedirs(os.path.join(reel, "08-post"), exist_ok=True)
    open(os.path.join(reel, "08-post", "QA.md"), "w", encoding="utf-8").write("\n".join(md) + "\n")
    print("\n".join(md))
    return 1 if fails else 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
