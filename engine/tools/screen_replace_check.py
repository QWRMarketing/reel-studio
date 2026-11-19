"""Self-check for tools/screen_replace.py: a synthetic green tilted screen, partly covered by a "finger".

  ../.venv/Scripts/python.exe -I tools/screen_replace_check.py
"""
import json
import os
import subprocess
import sys
import tempfile

import cv2
import numpy as np

tmp = tempfile.mkdtemp()
W, H, fps = 640, 360, 25
quad = np.array([[220, 60], [420, 80], [400, 300], [200, 280]], np.int32)  # TL TR BR BL, tilted
vw = cv2.VideoWriter(os.path.join(tmp, "in.mp4"), cv2.VideoWriter_fourcc(*"mp4v"), fps, (W, H))
for i in range(10):
    f = np.full((H, W, 3), (90, 90, 90), np.uint8)
    cv2.fillPoly(f, [quad], (0, 255, 0))
    cv2.rectangle(f, (300, 150), (330, 330), (140, 170, 210), -1)  # finger over the screen
    vw.write(f)
vw.release()
ui = np.zeros((200, 100, 3), np.uint8)
ui[:] = (0, 0, 255)  # pure red UI
cv2.imwrite(os.path.join(tmp, "ui.png"), ui)
out = os.path.join(tmp, "out.mp4")
subprocess.run([sys.executable, "-I", os.path.join(os.path.dirname(__file__), "screen_replace.py"), os.path.join(tmp, "in.mp4"), os.path.join(tmp, "ui.png"), out], check=True, capture_output=True)
ok, f = cv2.VideoCapture(out).read()
assert ok
px = lambda x, y: f[y, x].astype(int)
assert px(250, 120)[2] > 180 and px(250, 120)[1] < 80, px(250, 120)  # screen now shows the UI (red)
assert abs(px(315, 250) - np.array([140, 170, 210])).max() < 40, px(315, 250)  # finger stays on top
assert abs(px(50, 50) - 90).max() < 12, px(50, 50)  # outside untouched
q = np.array(json.load(open(out + ".quads.json"))["quads"][0])
assert np.abs(q - quad).max() < 6, q  # corners tracked within a few px
print("screen_replace_check: ok")
