# Hand-off contracts between blocks

Every reel lives in `reels\<slug>\`. Times are seconds (floats, 3 decimals) on the
voice-over clock unless a field says frames. Frame rate is 30 fps, frame 1440×1080.

## STATE.json (owned by `edo-pipeline/scripts/reel.py`)
```json
{"slug": "mckinsey-loop", "title": "McKinsey hires its future clients",
 "stages": {"topic": {"status": "done", "updated": "2026-11-06T11:00", "note": "approved: angle B"},
            "script": {"status": "needs-approval"}, "voice": {"status": "todo"}, "visuals": {"status": "todo"},
            "receipts": {"status": "todo"}, "cut": {"status": "todo"}, "captions": {"status": "todo"},
            "sound": {"status": "todo"}, "mix": {"status": "todo"}, "grade": {"status": "todo"}, "publish": {"status": "todo"}},
 "kino": {"projectId": null}}
```
Statuses: `todo`, `running`, `needs-approval`, `done`, `failed`, `skipped`.

## LOG.md (append-only, one entry per decision or problem)
```
## 2026-11-06 11:04 · visuals · PROBLEM
Commons has no CC photo of <person> after 2022; newest is 2019 (grey hair now).
FIX: used a 2024 conference still from their own YouTube talk (receipt route, approved R3) instead.
```
Kinds: `DECISION`, `PROBLEM`, `FIX`, `WAIVER` (a check the user agreed to skip), `NOTE`. Keep it terse. This file is
how we debug the machine: when a reel underperforms, read LOG first.

## 01-topic (edo-topic-scout)
- `CANDIDATES.md`: 5–10 scored ideas (table, see the skill).
- `BRIEF.md`: the TL;DR for approval. First line `STATUS: PROPOSED | APPROVED | REJECTED`. Sections: Angle (one
  sentence), Hook options (3), Hypothesis / view, Why now, Story spine (6–8 bullets with years and numbers), Receipts we
  can show, Visual world, Risks, CTA idea.
- `RESEARCH.md`: notes with links, per source.
- `FACTS.md`: one row per claim → `| id | claim | number/date | source URL | source type | confidence |`. Ids `F1…`.
  Every number, date and quote in the script must point to a fact id.

## 02-script (edo-script)
- `SCRIPT.md`: first line `STATUS: DRAFT | APPROVED`, then the VO text, one sentence per line, beat tags in brackets.
- `beats.json`:
```json
[{"id": "B01", "beat": "hook", "text": "One company has more former employees running Fortune 500 companies than anyone else.",
  "facts": ["F1"], "visual": {"mode": "receipt", "want": "headline: consulting giant creates more Fortune 500 chiefs"},
  "type": {"kind": "none"}}]
```
`beat` ∈ hook, name, story, pivot, escalation, callback, cta. `visual.mode` ∈ literal, metaphor-film, archival, receipt,
ui, logo, slate, photo, stock. `type.kind` ∈ none, money, count, year, title, strike, logo, pivot (with `value`, `unit`,
`from` when it is a number).
- `lint.txt`: output of `edo-script/scripts/lint_script.py`.

## 03-voice (edo-voiceover)
- `vo.wav` (48 kHz mono or stereo, peaks ≤ −1 dBFS), `words.json` = `[{"w": "One", "s": 0.12, "e": 0.31}, …]`.
- `beats-timed.json` = beats.json plus `"start"`, `"end"` and `"words": [i0, i1]` (indices into words.json).
- `vo-check.txt`: words/s, longest gap, gaps in the hook, beat coverage.

## 04-visuals (edo-visual-hunt) and 05-receipts (edo-receipts)
- `shotlist.json` (one row per planned shot; receipts add rows with `kind: "receipt"`):
```json
[{"shot": "S014", "beat": "B03", "t0": 7.42, "t1": 8.01, "kind": "film-metaphor",
  "want": "boardroom betrayal, one man applauding alone", "query": ["Succession boardroom applause"],
  "asset": {"path": "approved/S014_succession_applause.mp4", "kinoMediaId": null, "source": "youtube:<url>",
            "licence": "fair-use-commentary", "in": 63.2, "out": 64.4, "credit": ""},
  "checks": {"res": "1920x1080", "faces": 1, "text": false, "blur": 212.4}, "status": "approved"}]
```
`status` ∈ wanted, candidates, approved, built (graphic made in code), dropped.
- `ASSETS.md`: ledger `| shot | file | source URL | licence | author/credit | notes |`.
- `RECEIPTS.md`: `| id | what it proves (fact id) | URL | in–out | audio? | status PROPOSED/APPROVED/REJECTED |`.

## 06-cut (edo-first-cut)
- `kino.json`: `{"projectId": "...", "voMediaId": "...", "media": {"S014": "<kinoMediaId>"}}`.
- `cutplan.json`: `[{"shot": "S014", "start": 7.42, "dur": 0.59, "media": "S014", "sourceStart": 63.2,
  "move": {"kind": "push", "to": 1.05}, "dim": 0, "fx": [], "transition": "cut"}]`.
- `metrics.json`: cuts/min, median shot, % under 1 s, CV, longest hold, cut-to-word distance (from the critic).
- `CUT-REVIEW.md`: what the reviewer (Claude, then the user) saw, with timestamps, and what changed.

## 07-captions (edo-captions)
- `phrases.json`: `[{"start": 0.12, "end": 2.40, "words": [0, 8], "lines": ["One company has more former", "employees running…"],
  "key": [3], "y": 0.5, "pill": false}]`.
- `type-events.json`: `[{"kind": "money", "start": 11.2, "end": 13.0, "value": 14810, "from": 12600, "prefix": "$",
  "unit": "per customer", "dim": 0.55}]`.
- Components live in the Kino project (`EdoCaptions.tsx`, `EdoType.tsx`) and read these two JSON files.

## 08-post (edo-sound → edo-mix-master → edo-grade → edo-publish)
- `audioplan.json` (edo-sound): `{"style": "drop|continuous", "end": frames, "music": {"name", "file", "kinoId", "segs":
  [{"name", "from", "to", "trim", "fadeOut"}], "gap": [[frame, dB under voice], …]}, "hits": [{"at", "role", "db",
  "label", "file", "kinoId", "peak", "dur"}]}`. Frames at 30 fps; `db` is relative to the voice around the hit.
- `SOUND.md`: the cue sheet the user approves.
- `audio-render.json` (edo-mix-master): `{"fore", "end", "music": [{…seg, "keys": [[frame, volume]]}], "hits": [{"at",
  "from", "dur", "vol", …}], "measured": {"integrated", "peak", "master_gain"}}`. Every volume is already in 0–1;
  `build_kino.mjs` writes it into the Kino project (voice at `fore`).
- `mix-report.txt`, `mixsim.wav` (preview at −14 LUFS).
- `export/<slug>_raw_vN.mp4` (Kino) → `export/<slug>_vN.mp4` (master.py).
- `look-report.md` (edo-grade); fixes go back into `04-visuals/shotlist.json` as `dim` / `grade` per shot.
- `QA.md`, `PUBLISH.md`, `covers.jpg` (edo-publish); a row in `reels/RESULTS.md`.
