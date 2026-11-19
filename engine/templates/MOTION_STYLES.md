# Motion styles: two looks per script template

Every template in [library.json](library.json) now carries `motion.picks`: two animation styles taken from
[awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) (MIT; read in full on 2026-10-23 at commit
`92aee2f`: 703 prompts, posters checked for every style used). **A** is the restrained option, **B** the bold one. Each
pick has the repo entry and link, why it fits the beat, what it looks like on screen, a ready prompt adapted to the
house rules, and tone knobs for **tense**, **rapid** and **calm** films.

| file | what |
|---|---|
| [library.json](library.json) | 69 templates (T01–T32 from the Metromedia study, T33–T69 new); `motion.picks` (2 per template), `motion.learn_from` |
| [motion_styles.json](motion_styles.json) | the 92 repo styles: links, look, signature moves, house adaptation, engine starting point, kit assets, which templates use them |
| [motion_learned.json](motion_learned.json) | motion fingerprints learned from the 8 Metromedia reels per template (beat, shot, move length, easing, holds, colour) |
| [../kit/](../kit/) | human-made / code-made assets the styles use: 10 CC0 photographed textures, 21 code-made textures and overlays, 2,133 Lucide icons, 28 Artlist SFX ([CREDITS](../kit/CREDITS.md)) |
| [../tools/motion.mjs](../tools/motion.mjs) | `list`, `show`, `prompt` (ready prompt with learned timing + kit assets), `plan` (a style per beat, no repeats), `doc` |
| [../tools/motion-learn.py](../tools/motion-learn.py) | `learn` (re-learn from the reels), `score` (a render vs the learned band), `ref` (learn a repo video's timing) |
| [../tools/motion-kit.mjs](../tools/motion-kit.mjs) / [motion-kit-build.py](../tools/motion-kit-build.py) | copy a style's assets into a project, search icons, fetch a logo/flag; rebuild the code-made assets |

## How to pick per video

Pick the film's tempo first (`--tone tense` for slow investigative films like GTA, `rapid` for vibe-code pace, `calm`
for explainers), then let `node tools/motion.mjs plan <slug> --tone …` give every beat the **A** pick and switch to
**B** only where A's style already appeared in the last 15 s (the house rule: never repeat a device within a segment).
Overrule it with the story: choose **B** for the two or three beats that carry the film (hook, twist, payoff) and keep
**A** everywhere else, so the bold looks stay rare. Never mix packs (Metromedia Helvetica captions with Akira) inside one
video: every prompt is written against the active pack, not the repo's fonts. Prefer the pick whose prompt can be built
from real receipts you already have; if a beat would need an invented image, use the literal shot instead. After the
render, score each motion beat (`motion-learn.py score … --template T## --tone …`) and fix what falls outside the
Metromedia band unless the difference is deliberate (e.g. GTA's matte, low-saturation grade).

## Try it now

```bash
node tools/motion.mjs show T20
node tools/motion.mjs prompt T20 --pick A --tone tense --data '{"VALUE":"$1.4 billion","LABEL":"raised in 48 days"}'
node tools/concept.mjs <slug> && node tools/motion.mjs plan <slug> --tone rapid
node tools/motion-kit.mjs plan <slug>
../.venv/Scripts/python.exe -I tools/motion-learn.py score out/<beat>.mp4 --template T20 --tone tense
```

Tested on 2026-10-23: `plan` on the nvidia-demo script (18 beats, styles assigned, one T14 repeat flagged); `score` on
`out/gta-hook_LOCKED_2026-10-22.mp4` (6/12 inside the T01 band: first move 1.72 s vs 0.3–0.9 s, moves 0.54 s vs ≤ 0.45 s,
saturation 13 % vs 21–45 % — the last one is the film's deliberate grade); `tools/concept.check.mjs` still passes and the
classifier's picks on 5 real scripts are unchanged (0 of 74).

## How the timing is learned (the machine-learning part)

`motion-learn.py learn` reads the reel skeletons in `study/templates/TEMPLATES.md` (216 labelled segments, 30 templates,
8 reels) and measures every segment with the critic's own rules (`tools/critic/events.py`: luma difference, cut rule,
animation events with easing front-load and step rate) plus saturation, designed-canvas share and k-means accent colours.
Each template becomes a p10 / median / p90 band. Tones move the target inside the band (rapid 0.25, house 0.5, tense and
calm 0.75); the user's films are recorded as evidence: vibe-01 measures ×0.86 of the Metromedia median shot (the rapid
film), GTA ×1.07. New templates borrow the fingerprint in `motion.learn_from` until enough real examples are measured.
"Even better" means: inside the house band on every metric the critic can measure, while also passing the rules the
references sometimes break (zoom ≤ ×1.15, no caption boxes, real receipts).

To copy a repo style's own timing, download its video (Skillry / the X post) and run
`motion-learn.py ref <clip.mp4> --style <id> --template T##`: it prints how the repo motion differs from the house band.

## Templates added beyond the starter 28

The 28 kit starters were already mapped inside T01–T32 (see TEMPLATES.md, "Starter-list check"). Metromedia-only
extras there: T02, T03, T06, T12, T18, T26, T28, T31, T32. Added now (status `FACELESS` = kit starter the house merged
into another template; `EXPLAINER` = recurring in ≥ 3 repo entries or in our own films):

- **Kit starters split out:** T33 contrarian claim, T34 in medias res, T35 before/after, T36 chart build, T37 follow the
  money, T38 chapter / listicle card, T39 genius/villain reframe.
- **Explainer beats from the repo corpus:** T40 scale dive (8 entries), T41 exploded teardown (12), T42 follow the thing,
  T43 pressure build → snap, T44 chain reaction, T45 exponential, T46 make it tangible, T47 assembly stages (7),
  T48 history sweep (13), T49 future projection, T50 product evolution, T51 UI walkthrough (20+), T52 funnel / selection,
  T53 time pressure, T54 media frenzy, T55 showdown, T56 formula / recipe, T57 hypothetical, T58 running ticker,
  T59 X-ray reveal, T60 stakes, T61 spread / route map, T62 document close-read, T63 data map, T64 rank race,
  T65 time passes, T66 product unveil, T67 network web, T68 term definition, T69 share of the whole.

That is 69 templates. The rest of the "up to ~100" should come from teardowns of more reference channels (the kit's
method: a beat recurring in 3+ videos becomes a template), not from invention.

## Where the repo had no good fit (read these picks with care)

- **T03 pop-culture twin, T18 pop-culture button:** no repo entry quotes films; both picks are framing devices (CRT,
  cinema screen, word slam) around the real clip.
- **T31 drop-and-slam:** a sound device; the picks are typographic stand-ins for silence → slam.
- **T32 source-audio quote A:** the oscilloscope entry is a one-line prompt; the look comes from its poster, the
  adaptation (the quote's real waveform) is ours.
- **T10 rival, T55 showdown:** the repo's battle films use mascots or look-alike caricatures of real people; adapted to
  real-photo silhouettes plus receipts. Never draw real people.
- **T24 pun object A, T21 place stamp B:** paper-craft (from an egg-hatching doodle film) and the symmetrical window are
  stretched to these jobs; good for gentle films only.
- Looks taken from the prompt, not a revealing poster: `one-line-drawing`, `resume-proof`, `shard-logo-assemble`, and
  the nft-chen sub-styles (one poster for 15 sub-prompts). The sumi-e film (pradeepxkapoor) was dropped because its
  poster shows a different video.

## Kit notes

SFX were chosen from the Artlist catalogue by title and duration (not auditioned): listen before locking a mix. Artlist
assets are licensed for use inside videos, not as standalone files. Textures are CC0; icons ISC; code-made assets need
no licence. Logos (Simple Icons, CC0 data) are trademarks: editorial use only.

## All templates

<!-- templates:start -->

### Hook

| template | A — restrained | B — bold | timing from |
|---|---|---|---|
| **T01** Superlative claim over an ironic picture (irony open) | [Halftone xerox print](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/leowenai-125931.md) · @LeowenAI | [Loud poster launch trailer](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-551116.md) · @twoclipping | T01 |
| **T02** Hidden origin (familiar giant traced to an obscure source) | [Period reconstruction from records](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/alexalbert-274839.md) · @alexalbert__ | [Continuous glyph evolution](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) · @NFT_Chen (sub-prompt #5) | T02 |
| **T03** Pop-culture twin + movie line | [Archival film on a glowing CRT (a16z brand film)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/notdwd-998633.md) · @notdwd | [Cinema crowd before a glowing screen (1984 homage)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/1littlecoder-378066.md) · @1littlecoder | T03 |
| **T04** Cold-open question (beat 2 of the hook) | [Whisper / shout subtitles over depth stills](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/mochi-agi-421448.md) · @Mochi_AGI | [Voice-typed captions on paper (heat-camera film)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-041659.md) · @twoclipping | T04 |
| **T05** Cold-open stat + stake *(not in Metromedia)* | [Documentary history title](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/kloss-xyz-067876.md) · @kloss_xyz | [Spec film with a real-time timer](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/dys-hay-749645.md) · @Dys_hay | T05, T20 |
| **T33** Contrarian claim ("everyone is wrong about X") *(new · kit starter)* | [Type in a magnetic field](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/gdgtify-130294.md) · @Gdgtify | [Street-poster kinetic bumper](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/techhalla-498547.md) · @techhalla | T01, T14 |
| **T34** In medias res (open on the climax, then rewind) *(new · kit starter)* | [Live broadcast feed](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/abyssalld-602690.md) · @abyssallD | [Found-footage camcorder](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/akakuma0219-658335.md) · @akakuma0219 | T01, T17 |

### People

| template | A — restrained | B — bold | timing from |
|---|---|---|---|
| **T06** Name -> face roll call | [Wall of real clips with a scan line](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/raphaelaubryy-687877.md) · @RaphaelAubryy | [Glass and gold-leaf mosaic that lifts and reforms](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nischalsharma-587738.md) · @nischalsharma_ | T06 |
| **T07** Company intro ('a company called X') | [Halftone print with typewriter-tape labels](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/stokebuilder-356793.md) · @stokebuilder | [Liquid-glass keynote film](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-496100.md) · @twoclipping | T07 |
| **T08** Name reveal (meet the founder) | [Résumé that proves every line](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/koushikde-937635.md) · @_koushikde_ | [Thriller main title on a case file](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/abhinayguptha-259981.md) · @abhinayguptha | T08 |
| **T09** Origin / underdog backstory | [One unbroken line draws the story](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/paripune-657175.md) · @paripune | [Sand animation](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/michaelzsguo-782312.md) · @Michaelzsguo | T09 |
| **T10** Rival / villain intro | [Black ink monoline on cream (battery stickman)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/byaiden-vu-755862.md) · @byaiden_vu | [Anime trailer title](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/ishuagra02-922825.md) · @ishuagra02 | T10 |
| **T66** Product unveil (hero reveal) *(new · explainer)* | [Premium product film on a dark stage](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/brainextends-606193.md) · @brainextends | [Retro CRT bloom](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/johnsavage-ai-427263.md) · @johnsavage_ai | T07, T28 |

### Story

| template | A — restrained | B — bold | timing from |
|---|---|---|---|
| **T11** The turn ('But... / Then... / Until...') | [Stark title card (Evangelion-style lyric card)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/kurahu-capten-054506.md) · @kurahu_capten | [Sentence on a trajectory ("Escape the Orbit")](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/gdgtify-989608.md) · @Gdgtify | T11 |
| **T12** Bookend callback (hook reprise / 'the same trick') | [One orange dot connects every scene](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rossaxbt-707651.md) · @rossaxbt | [Endless zoom that returns to the start](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/aidinzeo-708182.md) · @AiDinzeo | T12 |
| **T13** Escalation run (montage) | [Halftone print with typewriter-tape labels](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/stokebuilder-356793.md) · @stokebuilder | [Psychedelic glitch beat-cut](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/pound75423-464968.md) · @pound75423 | T13 |
| **T14** Contrast pair ('didn't X, did Y' / A vs B / double-edged) | [Wireframe vs final split view](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/archiveexplorer-560622.md) · @ArchiveExplorer | [The film inside the period (nightshift)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-747965.md) · @twoclipping | T14 |
| **T15** Year stamp / era jump | [Horizontal timeline, camera along the axis](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) · @NFT_Chen (sub-prompt #15) | [Neon year slam on a timeline](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rpa-dake-593915.md) · @rpa_dake | T15 |
| **T16** The move (decision beat) | [2.5D rain-noir previs](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/zhu185178-255661.md) · @zhu185178 | [Manga panels, screentone and one red](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) · @NFT_Chen (sub-prompt #14) | T16 |
| **T17** Twist reframe (mid-roll re-hook) | [Tile mosaic that reveals what it was](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/tanabe-fragm-322001.md) · @tanabe_fragm | [X-ray spotlight reveal](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/iamtanzil-120030.md) · @iamtanzil_ | T17 |
| **T18** Pop-culture button (film answers the narrator) | [Retro CRT bloom](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/johnsavage-ai-427263.md) · @johnsavage_ai | [One word per beat, black and orange](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) · @NFT_Chen (sub-prompt #13) | T18 |
| **T35** Before / after (same subject, two states) *(new · kit starter)* | [System dashboard with an INTACT → BROKEN slider](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/curieuxexplorer-016717.md) · @CurieuxExplorer | [Liquid-glass keynote film](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-496100.md) · @twoclipping | T14 |
| **T39** Genius / villain reframe (the same trait, two readings) *(new · kit starter)* | [Live ink-wash painting](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/youwareai-259061.md) · @YouWareAI | [Risograph two-ink print](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rneayan-441493.md) · @rneayan | T14, T27 |
| **T43** Pressure build → snap *(new · explainer)* | [Tectonic stress sandbox](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/egeberkina-949521.md) · @egeberkina | [Type in a magnetic field](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/gdgtify-130294.md) · @Gdgtify | T13, T31 |
| **T44** Chain reaction (X led to Y led to Z) *(new · explainer)* | [Paper music machine](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/adrianduta96-992248.md) · @adrianduta96 | [Growing domino cascade](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/techartist-697078.md) · @techartist_ | T13 |
| **T47** Assembly stages (sketch → built) *(new · explainer)* | [From pencil sketch to built reality](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/cryptowluha-060792.md) · @cryptowluha | [Self-building house with X-ray mode](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/mrkindey-267498.md) · @MrKindey | T23, T28 |
| **T48** History sweep (decades in one run) *(new · explainer)* | [Documentary history title](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/kloss-xyz-067876.md) · @kloss_xyz | [16-bit pixel allegory](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/pluginplay-472343.md) · @PluginPlay__ | T15, T13 |
| **T50** Product evolution (generation by generation) *(new · explainer)* | [Filmstrip flipbook](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/notdwd-766641.md) · @notdwd | [One line promoted three times: pencil → blueprint → hologram](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/heyiamnick-119558.md) · @heyiamnick | T15 |
| **T53** Time pressure (clock / countdown) *(new · explainer)* | [Live broadcast feed](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/abyssalld-602690.md) · @abyssallD | [Spec film with a real-time timer](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/dys-hay-749645.md) · @Dys_hay | T20 |
| **T55** Showdown (head-to-head conflict) *(new · explainer)* | [Risograph two-ink print](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rneayan-441493.md) · @rneayan | [Anime trailer title](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/ishuagra02-922825.md) · @ishuagra02 | T10, T14 |
| **T59** X-ray reveal (what is really underneath) *(new · explainer)* | [Self-building house with X-ray mode](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/mrkindey-267498.md) · @MrKindey | [X-ray spotlight reveal](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/iamtanzil-120030.md) · @iamtanzil_ | T17, T02 |
| **T60** Stakes (what breaks if this fails) *(new · explainer)* | [Isometric world that turns red](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/curieuxexplorer-320803.md) · @CurieuxExplorer | [Stained-glass light ("White Space")](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/agioyaz-397647.md) · @AGIOyaZ | T13, T17 |
| **T65** Time passes (elapsed-time bridge) *(new · explainer)* | [Symmetrical window diorama (Grand Budapest)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/itsolelehmann-762215.md) · @itsolelehmann | [Flat life cycle (day/night split)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/loicrambo-980558.md) · @loicRambo | T15 |

### Proof

| template | A — restrained | B — bold | timing from |
|---|---|---|---|
| **T19** Receipt drop (UI / document proof) | [Slow camera over a real desktop](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/jake11moran-414633.md) · @jake11moran | [Trading terminal at many scales](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/dale-vaz-879074.md) · @dale_vaz | T19 |
| **T20** Number reveal (money, scale, rank) | [Premium fintech editorial](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/daniel-haida-636937.md) · @daniel_haida | [Engraved coin edge ("Can't Print the Proof")](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/bradmillscan-839974.md) · @bradmillscan | T20 |
| **T21** Place stamp (geography) | [Data globe ("The loneliest place on Earth")](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/haribuilds-007643.md) · @hariBuilds_ | [Symmetrical window diorama (Grand Budapest)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/itsolelehmann-762215.md) · @itsolelehmann | T21 |
| **T36** Chart build (line or bars drawing on) *(new · kit starter)* | [Hand-drawn pencil data journal](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/groundcontrol-230877.md) · @GroundControl | [Bar that breaks the ceiling](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nummanali-340931.md) · @nummanali | T20 |
| **T37** Follow the money (cap table / flow diagram) *(new · kit starter)* | [Isometric 2.5D process line](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) · @NFT_Chen (sub-prompt #2) | [Wooden marble logic board](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/godsboy7777-150194.md) · @GodsBoy7777 | T23 |
| **T45** Exponential / compounding (it doubled every…) *(new · explainer)* | [Kurzgesagt-style doubling infographic](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) · @NFT_Chen (sub-prompt #11) | [Bar that breaks the ceiling](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nummanali-340931.md) · @nummanali | T20 |
| **T46** Make it tangible (a number as physical objects) *(new · explainer)* | [True-scale lineup](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) · @NFT_Chen (sub-prompt #3) | [Data as falling marbles](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rneayan-417829.md) · @rneayan | T20 |
| **T51** UI walkthrough (the product in use) *(new · explainer)* | [Slow camera over a real desktop](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/jake11moran-414633.md) · @jake11moran | [One-shape UI morph (Dribbble-level)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-402193.md) · @twoclipping | T19, T23 |
| **T52** Funnel / selection (thousands → a few) *(new · explainer)* | [Wall of real clips with a scan line](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/raphaelaubryy-687877.md) · @RaphaelAubryy | [The film inside the period (nightshift)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-747965.md) · @twoclipping | T22, T20 |
| **T54** Media frenzy (headline storm) *(new · explainer)* | [Archival film on a glowing CRT (a16z brand film)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/notdwd-998633.md) · @notdwd | [City of billboards lighting up](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/riyadbkhsh-300736.md) · @riyadbkhsh | T19, T22 |
| **T58** Running ticker ("every second…") *(new · explainer)* | [Premium fintech editorial](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/daniel-haida-636937.md) · @daniel_haida | [Data as falling marbles](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rneayan-417829.md) · @rneayan | T20 |
| **T61** Spread / route map (expansion over territory) *(new · explainer)* | [GIS transit map](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/milos-gis-317580.md) · @milos_gis | [Old map with a vermilion route](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) · @NFT_Chen (sub-prompt #10) | T21 |
| **T62** Document close-read (filing, memo, page) *(new · explainer)* | [Archival film on a glowing CRT (a16z brand film)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/notdwd-998633.md) · @notdwd | [Thriller main title on a case file](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/abhinayguptha-259981.md) · @abhinayguptha | T19 |
| **T63** Data map (where it concentrates) *(new · explainer)* | [Risograph two-ink print](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rneayan-441493.md) · @rneayan | [City of billboards lighting up](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/riyadbkhsh-300736.md) · @riyadbkhsh | T21 |
| **T64** Rank race / leaderboard *(new · explainer)* | [Slow camera over a real desktop](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/jake11moran-414633.md) · @jake11moran | [Bar that breaks the ceiling](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nummanali-340931.md) · @nummanali | T20 |
| **T69** Share of the whole (unit grid) *(new · explainer)* | [Halftone print with typewriter-tape labels](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/stokebuilder-356793.md) · @stokebuilder | [The film inside the period (nightshift)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-747965.md) · @twoclipping | T20 |

### Explain

| template | A — restrained | B — bold | timing from |
|---|---|---|---|
| **T22** List beat (triad or burst) | [Recipe card build](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/ror-fly-880547.md) · @Ror_Fly | [One word per beat, black and orange](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) · @NFT_Chen (sub-prompt #13) | T22 |
| **T23** Mechanism walk-through (how it works / named framework) | [Whiteboard marker drawing](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/tak3sh8-441895.md) · @tak3sh8 | [Marker-on-paper explainer with hard light/dark switches](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/ik-builds-585923.md) · @ik_builds | T23 |
| **T24** Idiom -> pun object (analogy visual) | [Paper-craft doodle under a spotlight](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/songkeys-384673.md) · @songkeys | [Painted on a rotating Greek vase](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/perezalexa23-414045.md) · @perezalexa23 | T24 |
| **T25** Myth vs fact card *(not in Metromedia)* | [Mechanical proof machine](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/gdgtify-393073.md) · @Gdgtify | [Street-poster kinetic bumper](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/techhalla-498547.md) · @techhalla | T25, T14 |
| **T38** Chapter / listicle item card (number + title) *(new · kit starter)* | [Video-essay editorial card](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rohanpaul-ai-500542.md) · @rohanpaul_ai | [Epic chronicle scroll with seal stamps](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/dotey-927166.md) · @dotey | T11, T15 |
| **T40** Scale dive (powers of ten in or out) *(new · explainer)* | [Desk-to-atom dive with a scale ruler](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/acoramaa-053577.md) · @Acoramaa | [Hillside to observable universe](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/kgonia7-746268.md) · @kgonia7 | T22, T23 |
| **T41** Exploded teardown (what it is made of) *(new · explainer)* | [Vintage engineering plate](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/thebuggeddev-482912.md) · @thebuggeddev | [Exploded 3D anatomy with labels](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/aichrislee-378670.md) · @aichrislee | T23 |
| **T42** Follow the thing (one unit through the system) *(new · explainer)* | [Follow the request (phone → fibre → GPU → transistor)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/adomicael-707503.md) · @adomicael | [Storybook simulation (photon's journey)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/astrothewizard-618782.md) · @AstroTheWizard | T23 |
| **T56** Formula / recipe (ingredients combine) *(new · explainer)* | [3Blue1Brown-style write-on](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/testlandblog-617500.md) · @testlandblog | [Recipe card build](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/ror-fly-880547.md) · @Ror_Fly | T23, T22 |
| **T57** Hypothetical ("imagine you…") *(new · explainer)* | [Black ink monoline on cream (battery stickman)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/byaiden-vu-755862.md) · @byaiden_vu | [Paper cut-out shadow theatre](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/x4b47x-034026.md) · @x4b47x | T24, T29 |
| **T67** Network web (everything connects) *(new · explainer)* | [GIS transit map](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/milos-gis-317580.md) · @milos_gis | [One line promoted three times: pencil → blueprint → hologram](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/heyiamnick-119558.md) · @heyiamnick | T23, T28 |
| **T68** Term definition ("it's called X") *(new · explainer)* | [3Blue1Brown-style write-on](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/testlandblog-617500.md) · @testlandblog | [Voice-typed captions on paper (heat-camera film)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-041659.md) · @twoclipping | T23, T11 |

### Close

| template | A — restrained | B — bold | timing from |
|---|---|---|---|
| **T26** Sign-off (logo end card or loop) | [Wireframe logo assembled from shards](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/mounnna-497266.md) · @Mounnna | [Endless zoom that returns to the start](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/aidinzeo-708182.md) · @AiDinzeo | T26 |
| **T27** Mirrored closing line (closing reversal) | [Type in a magnetic field](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/gdgtify-130294.md) · @Gdgtify | [Words as architecture ("Build the Floor")](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/gdgtify-929495.md) · @Gdgtify | T27 |
| **T28** Payoff: what it became (crew / legacy / empire) | [Brand evolution 1976 → 2026](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/airobertdaily-416945.md) · @aiRobertDaily | [City of billboards lighting up](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/riyadbkhsh-300736.md) · @riyadbkhsh | T28 |
| **T29** Thesis zoom-out (the lesson) | [Hillside to observable universe](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/kgonia7-746268.md) · @kgonia7 | [Stained-glass light ("White Space")](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/agioyaz-397647.md) · @AGIOyaZ | T29 |
| **T30** Brand moment (CTA or self-reference) | [One-shape UI morph (Dribbble-level)](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-402193.md) · @twoclipping | [Street-poster kinetic bumper](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/techhalla-498547.md) · @techhalla | T30 |
| **T49** Future projection ("by 2040…") *(new · explainer)* | [One-shot flight through future years](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/thesethian-384517.md) · @theSethian | [Neon year slam on a timeline](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rpa-dake-593915.md) · @rpa_dake | T29 |

### Sound

| template | A — restrained | B — bold | timing from |
|---|---|---|---|
| **T31** Drop-and-slam (the line that must land) | [Whisper / shout subtitles over depth stills](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/mochi-agi-421448.md) · @Mochi_AGI | [Halftone xerox print](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/leowenai-125931.md) · @LeowenAI | T31 |
| **T32** Source-audio quote (their own words) | [Oscilloscope phosphor](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rneayan-406275.md) · @rneayan | [Words as architecture ("Build the Floor")](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/gdgtify-929495.md) · @Gdgtify | T32 |

<!-- templates:end -->

## All styles (most used first)

<!-- styles:start -->

| style | repo entry | used by | looks like |
|---|---|---|---|
| `field-line-type` Type in a magnetic field | [@Gdgtify](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/gdgtify-130294.md) | T27A T33A T43B | Dark green field of fine gold streamlines; serif sentence leaning away from a huge vertical WAIT. |
| `street-poster-slam` Street-poster kinetic bumper | [@techhalla](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/techhalla-498547.md) | T25B T30B T33B | Black frame, ultra-heavy white display type ("BAD PROMPTING") with one acid-green word ("IS"); 2–4 px magenta/green misregistration on impact frames only. |
| `print-halftone-labels` Halftone print with typewriter-tape labels | [@stokebuilder](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/stokebuilder-356793.md) | T07A T13A T69A | Black-and-white halftone and scan-line print texture, paper cards with letter badges, a heading in heavy white; charcoal, white and black only. |
| `risograph-print` Risograph two-ink print | [@rneayan](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rneayan-441493.md) | T39B T55A T63A | Grainy pink and blue riso inks overprinting into a dark violet where they overlap; big type knocked out of the inks. |
| `archival-crt-film` Archival film on a glowing CRT (a16z brand film) | [@notdwd](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/notdwd-998633.md) | T03A T54A T62A | A 1940s black-and-white film clip inside a rounded glowing CRT, heavy vignette; small white captions lighting up word by word. |
| `inside-the-period` The film inside the period (nightshift) | [@twoclipping](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-747965.md) | T14B T52B T69B | A black wordmark "nightshift." over a sunny meadow photo; inside the period it is night under iOS-style glass panels. |
| `desktop-camera-glide` Slow camera over a real desktop | [@jake11moran](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/jake11moran-414633.md) | T19A T51A T64A | An accurate macOS desktop: a GitHub PR window, chat apps, a terminal, real icons, an oversized cursor. |
| `times-square-billboards` City of billboards lighting up | [@riyadbkhsh](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/riyadbkhsh-300736.md) | T28B T54B T63B | Dark street lines with glowing points (a 3D Times Square from real NYC data). |
| `bar-race-dark` Bar that breaks the ceiling | [@nummanali](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nummanali-340931.md) | T36B T45B T64B | "HOW LONG CAN AI WORK ALONE?" over a dark grid; a coral→cyan gradient bar shoots past a "measurement ceiling broken" marker; "16+ HRS" in huge type; a source line. |
| `architecture-type` Words as architecture ("Build the Floor") | [@Gdgtify](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/gdgtify-929495.md) | T27B T32B | Deep green arch on cream paper; heavy grotesque words become lintels, cables and platforms (WAITING hangs on two hairline cables, VOICE stands as a column); high-contrast serif for the running speech. |
| `beat-slam-words` One word per beat, black and orange | [@NFT_Chen #13](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) | T18B T22B | Black field, one hot word at a time cutting in on each beat; four steps hammered in, the last line lands like a hammer blow. |
| `voice-typed-paper` Voice-typed captions on paper (heat-camera film) | [@twoclipping](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-041659.md) | T04B T68B | A yellow card with one huge black word between dashed guide lines; off-white paper, black, one red, one yellow; pixel-art objects as extruded 3D blocks; silhouettes lit like a heat camera; film grain and a slow handheld float. |
| `whisper-shout-subtitles` Whisper / shout subtitles over depth stills | [@Mochi_AGI](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/mochi-agi-421448.md) | T04A T31A | Rain-dark station platform, a figure seen from behind; a few stills given depth and a slow camera; Mincho-style serif subtitles. |
| `halftone-xerox` Halftone xerox print | [@LeowenAI](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/leowenai-125931.md) | T01A T31B | Coarse halftone dots in one acid colour over black, a heavy black word ("ACT.") punched on top, pixel eyes watching from the side. |
| `pencil-blueprint-hologram` One line promoted three times: pencil → blueprint → hologram | [@heyiamnick](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/heyiamnick-119558.md) | T50B T67B | Cream paper with a faint blue grid, pencil-hatched hexagons and a small figure label; later the same geometry as white lines on blueprint blue, then cyan scan-line light on black. |
| `ink-monoline-cream` Black ink monoline on cream (battery stickman) | [@byaiden_vu](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/byaiden-vu-755862.md) | T10A T57A | Cream paper, a hand-inked battery icon with chunky cells, a tiny sleeping stick figure; the red drain line is the villain. |
| `case-file-title` Thriller main title on a case file | [@abhinayguptha](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/abhinayguptha-259981.md) | T08B T62B | Typewritten case file on aged paper, black redaction bars, a handwritten margin note ("she knew") circled in red, a red UNSOLVED stamp. |
| `crt-bloom-retro` Retro CRT bloom | [@johnsavage_ai](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/johnsavage-ai-427263.md) | T18A T66B | Chrome-white wordmark blooming on a deep blue CRT with a red dot, scan lines and grain. |
| `symmetry-window-diorama` Symmetrical window diorama (Grand Budapest) | [@itsolelehmann](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/itsolelehmann-762215.md) | T21B T65A | Dead-centre symmetry: purple curtains, two lamps and a cup of coffee on a white table, seasons changing outside the train window. |
| `stained-glass-light` Stained-glass light ("White Space") | [@AGIOyaZ](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/agioyaz-397647.md) | T29B T60B | A dark Gothic interior with one tall lancet window; grey word blocks seal it; then jewel-coloured light pours across the floor. |
| `anime-trailer` Anime trailer title | [@ishuagra02](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/ishuagra02-922825.md) | T10B T55B | Moonlit night city, rain, a cloaked figure on a rooftop, a slanted neon title card ("THE OMNI-ENGINE"). |
| `doc-title-history` Documentary history title | [@kloss_xyz](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/kloss-xyz-067876.md) | T05A T48A | Dark warm-black frame, a big condensed white title ("ARTIFICIAL INTELLIGENCE") with a thin orange rule, a small caption: "1956. |
| `three-b-one-b` 3Blue1Brown-style write-on | [@testlandblog](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/testlandblog-617500.md) | T56A T68A | Black background, a thin serif word being written on stroke by stroke. |
| `cosmic-zoom-out` Hillside to observable universe | [@kgonia7](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/kgonia7-746268.md) | T29A T40B | Hazy atmosphere and sky as the camera leaves a hillside on Earth. |
| `xray-layers-house` Self-building house with X-ray mode | [@MrKindey](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/mrkindey-267498.md) | T47B T59A | A hillside villa at dusk with callouts; scrub through Foundation → Skeleton → Systems → Envelope → Finished. |
| `recipe-card` Recipe card build | [@Ror_Fly](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/ror-fly-880547.md) | T22A T56B | Cream card, "NEGRONI" title, a glass with measurement ticks filling red, a step card ("STEP 5 OF 6 · 20 SEC STIR") and a checklist row ICE · GIN · CAMPARI · VERMOUTH · STIR · PEEL. |
| `marble-drop-data` Data as falling marbles | [@rneayan](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rneayan-417829.md) | T46B T58B | A dark glass container, the heading "Every country's population as marbles — 1 marble = 1 million people". |
| `transit-map-gis` GIS transit map | [@milos_gis](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/milos-gis-317580.md) | T61A T67A | Dark map of France with glowing rail lines and moving trains, a 00:00 clock, a legend and a TRAINS IN SERVICE chart. |
| `neon-year-slam` Neon year slam on a timeline | [@rpa_dake](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rpa-dake-593915.md) | T15B T49B | A glowing red neon "1998" over a synthwave grid, a line-drawn garage icon, a caption and timeline dots. |
| `xray-spotlight` X-ray spotlight reveal | [@iamtanzil_](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/iamtanzil-120030.md) | T17B T59B | A dark cinematic e-bike header ("Ready For The Ride"). |
| `clip-wall-scan` Wall of real clips with a scan line | [@RaphaelAubryy](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/raphaelaubryy-687877.md) | T06A T52A | A black stage with a grid of portrait phone screens, all real clips. |
| `one-shape-ui` One-shape UI morph (Dribbble-level) | [@twoclipping](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-402193.md) | T30A T51B | A black music-player card on a warm-grey canvas with a cursor; later states: loader, check, island, slider, toggle, chart, ⌘K, toast. |
| `liquid-glass-keynote` Liquid-glass keynote film | [@twoclipping](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-496100.md) | T07B T35B | An iPhone and a black slab on a pale liquid wallpaper. |
| `spec-dash-red` Spec film with a real-time timer | [@Dys_hay](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/dys-hay-749645.md) | T05B T53B | Flat red field, a white car in side profile, huge readouts "91 km/h" and "3.0 s". |
| `broadcast-feed` Live broadcast feed | [@abyssallD](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/abyssalld-602690.md) | T34A T53A | A rocket on the pad at dusk with a broadcast HUD: "T-00:00:14", telemetry readouts, camera switcher. |
| `fintech-editorial` Premium fintech editorial | [@daniel_haida](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/daniel-haida-636937.md) | T20A T58A | A dark navy dashboard with KPI tiles and a booking list, a real paper receipt ("PAPETERIE HANSE · SUMME EUR") sliding in. |
| `fractal-loop` Endless zoom that returns to the start | [@AiDinzeo](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/aidinzeo-708182.md) | T12B T26B | A blue-and-gold Mandelbrot edge. |
| `orbit-sentence` Sentence on a trajectory ("Escape the Orbit") | [@Gdgtify](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/gdgtify-989608.md) | T11B | Midnight field, one hairline ellipse and a small lunar dot; warm-white grotesque sentence riding an orbit, coral trajectory line. |
| `title-card-mincho` Stark title card (Evangelion-style lyric card) | [@kurahu_capten](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/kurahu-capten-054506.md) | T11A | Pure black, a single small line of white high-contrast serif dead centre with a tiny credit line under it; nothing else on screen. |
| `loud-poster-trailer` Loud poster launch trailer | [@twoclipping](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/twoclipping-551116.md) | T01B | Cobalt op-art sunburst rotating round a breathing cream disc; extra-condensed names, stacked lines with outlined echoes; real clips playing inside the design; die-cut stickers with a soft shadow; film grain. |
| `glitch-bar-flash` Psychedelic glitch beat-cut | [@pound75423](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/pound75423-464968.md) | T13B | Anime-still world with a small BAR / BPM counter; on the hits: white flashes, rainbow hue flows, horizontal tearing with RGB split, kaleidoscopes, a giant word in difference blend. |
| `marker-paper-explainer` Marker-on-paper explainer with hard light/dark switches | [@ik_builds](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/ik-builds-585923.md) | T23B | Paper-light canvas with marker notes drawing on; huge condensed kinetic type ("MEBBIAN LEARNS ALL OF IT.") on a near-black switch frame with a teal period. |
| `whiteboard-marker` Whiteboard marker drawing | [@tak3sh8](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/tak3sh8-441895.md) | T23A | A white board on a dark wall; a hand-drawn tree diagram and a graph in black marker, handwritten labels, one coloured stroke for the key curve. |
| `one-line-drawing` One unbroken line draws the story | [@paripune](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/paripune-657175.md) | T09A | A single continuous line traces every object; each picture fills in, then the line flows on to the next. |
| `shadow-theatre` Paper cut-out shadow theatre | [@x4b47x](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/x4b47x-034026.md) | T57B | A small stage with red curtains, a warm-lit screen, black paper silhouettes (a house, a bare tree, a lamp) and a serif caption plate. |
| `sand-animation` Sand animation | [@Michaelzsguo](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/michaelzsguo-782312.md) | T09B | Sepia sand on a light table: "1963 'I Have a Dream'" in serif, the Washington Monument and a crowd made of sand grains. |
| `pencil-data-journal` Hand-drawn pencil data journal | [@GroundControl](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/groundcontrol-230877.md) | T36A | Cream paper, a pencil outline map with red circles, date tiles 21–25 stamped in red, a handwritten headline ("Five 40 °C days in a row — a first.") and a postmark. |
| `oscilloscope-phosphor` Oscilloscope phosphor | [@rneayan](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rneayan-406275.md) | T32A | Green phosphor traces tangled across a dark scope grid, text glowing in the same phosphor, tiny channel readouts. |
| `greek-vase-frieze` Painted on a rotating Greek vase | [@perezalexa23](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/perezalexa23-414045.md) | T24B | Black-figure and red-figure vases on black; the Trojan horse painted on the belly of the vase. |
| `scroll-chronicle` Epic chronicle scroll with seal stamps | [@dotey](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/dotey-927166.md) | T38B | Xuan-paper line drawing alternating with gold on black; a calligraphic keyword per shot; HUD: red seal volume number, vertical era names, a scroll time-ruler with a year counter at the bottom. |
| `engineering-plate` Vintage engineering plate | [@thebuggeddev](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/thebuggeddev-482912.md) | T41A | Parchment plate titled "The Field Cannon" in serif, a rendered object with orthographic elevation views, a trajectory diagram and spec tables around it. |
| `paper-craft-doodle` Paper-craft doodle under a spotlight | [@songkeys](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/songkeys-384673.md) | T24A | A cracked paper eggshell with a cute character peeking out, warm spotlight rays, paper textures. |
| `ink-wash-painting` Live ink-wash painting | [@YouWareAI](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/youwareai-259061.md) | T39A | Qi Baishi-style shrimp in black ink on rice paper, dry-brush whiskers, a vertical inscription and a red seal. |
| `manga-panels` Manga panels, screentone and one red | [@NFT_Chen #14](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) | T16B | Black-and-white manga panels with screentone and one red; hard cuts from panel to panel; the last panel lands the point. |
| `ancient-map-route` Old map with a vermilion route | [@NFT_Chen #10](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) | T61B | Parchment, pale ink mountain roads, a vermilion route drawn in one stroke, distance labels and one line of explanation, a seal at the end. |
| `isometric-process` Isometric 2.5D process line | [@NFT_Chen #2](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) | T37A | Clean isometric scene: parcels moving along a sorting line, loading bay, flatbed, customs gate; numbered step labels; two lines merge into one. |
| `scale-lineup` True-scale lineup | [@NFT_Chen #3](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) | T46A | Earth, Jupiter and the Sun at true relative radius on one line; the camera pulls back smoothly as the first object shrinks; a big readable number lands the point. |
| `doubling-infographic` Kurzgesagt-style doubling infographic | [@NFT_Chen #11](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) | T45A | Clean flat graphics and big numbers: a sheet folded twice is 0.4 mm, ×2 each fold, the camera pulling back at a regular rhythm until the end point. |
| `axis-timeline` Horizontal timeline, camera along the axis | [@NFT_Chen #15](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) | T15A | A horizontal time axis; the camera pushes along it; each node scales up and lights; a big year with one line of event. |
| `glyph-evolution` Continuous glyph evolution | [@NFT_Chen #5](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nft-chen-068069.md) | T02B | The character for fire morphs from oracle bone to bronze to ink to firelight to modern lighting; tortoise-shell, bronze, ink and flame textures. |
| `pixel-allegory` 16-bit pixel allegory | [@PluginPlay__](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/pluginplay-472343.md) | T48B | A pixel sunset over a purple sea, a tiny 16-bit character on a cliff edge. |
| `found-footage-rec` Found-footage camcorder | [@akakuma0219](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/akakuma0219-658335.md) | T34B | Camcorder viewfinder: red REC dot, timecode, AUTO and battery icon over a train interior; a big serif title. |
| `parallax-noir-still` 2.5D rain-noir previs | [@zhu185178](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/zhu185178-255661.md) | T16A | Dark rain-soaked platform, bokeh, a scope frame; layers placed at real depth with a pinhole camera. |
| `historical-recon` Period reconstruction from records | [@alexalbert__](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/alexalbert-274839.md) | T02A | Black-and-white Market Street, 1906, rebuilt from fire-insurance maps and photos: cable tracks, wagons, the Ferry Building tower. |
| `cinema-1984` Cinema crowd before a glowing screen (1984 homage) | [@1littlecoder](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/1littlecoder-378066.md) | T03B | Rows of silhouetted heads facing a huge blazing screen, warm orange light rays. |
| `essay-blue-editorial` Video-essay editorial card | [@rohanpaul_ai](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rohanpaul-ai-500542.md) | T38A | A flat cobalt field with faint contour lines, a heavy condensed white title ("How to Do Great Work") and a small white serif italic subtitle ("Paul Graham's essay, the three-minute version"). |
| `proof-machine` Mechanical proof machine | [@Gdgtify](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/gdgtify-393073.md) | T25A | Porcelain ground, graphite lines, heavy grotesque claim ("SUPPOSE THE LIST ENDS.") over an inspection rack with an end-stop. |
| `storybook-sim` Storybook simulation (photon's journey) | [@AstroTheWizard](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/astrothewizard-618782.md) | T42B | Orange sun interior full of cartoon particles with faces, a photon with a face bouncing, a BOUNCES counter, a caption "Boing! Off in a random direction." |
| `signal-journey` Follow the request (phone → fibre → GPU → transistor) | [@adomicael](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/adomicael-707503.md) | T42A | Top-down dark data-centre racks with one glowing dot travelling; a small explanatory paragraph bottom-left ("You tap send. |
| `powers-of-ten-dive` Desk-to-atom dive with a scale ruler | [@Acoramaa](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/acoramaa-053577.md) | T40A | A dark 3D PC interior: CPU cooler with copper heat pipes, the label "THE CPU COOLER", a ruler on the right tracking the scale. |
| `exploded-anatomy` Exploded 3D anatomy with labels | [@aichrislee](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/aichrislee-378670.md) | T41B | A realistic heart on dark: chambers, valves and vessels pulled apart, each with a small label and a one-line description on hover. |
| `stage-scrub-build` From pencil sketch to built reality | [@cryptowluha](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/cryptowluha-060792.md) | T47A | An architect's wireframe model on paper with sketchy trees and a stage scrubber: Sketch · Massing Model · Detailed Model · Built Reality. |
| `stress-sandbox` Tectonic stress sandbox | [@egeberkina](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/egeberkina-949521.md) | T43A | A 3D cross-section block of coloured rock strata on black. |
| `domino-cascade` Growing domino cascade | [@techartist_](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/techartist-697078.md) | T44B | Warm close-up of a white-and-red marble track and dominoes. |
| `paper-music-machine` Paper music machine | [@adrianduta96](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/adrianduta96-992248.md) | T44A | Warm paper; ink black, cobalt and sunflower yellow geometric parts: ramps, gears, piano-key blocks, a drum. |
| `marble-logic-board` Wooden marble logic board | [@GodsBoy7777](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/godsboy7777-150194.md) | T37B | A wooden board with brass toggles and glass marbles, warm studio light; a binary readout. |
| `lonely-globe-data` Data globe ("The loneliest place on Earth") | [@hariBuilds_](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/haribuilds-007643.md) | T21A | A shaded globe on navy, a heading "THE LONELIEST PLACE ON EARTH" and a question line under it. |
| `one-shot-future-flight` One-shot flight through future years | [@theSethian](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/thesethian-384517.md) | T49A | A golden swarm of mirrors around the Sun with the label "2056 · A SWARM OF MIRRORS". |
| `tile-mosaic-reveal` Tile mosaic that reveals what it was | [@tanabe_fragm](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/tanabe-fragm-322001.md) | T17A | Dark ceramic tiles falling onto a plaster floor with a red chalk line, a low camera. |
| `gold-mosaic-flock` Glass and gold-leaf mosaic that lifts and reforms | [@nischalsharma_](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/nischalsharma-587738.md) | T06B | A framed glass-and-gold mosaic of birds, a boat, fish and the sun. |
| `dark-stage-product` Premium product film on a dark stage | [@brainextends](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/brainextends-606193.md) | T66A | A near-black rounded stage centred on an atmospheric green field; iridescent album art and a slim player bar. |
| `orange-dot-thread` One orange dot connects every scene | [@rossaxbt](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/rossaxbt-707651.md) | T12A | Warm off-white with a giant orange toggle and a black letter. |
| `filmstrip-flipbook` Filmstrip flipbook | [@notdwd](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/notdwd-766641.md) | T50A | Off-white page with a dark prompt pill ("Describe a video…"). |
| `wireframe-split` Wireframe vs final split view | [@ArchiveExplorer](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/archiveexplorer-560622.md) | T14A | A split frame: the finished design on one side, its grey wireframe (boxes, outlined text, guide lines) on the other, with a "▲49%" momentum pill. |
| `system-dashboard` System dashboard with an INTACT → BROKEN slider | [@CurieuxExplorer](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/curieuxexplorer-016717.md) | T35A | A dark body-systems dashboard: a human figure with organs, side panels and a timeline chart ("The Broken Message"). |
| `iso-world-red` Isometric world that turns red | [@CurieuxExplorer](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/curieuxexplorer-320803.md) | T60A | A navy isometric low-poly world: city blocks, wind turbines, farms and a river. |
| `brand-evolution` Brand evolution 1976 → 2026 | [@aiRobertDaily](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/airobertdaily-416945.md) | T28A | A circuit board with the rainbow Apple logo and "1976 → 2026 · Fifty years of thinking different." |
| `flat-life-cycle` Flat life cycle (day/night split) | [@loicRambo](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/loicrambo-980558.md) | T65B | Flat colourful illustration split day/night: a family walking past a house, a heart-rate counter "98". |
| `resume-proof` Résumé that proves every line | [@_koushikde_](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/koushikde-937635.md) | T08A | A paper résumé slammed onto a dark page, rows typing in, one orange accent. |
| `trading-terminal` Trading terminal at many scales | [@dale_vaz](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/dale-vaz-879074.md) | T19B | A dark blue grid with green chart bars and a big counter tile. |
| `coin-proof-block` Engraved coin edge ("Can't Print the Proof") | [@bradmillscan](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/bradmillscan-839974.md) | T20B | A gold coin edge in raking sunset light with "PROOF · CAN'T PRINT THE…" engraved round it and tiny block-hash text below. |
| `shard-logo-assemble` Wireframe logo assembled from shards | [@Mounnna](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/main/prompts/mounnna-497266.md) | T26A | A purple rounded app icon "P" on deep navy. |

<!-- styles:end -->
