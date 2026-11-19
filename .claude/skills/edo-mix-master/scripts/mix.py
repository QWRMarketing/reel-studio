"""Turn the sound plan into Kino volumes, then simulate the whole mix offline and measure it.

  python -I mix.py <reel_dir> [--wav]

Reads  08-post/audioplan.json (edo-sound), 03-voice/vo.wav, the music and SFX files, 03-voice/beats-timed.json
Writes 08-post/audio-render.json  {fore, voice, music: [{…, keys: [[frame, gain]]}], hits: [{at, from, dur, vol, …}]}
       08-post/mix-report.txt     voice vs bed per section, hit levels, integrated loudness, peak, master gain
       08-post/mixsim.wav         (--wav) the simulated mix at -14 LUFS, to listen before spending Kino calls

How (ported from the Fei-Fei cut's bedenv.py + mixcheck.py, which held 7–9 LU gaps in every section):
  - voice loudness is measured locally (speech-gated BS.1770 over ±2 s), so the bed follows the voice, not a constant
  - every 15 frames the bed gain = (voice − gap(frame)) − (bed source loudness at that moment); a quiet intro in the
    track is lifted, a loud drop is pulled down: the bed sits where the plan says, whatever the track does
  - each hit is set so its loudest 400 ms sits `db` below the voice around it
  - Kino volumes must stay in 0–1 (above 1 switches to a WebAudio path that can freeze): if the bed or a hit needs more
    than 1, voice and everything else come down together by `fore`; the master's static gain restores −14 LUFS
"""
import json
import os
import sys

import librosa
import numpy as np
import soundfile as sf
from scipy.signal import lfilter

SR, FPS = 48000, 30


def load(p):
    y, _ = librosa.load(p, sr=SR, mono=False)
    return np.stack([y, y]) if y.ndim == 1 else y


def kweight(y):
    y = lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, 0.73248077421585], y, axis=-1)
    return lfilter([1, -2, 1], [1, -1.99004745483398, 0.99007225036621], y, axis=-1)


def blocks(y, win=0.4, hop=0.1):
    k = kweight(y)
    n, h = int(win * SR), int(hop * SR)
    pw = (k ** 2).sum(axis=0)
    cs = np.concatenate([[0], np.cumsum(pw)])
    starts = np.arange(0, max(1, len(pw) - n + 1), h)
    ms = (cs[np.minimum(starts + n, len(pw))] - cs[starts]) / n
    return starts / SR, -0.691 + 10 * np.log10(ms + 1e-12)


def integrated(l):
    l = l[l > -70]
    if not len(l):
        return -99.0
    g = -0.691 + 10 * np.log10(np.mean(10 ** ((l + 0.691) / 10)))
    l2 = l[l > g - 10]
    return float(-0.691 + 10 * np.log10(np.mean(10 ** ((l2 + 0.691) / 10)))) if len(l2) else float(g)


def window_loud(cs, n_total, t, win=2.0):
    a = max(0, int((t - win / 2) * SR))
    b = min(n_total, int((t + win / 2) * SR))
    return -0.691 + 10 * np.log10((cs[b] - cs[a]) / max(1, b - a) + 1e-12)


def main(a):
    if len(a) < 2:
        print(__doc__)
        return 1
    reel = a[1]
    plan = json.load(open(os.path.join(reel, "08-post", "audioplan.json"), encoding="utf-8"))
    beats = json.load(open(os.path.join(reel, "03-voice", "beats-timed.json"), encoding="utf-8"))
    END = plan["end"]
    T = END * SR // FPS

    vo = load(os.path.join(reel, "03-voice", "vo.wav"))
    vo = np.pad(vo, ((0, 0), (0, max(0, T - vo.shape[1]))))[:, :T]
    vt, vl = blocks(vo)
    speech = vl > -45
    v_glob = integrated(vl[speech])

    def voice_at(t, win=2.0):
        sel = (vt >= t - win) & (vt < t + win) & speech
        return integrated(vl[sel]) if sel.sum() >= 3 else v_glob

    gap_f = [g[0] for g in plan["music"]["gap"]]
    gap_v = [g[1] for g in plan["music"]["gap"]]

    # bed: ride every 15 frames
    m = load(plan["music"]["file"])
    mk = kweight(m)
    mcs = np.concatenate([[0], np.cumsum((mk ** 2).sum(axis=0))])
    music_out = []
    for s in plan["music"]["segs"]:
        fa, fb, trim, fo = s["from"], s["to"], s["trim"], s.get("fadeOut", 6)
        marks = sorted(set(list(range(fa, max(fa + 1, fb - fo), 15)) + [f for f in gap_f if fa <= f < fb - fo] + [max(fa, fb - fo)]))
        keys = []
        for f in marks:
            target = voice_at(f / FPS) - float(np.interp(f, gap_f, gap_v))
            src = window_loud(mcs, m.shape[1], (f - fa + trim) / FPS)
            g_db = min(12.0, target - src)
            keys.append([f, 10 ** (g_db / 20)])
        keys.append([fb, 0.0])
        music_out.append({**s, "file": plan["music"]["file"], "kinoId": plan["music"].get("kinoId"), "keys": keys})

    # hits: loudest 400 ms of the clip `db` under the voice around it
    cache, hits_out = {}, []
    for h in plan["hits"]:
        if h["file"] not in cache:
            cache[h["file"]] = load(h["file"])
        c = cache[h["file"]]
        _, cl = blocks(c)
        target = voice_at(h["at"] / FPS, 1.5) + h["db"]
        g = 10 ** ((target - float(cl.max())) / 20)
        hits_out.append({**h, "from": max(0, h["at"] - h["peak"]), "gain": g})

    need = max([1.0] + [k[1] for s in music_out for k in s["keys"]] + [h["gain"] for h in hits_out])
    fore = 1.0 / need
    for s in music_out:
        s["keys"] = [[f, round(g * fore, 4)] for f, g in s["keys"]]
    for h in hits_out:
        h["vol"] = round(h.pop("gain") * fore, 4)
        h["dur"] = min(h["dur"], END - h["from"])

    # simulate: the same envelopes Kino will play
    mu = np.zeros((2, T))
    for s in music_out:
        s0 = s["from"] * SR // FPS
        seg = m[:, s["trim"] * SR // FPS: s["trim"] * SR // FPS + (s["to"] - s["from"]) * SR // FPS]
        t = np.arange(seg.shape[1]) / SR * FPS + s["from"]
        g = np.interp(t, [k[0] for k in s["keys"]], [k[1] for k in s["keys"]])
        n = min(seg.shape[1], T - s0)
        mu[:, s0:s0 + n] += seg[:, :n] * g[:n]
    fx = np.zeros((2, T))
    for h in hits_out:
        s0 = h["from"] * SR // FPS
        clip = cache[h["file"]][:, :max(0, T - s0)] * h["vol"]
        fx[:, s0:s0 + clip.shape[1]] += clip
    voice = vo * fore
    mix = voice + mu + fx
    bt, bv = blocks(voice)
    _, bm = blocks(mu)
    _, bx = blocks(mix)
    sp = bv > -45 + 20 * np.log10(fore)

    # sections from the beats: hook, reveal…turn, pivot, cta
    secs = []
    for b in beats:
        if not secs or secs[-1][0] != b["beat"]:
            secs.append([b["beat"], b["start"], b["end"]])
        else:
            secs[-1][2] = b["end"]
    lines = [f"{'section':<14}{'from':>6}{'voice':>8}{'bed':>8}{'gap':>6}   target gap"]
    for name, s0, s1 in secs:
        sel = (bt >= s0) & (bt < s1)
        vs = integrated(bv[sel & sp]) if (sel & sp).any() else -99
        ms_ = integrated(bm[sel]) if (bm[sel] > -70).any() else -99
        tg = float(np.interp((s0 + s1) / 2 * FPS, gap_f, gap_v))
        flag = "" if ms_ < -90 or abs((vs - ms_) - tg) <= 2.0 else "  ← off target"
        lines.append(f"{name:<14}{s0:6.1f}{vs:8.1f}{ms_:8.1f}{vs - ms_:6.1f}   {tg:4.1f}{flag}")
    I = integrated(bx)
    pk = 20 * np.log10(np.abs(mix).max() + 1e-12)
    lines.append(f"\nfull mix {I:.1f} LUFS, sample peak {pk:.1f} dBFS, fore {fore:.3f} ({20 * np.log10(fore):+.1f} dB) → master gain {-14 - I:+.1f} dB")
    for h in hits_out:
        t0 = h["at"] / FPS
        w = (bt >= t0 - 0.1) & (bt < t0 + 0.4)
        lines.append(f"  hit {t0:5.1f}s {h['role']:<15} vol {h['vol']:.3f}  mix max {bx[w].max() if w.any() else -99:6.1f}  "
                     f"voice near {voice_at(t0, 1.5) + 20 * np.log10(fore):6.1f}  ({h['label']})")
    report = "\n".join(lines)
    print(report)
    out = {"fore": round(fore, 4), "end": END, "music": music_out,
           "hits": [{k: h[k] for k in ("at", "from", "dur", "vol", "role", "label", "file", "kinoId")} for h in hits_out],
           "measured": {"integrated": round(I, 1), "peak": round(pk, 1), "master_gain": round(-14 - I, 1)}}
    json.dump(out, open(os.path.join(reel, "08-post", "audio-render.json"), "w", encoding="utf-8"), indent=1)
    open(os.path.join(reel, "08-post", "mix-report.txt"), "w", encoding="utf-8").write(report + "\n")
    if "--wav" in a:
        p = os.path.join(reel, "08-post", "mixsim.wav")
        sf.write(p, (mix * 10 ** ((-14 - I) / 20)).T.clip(-1, 1), SR)
        print("wrote", p)
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
