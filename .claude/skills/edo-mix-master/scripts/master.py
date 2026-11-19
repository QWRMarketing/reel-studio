"""Master a Kino export to -14 LUFS integrated, true peak <= -1.5 dBTP. Video stream copied untouched.

  python -I master.py <raw.mp4> <out.mp4> [--target -14] [--ceiling -1.5]

Static gain + a 4x-oversampled peak limiter (keeps the mix's dynamics, unlike loudnorm's dynamic fallback), then a
re-measure and one correction if off by > 0.3 LU. Ported from the Fei-Fei cut's master.sh. Kino exports land around
-23 LUFS and nothing in Kino normalises loudness, so this step is required for every reel.
Prints the measured result; exit 2 if the final file misses the target by more than 0.5 LU or the peak ceiling.
"""
import re
import subprocess
import sys


def measure(path, af=None):
    chain = (af + ",") if af else ""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-vn", "-af", chain + "ebur128=peak=true", "-f", "null", "-"],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    s = r.stderr[r.stderr.rfind("Summary:"):]
    I = float(re.search(r"I:\s+(-?[\d.]+) LUFS", s).group(1))
    lra = float(re.search(r"LRA:\s+(-?[\d.]+) LU", s).group(1))
    pk = re.search(r"Peak:\s+(-?[\d.]+|-inf) dBFS", s)
    return I, lra, float(pk.group(1)) if pk and pk.group(1) != "-inf" else -99.0


def chain(gain, ceiling):
    lim = 10 ** (ceiling / 20) * 0.94  # a little under the ceiling: true peak overshoots the limiter's sample peak
    return f"volume={gain:.2f}dB,aresample=192000,alimiter=limit={lim:.3f}:attack=1:release=80:level=false,aresample=48000"


def main(a):
    if len(a) < 3:
        print(__doc__)
        return 1
    src, out = a[1], a[2]
    opt = lambda k, d: float(a[a.index(k) + 1]) if k in a else d
    target, ceiling = opt("--target", -14.0), opt("--ceiling", -1.5)
    I0, lra0, pk0 = measure(src)
    g = target - I0 + 0.4
    print(f"raw: I {I0:.1f} LUFS, LRA {lra0:.1f}, true peak {pk0:.1f} dBTP → gain {g:+.2f} dB")
    I1, _, _ = measure(src, chain(g, ceiling))
    if abs(target - I1) > 0.3:
        g += target - I1
    print(f"trial: I {I1:.1f} → final gain {g:+.2f} dB")
    subprocess.run(["ffmpeg", "-hide_banner", "-y", "-loglevel", "error", "-i", src, "-c:v", "copy", "-af", chain(g, ceiling),
                    "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-movflags", "+faststart", out], check=True)
    I2, lra2, pk2 = measure(out)
    ok = abs(I2 - target) <= 0.5 and pk2 <= ceiling + 0.2
    print(f"master: I {I2:.1f} LUFS (target {target}), LRA {lra2:.1f}, true peak {pk2:.1f} dBTP (ceiling {ceiling}) → {'PASS' if ok else 'CHECK'}")
    print(f"wrote {out}")
    return 0 if ok else 2


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
