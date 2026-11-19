---
name: edo-publish
description: Post stage 8d, the last block of the edo reel machine. It runs the final QA gate on the mastered reel: 1440×1080 at 30 fps, −14 LUFS, true peak, no black or silent stretches, the CTA holding to the last frame, approvals and credits. It then builds the publish pack: cover candidates, the Instagram caption in edo's form (the irony as a standalone line plus 4–6 hashtags), credits, sources and a checklist. Afterwards it logs the reel's results, so later reels learn from ours. Use when the master exists and the user says "is it ready", "final check", "publish", "caption", "cover", or later "here are the numbers" or "how did it do".
---

# edo publish

Reads the master (`08-post/export/<slug>_vN.mp4`) and the reel's files. Writes `08-post/QA.md`, `PUBLISH.md`,
`covers.jpg` and a row in `reels/RESULTS.md`. Posting itself is the user's action: never post for them.

Who does what (`edo-shared/roles.md`):
- **Scripts** gate and assemble.
- **Claude** writes the caption and checks the covers and credits.
- **The user** watches the master once with sound on a phone and once muted, picks the cover, posts it, and later
  reports the numbers.
- **Kino** isn't used (0 calls).

## 1. Final QA
```bash
.venv/Scripts/python.exe -I ".claude/skills/edo-publish/scripts/final_qa.py" "<reel>" "<master.mp4>"
```
| Check | Pass condition |
|---|---|
| Format | 1440×1080, 30 fps, H.264, AAC 48 kHz |
| Length | 60–115 s, and the export matches the cut |
| Loudness | −14 ±0.5 LUFS, true peak ≤ −1 dBTP |
| Picture | opens on picture, no black stretch outside the pivot slate, CTA holds to the end (no end card) |
| Audio | no silence over 1.2 s |
| Approvals | topic, script and receipts approved |
| Credits | every CC-BY row in ASSETS.md has an author |

A FAIL stops the release. Fix it in the block that owns it (`edo-pipeline/references/troubleshooting.md`), not by
patching the export.

## 2. Publish pack
```bash
.venv/Scripts/python.exe -I ".../edo-publish/scripts/publish_pack.py" "<reel>" "<master.mp4>"
```
- **`covers.jpg`:** 6 candidates: the hook frame, the big-type moments, the Lift-out after its marker, and the CTA.
  Pick a frame with one face or one big number, readable at thumbnail size.
- **The caption** is written by Claude in edo's form: one or two sentences that work on their own and restate the
  irony, not a summary. Then 4–6 hashtags: the subject, the people, the topic, a niche tag such as #startupstory. Edo's
  wording, for reference: "Not every mafia carries knives or guns. Some of them end up owning the economy, and that
  kind is way scarier." / "Companies pay McKinsey millions to tell them who to fire. Now McKinsey is running that math
  on its own people." Add "Full version on YouTube" only when one exists.
- **Credits:** CC-BY authors go in the caption or the first comment. Keep the sources list for "source?" replies.
- Show the user the caption, the cover sheet and any open checklist items. Posting is theirs.

## 3. After posting: close the loop
At 48 h and 7 d, fill the reel's row in `reels/RESULTS.md` (views, likes, comments, shares). The user can paste them,
or Claude can read the public grid the way `study/edo-machine/reference-reels/REELS.md` was made: logged out, views from the grid,
likes and comments from hovering a tile. Once there are about 8 rows, compare them. Which mode, framework, hook type,
pace and receipt look sit with the highest views? Update `edo-shared/style-bible.md` with **our** measurements and log
the change.

## Roadblocks
| Problem | Fix |
|---|---|
| Loudness FAIL | re-run `edo-mix-master/scripts/master.py` on the raw export (never on the master) |
| Black frame at the start | the first clip's in-point is on a black frame: move `asset.in` a few frames later, rebuild, re-export |
| Silence over 1.2 s | a VO gap at the pivot plus no bed: shorten the gap (edo-voiceover) or use the `continuous` style |
| Duration doesn't match the cut | the export used an old timeline: rebuild, wait for the mount to sync, re-export |
| A CC-BY author is missing | find it on the source page (Commons `extmetadata.Artist`); otherwise swap the asset |
