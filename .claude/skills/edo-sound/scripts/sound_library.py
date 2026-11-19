"""Index the sound library the edo machine may use: SFX by role, music beds, their transient frame and Kino ids.

  python -I sound_library.py [--add <file> <role>] [--kino <role> <mediaId>]

Writes edo-sound/library.json:
  {"sfx": {"<role>": {"file", "kinoId", "peak": frames from file start to its transient/crest, "dur": frames, "credit"}},
   "music": {"<name>": {"file", "kinoId", "seconds", "lufs", "build": seconds where its fullest 20 s section starts}}}
`peak` makes a hit land ON its frame: the clip starts at (frame - peak). For whooshes it is the crest, so the whoosh
peaks on the cut. Roles are what plan_sound.py asks for; add more with --add.
Sources: <repo>/stock-library/artlist/{sfx,music} (Artlist, downloaded under the user's plan),
procedural textures, and files the user approves from Artlist search (edo-sound SKILL.md). Kino ids of files already
in the user's Kino library are recorded so they are never imported twice.
"""
import json
import os
import sys

import librosa
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "library.json")
REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", ".."))
LIB = os.path.join(REPO, "stock-library", "artlist")
FPS, SR = 30, 48000

# role → file name in the local Artlist library (first match wins), with Kino ids already in the user's library
ROLES = {
    "drop": ("Epic Stock Media - Epic Movie Trailer - Thud Bass Drop.wav", "75f107c5-8ce9-48db-9d84-2885712b170f"),
    "thud": ("Alberto Sueri - Sonic Transitions - Punchy Thud.wav", "061c9a0c-515e-429c-ba75-f0adbdc4072f"),
    "hollow": ("Enzalla - Kinetic Action - Hollow Impact.wav", "6531eb66-cdcd-4128-a175-697d05811ff5"),
    "boom": ("344 Audio - Intense Trailer Elements - Deep Cinematic Impact Boom Flutter Reverb.wav", "500495ea-02c6-4375-9d21-41a6235e2b67"),
    "whoosh": ("Artlist Studios - Balanced Transitions - Air Slice Whoosh.wav", "f88c246e-7d39-41bb-80a7-c262f07fe0a7"),
    "whoosh_thin": ("Airborne Sound - Eclectic Transitions - Thin Whoosh Snappy.wav", None),
    "whoosh_reverse": ("Mechanical Wave - Cinematic Feel - Short Reverse Whoosh Transition.wav", None),
    "whoosh_fast": ("Ni Sound - Momentous Transitions - Fast Motion Whoosh.wav", None),
    "depth_hit": ("Sound Response - Trailer Impacts - From the Depth Hit.wav", None),
    "metal_title": ("BOOM Library - Transitions - Impact Metallic Thundering Title.wav", None),
    "click": ("Artlist Studios - Youtubers Kit Vol 1 - Computer Mouse Single Strong Click.wav", None),
    "shutter": ("Rick Allen - Electric Fuss - Camera Shutter Click.wav", None),
    "printer": ("Barney Oram - Mechanisms - Receipt Printer Printing.wav", None),
    "coin": ("Martin Scaglia - Coin Falling into Cash Register.wav", None),
    "glitch": ("Unrealsfx - Sci Tech Transitions - Low End Digital Glitch.wav", None),
}
MUSIC_KINO = {"darkdimensions.wav": "c1be0154-03a9-45c4-8b93-bf010403b0b1"}
EXTRA_MUSIC = [os.path.join(LIB, "music", "darkdimensions.wav")]  # the house bed (Artlist "darkdimensions"): download it into stock-library/artlist/music


def kweight(y):
    from scipy.signal import lfilter
    y = lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, 0.73248077421585], y, axis=-1)
    return lfilter([1, -2, 1], [1, -1.99004745483398, 0.99007225036621], y, axis=-1)


def sfx_info(path):
    y, _ = librosa.load(path, sr=SR, mono=True)
    rms = librosa.feature.rms(y=y, frame_length=1024, hop_length=256)[0]
    crest = int(np.argmax(rms)) * 256 / SR
    # a hit's transient is the first strong onset; a whoosh's "hit" is its crest
    on = librosa.onset.onset_detect(y=y, sr=SR, units="time", backtrack=False)
    t = float(on[0]) if len(on) and on[0] < crest + 0.05 else crest
    return {"peak": int(round(min(t, crest) * FPS)) if "whoosh" not in path.lower() else int(round(crest * FPS)),
            "dur": int(np.ceil(len(y) / SR * FPS))}


def music_info(path):
    y, _ = librosa.load(path, sr=SR, mono=False)
    if y.ndim == 1:
        y = np.stack([y, y])
    k = kweight(y)
    pw = (k ** 2).sum(axis=0)
    secs = len(pw) / SR
    win = int(20 * SR)
    cs = np.concatenate([[0], np.cumsum(pw)])
    best, at = -99, 0.0
    for s in np.arange(0, max(0.0, secs - 20), 1.0):
        a = int(s * SR)
        l = -0.691 + 10 * np.log10((cs[min(len(pw), a + win)] - cs[a]) / win + 1e-12)
        if l > best:
            best, at = l, float(s)
    whole = -0.691 + 10 * np.log10(cs[-1] / len(pw) + 1e-12)
    return {"seconds": round(secs, 1), "lufs": round(float(whole), 1), "build": at, "build_lufs": round(float(best), 1)}


def main(a):
    lib = json.load(open(OUT, encoding="utf-8")) if os.path.exists(OUT) else {"sfx": {}, "music": {}}
    if "--add" in a:
        f, role = a[a.index("--add") + 1], a[a.index("--add") + 2]
        lib["sfx"][role] = {"file": f.replace("\\", "/"), "kinoId": None, **sfx_info(f), "credit": os.path.basename(f)}
    elif "--kino" in a:
        role, mid = a[a.index("--kino") + 1], a[a.index("--kino") + 2]
        (lib["sfx"].get(role) or lib["music"][role])["kinoId"] = mid
    else:
        for role, (name, kid) in ROLES.items():
            f = f"{LIB}/sfx/{name}"
            if os.path.exists(f):
                lib["sfx"][role] = {"file": f, "kinoId": lib["sfx"].get(role, {}).get("kinoId") or kid, **sfx_info(f),
                                    "credit": name.rsplit(".", 1)[0] + " (Artlist)"}
        for f in [f"{LIB}/music/{n}" for n in os.listdir(f"{LIB}/music")] + EXTRA_MUSIC:
            if os.path.exists(f) and f.lower().endswith((".wav", ".mp3", ".aac", ".m4a")):
                name = os.path.splitext(os.path.basename(f))[0]
                lib["music"][name] = {"file": f.replace("\\", "/"), "kinoId": lib["music"].get(name, {}).get("kinoId")
                                      or MUSIC_KINO.get(os.path.basename(f)), **music_info(f), "credit": name + " (Artlist)"}
    json.dump(lib, open(OUT, "w", encoding="utf-8"), indent=1)
    for r, v in lib["sfx"].items():
        print(f"sfx   {r:15} peak {v['peak']:>3}f dur {v['dur']:>4}f kino {'yes' if v['kinoId'] else ' - '}  {os.path.basename(v['file'])[:60]}")
    for r, v in lib["music"].items():
        print(f"music {r:28} {v['seconds']:>6}s {v['lufs']:>6} LUFS build@{v['build']:>5}s ({v['build_lufs']}) kino {'yes' if v['kinoId'] else ' - '}")
    print("wrote", os.path.abspath(OUT))
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
