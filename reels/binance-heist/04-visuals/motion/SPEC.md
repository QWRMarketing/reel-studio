# Motion inserts: shared spec (binance-heist) · built with motionmaxxing

All inserts are short explainer clips cut between real footage and receipts, built with the motionmaxxing skill
(.claude/skills/motionmaxxing). Every agent follows its craft laws and gates (render.mjs → look.py,
lint.mjs). One system across all groups so they read as one film.

## Format
- 1440×1080, 30 fps, H.264 MP4, **no audio**: the reel has its own mix.
- Length = the voice line it sits under, taken from `03-voice/beats-timed.json` (beat B01 is storyboard line 1, and
  so on), plus a 0.2 s handle at each end.
- Output: `04-visuals/motion/<line>_<name>.mp4`, plus `index.html` (editable), `look/` and a `NOTE.md` per group.

## The world (one system)
- **Ground:** near-black #0A0A0B with a soft overhead light falloff and fine grain (≈0.03). This matches the edo
  low-key grade; no flat swatches, no voids with a tiny card.
- **Ink:** off-white #F2F2F0 for UI text, greys from the UI itself.
- **One accent with one meaning:** muted red #D8141C means "compromised / North Korea / stolen". It is used
  sparingly: a laptop turning red, a stamp, the thief's node.
- **Type:**
  - Inter 400–600 for UI.
  - JetBrains Mono (or IBM Plex Mono) for terminals and code.
  - Numbers in tabular figures.
  - Sentence case. No tracked-caps labels, no HUD, no counters, no corner text (G5).
- **UI** is a magnified fragment seen through a camera: big enough to read on a phone (UI text ≥ 0.04 H), cropped by
  the frame edge, gently pushing in. It is never a small card on a void.
- **Leave room for the caption:** the band y ∈ [0.60, 0.80] carries no key UI text; the edo subtitle sits there.
- **Motion:**
  - Landings decelerate (most travel in the first 4–8 frames), exits accelerate.
  - No fades between beats; no bounce except one visible spring at most per clip.
  - Cursors park before they act, presses squash 2–3 frames, the target answers a frame later.
  - Typing letter by letter only inside the product's own input, with an irregular rhythm.
- **Every clip starts already moving and ends mid-move,** so it cuts cleanly in the edit.

## Honesty
- These are **reconstructions of what Binance's 3 Nov report and the advisories describe**, styled as clean
  diagrams and generic interfaces. They are never fake screenshots of Binance's internal tools, LinkedIn or any real
  product, and carry no invented names.
- Numbers come only from `01-topic/FACTS.md`.
- No Binance logo inside fake UI. The Binance wordmark appears only where the line names Binance as a company.

## Groups and pieces (storyboard lines in `04-visuals/STORYBOARD.md`)
| Group | Line | Piece |
|---|---|---|
| G1 the way in | 5 | A search field types "ai coding tool"; a result is clicked; a terminal runs an install command and its last line turns red |
| G1 | 6 | A team chart (generic boxes, no names): wallet / infrastructure / support; the wallet team gets circled red |
| G1 | 7 | A recruiter message arrives ("Project Director", generic platform); interview 1 ✓, interview 2 ✓; then a repo README for a "take-home assessment" |
| G1 | 9 | An AI assistant chat (generic): a command is typed; two laptop icons on a small network diagram turn red one after the other |
| G2 the night | 10 | A withdrawal approval queue (generic rows of transfers awaiting signature); one line of script slides in between rows |
| G2 | 11 | Transfers print one after another, each stamped "signed" in the system's own stamp; no human anywhere |
| G2 | 13 | The text "Withdrawals suspended" appears, yet a column of timestamps keeps adding rows: 20:41, 20:59, 21:04, 21:44, 22:39, 23:56 UTC |
| G3 the swarm + the call | 20–23 | Four agent nodes lighting one per line: map (network lines draw), find (one weak node pulses), write (code fills a node), take (data flows out) |
| G3 | 24 | A boss node above them assigns jobs, beams firing to the four |
| G3 | 25 | A price tag "$50" per site, over a wall of 100 small site tiles filling in |
| G3 | 30 | A phone lights up: "Recruiter · calling…" (generic caller screen) |
| G3 | 31 | One laptop tile multiplies into a grid until the count reaches 30,000 |
| G3 | 32 | A message with an attachment "take-home-assignment.zip"; the cursor parks over it and does not click |
