# Sourcing — where every shot comes from

Target mix (reference average): receipts ~46 % · stock ~21 % · built in code ~33 %. All commands run from
`.\engine` and write under `public/projects/<slug>/`.

## Routes
| Need | Route | Command |
|---|---|---|
| Real people, interviews, news, film/TV, company footage ("receipts") | yt-dlp search → **user approves each** → section download | `node tools/receipts.mjs <slug> find "<query>"` then `get <url> <from>-<to> <name> [--audio]` |
| Stock live / CG (banks, money, cities, crowds, hands, HUDs, particles) | **Artlist**, downloaded by the user by hand (licence forbids automation) | `node tools/artlist.mjs <slug> shotlist` → user downloads → `index [--from <folder>]` |
| Gaps in stock | Pexels / Pixabay / Coverr APIs (keys in env) | `node tools/stock.mjs <slug> search "<q>" --type video` → `get <n> <name>` |
| Portraits, logos, historic photos, paintings | Wikimedia Commons (licence + author recorded) | `stock.mjs … --src commons --type image` |
| Period archive / public-domain film | Internet Archive (prefer `collection:prelinger`), NASA | `stock.mjs … --src archive,nasa` |
| Cut-outs | rembg BiRefNet on GPU | `../.venv/Scripts/python.exe -I tools/cutout.py in.jpg out.png [--frame-size]` |
| Real web pages / tweets / headlines as proof | shot-scraper (or rebuild as a `card`) | `../.venv/Scripts/shot-scraper.exe <url> --selector "<css>" --width 1920 -o img/x.png` |
| UI recreations (receipts, posts, charts, counters) | built in the engine (`card` shot) | — |
| Metaphor stills when nothing real exists | AI image generation, metaphor only, never presented as a real photo | — |

## Rules
- **Receipts need the user's OK, every time.** `find` only lists candidates in `RECEIPTS.md` (status PROPOSED). Download
  only what the user approved, only the needed seconds (shots are 0.4–1 s; quotes 1.5–5 s). Film/TV shots ≤ 2 s except a
  quoted line. Keep news bugs and lower-thirds: they are the proof.
- **Pin exact seconds before downloading, without downloading video:**
  - Quotes: `yt-dlp --skip-download --write-auto-subs --write-subs --sub-langs "en.*,en" --sub-format vtt -o X <url>`,
    then grep the VTT for the line (auto-subs carry per-word times). Fact-check transcripts' timestamps can be off by
    a minute (LeCun's line was 4:05, not 2:47).
  - Trailers/demos: `yt-dlp -f sb0 -o X <url>` (YouTube storyboard thumbnails, ~1 per 0.9–1.9 s), then
    `node tools/scout/sb.mjs X.mhtml` and `node tools/scout/lay.mjs X <duration>` for a timestamped overview; pick
    windows from it and download each section ±0.5–1 s (labels drift slightly).
  - Age-gated videos (e.g. GTA VI "An Extended Look") need `--cookies-from-browser`, i.e. the user's logged-in
    session: ask first; otherwise substitute an equivalent shot from public trailers and say so.
- **Artlist is manual by default.** The Pro licence forbids downloading "by any automatic means" and caps ~100
  clips/day. Write the shot list with search links; the user downloads. Claude may pick clips (searching and
  previewing is fine) and may click download in the user's logged-in Chrome **only if the user explicitly accepts that
  risk** (they did for gta-world-model). Then:
  - Download HD (`<clip id>_<title>_By_<author>_Artlist_HD.mp4` lands in Downloads); record the picks in
    `artlist/picks.json` (shot id → clip slug/id) so files can be matched and credited.
  - Chrome blocks a second automatic download from a site until the user allows "multiple downloads" for artlist.io
    (address-bar icon, or `chrome://settings/content/automaticDownloads`). That is the user's setting to change.
  - Clip page: the first button under the `<h1>` opens HD / 4K options; the music page has MP3 / WAV; SFX rows have
    AAC / WAV. Script clicks work once multiple downloads are allowed; if the extension connection drops mid-download,
    Chrome leaves an "Unconfirmed …crdownload": redo that clip.
  - Copy to `artlist/<shot id>.mp4` → `index` → delete those raw copies (Remotion bundles all of `public/`).
- **No burned-in text.** Clips cut from finished reels (including the user's own) usually carry burned captions or
  title cards that fight ours. Check a 10-frame strip; if text sits mid-frame, replace the clip rather than crop.
- **Licence ledger.** `stock.mjs get` writes a sidecar JSON and appends `CREDITS.md`. Receipts are logged in
  `RECEIPTS.md`. Put CC-BY attributions in the post caption when used.
- **Conform everything** to 1920×1080, 25 fps CFR, yuv420p (the tools do this; for anything else:
  `ffmpeg -i in -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=25,setsar=1" -c:v libx264 -crf 18 -pix_fmt yuv420p -an out.mp4`).
- **India maps**: use Natural Earth's India point-of-view boundaries (`ne_10m_admin_0_countries_ind`), never the default
  de-facto lines.
- Look at what you downloaded (1 frame per clip contact sheet) before planning around it.

## Keys (environment variables, set by the user — never ask for them in chat)
`ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID`, optional `PEXELS_API_KEY`, `PIXABAY_API_KEY`.
