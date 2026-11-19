# Literal SFX for the NK hackers reel: copy the Artlist downloads into ./sfx/<key>.aac and measure them.
# Writes sfx/measure.json {key: {dur, peak, onset}} in frames at 30 fps; kino_build.mjs reads it.
# ../.venv/Scripts/python.exe -I sfx_measure.py [downloadsDir]
import json, os, re, shutil, subprocess, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SFX = os.path.join(HERE, "sfx")
DL = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.expanduser("~"), "Downloads")
FPS, SR = 30, 48000
# key -> the "Artist - Title" Artlist puts in the download's filename
NAMES = {
    "typing": "Vadi Sound - Qwerty - Computer Keyboard Fast Typing",
    "cash": "Artlist Studios - Dollar Bills - Flipping Through Cash",
    "fire": "Sound Guru Studios - On Fire - Flames Bursting Blustery Air",
    "glass": "Artlist Productions - Break Room - Glass Shattering Single Hit",
    "stamp": "Cyberwave Orchestra - Bureaucracy - Large Self Inking Stamp",
    "tick": "InspectorJ - Tick Tock - Clock Ticking Single",
    "server": "Shapeforms - Dystopia - Server Room Electric Hum",
    "crowd": "Airborne Sound - Crowd Cheers and Applause - Big Stadium Audience Cheering Applauding and Whistling",
    "birds": "Bjorn Lynne - Animals Making Noise - Birds Flapping Wings Flying Away",
    "coin": "Matching Sound Effects - Coins - Drop on Concrete Jingling",
    "usb": "InspectorJ - Working From Home - Clicking SD USB Card Connecting",
}
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())


def is_audio(p):
    with open(p, "rb") as f:
        return not f.read(64).lstrip().lower().startswith((b"<!doctype", b"<html"))


os.makedirs(SFX, exist_ok=True)
dl = os.listdir(DL) if os.path.isdir(DL) else []
out, missing = {}, []
for key, name in NAMES.items():
    dst = os.path.join(SFX, key + ".aac")
    if os.path.exists(dst) and not is_audio(dst):
        os.remove(dst)  # an error page saved by a blocked download
    if not os.path.exists(dst):
        hit = [f for f in dl if norm(os.path.splitext(f)[0]).startswith(norm(name)) and f.lower().endswith((".aac", ".wav", ".m4a"))]
        if not hit:
            missing.append(key)
            continue
        shutil.copy2(os.path.join(DL, sorted(hit)[0]), dst)
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", dst, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(pcm, np.float32)
    hop = SR // FPS
    n = len(x) // hop
    rms = np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(axis=1))
    peak = int(rms.argmax())
    onset = int(np.argmax(rms > rms[peak] * 0.1))
    out[key] = {"dur": n, "peak": peak, "onset": onset}
    print(f"{key:7s} {n / FPS:6.2f} s  peak {peak:4d} f  onset {onset:3d} f")

json.dump(out, open(os.path.join(SFX, "measure.json"), "w"), indent=1)
print(f"measured {len(out)}/{len(NAMES)}" + (f" · not downloaded yet: {', '.join(missing)}" if missing else ""))
