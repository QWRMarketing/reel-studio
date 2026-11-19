# Craft rules — what makes the cut feel finished, not machine-made

The numbers here come from the **machine-measured Metromedia baseline** (`.\study\critic\BASELINE.md`,
8 reels), the top-10 teardown (`study/teardown/`), and the rules in the agent-editing repos and skill packs the user
shared (tracked in `study/RESOURCES.md`). Where a source disagrees with the measured baseline, the baseline wins: the
table at the end says which rule we follow and why. The machine critic (SKILL.md step 9) checks most of these.

The GTA v1 cut passed every pacing number and still felt about 50 % there. The critic showed why: the rhythm was even,
cuts sat exactly on word onsets, zooms were aggressive, white cards slammed into dark footage, cards were too short to
read, and the bed sat high under the voice. Every rule below exists to stop one of those.

## 1. Rhythm (plan it in build.mjs before rendering)
- **Swing, don't metronome.** Shot-length variation (CV) must be **0.85–1.1** (refs 0.89–1.07; GTA v1 0.62–0.68).
  Build it from contrasts: runs of 0.3–0.6 s flash shots (15–37 % of shots are < 0.45 s), then a hold.
- **At least one long hold of 5–7 s** per film (refs' longest hold 5.5–7.0 s; ours was 3.0): the key quote, the big
  receipt, the payoff number. Plus **4–9 holds ≥ 2 s per minute** on receipts and turns. A hold still moves (slow
  push ≤ 1.1×, highlight sweep, caption build), so it never reads as frozen.
- Median shot 0.64–1.1 s, cuts/min 41–72. The biggest reels are not the fastest (teardown #2 runs 1.81 s average):
  clarity first.
- Idea density: a finished payoff (claim + proof) every ~4–5 s.

## 2. Where a cut lands
- **On the clause, slightly off the onset.** 61–87 % of reference cuts fall within 0.1 s of a word onset, but the
  median offset is **0.07 s (≈ 2 frames)**; GTA v1 snapped every cut to the exact onset (0.01 s), which reads as
  mechanical. Default: picture leads the word by **1–3 frames** (J-cut feel: plan-kit `cutAt(words, i)`); in montage bursts,
  let the sub-cuts fall on music onsets/beats (refs 19–31 % on beats, 58–76 % on any onset) rather than on words.
- Picture cuts inside a word are fine when needed (refs 5–18 %). **Audio** edits never cut inside a word.
- Cut on motion, not on rest: the incoming clip should already be moving on frame 1 (set `trim` past the settle).
- **Frame 1 is never empty.** No black/blank first frames (GTA v1: the shatter shot opened black; QA's blackdetect
  caught it). Trim to the action, or pre-roll graphics (paper items, grids, cards) 2–4 frames before their shot.

## 3. Eye-trace, brightness and motion across a cut
- **Eye-trace:** keep the subject's position within ~0.1 of the frame across a cut (refs' median saliency jump 0.086,
  p90 0.18). Put the next subject where the last one was, and put the caption where the eye already is.
- **Brightness:** median jump at a cut ≤ ~31 (Y, 0–255); big bright↔dark jumps are accents, not the default. Paper or
  white cards straight into dark footage were GTA v1's worst seams. Use `transition: 'dip'` (outgoing darkens 40 %
  over 3 f) or `flash`, or put a mid-tone shot between. Keep the film's average brightness 55–100 Y (refs median ≈ 86;
  GTA v1 107, too much white paper).
- **Motion continuity:** don't reverse screen direction across a cut unless it is the point (refs 1–4 % of cuts).
  Avoid a still-to-whip speed change of more than ~×7 without a transition.
- **Zoom ceiling: ×1.15 per push**, at most one push per ~4 s, never in-and-out in one shot (refs' zoom-rate p90 0.128;
  GTA v1 0.207 with steps up to ×1.55). Step-zooms: 2 steps max, ≤ ×1.12 each. plan-kit `clampZoom(shots)` squeezes
  any move into the ceiling; `autoDips(shots)` turns white-page → footage hard cuts into dips.
- **First frame:** shot `preroll` gives graphic shots a head start (engine defaults paper/mosaic 4 f, split/card/
  tilt-wall/inset 3 f), so they cut in mid-build rather than empty.
- In-shot motion around the refs' median (0.15 px/frame at 160 px): stock that drifts, not stock that swings.

## 4. Transitions
- Hard cuts are the default (≥ 80 %). Accents (flash, glitch, whip, zoom-blur, pixelate, invert, light-leak): **≤ 2 in
  any 3 s**, and the once-per-film tricks (invert, light leak) exactly once.
- Moving transitions are **two-sided**: the engine moves the outgoing shot over its last 2–3 frames when the next shot
  enters with `whip`, `zoom-blur` or `dip`. Whips smear **in place** with horizontal-only blur (never slide far
  enough to show black). Exits are shorter than entrances.
- Sub-frame motion blur (6 samples, 180° shutter) runs automatically inside whip / zoom-blur / push-through / shrink
  windows (`SubframeBlur` in `src/fx/Transition.tsx`); it re-renders the shot per sample, so it is limited to those
  frames. `motionBlur: false` on a shot skips it.

## 5. Text that must be read
- **Captions:** one phrase at a time, building word by word; ≤ 7 words per phrase (longer → split); inside the safe
  area (the engine clamps it); contrast pass picks the ink or a scrim.
- **Cards, receipts, headlines, code, search results:** hold **≥ 0.75 × (0.5 s + 0.3 s × words read)**, and never
  < 1.5 s for a receipt (GTA v1: a 13-word code card for 1.4 s, a 15-word headline for 2.3 s). Count only the words
  meant to be read (the highlighted line), and make that line big (≥ 28 px at 1080p, ideally ≥ 40).
- One emphasis mechanism per beat (size, colour or highlight), not all three.
- **One type system per video** (user verdict 2026-10-22: the graphics looked bad because their font didn't match
  the captions). Captions, graphic titles, years, numbers, labels and cards all use the style pack's faces
  (`storyboard.style`, `src/style/packs.ts`); never set a graphic's font by hand. Metromedia = Helvetica Neue Bold
  sentence case everywhere (graphics too), serif italic only for reflective caption words (≤ 4/min), condensed caps
  only for a film-title / punch callout in captions (≤ 3/min). XR (the user's reel) = Akira Expanded caps everywhere.
  `lint` warns on a cross-pack `fontPreset` and on condensed / serif overuse.
- **Readable hooks** (user verdict 2026-10-22, the locked `public/projects/gta-hook/` — "this version lands"): about
  7 strong shots in 7 s, phrases of 1–3 words held until the next, size by meaning, captions beside objects and around
  dividers, one breather under a music drop, a 1.5–2 s payoff. Rejected first: 18 cuts in 5 s ("not readable").

## 6. Sound
- **VO pace 3.0–3.7 words/s** (refs median 3.16; GTA v1 2.91 was slightly slow): `voice-from-file.mjs --wps 3.2`.
- **Every audio edge is ramped:** VO pause splices crossfade 25 ms (`voice-from-file.mjs`), source inserts get 1-frame
  ramps, music drops ramp out over 2 frames and slam back over 1 (engine). TTS takes get `adeclick`.
- **Bed lower than you think, set by measurement.** `bedDb()` from plan-kit puts each music section 17 LU under the
  voice while `music.voiceDuck` (−5 dB, keyed from the words, 40 ms attack, 350 ms release) holds it down; it breathes
  up between sentences and under the end card. Measure sections separately when the track has quiet and full parts.
  (Packs say 10–16 dB under for talking heads; dense montage VO needs more room.) The critic's "bed under voice" row is
  confounded by the voice itself: a legato TTS voice scores ~0.5 dB on it with no music at all (GTA v1), so read the
  mix's score against the voice-alone score, not against the refs' absolute range. Prefer a dry voice setting.
- **J/L cuts on source quotes:** `inserts[].pre` 0.2 s (rising from −14 dB under the VO tail) and `post` 0.25 s, only on
  the first/last segment of a split quote.
- **Hits, not hiss.** Refs have 5–26 sudden level jumps per minute (drops, slams, impacts); keep the dynamics: drop to
  silence under the key quote, slam back on the track's loudest entry (`music.trim`), impacts on turns.
- **SFX:** whoosh across a moving transition, impact exactly on a hard cut/reveal (peak 0–1 frame after the cut, never
  early), riser at most once per film. Rotate 2–3 takes per sound (`tools/make_sfx.py --takes 3` or several Artlist
  takes); never the same file ×9. Hits sit 3–6 dB over the bed. No per-element clicks.
- Master −14 LUFS integrated, true peak ≤ −1 dBTP (QA checks the encoded file), LRA ≤ 6.

## 7. Picture sources
- Real footage of real subjects beats stock (teardown: no filler stock in the top 10). Stock must earn its place as
  a metaphor or literal beat.
- No burned-in text from other edits (check a 10-frame strip); no watermarks.
- Archival upscale ceilings: ≤ 2.5× archive, ≤ 1.5× modern, ≤ 1:1 photos.
- Grade for unity across sources (matte base, one accent colour on payoffs); never strip red/orange from skin.

## 8. Review loop (SKILL.md steps 8–9)
1. `qa.mjs` gates (pacing, rhythm CV, longest hold, wps, loudness, true peak, brightness, black/frozen/silent stretches).
2. Machine critic (`tools/critic/`): ours vs the baseline + ranked moments with frame strips. Fix every P0 (seams
   flagged on 2+ features, unreadable cards, empty first frames, zoom > ×1.2).
3. Roast pass: a fresh sub-agent gets the plan, the contact sheet, the critic report and the strips, and lists the
   worst 5 problems with timecodes ("roast, not praise", no score). Max 3 fix passes, then report what's left.
4. Then the user's eyes. Log their verdicts into this file.

## Conflicts between sources, and what we follow
| Topic | Source says | Measured / our rule |
|---|---|---|
| Cut timing | "never cut inside a word" (video-use, packs) | Applies to **audio** edits. Picture: 61–87 % near onsets, 5–18 % inside words; lead by 1–3 f |
| Cuts on the beat | aiedge / lemo / packs: cut on the beat | Refs cut mostly on the VO (72 % near words, 28 % on beats); beats for montage bursts only |
| Transitions | packs: max 1–2 per video, hard cuts default | Refs use accents as percussion (flash shots 15–37 %); keep ≤ 2 per 3 s, mostly hard cuts |
| Music level | packs 10–16 dB under VO; one report 18–24 | Our measurement says lower than v1 (≈ 16–18 LU under + duck); verify with the critic row |
| SFX count | packs 2–4 per 30–60 s | Metromedia accents most section cuts; keep hits on real payoffs, vary takes, ≈ 1 per 3–6 s |
| Format | Yash brief: 9:16, 30 fps | Metromedia brief: 16:9 (7 of the top 10 are landscape), 25/24 fps. Per project |
| Footage rights | Yash brief: no game/film footage | Receipts only with per-clip approval (the user approved GTA trailer clips) |
