"""Subtitle phrases + big-type events for an edo reel, in the Kino kit's caption format.

  python -I phrases.py <reel_dir> [--style metro|editorial|edo] [--keys auto|names|none] [--max-words N]

Reads  03-voice/words.json, 03-voice/beats-timed.json, 04-visuals/shotlist.json (for bright receipts), 02-script/SCRIPT.md
Writes 07-captions/captions.kino.json   segments for /captions/MinimalCaptions.tsx (build_kino.mjs copies it into Kino)
       07-captions/type-events.json     a draft of big-type events from beats' type.kind (Claude refines values/lines)
       07-captions/phrases.txt          the phrases as text, one per line, for a quick read-through

Rules (style-bible §3, measured):
  - a phrase is ≤ 9 words, breaks at . ? ! ; : first, then at commas, then at the most even split; never strands a
    1-word line; it appears 1 frame before its first word and holds until the next phrase (it survives cuts)
  - words fade up in place (the component), 1–2 balanced lines in a 42 % column ≈ 3–5 words a line
  - key box: investigation mode → one word per phrase (a number, a name, or the payoff word); case mode → none by
    default (the 853K PayPal reel used none). --keys names boxes proper names only.
  - mid-frame (top 50 %); during a Lift-out receipt (the chosen look) the subtitle steps aside (hidden) because the
    article's sentence is the text on screen; with the plain look it sits at 80 % on the dark pill
  - phrases that overlap a big count move below it (top 82 %) so the number and the line never collide; so do phrases
    over a shot marked capLow in the shotlist (a face fills the middle)
Motion pack (--style, else "style" in 06-cut/kino.json, else metro — the default since 2026-11-06):
  metro      phrases of ≤ 5 words (Metromedia: 2–5 words that accumulate); `serif` / `red` mark the words the pack sets
             XL (key nouns, names, numbers); money, the enemy name and questions are found by the pack at render time
  editorial  phrases of ≤ 6 words (big centred lines, the AGI money reel's rhythm); every phrase gets `serif` (word
             indexes set in the italic serif: the key word/name/number, else the key noun) and each beat gets ONE red
             word (`red`): the keys.json payoff word if the beat has one, else the serif word of its last phrase
             (never on the pivot, whose page has its own red punch)
  edo        the first kit: ≤ 9 words, key box only (investigation), no serif/red
"""
import json
import os
import re
import sys

FPS = 30
LINK = {"to", "for", "of", "in", "on", "at", "and", "but", "or", "that", "which", "who", "because", "when", "where",
        "with", "from", "into", "as", "so", "while", "than"}
STOP = {"the", "a", "an", "and", "or", "but", "of", "to", "in", "on", "at", "for", "is", "it", "its", "it's", "that",
        "this", "was", "with", "as", "by", "be", "are", "they", "them", "their", "he", "she", "his", "her", "you", "your",
        "i", "we", "so", "if", "then", "from", "who", "what", "has", "have", "had", "not", "just", "even", "one", "about"}


def fr(t):
    return round(t * FPS)


def split_phrases(words, maxw):
    """Sentence by sentence: a sentence of <= maxw words is one phrase; a longer one is cut into the fewest balanced
    chunks, each cut snapped to a comma when one sits within 2 words of the even split. No 1-word orphans."""
    sents, cur = [], []
    for i, w in enumerate(words):
        cur.append(i)
        if re.search(r"[.?!;:]['\"”’)]*$", w["w"]):
            sents.append(cur)
            cur = []
    if cur:
        sents.append(cur)
    out = []
    for snt in sents:
        n = len(snt)
        if n <= maxw:
            out.append(snt)
            continue
        k = -(-n // maxw)  # chunks
        cuts, prev = [], 0
        for c in range(1, k):
            ideal = round(n * c / k)
            near = range(max(prev + 2, ideal - 2), min(n - 2, ideal + 2) + 1)
            # a comma cut only if neither side then overruns the phrase limit (else "Last week, | hackers stole 6.3
            # billion dollars from Binance." leaves a 7-word second phrase)
            commas = [j for j in near if words[snt[j - 1]]["w"].endswith(",") and j - prev <= maxw and n - j <= maxw * (k - c)]
            # else break BEFORE a small linking word, never inside "pleaded | guilty"
            links = [j for j in near if re.sub(r"[^a-z]", "", words[snt[j]]["w"].lower()) in LINK]
            cut = (min(commas, key=lambda j: abs(j - ideal)) if commas else
                   min(links, key=lambda j: abs(j - ideal)) if links else ideal)
            cuts.append(cut)
            prev = cut
        bounds = [0] + cuts + [n]
        out += [snt[bounds[j]:bounds[j + 1]] for j in range(len(bounds) - 1) if bounds[j + 1] > bounds[j]]
    return out


KEYS_OVERRIDE = []


def key_index(ws, mode):
    """Index (in the phrase) of the word to box, or None."""
    if mode == "none":
        return None
    cands = []
    for k, w in enumerate(ws):
        t = re.sub(r"[^\w$%'’-]", "", w)
        if not t:
            continue
        num = bool(re.search(r"\d", t))
        name = t[:1].isupper() and k > 0 and t.lower() not in STOP
        if mode == "names" and not name:
            continue
        score = (3 if num else 0) + (2 if name else 0)
        if score:
            cands.append((score, k))
    return max(cands)[1] if cands else None


def noun_index(ws):
    """The key noun for the serif when a phrase has no number or name: its LAST content word (≥ 4 letters). The AGI
    reel's serif lands where the line lands ("for personal satisfaction", "Because a machine", "no job")."""
    for k in range(len(ws) - 1, -1, -1):
        t = re.sub(r"[^\w'’-]", "", ws[k])
        if len(t) >= 4 and t.lower() not in STOP and "'" not in t and "’" not in t:  # no contractions (I'll, that's)
            return k
    return None


def main(a):
    if len(a) < 2:
        print(__doc__)
        return 1
    reel = a[1]
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    words = json.load(open(os.path.join(reel, "03-voice", "words.json"), encoding="utf-8"))
    beats = json.load(open(os.path.join(reel, "03-voice", "beats-timed.json"), encoding="utf-8"))
    shots = []
    sp = os.path.join(reel, "04-visuals", "shotlist.json")
    if os.path.exists(sp):
        shots = json.load(open(sp, encoding="utf-8"))
    script = open(os.path.join(reel, "02-script", "SCRIPT.md"), encoding="utf-8").read()
    mode = "investigation" if re.search(r"^mode\s*:\s*inv", script, re.I | re.M) else "case"
    kp0 = os.path.join(reel, "06-cut", "kino.json")
    style = (opt("--style") or (json.load(open(kp0, encoding="utf-8")).get("style") if os.path.exists(kp0) else None)
             or "metro").lower()
    ed = style in ("editorial", "metro")  # both mark serif / red; metro sizes them by meaning, editorial colours them
    keys = opt("--keys", "auto" if (mode == "investigation" or ed) else "none")
    maxw = int(opt("--max-words", 5 if style == "metro" else 6 if ed else 9))  # metro: 2–5 word phrases (study §4)

    # big type draft from beats: money/count/year values parsed from the beat's words
    events = []
    for b in beats:
        k = (b.get("type") or {}).get("kind", "none")
        if k in ("none", "pivot") or "words" not in b:
            continue
        w0, w1 = b["words"]
        bw = words[w0:w1 + 1]
        ev = {"kind": k, "beat": b["id"], "start": b["start"], "end": b["end"]}
        if k in ("money", "count", "year"):
            isyear = lambda t: bool(re.fullmatch(r"(19|20)\d\d[,.]?", t))
            hit = next((i for i, w in enumerate(bw) if re.search(r"\d", w["w"]) and (k == "year" or not isyear(w["w"]))), None)
            if hit is None:
                tv = (b.get("type") or {}).get("value")
                if tv is None:
                    continue
                ev.update({"start": b["start"] + 0.3, "value": tv, "prefix": (b.get("type") or {}).get("prefix", ""),
                           "unit": (b.get("type") or {}).get("unit", ""), "from": (b.get("type") or {}).get("from", round(tv * 0.85, 2))})
                events.append(ev)
                continue
            raw = re.sub(r"[^\d.$%]", "", bw[hit]["w"])
            nxt = re.sub(r"[^\w]", "", bw[hit + 1]["w"]).lower() if hit + 1 < len(bw) else ""
            unit = nxt if nxt in ("million", "billion", "trillion", "thousand", "percent") else ""
            val = float(raw.strip("$%") or 0)
            ev.update({"start": max(b["start"], bw[hit]["s"] - 0.1), "value": int(val) if val.is_integer() else val,
                       "prefix": "$" if raw.startswith("$") else "", "unit": unit, "from": round(val * 0.85, 2),
                       "said": " ".join(w["w"] for w in bw[hit:hit + 2]), "word": w0 + hit})
            if k == "year":
                ev["value"] = int(val)
            for f in ("unit", "prefix", "from"):  # the script's beat plan wins over what was parsed from the words
                if (b.get("type") or {}).get(f) not in (None, ""):
                    ev[f] = b["type"][f]
        elif k == "title":
            ev["lines"] = (b.get("type") or {}).get("lines") or [((b.get("type") or {}).get("value") or "TITLE").upper()]
        elif k in ("logo", "strike"):
            ev["value"] = (b.get("type") or {}).get("value", "")
        events.append(ev)
    counted_words = {e["word"] for e in events if "word" in e}

    kp = os.path.join(reel, "06-cut", "kino.json")
    look = (json.load(open(kp, encoding="utf-8")).get("receiptLook") if os.path.exists(kp) else None) or "LiftOut"

    def bright_receipt(t):
        s = next((s for s in shots if s["t0"] <= t < s["t1"]), None)
        return bool(s and s.get("kind") in ("receipt", "ui") and str((s.get("asset") or {}).get("path", "")).lower().endswith((".png", ".jpg", ".jpeg", ".webp")))

    # Lift-out spans: consecutive page-receipt shots of the same page play as one clip (build_kino merges them)
    IMG = (".png", ".jpg", ".jpeg", ".webp")
    spans = []
    if look != "plain":
        for sh in shots:
            path = str((sh.get("asset") or {}).get("path", ""))
            meta = next((json.load(open(c, encoding="utf-8")) for c in (os.path.join(reel, path + ".json"),
                         os.path.join(reel, "04-visuals", path + ".json")) if os.path.exists(c)), {})
            has_sentence = any(q.get("sentence") for q in meta.get("quotes", []))  # else build_kino falls back to plain
            if sh.get("kind") == "receipt" and path.lower().endswith(IMG) and has_sentence:
                if spans and spans[-1][2] == path and abs(spans[-1][1] - sh["t0"]) < 0.05:
                    spans[-1][1] = sh["t1"]
                else:
                    spans.append([sh["t0"], sh["t1"], path])
    spans_f = [(fr(a), fr(b)) for a, b, _ in spans]

    kj = os.path.join(reel, "07-captions", "keys.json")
    KEYS_OVERRIDE[:] = json.load(open(kj, encoding="utf-8")) if os.path.exists(kj) else []
    phrases = split_phrases(words, maxw)
    beat_of = lambda wi: next((b for b in beats if "words" in b and b["words"][0] <= wi <= b["words"][1]), None)
    payoff = {}  # beat id -> index of the phrase holding a keys.json payoff word
    starts = [max(0, fr(words[ph[0]]["s"]) - 1) for ph in phrases]
    end_all = fr(words[-1]["e"] + 0.9)
    segs, txt = [], []
    for n, ph in enumerate(phrases):
        f0 = starts[n]
        f1 = starts[n + 1] if n + 1 < len(phrases) else end_all
        hidden = False
        # a Lift-out puts the article's sentence mid-frame: subtitles step aside for exactly its span. A phrase that
        # started before it ends at its first frame; one that starts inside and runs past it starts on its last frame;
        # one entirely inside is hidden (the VO still plays).
        for a, b in spans_f:
            if f0 < a < f1:
                f1 = a
            elif a <= f0 < b:
                if f1 > b:
                    f0 = b
                else:
                    hidden = True
        ws = [words[i]["w"] for i in ph]
        seg = {"id": f"s{n:02d}-" + re.sub(r"[^a-z0-9-]+", "", "-".join(ws).lower())[:40], "from": f0,
               "durationInFrames": max(1, f1 - f0), "zIndex": 10,
               "words": [{"text": words[i]["w"], "from": max(0, fr(words[i]["s"]) - f0),
                          "durationInFrames": max(1, fr(words[i]["e"]) - fr(words[i]["s"]))} for i in ph],
               "style": {"top": "50%"}}
        k = key_index(ws, keys)
        low = [re.sub(r"[^\w$%']", "", w).lower() for w in ws]
        for want in KEYS_OVERRIDE:  # payoff words chosen for this reel (keys.json): first match in the phrase wins
            parts = want.lower().split()
            for j in range(len(low) - len(parts) + 1):
                if low[j:j + len(parts)] == [re.sub(r"[^\w$%']", "", x) for x in parts]:
                    k, kend = j, j + len(parts) - 1
                    break
            else:
                continue
            break
        else:
            kend = k
        if k is not None and keys != "none":
            seg["key"] = [k, kend]
        if look == "plain" and bright_receipt(words[ph[0]]["s"]):
            seg["style"] = {"top": "80%", "pill": True}  # plain look: the page stays bright, subtitle on the dark pill
        if counted_words & set(ph):
            seg["style"] = {"top": "82%"}  # the big count sits mid-frame: the subtitle moves below it
        sh0 = next((x for x in shots if x["t0"] <= words[ph[0]]["s"] < x["t1"]), None)
        if sh0 and sh0.get("capLow") and not seg["style"].get("pill"):
            seg["style"] = {"top": "82%"}  # a face fills the middle of this shot: the line sits low
        if ed:
            if k is None:
                k = noun_index(ws)
                kend = k
            seg["serif"] = list(range(k, kend + 1)) if k is not None else []
            b = beat_of(ph[0])
            seg["_beat"] = (b or {}).get("id")
            seg["_pivot"] = (b or {}).get("beat") == "pivot"
            if k is not None and any(" ".join(low[j:j + len(w.split())]) == " ".join(re.sub(r"[^\w$%']", "", x).lower() for x in w.split()) for w in KEYS_OVERRIDE for j in range(len(low))):
                payoff.setdefault(seg["_beat"], len(segs))
        if hidden or f1 - f0 < 4:
            seg["style"] = {"display": "none"}
        segs.append(seg)
        txt.append(("[hidden] " if seg["style"].get("display") == "none" else "") + " ".join(
            f"[{w}]" if k is not None and j == k else w for j, w in enumerate(ws)))

    if ed:
        # one red word per beat: its payoff phrase (keys.json), else its last visible phrase with a serif word
        by_beat = {}
        for n, sg in enumerate(segs):
            if sg.get("_beat") and not sg.get("_pivot") and sg.get("serif") and sg["style"].get("display") != "none":
                by_beat.setdefault(sg["_beat"], []).append(n)
        for bid, ns in by_beat.items():
            n = payoff.get(bid) if payoff.get(bid) in ns else ns[-1]
            segs[n]["red"] = list(segs[n]["serif"])
        for sg in segs:
            sg.pop("_beat", None)
            sg.pop("_pivot", None)
    os.makedirs(os.path.join(reel, "07-captions"), exist_ok=True)
    cap = {"version": 1, "mediaId": "VO_MEDIA_ID", "ownerId": "/captions/VO_MEDIA_ID.json", "segments": segs}
    json.dump(cap, open(os.path.join(reel, "07-captions", "captions.kino.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    json.dump(events, open(os.path.join(reel, "07-captions", "type-events.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    open(os.path.join(reel, "07-captions", "phrases.txt"), "w", encoding="utf-8").write("\n".join(txt) + "\n")
    lens = [len(p) for p in phrases]
    print(f"{style} · {mode} · keys {keys} · {len(phrases)} phrases · words/phrase median {sorted(lens)[len(lens) // 2]} max {max(lens)} · "
          f"{sum(1 for s in segs if 'key' in s)} boxed · {sum(1 for s in segs if s['style'].get('pill'))} on pill · "
          f"{sum(1 for s in segs if s['style'].get('top') == '82%')} moved under counts · "
          f"{sum(1 for s in segs if s['style'].get('display') == 'none')} hidden · {len(spans)} lift-out spans · {len(events)} type events"
          + (f" · {sum(1 for s in segs if s.get('red'))} red" if ed else ""))
    print("\n".join(txt[:12]))
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv))
