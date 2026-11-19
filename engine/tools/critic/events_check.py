"""Self-check for tools/critic/events.py on a synthetic clip with known answers.

  ../.venv/Scripts/python.exe -I tools/critic/events_check.py
"""
import json
import os
import subprocess
import sys
import tempfile

import cv2
import numpy as np

tmp = tempfile.mkdtemp()
clip = os.path.join(tmp, "synthetic.mp4")
fps, W, H = 25, 640, 360
vw = cv2.VideoWriter(clip, cv2.VideoWriter_fourcc(*"mp4v"), fps, (W, H))


def frame(bg, x):
    f = np.full((H, W, 3), bg, np.uint8)
    cv2.rectangle(f, (int(x), 120), (int(x) + 120, 240), (255, 255, 255), -1)
    return f


expo = lambda t: 1 - 2 ** (-10 * t)
for i in range(10):  # 0.4 s hold
    vw.write(frame(40, 60))
for i in range(1, 11):  # expo-out move over 10 frames
    vw.write(frame(40, 60 + 400 * expo(i / 10)))
for i in range(25):  # 1 s hold
    vw.write(frame(40, 460))
for i in range(12):  # hard cut to a bright plate, hold
    vw.write(frame(200, 60))
for i in range(16):  # linear move on twos (each position held 2 frames) → ~12.5 fps stepped
    vw.write(frame(200, 60 + 25 * (i // 2 + 1)))
for i in range(15):
    vw.write(frame(200, 260))
vw.release()

out = os.path.join(tmp, "ev")
subprocess.run([sys.executable, "-I", os.path.join(os.path.dirname(__file__), "events.py"), clip, "--out", out], check=True, capture_output=True)
r = json.load(open(os.path.join(out, "synthetic.json")))
assert len(r["cuts"]) == 1 and abs(r["cuts"][0] - 45 / fps) <= 1 / fps, r["cuts"]
first = r["shots"][0]["events"]
assert len(first) == 1, first
# Visible frames only: expo-out's last 4 frames move < 2 px. A nominal 10-frame expo-out shows as ~6 visible frames.
assert 5 <= first[0]["frames"] <= 8, first[0]
assert first[0]["front"] >= 0.5, first[0]  # expo-out is front-loaded
second = [e for e in r["shots"][1]["events"]]
assert len(second) == 1, second
assert 0.3 <= second[0]["dup"] <= 0.6, second[0]  # on twos: about half the frames repeat
assert 0.25 <= second[0]["front"] <= 0.45, second[0]  # linear
print("events_check: ok", json.dumps({"cut": r["cuts"], "expo": first[0], "twos": second[0]}))
