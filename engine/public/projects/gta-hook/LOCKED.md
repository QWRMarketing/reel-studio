# gta-hook — LOCKED 2026-10-22 (approved by the user: "This version lands — lock it.")

**Master:** `out/gta-hook_LOCKED_2026-10-22.mp4` · 7.1 s · 1920×1080/25 · −14.1 LUFS, −1.3 dBTP · sha256 `14a910308b1e1a9f…`
Don't overwrite it. `out/gta-hook.mp4` is the working render and changes with any rebuild.

**Script:** "GTA VI reacts to you. ChatGPT doesn't. That gap is AI's biggest fight."

**Frozen inputs** (`locked/`): `build.mjs`, `storyboard.json`, `words.json`, `trims.json`. Rebuild exactly:
1. Voice (only if `voice.mp3` is lost): `node tools/voice-from-file.mjs gta-hook public/projects/gta-hook/voice_raw.mp3 --wps 2.6 --hold 5:0.3,7:0.8`
2. ChatGPT screens (only if `artlist/C1ui.mp4` is lost): `…/python.exe -I public/projects/gta-hook/make_ui.py`, then
   `…/python.exe -I tools/screen_replace.py public/projects/gta-hook/artlist/C1.c.mp4 public/projects/gta-hook/img/ui_phone.png public/projects/gta-hook/artlist/C1ui.mp4 --from 0 --to 1.4`
3. Copy the frozen files back (`cp locked/build.mjs locked/*.json .` inside the project folder; the build resolves
   assets and imports from its own folder, so don't run it from `locked/`), then `node tools/finish.mjs gta-hook`.
   Skip `build.mjs` to render the frozen `storyboard.json` as-is.

**What was approved:** 7 shots (blast → burning cars → ChatGPT phone → B&W freeze + 0.8 s breather → split with glass
across it → humanoid robot → boxer, 1.8 s hold); Metromedia word-by-word Helvetica, S default, size by meaning, 1–3
word phrases, "That | gap" flanking the divider, captions beside the phone, "fight." the one giant slam word; music
drop from "ChatGPT" to "That", long riser born in the silence, punch + impact + sub-drop on "fight.".

**Rejected on the way** (don't go back): 5 s length; 18 cuts at 204 cuts/min ("not readable"); a generic chat box
instead of ChatGPT; a split whose gutter crushed the panes.

Credits: `CREDITS.md`, `ARTLIST_CREDITS.md`. Receipts: `../gta-world-model/RECEIPTS.md`.
