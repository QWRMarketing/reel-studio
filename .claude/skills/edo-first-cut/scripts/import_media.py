"""Import a reel's voice-over and every approved asset into Kino in ONE addMediaToKino call, then record the ids.

  python -I import_media.py <reel_dir> --project <projectId> [--mount <mountDir>] [--dry]

- Collects 03-voice/vo.wav + each shotlist asset with status approved (unique files only, absolute paths) and any
  receipt pages/clips. Files already in kino.json's media map are skipped (re-runs import only what is new).
- Calls Kino through edo-shared/scripts/kino.py (works whether or not the session's MCP is connected): 1 call.
- Probes width/height (ffprobe) so build_kino.mjs can crop; writes 06-cut/kino.json:
  {projectId, mountDir, voMediaId, voFrames, media: {"<asset path as in shotlist>": {id, w, h}}}
--dry prints the addMediaToKino arguments instead of calling (paste them into the MCP tool if you prefer).
Kino analysis (transcripts, faces) starts on import; the cut does not need it.
"""
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
KINO = os.path.join(HERE, "..", "..", "edo-shared", "scripts", "kino.py")
PY = sys.executable


def probe(path):
    try:
        out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
                              "-show_entries", "format=duration", "-of", "json", path], capture_output=True, text=True).stdout
        d = json.loads(out)
        s = (d.get("streams") or [{}])[0]
        return s.get("width"), s.get("height"), float(d.get("format", {}).get("duration") or 0)
    except Exception:
        return None, None, 0.0


def main(a):
    if len(a) < 2 or "--project" not in a:
        print(__doc__)
        return 1
    reel = os.path.abspath(a[1])
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    kpath = os.path.join(reel, "06-cut", "kino.json")
    kino = json.load(open(kpath, encoding="utf-8")) if os.path.exists(kpath) else {}
    kino["projectId"] = opt("--project")
    if opt("--mount"):
        kino["mountDir"] = opt("--mount")
    kino.setdefault("media", {})

    want = []  # (key in shotlist, absolute path)
    vo = os.path.join(reel, "03-voice", "vo.wav")
    if os.path.exists(vo) and not kino.get("voMediaId"):
        want.append(("__vo__", vo))
    shots = json.load(open(os.path.join(reel, "04-visuals", "shotlist.json"), encoding="utf-8"))
    for s in shots:
        p = (s.get("asset") or {}).get("path")
        if not p or s.get("status") not in ("approved", "built") or p in kino["media"]:
            continue
        ap = p if os.path.isabs(p) else os.path.join(reel, "04-visuals" if not p.startswith("05-") else "", p)
        ap = os.path.normpath(ap if os.path.exists(ap) else os.path.join(reel, p))
        if not os.path.exists(ap):
            print(f"missing file for {s['shot']}: {p}")
            continue
        if all(ap != w[1] for w in want):
            want.append((p, ap))
    # post: music + SFX files from edo-mix-master that are not in Kino's library yet (keyed by absolute path)
    ar = os.path.join(reel, "08-post", "audio-render.json")
    if os.path.exists(ar):
        audio = json.load(open(ar, encoding="utf-8"))
        for x in audio.get("music", []) + audio.get("hits", []):
            f = x["file"].replace("\\", "/")
            if not x.get("kinoId") and f not in kino["media"] and os.path.exists(f) and all(f != w[1] for w in want):
                want.append((f, f))
    if not want:
        print("nothing new to import")
        return 0
    args = {"sources": [{"type": "localFile", "absolutePath": ap.replace("\\", "/")} for _, ap in want],
            "binName": f"edo · {os.path.basename(reel)}"}
    if "--dry" in a:
        print(json.dumps(args, indent=1))
        return 0
    tmp = os.path.join(reel, "06-cut", "_import_args.json")
    os.makedirs(os.path.dirname(tmp), exist_ok=True)
    json.dump(args, open(tmp, "w", encoding="utf-8"))
    r = subprocess.run([PY, "-I", KINO, "call", "addMediaToKino", "@" + tmp], capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        print(r.stdout[-2000:], r.stderr[-2000:])
        return r.returncode
    res = json.loads(r.stdout)
    # Kino returns media entries; match them back to our files by path or file name, falling back to order
    entries = res.get("media") or res.get("imported") or res.get("results") or []
    by_name = {}
    for e in entries:
        nm = os.path.basename(str(e.get("absolutePath") or e.get("path") or e.get("filename") or e.get("name") or ""))
        if nm:
            by_name[nm.lower()] = e
    for i, (key, ap) in enumerate(want):
        e = by_name.get(os.path.basename(ap).lower()) or (entries[i] if i < len(entries) else None)
        mid = (e or {}).get("mediaId") or (e or {}).get("id")
        if not mid and i < len(res.get("mediaIds", [])):
            mid = res["mediaIds"][i]
        if not mid:
            print(f"no media id returned for {ap} (pending/failed?)")
            continue
        w, h, dur = probe(ap)
        if key == "__vo__":
            kino["voMediaId"], kino["voFrames"] = mid, round(dur * 30)
        else:
            kino["media"][key] = {"id": mid, "w": w, "h": h}
    for k in ("pending", "failed"):
        if res.get(k):
            print(f"{k}: {json.dumps(res[k])[:600]}")
    json.dump(kino, open(kpath, "w", encoding="utf-8"), indent=1)
    os.remove(tmp)
    print(f"imported {len(want)} files in 1 Kino call → {kpath}")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
