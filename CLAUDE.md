# reel-studio: the house reel machine

One shared project for making faceless documentary and founder-story reels in the house styles, with Claude Code as the editor's assistant and Kino as the edit. Everyone works in this repo, so every fix and every verdict improves the style for the whole team.

## Start here: which skill for which job
| The job | Skill (in `.claude/skills/`) |
|---|---|
| Founder or company story, 9:16 or 16:9, the "@founded" look (two-face mid-frame captions, warm low-key grade) | `founded` |
| 4:3 "case file" investigation reel in the @edo.growth look; also the house **writing voice** for any style | `edo-pipeline`, then its blocks `edo-topic-scout` … `edo-publish` |
| 16:9 fast "insider story" explainer in the Metromedia look, rendered by the Remotion engine | `docu-reel` |
| Animated motion-graphics pieces inside any reel (logo collages, cut-out collages, 3D heroes, counts) | `motionmaxxing` |
| Choosing footage for any line | `stock-picker` |

**House style v2 is in progress (Nov 2026).** The owner wants the house's own look on top of @founded:
- **Keep:** the mid-frame caption placement and the cut rhythm.
- **Replace:**
  - the red with the brand colour (likely HUMBL Azure #2E86FF; confirm with the owner);
  - the stepping caption re-centre with smooth motion;
  - the motion graphics with design-led treatments of founder photos and HQ and building photos;
  - with better music and literal stock.

Before a full reel, show 2-3 style frames and let the owner pick.

## House rules (the owner's verdicts. Follow them, and add new ones here)
**These rules override any skill text.** Some skills were written before a verdict, and still mention:
- ElevenLabs or Kino voice generation;
- `imagegen.py`;
- AI inserts;
- sound-effect hits.

Where a skill and this file disagree, this file wins.
**Money and accounts**
- Never spend through Kino: no `fal` or `reapi` runs. Use Kino only for free tools: editing, library, YouTube research and downloads, screenshots, export.
- Voice, music and stock come through the Artlist MCP, under **your own** Artlist account.
- The Kino Free plan has 100 MCP calls a week. Aim for 25 or fewer per reel, batch them, and prefer editing files in the project's `mountDir`.
- Never ask anyone to paste a key or password into chat. Keys are environment variables each person sets on their own PC.

**No AI-made assets**
- No AI-generated images, video, music or sound effects in a film: no Artlist `generate_*`, no Seedance, no motionmaxxing `imagegen.py`.
- Motion assets are human-made or built in code: CC0 textures (ambientCG), Lucide icons, our own designs.

**Sound**
- No Artlist sound effects; the owner rejected them.
- The voice comes from Artlist voices: "Explore" for Edo writing, "Focus" or "Gloom" for @founded.
- Master to -14 LUFS, true peak -1.5 dB.

**Footage**
- No new Artlist footage unless the owner asks.
- No news footage, channel logos, chyrons or brand signs in frame.
- **Literal beats metaphor.** No poker chips for odds, clocks for years, handshakes for deals or gavels for law.
- **9:16:** source vertical-native first, and pan a horizontal clip that must stay. Never centre-crop one.

**Truth**
- Every number in `01-topic/FACTS.md` has a source, and is re-checked on the day it is voiced.
- Real people, documents and quotes are real and sourced. Approval is needed for the topic, the script and every real clip.
- sec.gov blocks automated tools: copy filing text from a normal browser visit and re-set it as a Lift-out receipt. Never spoof a user agent or get round bot checks.

**Quality bar**
- Before anyone sees a film:
  - run the machine critic against the references;
  - look at stills of every graphic;
  - watch it once on a phone with sound.
- Aim for at least 8/10 on a Kino Gemini review, and only run one when the owner approves it (it uses Kino agent credit).
- Read `reels/_reviews/REVIEW_2026-11-19.md` before your first film: it lists what went wrong in the first three.

**Licences**
- Artlist downloads are licensed to the account that downloaded them. Don't pass raw Artlist files between accounts.
- They never go in Git.

## Where things are
- `reels/<slug>/`: one folder per reel (`STATE.json`, `LOG.md`, `01-topic` … `08-post`).
  - Create one with `.venv/Scripts/python.exe -I .claude/skills/edo-pipeline/scripts/reel.py new <slug> "<title>"`.
  - `reels/dario-trillion` and `reels/anthropic-queue` are the first @founded films. They use an older layout (`build/`, `mm/`).
  - `reels/_reviews/` has the notes and reviews.
- `kit/`: Kino kits.
  - `kit/founded/founded.tsx` is the @founded kit.
  - `kit/kino-template/` holds the Edo, Metromedia and editorial caption packs.
  - `kit/receipt-looks/` has the Lift-out receipt.
  - `kit/fonts/` has the fonts to import into Kino.
- `engine/`: the Remotion engine. It contains:
  - the Metromedia renderer;
  - the `tools/` pipeline scripts (alignment, critic, QA, receipts, cut-outs);
  - `tools/kino-founded-render.mjs`, which renders a Kino project locally.

  Run engine commands from `engine/`.
- `mm/<slug>/`: motionmaxxing films (HTML sources).
- `study/`: the measured references.
  - `study/founded/`: @founded.
  - `study/edo/` and `study/edo-machine/`: Edo.
  - `study/critic/` and `study/REPORT.md`: Metromedia.

  It holds numbers and transcripts only; the reference videos are not in Git.
- `CLAUDE.edo.md`: the Edo machine's original block list and rules. It is still accurate for the Edo blocks.

**Not in Git: media.** That means footage, music, voice-overs, renders and the reference reels.
- Media lives in the Kino team workspace (everyone sees the same media and projects) or in the shared drive.
- Keep the same folder names, so a reel's `04-visuals/` maps to the same folder on the drive.

## Environment (Windows)
- Run `setup/setup.ps1` once. It checks Node, Python 3.12, ffmpeg, Chrome and the GitHub CLI, installs the engine's packages and builds the Python environment in `.venv`.
- **Python:** always `.venv/Scripts/python.exe -I` (from `engine/`, use `../.venv/Scripts/python.exe -I`). Bare `python` on Windows is often the Store stub.
- **Chrome path:** motionmaxxing renders need `CHROME_PATH`. Setup sets it.
- **Kino project folders:** `getCurrentKinoContext` returns `mountDir` (usually `%USERPROFILE%\.kino\Projects.nosync\<projectId>`). Kino's own skill guides are in `%APPDATA%\Kino\skills\`.
- **Paths:** keep them short; paths over 260 characters break Chrome and whisper on Windows.

## Working together
- Pull before you start (`git pull`). Work on a branch named after your reel (`reel/<slug>`), commit text and code only, and open a pull request; the owner merges.
- When the owner gives a verdict ("too bad", "this works"), write it into this file's house rules or the relevant skill, in the same pull request. That is how the style gets better for everyone.
- Every block appends its decisions and problems to the reel's `LOG.md`.
