import os
import sys

V = sys.argv[1]  # reels/binance-heist/04-visuals
src = open(os.path.join(V, "assign_bh.py"), encoding="utf-8").read()
head, rest = src.split("# (onset s, src, kind, in (s, offset into the pick / clip), extras)\nP = [", 1)
tail = rest[rest.index("\n]\n") + 3:]
head = head.replace('"""Shot assignment v1 for "binance-heist" (assembly track, 2026-11-06).',
                    '"""Shot assignment v2 for "binance-heist": storyboard-driven (04-visuals/STORYBOARD.md), 2026-11-06.')
head = head.replace('    "D6": ("raw/D_bloomberg-youth-phones.mp4", 1.6, "Bloomberg Television"),\n}',
                    '    "D6": ("raw/D_bloomberg-youth-phones.mp4", 1.6, "Bloomberg Television"),\n'
                    '    "C3": ("raw/C_cbs-interviewers-call.mp4", 1.4, "CBS News"),\n}')
head = head.replace('    "R09": ("R09",', '    "R08": ("R08", None, "absurd rhetoric and nothing new"),\n    "R09": ("R09",')
P2 = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "assign_v2_plan.py"), encoding="utf-8").read()
tail = tail.replace(
    '    elif src == "R03page":',
    '    elif src.startswith("M:"):\n'
    '        name = src[2:]\n'
    '        f = os.path.join(reel, "04-visuals", "motion", name + ".mp4")\n'
    '        line0 = L(M[name])\n'
    '        s.update({"asset": {"path": f"motion/{name}.mp4", "in": round(max(0.0, t - line0) + 0.2, 2),\n'
    '                            "licence": "built (motionmaxxing insert)"},\n'
    '                  "status": "approved" if os.path.exists(f) else "missing", "motion": True})\n'
    '    elif src == "R03page":')
open(os.path.join(V, "assign_v2.py"), "w", encoding="utf-8").write(head + P2 + tail)
print("written assign_v2.py")
