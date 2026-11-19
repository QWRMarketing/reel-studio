# Word → visual: how to plan the storyboard

The craft of this style is choosing a picture for every 1–3 spoken words. Work from `words.json` (word onsets), not from
the script text.

## Step 1 — cut points
1. Mark a candidate cut at the onset of every content word (noun, name, number, verb that changes the picture).
2. Merge so shots last 0.4–1.5 s (median target 0.6–0.9 s). Allow 2–7 s holds only for: a real person's quote, a
   reflective breather, a canvas camera tour, a slow CG metaphor.
3. Where the VO lists things or says every/everyone/all/each, or names money or scale → **montage burst**
   (one asset per word or syllable, 2–6 frames each).

## Step 2 — tag each shot (target mix)
| Tag | Share | Rule | Examples from the reference reels |
|---|---|---|---|
| LITERAL | ~43 % | The noun said is the noun shown | "every major bank" → bank facades; "Silicon Valley" → Golden Gate; "the CIA" → CG control room |
| METAPHOR | ~15 % | Abstract nouns, idioms, verbs → a pun object or abstract CG | "side piece" → chess rook; "his entire career" → End key; "blame" → iris vortex; "lost everything" → Pac-Man death |
| BRIDGE | ~15 % | Connective clauses → neutral shot of the subject, step-zoom, or text slate | "and the same company" → subject interview |
| RECEIPT | ~10 % | Any number, date, "called X", "#1", "bought it", quote → proof | PayPal "You paid $10,000.00" recreation with highlighter; 60 Minutes clip; App Store #1 chart; news lower-third |
| EMOTION | ~10 % | Tone words → reaction faces, eyes, blank stares, B&W halftone push | "they didn't like" → B&W halftone close-up |
| POP-CULTURE | ~6.5 % of shots (more screen time) | Archetype the audience knows; at hook, twist and close; 1–2 titles per reel | Tony Stark, Jordan Belfort, Walter White, The Godfather, Pac-Man |

Abstract topic with no protagonist (an idea, a law) → raise METAPHOR to ~30 % (First-principles reel).

## Step 3 — pick the pattern (see patterns.md for JSON)
| Line type | Pattern |
|---|---|
| Hook identity claim | irony open → `cutout-swap` with `grid-blocks`, last background = the film's location → film clip |
| "His name's …" | `paper` canvas with the photo (`pin`/`polaroid`) → full-frame sticker cut-out or XL stack |
| "billionaire", "empire", "every CEO" | `mosaic` (centre clip shrinks into a wall) |
| Pairs, crews, "X vs Y" | `split` 1x2 / 2x2 with logo badge / diag3 |
| "It all traces back to …", the past | `tilt-wall` fly-in to one tile |
| Money, amounts, receipts | `card` receipt/headline/tweet/stat with marker; number build in captions |
| Turns ("But…") | `slate` (white vignette or black) + impact, or step-zoom (`camera.steps`) on the subject |
| Key quote | `footage` of the person, `media.volume` 1 or an insert, XL stack captions, music drop |
| Alarm word | `color-block` red with cut-out |
| Close | `paper` with framed image / pull-back reveal, then `end-card` |

## Step 4 — captions per phrase
- 2–7 words per phrase; phrase boundaries at the cut that changes the idea.
- Choose emphasis per phrase (0–2 words): name, place/world, number, charged word, or the punchline clause as an XL stack.
- Layout follows the picture: flank a central head/object; stack beside a subject on one side; row over busy wide shots;
  center on slates; charcoal on paper/white.
- Leave a line uncaptioned when a sign/cover/UI shows the words.

## Step 5 — budgets (60–90 s)
L/XL moments 15–25 · bursts 1–3 · paper canvases 3–7 · slates 2–6 · inserts 2–3 · UI receipts 2–4 (up to ~10 for
software stories) · pop-culture shots 2–6 from 1–2 titles · split/mosaic/wall 1–3 · cut-out sequence 0–1 (hook) ·
flash/invert/glitch accents 5–15 · whips/push-throughs 3–8 · step-zooms 1–2 · music drops 1–2 · one end card.

## Step 6 — write plan.md before storyboard.json
A table: `# | time | words | tag | pattern | asset (have / need: receipt|artlist|stock|build) | caption emphasis`.
Show it to the user with the receipts list and the Artlist shot list. Build `storyboard.json` only after approval.
