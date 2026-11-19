---
name: edo-pipeline
description: Runs and debugs the @edo.growth-style reel machine, a chain of small swappable blocks (topic scout → script → voice-over → visual hunt + receipts → Kino first cut → captions/type → sound → mix & master → grade → publish). Use it to start a new reel ("make an edo reel about X", "new edo video"), to ask where a reel stands or what is blocking it, to resume a reel, to re-run or swap one block, or when a finished cut feels wrong and you need to find which block caused it. Each stage has its own skill; this one owns the order, the hand-off files, the approval gates, STATE.json and LOG.md.
---

# edo pipeline: the machine map

The goal is a 4:3 faceless "case file" reel in the @edo.growth style, made by small blocks that each own one job,
read one set of files and write one set of files. A block can be re-run, replaced (a different voice engine, a different
editor) or tuned without touching the others, as long as it keeps its **contract** (`references/contracts.md`).

Style ground truth for every block: the `edo-shared` skill (`style-bible.md`). Read it once per session before any stage.

## The blocks

| # | Block (skill) | Reads | Writes (in `reels/<slug>/`) | Gate before the next block |
|---|---|---|---|---|
| 1 | `edo-topic-scout` | a theme, a link or nothing | `01-topic/CANDIDATES.md`, `BRIEF.md` (TL;DR), `RESEARCH.md`, `FACTS.md` | **User approves one topic** (BRIEF status APPROVED) |
| 2 | `edo-script` | `BRIEF.md`, `FACTS.md` | `02-script/SCRIPT.md`, `beats.json`, `lint.txt` | lint passes; **user approves the script** |
| 3 | `edo-voiceover` | `SCRIPT.md` | `03-voice/vo.wav`, `words.json`, `beats-timed.json`, `vo-check.txt` | 2.8–3.2 words/s, hook gap-free, every beat timed |
| 4 | `edo-visual-hunt` | `beats-timed.json`, `FACTS.md` | `04-visuals/shotlist.json`, `ASSETS.md`, `approved/` | every shot has an approved asset or a built-graphic plan; quality gates pass |
| 5 | `edo-receipts` | `beats.json` receipt beats, `FACTS.md` | `05-receipts/RECEIPTS.md`, `clips/` | **user approves each real clip**; exact in/out pinned |
| 6 | `edo-first-cut` | voice, shotlist, receipts | Kino project, `06-cut/cutplan.json`, `kino.json`, `metrics.json`, `CUT-REVIEW.md` | pacing inside the bands; user watches the cut |
| 7 | `edo-captions` | `words.json`, `beats-timed.json`, Kino project | `07-captions/phrases.json`, `type-events.json`, components in the Kino project | every word covered, no overlap with faces/receipt key text |
| 8a | `edo-sound` | cut plan, type events, beats | `08-post/audioplan.json`, `SOUND.md` (cue sheet) | **user approves the bed + cue sheet** |
| 8b | `edo-mix-master` | audioplan, VO, bed/SFX files | `audio-render.json`, `mix-report.txt`, `mixsim.wav`, Kino audio, `export/<slug>_raw_vN.mp4` → `<slug>_vN.mp4` | gaps within ±2 dB of plan; master −14 LUFS, TP ≤ −1.5 |
| 8c | `edo-grade` | an export + cut plan | `look-report.md`, per-shot `dim`/`grade` in shotlist | no flagged shot left unexplained |
| 8d | `edo-publish` | the master | `QA.md`, `PUBLISH.md`, `covers.jpg`, row in `reels/RESULTS.md` | **QA PASS; the user posts** |

Blocks 4 and 5 can run in parallel (two subagents) once block 3 is done. Block 4 can start from `beats.json` before the
voice exists, but shot lengths are only real after block 3.

**Receipt look (decided 2026-11-06): B · Lift-out.** Articles and documents are not shown edo's way (screenshot +
push + vignette + black box). The page shows sharp for a beat, falls back into a dark blur, its sentence is re-set big
in a serif with a yellow marker on the phrase, and a source chip sits underneath. Spec and timings:
`edo-receipts/references/receipt-looks.md`. It is the generator's default; a reel opts out with `"receiptLook": "plain"`.

**Working example:** `reels/_smoke-test/` is a 12 s reel that went through voice → shots → captions → Kino on
2026-11-06 (Kino project `Z5TGonhMIs`, "edo smoke test (safe to delete)"). Use it to test a changed block without
touching a real reel.

## Starting a reel

```bash
.venv/Scripts/python.exe -I ".claude/skills/edo-pipeline/scripts/reel.py" new <slug> "<working title>"
```
Creates `reels/<slug>/` with every stage folder, `STATE.json` and `LOG.md`. Slugs are short kebab-case (`mckinsey-loop`).

## Where does a reel stand?

```bash
.venv/Scripts/python.exe -I ".../edo-pipeline/scripts/reel.py" status <slug>
```
Prints each stage, its status (todo / running / needs-approval / done / failed), the files present and the exit checks
that fail. **Run this first** when resuming a reel or when the user asks "where are we".

Statuses are set with `reel.py set <slug> <stage> <status> "<note>"`; every call also appends to `LOG.md`.

## Rules every block follows

1. **Read the contract, not the previous block's mind.** A block only trusts the files listed in its "Reads" column.
   If a needed fact is not in those files, it asks or goes back one block; it never re-invents it.
2. **Write the LOG.** Every block appends what it decided and why, every problem it hit and how it solved it, in the
   format in `references/contracts.md`. This is how we see what the machine is doing and fix the block that fails
   instead of the whole chain.
3. **Approvals are real stops.** Topic, script and every real-footage clip need the user's yes in chat. Mark
   `needs-approval`, show the TL;DR, end the turn. Don't pre-build the next block on an unapproved input.
4. **Measure, don't guess.** Each block has an exit check (script or rubric). A block is `done` only when its check
   passes, or the user waives it (write the waiver in LOG).
5. **Never fake reality.** Real people, logos, headlines and quotes must be real and sourced (FACTS.md / ASSETS.md).
   AI images are allowed only as clearly metaphorical inserts and never as a real person, document or event.

## When something looks wrong: find the block

Use `references/troubleshooting.md`: symptom → block → fix. Examples: "feels slow" → first-cut pacing metrics, then the
voice's words/s, then script length; "visuals feel generic" → visual-hunt literalness and metaphor rules; "nobody
comments" → script CTA and the topic's tension score.

## Swapping a block

Replace a block by writing a new skill that reads and writes the same files (see `references/contracts.md`). Examples
already planned for: voice (own recording / ElevenLabs / Chatterbox), editor (Kino / docu-reel Remotion engine /
DaVinci Resolve via `resolve-scripting`), captions (Kino Remotion component / docu-reel overlay render).

## Related skills on this machine

- `docu-reel`: a full Remotion engine with an `edo` style pack (count-ups, receipts, slates, edo captions). Use its
  tools (`receipts.mjs`, `stock.mjs`, `destockd.mjs`, `archive.mjs`, `openverse.mjs`, `cutout.py`, critic) from
  the blocks here; it is also the fallback renderer if Kino is unavailable.
- `stock-picker`: picking non-generic stock; `edo-visual-hunt` follows its rules.
- `voice-and-captions`: local Chatterbox voice + faster-whisper; `edo-voiceover` uses it for the local route.
