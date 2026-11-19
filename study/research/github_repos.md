# Open-source tooling for a Claude-driven documentary/explainer edit (@metromedia.house style)

**Target:** 16:9, 1920×1080, 25 fps explainer ("XR in India") with stock and archival footage, kinetic typography, social-proof overlays (follower counters, X/IG cards), network-node graphics, photo cut-outs, newspaper/screenshot callouts and a voiceover. Claude Opus 5.5 runs in Claude Code on Windows and drives the work.

**How this was researched (2026-10-21):** Star counts, last push dates, licences and archived flags come from the GitHub REST API on the research date. Each repo below was checked to exist. Repos that were renamed are shown under their current name. Feature claims come from the READMEs, docs and skill files I fetched. Nothing was installed or run.

**Skepticism notes up front**
- Star counts in the AI-video space grew very fast in 2026. MoneyPrinterTurbo has 133k, OpenMontage 70k after a few months, and HyperFrames 69k. Read these as hype signals, not as evidence of quality.
- **These don't exist, or are misattributed:**
  - `anthropics/ae-mcp` appears in MCP directories but returns 404. Treat it as a fake listing.
  - I couldn't find a repo called "claude-shorts".
  - `anthropics/skills` has no video or motion skill. The closest are `slack-gif-creator`, `canvas-design` and `algorithmic-art`.
- **Renamed repos:**
  - `redotvideo/revideo` is now `midrender/revideo`.
  - `ahujasid/blender-mcp` is now `ahujasid/mcp-for-blender`.
  - `diffusion-studio/core` is now `diffusionstudio/core`.
  - `valadaptive/ntsc-rs` is now `ntsc-rs/ntsc-rs`.
  - `kyanitelabs/mcp-video` is now `KyaniteLabs/kinocut`.
- **Archived or stale:**
  - Archived: `jianfch/stable-ts` (2026-05), `facebookresearch/demucs` and `siddharthvaddem/openscreen`.
  - Stale: `xinntao/Real-ESRGAN` (last push 2024-08), `soCzech/TransNetV2` (2023), `mir-aidj/all-in-one` (2024), `theatre-js/theatre` (2024), `Vinlic/WebVideoCreator` (2024), `RayVentura/ShortGPT` (2025-02) and `gyoridavid/short-video-maker` (2025-06).

**Local environment, checked read-only**
| Tool | What's installed | Implication |
|---|---|---|
| Node | v24.20 | Meets HyperFrames' Node ≥ 22 and Remotion's requirements |
| ffmpeg | 9.0.2 (gyan full build) | — |
| yt-dlp | 2026.08.19 | — |
| GPU | RTX 4060 Laptop, 8 GB | — |
| Python | Only 3.14, via the `py` launcher | `python` is the Microsoft Store stub. `uv` is not installed |

Python 3.14 is too new for some torch-based tools (WhisperX, BiRefNet, beat_this, madmom). **Recommendation:** install `uv` and pin a 3.11 or 3.12 venv for the ML helpers.

---

## 1. Programmatic video and motion-graphics engines an agent can write

Ranked by fit for this use case.

| # | Repo | Stars | Last push | Licence | What it is | How it slots into a Claude pipeline |
|---|---|---|---|---|---|---|
| 1 | [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | 65.7k | 2026-10-20 | Remotion License (source-available). Free for individuals, non-profits and companies of up to 3 people. Otherwise a Company License: "Creators" is $25/seat/month; "Automators" is $0.01/render with a $100/month minimum. Remotion 5.0 will count contractors toward team size. | React/TypeScript components rendered frame-by-frame (headless Chrome plus ffmpeg). It's deterministic, and `fps={25}` and 1920×1080 are trivial to set. The mature ecosystem includes `@remotion/captions` (word-level TikTok-style pages), `@remotion/transitions`, light-leaks, noise, paths/shapes, lottie, three, google-fonts, `layout-utils` (fitText), media-utils and Studio. | **Primary compositor.** Claude writes a `Root.tsx` timeline from a JSON edit-decision list, previews in Studio, then runs `npx remotion render`. It works natively on Windows. It also matches the user's existing Remotion-based `humbl-voice-videos` skill. |
| 1a | [remotion-dev/skills](https://github.com/remotion-dev/skills) | 5.5k | 2026-10-19 | none stated | Official Agent Skills: `remotion-best-practices` (umbrella), plus create, markup, studio, render, **maps**, **captions**, multimedia, interactivity, docs, saas and upgrade. The markup rules cover sequencing, timing, transitions, text-highlights, voiceover, sfx, light-leaks, color-correction, motion-blur, measuring-text, embedding-videos, 3D, audio-visualization and silence-detection. The maps skill ships MapLibre, Mapbox, MapTiler (with a `CountryLabel.tsx` and a geo-prep script), static-map and Cesium flyover techniques. | Run `npx skills add remotion-dev/skills`, or install the plugin below. This is the single most useful skill set for the task. |
| 1b | [remotion-dev/claude-code-plugin](https://github.com/remotion-dev/claude-code-plugin) | 56 | 2026-10-19 | none stated | Official Claude Code plugin that bundles the skills plus `/remotion:remotion-create`. | Install with `claude plugin marketplace add remotion-dev/claude-code-plugin`, then `claude plugin install remotion@remotion`. |
| 2 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | 68.6k | 2026-10-21 | **Apache-2.0** | An HTML-to-video framework built for agents. Compositions are plain HTML with `data-start`, `data-duration` and `data-track-index`, animated with GSAP, CSS, Lottie, Three.js or WAAPI. Puppeteer seeks each frame and ffmpeg encodes. The CLI covers `init`, `preview`, `lint`, `render`, `snapshot` and `add <catalog item>`. There are packages for shader transitions, a studio editor and an AWS Lambda render path. Releases are pre-1.0 (v0.7.x) with fast churn, and a few Windows fixes have landed (ffmpeg spawn, npx shell). | **Strong #2, or a co-engine.** It ships 21 agent skills (`npx skills add heygen-com/hyperframes`) and a big catalog: 200+ blocks and components, listed in §2. Its blocks cover most of the metromedia look. Use it either as the main engine or as a block factory that renders alpha overlays for Remotion. |
| 2a | [heygen-com/hyperframes-launches](https://github.com/heygen-com/hyperframes-launches) | 619 | 2026-10-04 | Apache-2.0 | The real compositions behind HeyGen's launch videos. | Reference code for how polished HyperFrames scenes are built. |
| 3 | [ManimCommunity/manim](https://github.com/ManimCommunity/manim) | 41.7k | 2026-10-20 | MIT | Python engine for explanatory graphics: graphs and network nodes, charts, diagrams, equations and morphing shapes. | Use it for network-node, ecosystem and diagram inserts. Render a transparent overlay with `manim -qh --fps 25 -r 1920,1080 -t scene.py Scene`, then drop it into Remotion. `3b1b/manim` (95.4k, MIT) is the original ManimGL, with a less stable API. Prefer CE. |
| 3a | [ManimCommunity/manim-voiceover](https://github.com/ManimCommunity/manim-voiceover) | 320 | 2026-06-15 | MIT | Syncs Manim animations to voiceover with bookmarks. | Optional, for longer diagram segments timed to the VO. |
| 4 | [Zulko/moviepy](https://github.com/Zulko/moviepy) | 15.0k | 2026-08-26 | MIT | Python video editing. v2 broke the API (`with_*`, `subclipped`), and v1 is unmaintained. The README is looking for maintainers and admits it's slower than raw ffmpeg. | Fine for quick Python assembly or pre-processing. Raw ffmpeg (Claude writes filtergraphs) is faster and more predictable for conform, trim, grade and mix. |
| 5 | [midrender/revideo](https://github.com/midrender/revideo) (formerly redotvideo) | 4.1k | 2026-07-15 | MIT | Motion Canvas fork with **headless** `renderVideo()`, a CLI, parallel rendering and audio. It now serves as the engine for Midrender's commercial product. | Viable if you prefer Motion Canvas's generator-function animation API but need headless rendering. Activity has slowed. |
| 6 | [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) | 19.4k | 2026-07-02 | MIT | A great TypeScript animation API, but rendering is driven from its browser editor UI with no official headless CLI. | **Poor fit for an unattended agent.** Use Revideo instead if you like this API. |
| 7 | [mifi/editly](https://github.com/mifi/editly) | 5.5k | 2025-05-12 | MIT | Declarative JSON5 → video. It has built-in layers (title, subtitle, **news-title**, slide-in-text, image with Ken Burns `zoomDirection`) and gl-transitions. | LLM-friendly spec, but semi-dormant. Its native deps (node-canvas, headless-gl) are painful on Windows. |
| 8 | [transitive-bullshit/ffmpeg-concat](https://github.com/transitive-bullshit/ffmpeg-concat) | 990 | 2026-01-24 | no licence file | Concatenates clips using GLSL gl-transitions. | Niche. Only useful for transition-only ffmpeg pipelines. |

**Also checked, not recommended here**
| Repo | Stars | Last push | Licence | Why not |
|---|---|---|---|---|
| [diffusionstudio/core](https://github.com/diffusionstudio/core) | 1.2k | 2025-11 | MPL-2.0 | Browser WebCodecs compositor, built for building editors |
| [etro-js/etro](https://github.com/etro-js/etro) | 1.2k | — | GPL-3.0 | Browser editing library |
| [theatre-js/theatre](https://github.com/theatre-js/theatre) | 12.8k | 2024-08 | — | Stale |
| [Vinlic/WebVideoCreator](https://github.com/Vinlic/WebVideoCreator) | 245 | 2024-01 | — | Stale. HyperFrames supersedes it |
| [ncounterspecialist/twick](https://github.com/ncounterspecialist/twick) | 541 | — | — | Editor SDK |
| [OpenCut-app/OpenCut](https://github.com/OpenCut-app/OpenCut) | 95.5k | — | MIT | GUI CapCut clone, not code-first |

---

## 2. Ready-made templates and components for documentary/news-style edits

### 2a. Component libraries (ranked)

| # | Source | Stars / last push / licence | What's in it that matters for this style | How to use with Claude |
|---|---|---|---|---|
| 1 | **HyperFrames catalog** (`registry/blocks` and `registry/components` in [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)) | 68.6k / 2026-10-21 / Apache-2.0 | See the item list below the table. | `npx hyperframes add <name>`. The `hyperframes-registry` skill teaches Claude the catalog. |
| 2 | **Remotion Elements** ([remotion.dev/elements](https://www.remotion.dev/elements)), official | n/a. Updated 2026-10-20. Licence and pricing not stated; the section is flagged as early and may change. | 43 elements in 11 categories. See the item list below the table. | Install via Remotion Studio → Browse Elements (the "Remotion Studio Protocol"). Third-party element libraries can be registered too (Remocn, snapcn, Lexington). Less agent-friendly than a CLI, but the source lands in your project. |
| 3 | [Remocn/remocn](https://github.com/Remocn/remocn) | 1.6k / 2026-10-11 / MIT | shadcn-style registry of Remotion components (100–200+ items). See the item list below the table. | `npx shadcn@latest add @remocn/<name>` copies the source into the project, which Claude can then edit. It also ships a Claude Code and Codex plugin. |
| 4 | [reactvideoeditor/remotion-templates](https://github.com/reactvideoeditor/remotion-templates) | 266 / 2026-04-21 / MIT per README (no licence file detected) | 81 single-file Remotion components. See the item list below the table. | Copy individual `.tsx` files. Only 5 commits, so it's a static grab-bag. |
| 5 | [remotion-dev/template-tiktok](https://github.com/remotion-dev/template-tiktok) | 290 / 2026-10-16 / — | Official word-by-word animated captions, with whisper.cpp transcription via `node sub.mjs`. | Reference for `createTikTokStyleCaptions()`. Set `combineTokensWithinMilliseconds` low for word-by-word. Restyle it for 16:9. |
| 6 | Official Remotion templates ([remotion.dev/templates](https://www.remotion.dev/templates)) | — | 20 free and 3 paid. Free: Prompt to Video, Audiogram, Code Hike, Stargazer, 3D and Overlay. Paid: **Watercolor Map**, Editor Starter and `<Timeline/>`. | Scaffold with `npx create-video@latest`. |

**HyperFrames catalog items that match this style**
- **Social proof:** `instagram-follow`, `x-follow-card`, `tiktok-follow`, `x-post`, `reddit-post`, `yt-comment-card` and `social-proof-card`
- **News and callouts:** `news-ticker`, `editorial-flash-overlay`, `headline-slam`, `marker-highlight`, `inline-highlight` and `mk-callout-highlight`
- **Counters:** `count-up`, `number-wheel`, `number-pop-in`, `slot-machine-roll`, `apple-money-count` and `mk-progress-stat`
- **Network and nodes:** `constellation-hub`, `avatar-cloud` and `flowchart`
- **Paper and cut-out:** `paper-collage-reveal` and `torn-paper-rip`
- **Kinetic type:** `kinetic-center-build`, `kinetic-type-swap`, `per-word-rise`, `typewriter`, `scramble-reveal`, `type-match-cut`, plus the `examples/kinetic-type` example
- **Captions (about 17 styles):** `caption-pill-karaoke`, `caption-kinetic-slam`, `caption-highlight`, `caption-editorial-emphasis` and more
- **Lower thirds:** 11 `lt-*` variants plus `yt-lower-third`
- **Maps:** `world-map`, `us-map*`, `spain-map` and `nyc-paris-flight` (a flight path)
- **Charts:** `data-chart`, `bar-chart-race`, `chart-story`, `animated-bar-chart`, `decline-chart` and `heatmap`, plus the `examples/nyt-graph` example
- **Texture and glitch:** `grain-overlay`, `grain-field`, `glitch`, `rgb-glitch-text`, `chromatic-aberration-wipe`, `light-leak`, `vignette` and `camcorder-hud`
- **Camera moves:** `cinematic-zoom`, `push-in`, `parallax-zoom`, `whip-pan` and `camera-shake`
- **Screen recordings:** `cursor-zoom-follow`, `ui-focus-zoom`, `browser-device-stage` and `filmed-screen`
- **Transitions:** 13 families

**Remotion Elements**
- **Captions:** Popping Word and Word Highlight
- **Charts:** bar, line and pie charts, plus **Number Counter**
- **Maps:** **A-to-B Map Flyover**, Spinning Globe and Watercolor Map
- **Storytelling:** **News Article Highlight**, **Polaroid Pictures**, On-Screen Messages and Speed Lines
- **Effects:** Peel, Tear apart, Shine and Wiggling Callout
- **Backgrounds:** Paper Texture and Notebook Paper
- **Overlays:** Name and Location lower thirds
- **Text effects:** Circle Marker, Strike Through and Text Marker

**Remocn**
- **Kinetic type:** Kinetic Center Build, Kinetic Warp, Word Stream, Rush Type and Per Character Rise
- **Counters:** Rolling Number, Number Wheel, Slot Machine Roll and Rolodex Flip
- **Charts:** animated bar and line charts
- **Paper:** Paper Sticker, Polaroid, Paper Wobble and Crumple Toss
- **Glitch and grain:** RGB Glitch Text, Matrix Decode, Glitch Cut and Grain Dissolve
- **Transitions:** 26, including Whip Pan, Zoom Blur and Page Turn
- **Compositions:** Ecosystem Constellation (a network graphic)
- **Not included:** maps, lower thirds or social cards

**remotion-templates**
- **Cinematic:** Ken Burns, Film Burn, Camera Shake and Whip Pan
- **Text and branding:** Glitch Text and Lower Third
- **Data:** Stat Counter and several charts

### 2b. Specific effects

| Effect | Best option(s) | Notes |
|---|---|---|
| **Map: country highlight or flight path** | Remotion `remotion-maps` skill (MapLibre needs no key; Mapbox and MapTiler need keys) with [nvkelso/natural-earth-vector](https://github.com/nvkelso/natural-earth-vector) (2.3k, public domain). HyperFrames `world-map` and `nyc-paris-flight` blocks. Remotion Elements A-to-B Map Flyover. | **For India, use Natural Earth's India point-of-view file `ne_10m_admin_0_countries_ind.geojson`** (confirmed present in the repo). India legally restricts how its borders may be shown, and the default NE layer shows the de-facto Kashmir line. MapLibre GL JS is [maplibre/maplibre-gl-js](https://github.com/maplibre/maplibre-gl-js) (11.9k). |
| **Ken Burns / 2.5D parallax on archival stills** | Simple: Remotion `interpolate()` scale and translate, `ken-burns.tsx`, or HyperFrames `push-in` / `parallax-zoom`. Premium: [BrokenSource/DepthFlow](https://github.com/BrokenSource/DepthFlow) (1.6k, 2026-10-21, AGPL-3.0), a depth-estimated 3D parallax video from a single image with a Python API/CLI. | [sniklaus/3d-ken-burns](https://github.com/sniklaus/3d-ken-burns) (1.6k, custom licence, research code) is older. DepthFlow is the maintained choice. AGPL covers the software, not your rendered output. |
| **VHS / film grain** | [ntsc-rs/ntsc-rs](https://github.com/ntsc-rs/ntsc-rs) (2.7k, 2026-10-15) | Has a real CLI: `ntsc-rs-cli -i in.mp4 -o out.mp4 -p preset.json`. Also ships as a Premiere/AE/OFX plugin. |
| | HyperFrames `grain-overlay`, Remocn Grain Gradient, or ffmpeg `noise=alls=12:allf=t+u` | For subtle grain. |
| **Glitch transitions** | [gl-transitions/gl-transitions](https://github.com/gl-transitions/gl-transitions) (2.2k, 2026-10-19, per-shader licences) | GLSL library. |
| | `@hyperframes/shader-transitions`, Remocn Glitch Cut, or a Remotion custom `TransitionPresentation` | — |
| | [TotallyNotChase/glitch-this](https://github.com/TotallyNotChase/glitch-this) | Stills/GIF only. Stale (2024). |
| **Screen-recording zooms** | HyperFrames `cursor-zoom-follow` / `ui-focus-zoom`, or keyframed Remotion scale | — |
| | [CapSoftware/Cap](https://github.com/CapSoftware/Cap) (23.5k) | For capturing recordings. |
| | [siddharthvaddem/openscreen](https://github.com/siddharthvaddem/openscreen) (39.9k) | **Archived.** |
| **Photo cut-out / "paper" look** | Cut out with rembg/BiRefNet (§4), then animate with Remocn Paper Sticker / Polaroid, HyperFrames `paper-collage-reveal` / `torn-paper-rip`, or Remotion Elements Peel / Tear apart / Paper Texture. Add a drop shadow and a white stroke via CSS `filter: drop-shadow`. | [pyang5166/gbro-collage-broll](https://github.com/pyang5166/gbro-collage-broll) (1.5k, MIT) is an AI-generated halftone paper-collage B-roll skill. It needs Gemini video generation and outputs 9:16 at 720p, so use it as style inspiration only. |
| **Newspaper / screenshot callouts** | Capture the real page with [simonw/shot-scraper](https://github.com/simonw/shot-scraper) (2.6k, Apache-2.0), e.g. `shot-scraper URL --selector "article h1" --width 1920 --retina`, then animate with Remotion Elements News Article Highlight or HyperFrames `editorial-flash-overlay` / `marker-highlight`. | — |
| **Follower counters / social cards** | HyperFrames `instagram-follow`, `x-follow-card`, `x-post` and `count-up`; Remocn Rolling Number; Remotion Elements Number Counter | — |
| **Charts** | Remotion Elements charts, Remocn charts, HyperFrames `data-chart` / `bar-chart-race` / `nyt-graph`, or Manim | — |
| **Word-by-word captions** | `@remotion/captions` (`createTikTokStyleCaptions`), Remotion Elements caption styles, or HyperFrames `caption-*` with the `embedded-captions` skill | — |

---

## 3. AI-agent video editing pipelines, MCP servers and "AI editors"

### 3a. Genuinely useful (ranked for this use case)

| # | Repo | Stars | Last push | Licence | What it actually does | Verdict and how to use it |
|---|---|---|---|---|---|---|
| 1 | [calesthio/OpenMontage](https://github.com/calesthio/OpenMontage) | 70.4k | 2026-10-16 | AGPL-3.0 | Agentic production system driven *by* Claude Code: CLAUDE.md, YAML `pipeline_defs/` and 700+ skill files. It has 13 pipelines. `documentary-montage.yaml` runs idea → scene plan → assets → edit → compose. The assets stage builds a **CLIP-searchable corpus** from Archive.org (Prelinger), NASA, Wikimedia Commons and Pexels (Pixabay and Unsplash are optional), with provenance and licence recorded per clip. Remotion is the locked renderer, and there are human approval gates. Every API key is optional. | **The closest existing match to the job.** It's heavy and opinionated, so mine it rather than adopt it wholesale. The parts worth borrowing are the corpus-builder/CLIP-search approach, the manifest-with-licence pattern and the approval gates. AGPL is fine for local use. Windows PowerShell setup is documented. |
| 2 | [browser-use/video-use](https://github.com/browser-use/video-use) | 29.4k | 2026-10-08 | MIT | A skill that turns Claude Code or Codex into an editor. The LLM reads a packed transcript, and a `timeline_view` tool renders filmstrip, waveform and word PNGs for ambiguous spots. It cuts on speech and silence boundaries, applies 30 ms audio fades, auto-grades, burns in 2-word captions and self-checks each cut, re-rendering up to 3 times. Overlays come from HyperFrames, Remotion, Manim or PIL sub-agents. It uses **ElevenLabs Scribe** for transcription (API key) and has macOS-style install docs. | Built for raw talking-head footage, not VO-plus-stock, so it's a partial fit. Its **self-verification loop** (filmstrip PNGs plus a cut-boundary check) is the pattern to copy. |
| 3 | [digitalsamba/claude-code-video-toolkit](https://github.com/digitalsamba/claude-code-video-toolkit) | 2.3k | 2026-10-19 | MIT | Claude Code skills (remotion, ffmpeg, elevenlabs, playwright-recording, moviepy and others), commands (`/video`, `/scene-review`, `/generate-voiceover`, `/design`, `/thumbnail`) and Remotion templates. It has brand profiles and a **transitions library** (glitch, RGB split, zoom blur), and tracks projects in `project.json`. | Good practical reference for the Claude Code project structure. Its AI generation features need Modal/RunPod or ElevenLabs. |
| 4 | [louisedesadeleer/b-roll-finder](https://github.com/louisedesadeleer/b-roll-finder) (Tella) | 132 | 2026-06-11 | MIT | Transcribes with word timestamps and routes each beat to *receipts / entity / concept / meme*. It finds clips on trusted YouTube channels via yt-dlp and **screenshots tweets and headlines with headless Chrome**. It builds a scored contact sheet, places clips 0.2–0.5 s after the word with ffmpeg, and keeps a b-roll manifest. No API keys. | Very close to metromedia's "receipts" style of callouts. It's Mac-first (mlx-whisper) with a CPU fallback. **Rights checks are on you**, since YouTube clips aren't licensed. Siblings: [add-zooms](https://github.com/louisedesadeleer/add-zooms) (punch-zooms plus Ken Burns via ffmpeg) and [clipify](https://github.com/louisedesadeleer/clipify) (603). |
| 5 | [samuelgursky/davinci-resolve-mcp](https://github.com/samuelgursky/davinci-resolve-mcp) | 3.7k | 2026-10-19 | MIT | 37 compound tools (390 granular) covering timeline, media pool, markers, Fusion Text+, color, Fairlight and the render queue. Setup is `npx davinci-resolve-mcp setup`, which configures Claude Code. External scripting needs **Resolve Studio**. A free-edition in-app bridge exists, but the author calls it best-effort and it's only confirmed on 21.0.x. Windows works, based on user reports. | Use it if you want a human-finishable Resolve timeline instead of a code-rendered MP4. Very actively maintained. |
| 6 | [leancoderkavy/premiere-pro-mcp](https://github.com/leancoderkavy/premiere-pro-mcp) | 418 | 2026-10-20 | MIT | 280 tools over a CEP bridge (Premiere 2020–2026, Windows and macOS) plus an optional UXP bridge. Covers insert/overwrite, trims, Lumetri, captions from SRT, AME export and FCP XML. Install as a Claude Code plugin: `/plugin marketplace add leancoderkavy/premiere-pro-mcp`. Known gaps: no clip speed, and some QE edits are ignored on 26.x. | An option if the user finishes in Premiere, which is also where Artlist's official plugin lives. |
| 7 | [WyattBlue/auto-editor](https://github.com/WyattBlue/auto-editor) | 5.6k | 2026-10-21 | Unlicense | CLI that cuts silence and dead space. Exports MP4 or Premiere/Resolve/FCP XML. | Tighten a self-recorded voiceover before alignment. |
| 8 | [Dakkshin/after-effects-mcp](https://github.com/Dakkshin/after-effects-mcp) | 770 | 2026-04-01 | MIT | ExtendScript panel that polls for commands. Covers comps, text and shape layers, keyframes, expressions and masks. No render queue or aerender. AE 2022+. | Only if an AE template must be driven. Polling makes it slow and fragile. |
| 9 | [sun-guannan/VectCutAPI](https://github.com/sun-guannan/VectCutAPI) and [GuanYixuan/pyJianYingDraft](https://github.com/GuanYixuan/pyJianYingDraft) (CapCut port: `GuanYixuan/pyCapCut`) | 2.3k / 4.6k | 2026-10-16 / 2026-10-14 | Apache-2.0 | Generate CapCut/JianYing **draft folders** (video, text, keyframes, effects, SRT) over HTTP/MCP or Python. | Only if the user wants to finish in CapCut. Draft-format compatibility with the newest CapCut desktop builds isn't documented, so test first. |
| 10 | [erduo1998-cell/erduo-broll-loop-engineering](https://github.com/erduo1998-cell/erduo-broll-loop-engineering) | 222 | 2026-10-10 | MIT | SRT-driven B-roll skill that routes each beat to HyperFrames or Remotion, using the Shotcraft shot cards. | Small, Chinese-first. Interesting routing idea. |
| — | [KyaniteLabs/kinocut](https://github.com/KyaniteLabs/kinocut) (formerly mcp-video) | 215 | 2026-10-21 | Apache-2.0 | A guard-railed ffmpeg/HyperFrames MCP. | **Unnecessary in Claude Code**, which can call ffmpeg directly. The same goes for `misbahsy/video-audio-mcp` (stale) and `kevinwatt/ffmpeg-mcp-lite`. |

### 3b. Situational or not a fit

| Repo | Stars | Last push | Licence | Reason |
|---|---|---|---|---|
| [FireRedTeam/FireRed-OpenStoryline](https://github.com/FireRedTeam/FireRed-OpenStoryline) | 3.5k | 2026-07-31 | Apache-2.0 | A standalone agent with its own LLM config (LangChain, MoviePy, MCP server). Short-form-leaning, with voiceover-driven editing still a TODO and only manual Windows setup. |
| [palmier-io/palmier-pro](https://github.com/palmier-io/palmier-pro) | 14.6k | 2026-10-05 | GPL-3.0 | A good agent-operable timeline editor with MCP, but **macOS 26 and Apple Silicon only**. |
| [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) (formerly blender-mcp) | 31.8k | 2026-10-20 | MIT | Focused on 3D scenes, not the VSE. Useful only for a 3D logo or hero shot. |
| [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | 12.7k | 2026-10-17 | Apache-2.0 | A Remotion skill for product-promo films with 124–152 "shot recipe" cards (kinetic type, data motion, camera). It doesn't handle stock footage. **Borrow its typography and data shots.** |
| [hypit-ai/hypit](https://github.com/hypit-ai/hypit) | 24.4k | 2026-10-19 | Custom "Apache 2.0 with conditions" | Clones viral videos (WhisperX alignment, Chromium render), including face and host swaps of real people. **Likeness and copyright red flags.** Avoid for publishing. |
| [video-db/Director](https://github.com/video-db/Director) | 1.6k | 2026-01-23 | MIT | Needs the VideoDB cloud. |
| [HKUDS/VideoAgent](https://github.com/HKUDS/VideoAgent) | 2.0k | — | MIT | Research, generative. |
| [HKUDS/ViMax](https://github.com/HKUDS/ViMax) | 12.7k | — | MIT | Research, generative. |
| [poseljacob/agentic-video-editor](https://github.com/poseljacob/agentic-video-editor) | 500 | — | MIT | Gemini-driven ad editor. |
| [DojoCodingLabs/remotion-superpowers](https://github.com/DojoCodingLabs/remotion-superpowers) | 137 | — | MIT | Small Remotion "studio" plugins. Skim them for ideas. |
| [haidrrrry/claude-remotion-skill](https://github.com/haidrrrry/claude-remotion-skill) | 558 | — | MIT | Same as above. |
| [Hainrixz/editor-pro-max](https://github.com/Hainrixz/editor-pro-max) | 274 | — | — | Same as above. |

### 3c. Script-to-video "faceless channel" generators (mostly slop)

All of these do the same thing: an LLM writes a script, TTS reads it, they keyword-search Pexels/Pixabay, burn in captions and concatenate. The output is generic 9:16 stock montage, with no editorial beat-matching, archival research or motion design. **Not useful for this quality bar**, except as small code samples for the Pexels/Pixabay search-and-download loop.

| Repo | Stars | Last push | Notes |
|---|---|---|---|
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | 133.5k | 2026-10-20 | MIT. The best-engineered of the group: Pexels and Pixabay, multiple LLMs and a 16:9 option. |
| [FujiwaraChoki/MoneyPrinter](https://github.com/FujiwaraChoki/MoneyPrinter) | 14.1k | 2026-03-26 | MoviePy-based. |
| [RayVentura/ShortGPT](https://github.com/RayVentura/ShortGPT) | 8.1k | **2025-02-10 (stale)** | — |
| [gyoridavid/short-video-maker](https://github.com/gyoridavid/short-video-maker) | 1.4k | **2025-06-21 (stale)** | MCP plus Remotion plus Kokoro plus Pexels. English-only. A public path-traversal CVE affects ≤1.3.4. |

---

## 4. Helpers

Ranked within each sub-group. Anything torch-based should go in a Python 3.11/3.12 venv.

### Word timestamps for caption sync

| # | Repo | Stars / push / licence | Use |
|---|---|---|---|
| 1 | [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) | 26.0k / 2026-10-16 / MIT | `model.transcribe(..., word_timestamps=True)` on CUDA. large-v3 runs at float16 on the 8 GB 4060. The fastest and simplest option. |
| 2 | [m-bain/whisperX](https://github.com/m-bain/whisperX) | 24.7k / 2026-10-18 / BSD-2 | faster-whisper plus wav2vec2 **forced alignment**, which gives tighter word boundaries. Because the script is known, you can align the **script text itself** with `whisperx.align()` and avoid ASR misspellings of names like "Jio", "Meta Quest" or "Lenskart". |
| 3 | [ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp) | 54.5k / 2026-10-19 / MIT | No Python. Remotion's `@remotion/install-whisper-cpp` and `template-tiktok` use it. |
| — | `jianfch/stable-ts` | — | **Archived.** |
| — | `linto-ai/whisper-timestamped` | — | AGPL. |

If the voiceover is TTS, ElevenLabs' `with-timestamps` endpoint returns character alignment directly, so no ASR step is needed. Open TTS options: [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) (27.1k, MIT) and [hexgrad/kokoro](https://github.com/hexgrad/kokoro) (9.5k, Apache-2.0).

### Beat and onset detection (cut on beat)

| # | Repo | Stars / push / licence | Use |
|---|---|---|---|
| 1 | [CPJKU/beat_this](https://github.com/CPJKU/beat_this) | 432 / 2026-05-28 / MIT | ISMIR-2024 state-of-the-art beat and downbeat tracker with a CLI. Downbeats are useful for section changes. |
| 2 | [librosa/librosa](https://github.com/librosa/librosa) | 8.7k / 2026-10-06 / ISC | `onset_detect` and `beat_track`. Lightweight and good enough for snapping cuts to transients. |
| 3 | [CPJKU/madmom](https://github.com/CPJKU/madmom) | 1.7k / 2026-03-20 | Accurate, but the last PyPI release is old, so install from git. Avoid `mir-aidj/all-in-one` (stale 2024). |

### Scene-cut detection (reverse-engineering reference reels)

| # | Repo | Stars / push / licence | Use |
|---|---|---|---|
| 1 | [Breakthrough/PySceneDetect](https://github.com/Breakthrough/PySceneDetect) | 5.3k / 2026-10-21 / BSD-3 | `scenedetect -i ref.mp4 detect-adaptive list-scenes save-images` gives a shot list, shot durations and keyframes. Claude can then view the keyframes to catalogue each shot type (stock, archival, mograph, callout) and measure pacing. Get the reference reels with yt-dlp (Instagram may need `--cookies-from-browser`). That's fine for personal analysis, but don't republish them. |
| 2 | [soCzech/TransNetV2](https://github.com/soCzech/TransNetV2) | 1.1k / 2023 / MIT | Better on dissolves and soft cuts. Stale, but the weights still work. |

### Background removal for cut-outs

| # | Repo | Stars / push / licence | Use |
|---|---|---|---|
| 1 | [danielgatis/rembg](https://github.com/danielgatis/rembg) | 25.1k / 2026-10-10 / MIT | CLI and library. Run `rembg i in.jpg out.png -m birefnet-general` for a BiRefNet-quality cut-out with no extra code. |
| 2 | [ZhengPeng7/BiRefNet](https://github.com/ZhengPeng7/BiRefNet) | 4.3k / 2026-10-17 / MIT | Best edges (hair, logos), run directly. |
| 3 | [plemeri/transparent-background](https://github.com/plemeri/transparent-background) | 1.3k / MIT | InSPyReNet. Handles video too. |
| 4 | [facebookresearch/sam2](https://github.com/facebookresearch/sam2) | 20.0k / Apache-2.0 | Click- or box-prompted masks that track through **video**. Use it for cutting a founder out of archival footage. |

### Upscaling low-res archival

| # | Repo | Stars / push / licence | Use |
|---|---|---|---|
| 1 | [xinntao/Real-ESRGAN-ncnn-vulkan](https://github.com/xinntao/Real-ESRGAN-ncnn-vulkan) | 2.3k | Portable Windows exe (Vulkan, no Python). Stale since 2024 but works. The PyTorch [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) (37.2k) is also stale. |
| 2 | [k4yt3x/video2x](https://github.com/k4yt3x/video2x) | 22.3k / 2026-03 / AGPL-3.0 | Video upscaling plus RIFE frame interpolation, with a Windows build. Use it for 480p archival clips or 24/30→25 fps conversions. |
| 3 | [upscayl/upscayl](https://github.com/upscayl/upscayl) | 50.8k / AGPL-3.0 | GUI for stills, with a bundled ncnn backend. |

[chaiNNer](https://github.com/chaiNNer-org/chaiNNer) (6.1k) is a node GUI, so it's less agent-friendly.

### Font identification

- No reliable open-source tool exists for Latin fonts.
- [JeffersonQin/YuzuMarker.FontDetection](https://github.com/JeffersonQin/YuzuMarker.FontDetection) (572, MIT) is CJK-only, and the DeepFont re-implementations are toy-grade.
- **Practical route:** extract frames with ffmpeg, have Claude describe the letterforms (condensed grotesk, weight, tracking), confirm with WhatTheFont or the Font Squirrel Matcherator (web, manual), and pick a Google Fonts lookalike for `@remotion/google-fonts`.

### Other useful helpers

- [simonw/shot-scraper](https://github.com/simonw/shot-scraper) captures headlines and tweets for callouts.
- [nomadkaraoke/python-audio-separator](https://github.com/nomadkaraoke/python-audio-separator) (1.4k, MIT) strips music from archival interview audio. It replaces the archived demucs.
- ffmpeg `loudnorm` (to −14 LUFS) and `sidechaincompress` handle VO ducking.

---

## 5. Stock and archival footage an agent can automate

| Source | Programmatic access | Terms that matter for automation | Recommendation |
|---|---|---|---|
| **Pexels** | Free REST API with a key: `/videos/search?orientation=landscape&size=large` returns several renditions, up to 4K. The official [pexels/pexels-javascript](https://github.com/pexels/pexels-javascript) (178, stale 2024) isn't needed; plain `fetch` is enough. | Default limit is 200 requests/hour and 20k/month, raised free on request. Attribution is recommended, not required. Working around the rate limit can get your key revoked. | **Primary free stock source.** Write a small script or skill that searches and filters on width ≥ 1920, duration and fps, then downloads into `assets/stock/` with a JSON sidecar (id, author, URL, licence). |
| **Pixabay** | Free REST API (`/api/videos/`). | 100 requests/60 s. Cache responses for 24 h. Download rather than hotlink. No systematic mass downloads. | Secondary source. |
| **Coverr** | Free API (api.coverr.co) with a key. | Demo tier is 50 requests/hour; Production is 2,000/hour after approval. | Small, high-quality lifestyle and tech library. |
| **Mixkit** | **No API.** | Two licences per clip: free commercial vs restricted non-commercial. | Download manually only. |
| **Videvo** | No documented public API. It's now part of Freepik. | Licences vary per clip (royalty-free / attribution / CC BY 3.0). | Avoid for automation. |
| **Wikimedia Commons** | MediaWiki API, no key (send a descriptive User-Agent). Search namespace 6 and get `imageinfo&iiprop=url|extmetadata` for licence and author. [wikimedia/pywikibot](https://github.com/wikimedia/pywikibot) (778, MIT) is optional. | Licence per file: public domain, CC BY or CC BY-SA. Attribution is required for CC licences. | Great for founder portraits, logos and historic photos. Log attributions automatically. |
| **Internet Archive** | [jjjake/internetarchive](https://github.com/jjjake/internetarchive) (1.9k, AGPL-3.0, active), e.g. `ia search 'collection:prelinger AND ...'` then `ia download`. | Licence field per item. Most of Prelinger is public domain. | Retro and industrial archival B-roll. |
| **NASA Image & Video Library** | images-api.nasa.gov, no key. | Mostly public domain. | Space and tech B-roll. |
| **Openverse** ([WordPress/openverse](https://github.com/WordPress/openverse)) | API for CC images and audio. | No video. | SFX and images. |
| **YouTube / news clips** via [yt-dlp](https://github.com/yt-dlp/yt-dlp) (199.8k) | Already installed. | **Not licensed.** Use only clips you have rights to, official press kits, or a defensible fair-use/fair-dealing basis (short, transformative, commented). | Founder-interview "receipts" are the riskiest part of this style. Flag them to the user for each clip. |
| **Editorial (Getty, Reuters, AP)** | Paid APIs. | Expensive. | The professional route for real news photos, if budget allows. |

### Artlist (the user's paid subscription)

**What exists**
- **Artlist Enterprise API** ([developer.artlist.io](https://developer.artlist.io/welcome)): its docs cover the **music catalog only** (browse, stream, search and download songs). Access goes through sales or an account manager.
- **A docs MCP** (`https://developer.artlist.io/_mcp/server`): it has one tool, `searchDocs`, and only searches the API docs.
- **Artlist AI MCP** (`https://mcp.artlist.io/mcp`): a custom connector documented for Claude desktop and web (a later help article also lists ChatGPT and VS Code). It **generates** AI images, video and voiceover using Artlist AI credits. Per the help centre and third-party write-ups, it does **not** search or download the stock footage or music catalog. I couldn't fetch the help article directly (HTTP 403), so this comes from search summaries.
- **Not found:** any footage API, any official CLI, or any sanctioned bulk-download route for subscription users.

**Licence (Pro licence PDF, April 2026 revision)**
- **Automated downloading is forbidden.** The fair-use clause allows up to 40 songs, 100 SFX, 40 templates and 100 clips per day. It defines downloading "by any automatic means, such as software, bots, etc." as not reasonable, and so prohibited.
- **Allowed uses:** Instagram, YouTube and the other platforms, commercials, and client work. The client is covered, but only the subscriber may download the assets.
- **Standalone use:** assets may not be redistributed as standalone files.
- **AI use:** assets may be used *as inputs to AI services*, but not to train or fine-tune models, and not in services that claim rights over the output or share outputs publicly.
- **After cancellation:** projects published during the subscription stay licensed forever, but new projects aren't covered.
- **Business licence:** required for companies with more than 50 employees (or that are part of such a group) and for teams needing more than 7 seats.

**Practical, compliant route**
1. Claude writes a shot list with Artlist search terms or URLs.
2. The user downloads the clips by hand (or with Artlist's own Premiere plugin or Hub tools) into a watched folder such as `assets/artlist/`.
3. Claude then indexes that folder automatically (ffprobe, PySceneDetect keyframes, optional CLIP embeddings) and edits from it.

Don't script browser automation against artlist.io.

### Stock-search MCP servers

All are tiny and low-signal:

| Repo | Stars | Notes |
|---|---|---|
| [developer-ishan/mcp-pexels](https://github.com/developer-ishan/mcp-pexels) | 2 | Video search. |
| [garylab/pexels-mcp-server](https://github.com/garylab/pexels-mcp-server) | 26 | Video search. Stale 2025-11. |
| [zym9863/pixabay-mcp](https://github.com/zym9863/pixabay-mcp) | 10 | Pixabay video search. |
| [joelio/stocky](https://github.com/joelio/stocky) | 28 | Images only. |

**Recommendation:** skip MCP and write a custom `stock-search` skill (one Python or Node script) that calls Pexels, Pixabay, Coverr, Commons, IA and NASA directly. It should filter for 16:9, ≥ 1080p and 25/50-friendly frame rates, and write licence sidecars. That gives more control than any of these servers.

---

## 6. Claude Code skills and skill collections for video and motion

| # | Skill / collection | Stars / push | What it gives Claude |
|---|---|---|---|
| 1 | [remotion-dev/skills](https://github.com/remotion-dev/skills) and the [claude-code-plugin](https://github.com/remotion-dev/claude-code-plugin) | 5.5k / 2026-10-19 | Official. Covers everything Remotion, including **maps** and **captions** (see §1). Must-have. |
| 2 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) skills (21) | 68.6k / 2026-10-21 | The `/hyperframes` router, plus `faceless-explainer`, `motion-graphics`, `embedded-captions`, `music-to-video`, `slideshow`, `general-video`, `remotion-to-hyperframes`, `hyperframes-registry`, `media-use` and `figma`. **Caveats:** `faceless-explainer` deliberately uses **no stock or archival footage**; everything is generated typography and graphics. `media-use` leans on HeyGen services (BGM, TTS, asset search), with Kokoro and Openverse as free fallbacks. |
| 3 | [browser-use/video-use](https://github.com/browser-use/video-use) | 29.4k | Transcript-driven cutting with a self-verification loop (§3). |
| 4 | [calesthio/OpenMontage](https://github.com/calesthio/OpenMontage) | 70.4k | Pipeline director skills, with documentary-montage the most relevant (§3). |
| 5 | [digitalsamba/claude-code-video-toolkit](https://github.com/digitalsamba/claude-code-video-toolkit) | 2.3k | Commands, skills, templates and transitions (§3). |
| 6 | Tella skills: [b-roll-finder](https://github.com/louisedesadeleer/b-roll-finder), [add-zooms](https://github.com/louisedesadeleer/add-zooms) and [clipify](https://github.com/louisedesadeleer/clipify) | 132 / 12 / 603 | Receipts-style B-roll, punch-zooms and Ken Burns, and clipping. |
| 7 | [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | 12.7k | Remotion shot-recipe cards. Borrow the typography and data shots. |
| 8 | [dylantarre/animation-principles](https://github.com/dylantarre/animation-principles) | 115 / 2025-12 | Disney's 12 principles as skills, adding motion "taste". Small but harmless. |

**Aggregators to search, not install wholesale**

| Collection | Stars | Last push |
|---|---|---|
| [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) | 36.1k | 2026-10-20 |
| [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | 77.6k | 2026-09-18 |
| [travisvn/awesome-claude-skills](https://github.com/travisvn/awesome-claude-skills) | 15.5k | 2026-04 (slowing) |
| [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | 56.1k | — |
| [davila7/claude-code-templates](https://github.com/davila7/claude-code-templates) | 32.8k | — (includes a remotion skill) |

- [vercel-labs/skills](https://github.com/vercel-labs/skills) (35.9k) is the `npx skills` installer CLI.
- Web directories: skillsmp.com, skills.cat, claudskills.com and skillselion.com. Many entries there are forks or copies of the official Remotion skill, so install from the upstream repo.
- [anthropics/skills](https://github.com/anthropics/skills) (182.5k) has **no video skill**.

---

## 7. Style element → tool map (@metromedia.house look)

| Element | First choice | Alternatives |
|---|---|---|
| Big bold kinetic titles | Remocn Kinetic Center Build, Rush Type and Word Stream (Remotion) | HyperFrames `headline-slam` and `kinetic-type-swap`; Remotion `fitText` |
| Word-by-word VO captions | `@remotion/captions` with WhisperX-aligned script words | HyperFrames `caption-kinetic-slam` / `caption-highlight` |
| Follower / number counters | Remocn Rolling Number / Number Wheel; Remotion Elements Number Counter | HyperFrames `count-up`, `instagram-follow` and `x-follow-card` |
| X/IG post cards | HyperFrames `x-post` / `instagram-follow` (render as alpha overlay) | Hand-built React card, Claude-written |
| Network-node graphics | Manim CE graph (transparent MOV) | HyperFrames `constellation-hub`; Remocn Ecosystem Constellation; d3-force in Remotion |
| Photo cut-outs | rembg `birefnet-general` → PNG, then Remocn Paper Sticker / Polaroid | HyperFrames `paper-collage-reveal`; DepthFlow for 2.5D |
| Newspaper / screenshot callouts | shot-scraper capture, then Remotion Elements News Article Highlight / text marker | HyperFrames `editorial-flash-overlay`, `marker-highlight` |
| India map highlight | Remotion maps skill (MapLibre) with Natural Earth `..._ind.geojson` | HyperFrames `world-map`; Remotion Elements A-to-B Map Flyover |
| Charts (market size, adoption) | Remotion Elements / Remocn charts | HyperFrames `data-chart`, `nyt-graph`; Manim |
| Grain / texture / glitch | ffmpeg noise plus Remocn Grain Gradient; gl-transitions glitch | ntsc-rs CLI for VHS flashbacks; HyperFrames `grain-overlay` |
| Ken Burns on archival | Remotion interpolate (scale 1.0→1.08, slight pan) | DepthFlow parallax for hero stills |
| Stock and archival B-roll | Artlist (manual download) plus a Pexels/Pixabay/Coverr/Commons/IA/NASA script | OpenMontage-style CLIP corpus search |

---

## Recommended stack

**The one combination:** Claude Code with **Remotion as the single compositor**, using the official `remotion-dev/skills` plugin plus Remocn and Remotion Elements components. Add **Manim CE** for diagram inserts. Use **ffmpeg** for conform and finishing. Run **WhisperX** forced alignment for word timings. Source footage from **Artlist (manual) plus a custom stock-API skill** for Pexels/Pixabay/Coverr/Commons/Internet Archive/NASA. Add **rembg/BiRefNet** for cut-outs, **shot-scraper** for callouts and **PySceneDetect** for reference analysis and QA. Pull **HyperFrames catalog blocks** in only as pre-rendered alpha overlays when a block matches exactly (X post, IG follow card, news ticker).

**Pipeline (all Claude-drivable on this Windows machine)**
1. **Reference study.** Fetch a few metromedia reels with yt-dlp for private analysis. Run PySceneDetect and keyframe contact sheets on them. Claude logs shot types, average shot length, title styles and a font lookalike, and writes a `style.md`.
2. **Script and VO.** Record or generate the VO, then tighten it with auto-editor. Align the *known script* with WhisperX (CUDA on the 4060) to get `words.json`. Optionally run beat_this or librosa on the music bed to get `beats.json`.
3. **Edit decision list.** Claude writes `edl.json`: each beat gets an in/out snapped to words or beats, a shot type, an asset query and an overlay spec.
4. **Assets.**
   - The stock-API skill downloads with licence sidecars.
   - Claude gives the user an Artlist shot list to download by hand into `assets/artlist/`.
   - Claude pulls archival material from Commons, IA and NASA.
   - shot-scraper captures headlines.
   - rembg/BiRefNet makes cut-outs.
   - Real-ESRGAN-ncnn or video2x upscales low-res archival.
   - ffmpeg conforms everything to **1920×1080, 25 fps CFR**, yuv420p H.264 (or ProRes proxies), with loudness normalised.
5. **Compose.**
   - Claude builds a Remotion project at `fps={25}`, 1920×1080, from `edl.json`, with `<OffthreadVideo>` clips, `@remotion/transitions` and captions.
   - Remocn, Elements and Claude-written components handle kinetic type, counters, cut-outs and news highlights.
   - The `remotion-maps` skill handles India maps, using the NE India-POV GeoJSON.
   - Manim renders network and diagram inserts as transparent MOVs.
   - Optionally, HyperFrames blocks are rendered as transparent overlays.
6. **Self-review loop**, borrowed from video-use and OpenMontage. Render stills or low-res previews, make contact sheets every N frames, and have Claude inspect them. Check cut points against `words.json`, and validate the final file with ffprobe and PySceneDetect. Allow at most 3 fix passes.
7. **Finish.** `npx remotion render`, then an ffmpeg grain/LUT pass and a `loudnorm` mix. Optionally hand off to Resolve (davinci-resolve-mcp) or Premiere (premiere-pro-mcp) for human polish.

**Why this combination**
- **Remotion is the most mature and agent-ready engine.** It has deterministic frame rendering, robust handling of many video clips, first-class captions and maps skills from the vendor, and an official Claude Code plugin. It works on Windows, and it's what the user's existing `humbl-voice-videos` skill already uses, so components and know-how carry over.
- **One compositor keeps timing coherent.** Mixing engines per shot multiplies failure modes, so HyperFrames is limited to optional pre-rendered overlays where its catalog saves real work.
- **Watch the licences.** Remotion is free for an individual or a company of up to 3 people; otherwise budget $25/seat/month ("Creators"). If that's unacceptable, **HyperFrames (Apache-2.0) is the drop-in alternative engine.** Its catalog is arguably closer to the metromedia look, at the cost of pre-1.0 churn.
- **Use the end-to-end agents as references, not as the pipeline.** OpenMontage, video-use and the faceless generators either target a different format (talking-head or 9:16 slop) or are too heavy and opinionated.
- **Footage is where the legal risk sits.** Artlist downloads must stay manual under its licence. Archival and YouTube "receipts" need a per-clip rights decision by the user.
