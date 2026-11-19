# Motion stack: code-based animation packs for the docu-reel engine

**Date:** 22 Oct 2026.

**Question:** Our hand-coded motion graphics look amateur. Which existing, high-quality, code-based animation packs can Claude compose, restyle and build on inside our Remotion 4.0.537 engine, and exactly how does each one plug in?

**Method:**
- Read-only web research plus read-only clones. Nothing was installed into the engine and no repo scripts were run.
- Stars, licence ids and last-push dates come from the GitHub REST API on 2026-10-22.
- Package versions and licence fields come from `registry.npmjs.org` the same day.
- Components were audited from source, not from READMEs. The clones are kept for later reading:
  - Remocn: `C:\Users\Asus\AppData\Local\Temp\claude\remocn-research\remocn` at commit `fd2d301`.
  - Paper Shaders and the Remotion monorepo: `C:\Users\Asus\AppData\Local\Temp\claude\remotion-pkgs-research\`.
  - The skill packs: `C:\Users\Asus\AppData\Local\Temp\claude\skills-research\`.
- Our engine runs at **25 fps** by default (`Root.tsx`). Every frame count below uses 25 fps unless it says otherwise.

**Engine note:** `src/style/packs.ts` appeared today (`Pack`, `PackContext`, `usePack`, with the packs `metromedia` and `xr`). The architecture in section 4 extends that file. It does not add a second token system.

---

## 0. Corrections to what we thought we knew

| Belief in the brief | What is true on 2026-10-22 | Consequence |
|---|---|---|
| Paper Shaders is PolyForm Shield (free unless you compete with Paper) | **Apache-2.0 since v0.0.77.** Current version 0.0.82 (2026-10-21). The `LICENSE` file and the npm licence field both say Apache-2.0. Versions from v0.0.47 to 0.0.76 were PolyForm Shield 1.0.0 | Commercial use is unrestricted. **Remocn's site pins 0.0.76, which is still PolyForm.** Pin `0.0.82` ourselves |
| GSAP in Remotion means writing our own paused timeline plus `seek()` | There is an official **`@remotion/gsap`** (since 4.0.517; the 4.0.537 package says MIT). It provides `useGsapTimeline()`, which replays from 0 to `frame/fps` on every frame and guards against non-deterministic GSAP features | Use the official hook. A plain `seek()` depends on frame order and breaks under parallel render tabs |
| Remotion's "libraries" page is a long list of third-party libraries | `/elements/libraries` lists exactly **3** third-party Element Libraries: Remocn, Lexington Themes and snapcn. Separately, the first-party **Elements catalogue** has **45** copy-in components, and Studio has "Add to Studio" (`Config.addElementLibrary`, from 4.0.517) | The official catalogue and Remocn are the two big copy-in sources |
| Remocn is "~1.6k stars" | **1,627 stars, MIT, last commit 2026-10-11** (`fd2d301`). About 400 registry items: 248 `remocn`, 46 `remocn-ui`, 5 templates and 101 icons. The repo moved: `kapishdima/remocn` now redirects to `Remocn/remocn` | It is the largest MIT pack. It is authored at **1280×720** with the Geist font, so every piece needs re-scaling and re-fonting (section 4.6) |
| lemo-opuscar has 43 film styles | **59 styles.** The figure 43 came from an out-of-date README | More documentary grammars to borrow (section 5) |
| Motion Canvas or Revideo for vector scenes | Motion Canvas has had no code commit since 2025-02 (dormant). Revideo moved to **midrender/revideo** (MIT, v0.11.0 in 2026-07). It has telemetry on by default | If we need either, use Revideo with `DISABLE_TELEMETRY=true` |
| The GSAP licence page | gsap.com/standard-license currently serves "Forums Temporarily Offline". The licence text below comes from the ScanCode LicenseDB mirror (`gsap-standard-no-charge-2025`). The `gsap` npm package (3.15.0) now includes SplitText, MorphSVG, DrawSVG and ScrambleText | @remotion/gsap's docs say it "does not support GSAP plugins yet". If we use plugins anyway, verify each one ourselves |

Also new at 4.0.537, and all of these resolve on npm:
- `@remotion/effects` (84 effects)
- `@remotion/rough-notation` (MIT)
- `<HtmlInCanvasMotionBlur>`, which is already in our installed `@remotion/motion-blur` 4.0.537
- the WebGL presentations in `@remotion/transitions` (zoomBlur, filmBurn, crossZoom, dissolve and others)
- `@remotion/sfx`
- `@remotion/rounded-text-box`

`@remotion/light-leaks` and `@remotion/starburst` are deprecated. Use the `lightLeak()` and `starburst()` effects in `@remotion/effects` instead.

---

## 1. Ranked shortlist

### Adopt now: the top 8

| # | Pick | Licence | Why | Integration path in our engine | Effort |
|---|---|---|---|---|---|
| 1 | **Remotion first-party FX packages** at 4.0.537:<br>• `@remotion/effects`<br>• `@remotion/rough-notation`<br>• `@remotion/transitions` (shader presentations)<br>• `HtmlInCanvasMotionBlur`<br>• `@remotion/paths`, `@remotion/shapes`<br>• `@remotion/layout-utils` | Remotion License, which we need anyway. No new licence cost | They are deterministic by design, maintained, and the same version as our core. They replace hand-rolled CSS filters with real effects:<br>• `lut`, `vignette`, `noise`, `halftone`, `paper`, `tear`, `roughenEdges`, `chromaticAberration`, `lightLeak`, `zoomBlur`, `cornerPin`<br>• rough-notation marks: Highlight, Circle, Underline, Box, StrikeThrough, CrossedOff, Bracket | Finishing and texture:<br>• `fx/Finish.tsx`: `Grain`/`Vignette`/`gradeFilter` become `effects=[noise(), vignette(), lut()]` on `<Img>`/`<Video>` (from `@remotion/media`).<br>• `Annotation.type` ellipse/underline/box/cross map to rough-notation, driven by `progress`.<br>• `fitText` sizes caption words. `evolvePath` draws arrows.<br><br>Seams:<br>• `lightLeak()` as a `transition` overlay. The `@remotion/transitions` WebGL presentations are ported into `TransitionIn`/`Out` through the adapter in section 4.5.<br>• Swap our `SubframeBlur` for `HtmlInCanvasMotionBlur` where it is cheaper. Measure first. | S–M |
| 2 | **Remocn** (`Remocn/remocn`) | **MIT** | About 400 frame-pure components. The source audit (section 2.4) found no `Math.random`, `Date.now` or timers. They use inline styles (no Tailwind) and props for colour and easing. The paper kit is the best match for the Metromedia paper canvases: paper-sticker, scribble-circle, ink-underline, ink-arrow, paper-wobble, polaroid, handwrite, hand-count | Copy from the pinned clone into `src/vendor/remocn/` (not through `shadcn add`). Register each component in `src/fx/registry.ts` with a `fromPack()` adapter. Expose it as `kind:'fx'`, `overlays[].fx`, `annotations[].style:'ink'`, `look.filter` or `transition:'fx:<name>'` (section 4) | M |
| 3 | **Motion tokens** (ease by role, springs, stagger, exit ratio, holds), taken from HyperFrames `motion.md` (Apache-2.0), bang-motion (MIT) and IBM Carbon / Material 3 (Apache-2.0) | Rules and numbers only | "Amateur" is mostly one easing curve on everything, symmetric in/out, bouncy default springs (Remotion's default `spring()` has damping ratio ζ = 0.5) and titles that keep drifting. The fix costs almost nothing and applies to every shot | Extend `Pack.motion` in `src/style/packs.ts` (section 4.3). Every vendored component gets its easing and timing props from the pack | S |
| 4 | **Remotion Elements** (official, 45 items) | Remotion monorepo (Remotion License); no per-element licence is stated | Ready, editable source for:<br>• `map-flyover` (MapLibre + Turf), `spinning-globe`<br>• `news-article-highlight` and the rough-notation text marks<br>• `polaroid-pictures`, `on-screen-messages`<br>• `notebook-paper` / `paper-texture` backgrounds<br>• bar/line/pie charts and `number-counter`<br>• name and location lower-thirds, PiP and split-screen | Copy in through Studio ("Browse Elements"), then move each file into `src/vendor/remotion-elements/` and register it like Remocn | S–M |
| 5 | **Paper Shaders** `@paper-design/shaders-react` 0.0.82 | **Apache-2.0** | Best-in-class grain-gradient, mesh-gradient, dithering, halftone and paper-texture shaders. Deterministic with `speed={0}` plus a `frame` given in shader milliseconds (checked in `shader-mount.ts`) | Wrap each one with a first-draw `delayRender` gate (section 3.4). Register as `background` and `filter` fx. Use `minPixelRatio={1}`. Keep at most ~4 WebGL layers per frame | S |
| 6 | **`@remotion/gsap` + `gsap` 3.15.0**, plus ports of **HyperFrames registry blocks** (Apache-2.0: 210 blocks, 238 components) | Hook: MIT package. gsap: Standard "no charge" licence (Webflow) | The HyperFrames, bang-motion and lemo specs are all written in GSAP vocabulary. With `useGsapTimeline` we can port a HyperFrames block (split-flap board, code diff, handwriting title, vox-annotate, bar-chart race) almost line for line instead of redrawing it | `src/vendor/hyperframes/<block>.tsx` using `useGsapTimeline`, behind a font gate (section 3.3). Keep Apache NOTICE/attribution in the file header | M per block |
| 7 | **Documentary style grammars and briefs:**<br>• lemo-opuscar `styles/{visual-investigation, caption-news, news-package, archive-lighttable, kino-montage, dataviz, halftone-dossier}`<br>• HyperFrames `spec.md` / `review.md`<br>• bang-motion `anti-ppt.md` | MIT / Apache-2.0 / MIT | They turn adjectives into numbers. That is what Claude needs in order to pick and tune components instead of inventing motion | Paraphrase them into `docu-reel/references/` (section 5). Do not copy text verbatim | S |
| 8 | **Data and map kit:** d3-scale/shape/geo (ISC; d3-geo is already installed), MapLibre GL 6.15 (BSD-3) following the official Remotion recipe, and the remotion-dev/skills `remotion-maps` techniques | ISC / BSD-3; Remotion skill text is paraphrase-only | Our `chart` and `map` cards are the weakest graphics. Upgrade them:<br>• Charts built in reading order: axis → reference line → data → one annotation.<br>• Map features drawn on constant per-feature durations: border 2.5 s, fill 1.0 s, label 0.7 s, draw ease `bezier(.645,.045,.355,1)`, a bright draw-head.<br>• A real flyover through MapLibre | Rewrite `Graphics.tsx` `chart`/`map` on d3 with pack tokens. Add `map.mode:'flyover'` via the Elements map-flyover. Use self-hosted OSM tiles (see the licence table) | M |

### Adopt next: pilot when a video needs it

| Pick | Licence | Use when | Path |
|---|---|---|---|
| **snapcn** free tier (`shadcn-labs/snapcn`, 504 stars, pushed 2026-10-22) | MIT for the 48 free items; 60 "Pro" items are paid | Product-demo beats: phone-frame, laptop-frame, search-typing, answer-stream, terminal-simulator, karaoke-captions, text-highlight | Vendor + registry, like Remocn |
| **RemotionUI** (`riaz37/remotion-ui`, 72 stars, pushed 2026-10-14) | MIT | Device frames, maps and 3D primitives. Each component is verified by rendering frames | Vendor + registry |
| **@remotion/lottie** with LottieFiles free (Lottie Simple License), useAnimations (MIT, 300 icons) and Noto Animated Emoji (CC BY 4.0) | see section 7 | Icons, confetti and emoji reactions. Avoid relying on Lottie scribbles: Remocn's are better and on-brand | `overlays[].fx = {name:'lottie', props:{src, palette}}`, using the recolour and `setText` walkers in section 3.5. Set `playbackRate = lottieFps / 25` |
| **@remotion/three** + R3F 9.8 + drei 10.7 + CC BY headset/phone models | MIT (code); CC BY 4.0 / CC BY 3.0 per model | XR videos: a headset or glasses hero turntable, a phone with a live screen | `kind:'fx', fx:{name:'device-3d'}`. Put the screen on as a `CanvasTexture` fed by `@remotion/media` `<Video headless onVideoFrame>`; `useOffthreadVideoTexture` is deprecated. Needs `gl: angle` |
| **CSS device frames:** devices.css (MIT, 2.4k stars) and the snapcn phone/laptop frames | MIT | Every phone or laptop shot that doesn't need real 3D. Trivially deterministic | Wrap a `Media` in a frame, tilted with CSS `perspective` + `rotateY(interpolate(frame))` |
| **three-globe** (MIT, 1.6k stars) inside `ThreeCanvas` | MIT | A 3D globe hero shot with arcs. Everyday maps stay on d3-geo | Set every `*TransitionDuration` and `arcDashAnimateTime` to 0, call `pauseAnimation()`, drive the camera and dash offsets from the frame |
| **Manim CE** (MIT, 41.8k stars, v0.22) | MIT | A real-math beat: a function plot, tangent, equation morph or geometric proof | Run as a sidecar. Render `manim -t --format png-sequence --fps 25 -r 1920,1080`, then convert to VP9 alpha WebM and use as `Media {alpha:true}` in an overlay or footage shot |
| **Revideo** (MIT, 4.1k stars) | MIT (telemetry: `DISABLE_TELEMETRY=true`) | Animated code diffs (`CodeBlock` edits) or LaTeX-heavy scenes | Sidecar render, `format:'webm'` (VP9 yuva420p), then use as `Media {alpha:true}` |
| **remotion-bits** (`av/remotion-bits`, 496 stars, v0.2.1) | MIT according to npm; **no LICENSE file in the repo** | Reference only, until a LICENSE file lands | Read, don't vendor |
| **reactvideoeditor/remotion-templates** (267 stars) | README says MIT; **no LICENSE file** | Reference for 81 chart, counter and progress templates | Read, re-implement on d3 |
| **Remocn MCP** `https://remocn.dev/mcp` and `/llms-components.txt` | n/a | Searching the live catalogue while writing a storyboard | Optional read-only connector. We vendor from the clone, so we don't depend on it |

### Skip

| Item | Reason |
|---|---|
| Lexington Themes / Lexington Motion | Paid ($99 for 1 seat, $299 for 10). Templates rather than primitives. How they are animated is undocumented |
| Motion Canvas | Dormant since 2025-02. Its FFmpeg exporter has no alpha. Revideo covers the same ground |
| COBE globe | Runs its own requestAnimationFrame loop with no documented manual render. d3-geo can reproduce the dotted look deterministically |
| ShaderGradient (`@shadergradient/react`) | No LICENSE file (npm says MIT). Has its own R3F canvas loop. Paper Shaders does more, under Apache-2.0 |
| Grainient (React Bits) | MIT + Commons Clause (not open source), and time comes from rAF deltas |
| Lordicon free tier | Based on Attribution-NoDerivatives 4.0: attribution is required and recolouring may count as a derivative. PRO is fine if we ever pay |
| IconScout free Lottie, Lottieflow | IconScout requires attribution and its licence page returned 403. Lottieflow has no licence text at all |
| python-lottie in engine code | AGPL-3.0-or-later. An offline converter on one machine is fine; never import it |
| Rive state machines | `@remotion/rive` only advances linear animations (no `StateMachineInstance`), and its wasm is fetched from unpkg at render time. Author Rive pieces as timelines only, or skip Rive |
| Diffusion Studio, Twick, Onda, Editly | Respectively: watermark unless you buy a key (MPL-2.0); Sustainable Use License; FSL-1.1; output-only slideshow tool |
| HyperFrames CLI in our pipeline | Telemetry on by default, plus a "send feedback after every render" instruction in its skill. Port blocks; don't run the CLI in the pipeline |
| Remocn `ai/*` and `social/*` clones (ChatGPT, Claude, v0, X, GitHub) and HyperFrames `apple-*`/`x-post`/`yt-*`/`ios26-*` blocks | They copy real products' trade dress. Use our own `UiKit.tsx` cards or restyle them heavily |
| Remocn Studio app | macOS and Linux only |
| claudevideo.org prompts | An index of public X posts. The prompts belong to their creators and no licence is granted. Reference only |
| docusphere/claude-skill-motion-graphics | No LICENSE file, and it is built around Higgsfield AI clips. Ideas only: the beat-sheet CSV and the STYLE/ACTION/AVOID lock |

---

## 2. Remocn in depth

### 2.1 Facts (verified)

| Item | Detail |
|---|---|
| Licence | MIT, "Copyright (c) 2026 Remocn" |
| Activity | 1,627 stars. Last commit 2026-10-11 (`fd2d301`, "shader presets as standalone registry items"). 688 commits. Effectively one author (kapish_dima) |
| Versions | The site targets `remotion` and `@remotion/*` 4.0.530 with React 19.2. Registry items list npm dependencies **without versions** |
| Styling | Inline styles only: 0 `className="…"` uses under `registry/`. Tailwind v4 is used only by the website |
| Fonts | About 55 text and UI components hard-code `fontFamily: "var(--font-geist-sans), …"`. 16 take a `fontFamily` prop. About 24 load a Google Font at render time. `stretch-in`, `outline-trace` and `glyph-anatomy` `fetch()` TTFs from fonts.gstatic.com |
| Props | Colour props on almost every component (`color`, `baseColor`, `markerColor`, `accent`, …). About 75 take easing props. Most have a `speed` multiplier. UI primitives take a shadcn-style `RemocnTheme` (oklch colours, radius) |
| Reference size | 1280×720. Defaults such as `fontSize: 72` are 720p sizes |
| Agent surface | MCP at `https://remocn.dev/mcp` (`search_components`, `get_component`, `plan_video`, `preview_component`). `/llms.txt`, `/llms-full.txt` and `/llms-components.txt` (use-for, avoid-for, length, vibe, deps per component). A Claude Code plugin whose setup script edits `components.json`, `tsconfig` and `remotion.config.ts`: **don't install it** |
| Telemetry | Every `remocn.dev/r/<name>.json` fetch logs the component name and user-agent to OpenPanel. Copying from the clone avoids this |

### 2.2 Install

**Their way**, once per component: `npx shadcn@latest add @remocn/<name>`.
- The URL form `npx shadcn@latest add https://remocn.dev/r/<name>.json` also works.
- Either form needs a hand-written `components.json` (not `shadcn init`), an `@/*` tsconfig path, and an `@/` webpack alias in `remotion.config.ts`.
- **Risk:** unversioned dependencies could pull a newer `remotion` or `@remotion/transitions` and break our exact 4.0.537 pin.

**Our way (recommended):**
1. Copy the files from the pinned clone:
   - `registry/remocn/<name>/` plus its `registryDependencies`: `lib/stop-motion`, `brush`, `scene-motion`, `caption-core`, `canvas-presentation`, `remocn-ui`.
   - Destination: `engine/src/vendor/remocn/<name>/`.
2. Rewrite the `@/components/remocn/...` and `@/lib/...` imports to relative paths.
3. Add a header to each file: `// vendored from Remocn/remocn@fd2d301, MIT`.
4. Add any npm dependency ourselves, pinned: `@remotion/transitions@4.0.537`, `@remotion/captions@4.0.537`, `@paper-design/shaders-react@0.0.82`, `opentype.js` (only if we take stretch-in or outline-trace).

The vendored copies go through the registry in section 4, never imported ad hoc.

### 2.3 Top 30 for documentary and explainer work

**Scoring:** usefulness to *our* Metromedia-style reels, out of 5. "Install" is Remocn's command; we vendor the same files from the clone.

**Det column:**
- **Y** = pure function of the frame.
- **GL** = WebGL; render with `--gl=angle`.
- **HiC** = Chrome's html-in-canvas API (Remotion's bundled Chrome has it; Studio preview needs Chrome 149+ with a flag, otherwise it shows a CSS fallback).
- **SEQ** = the timing stretches to the Sequence length.
- **GFnt** = Google Font fetched at render time.

| # | Component | Category | Score | Det | How we'd use it in our engine | Install |
|---|---|---|---|---|---|---|
| 1 | paper-sticker | paper / ui-block | 5 | Y | Replace the pop in `FloatingItem` for `PaperItem.frame:'sticker'`/`'pin'`: tape slaps on over two stop-motion poses with a hand-placed tilt | `npx shadcn@latest add @remocn/paper-sticker` |
| 2 | scribble-circle | paper / effect | 5 | Y | `Annotation{type:'ellipse', style:'ink'}`: a hand-drawn ring on a receipt figure | `npx shadcn@latest add @remocn/scribble-circle` |
| 3 | ink-underline | paper / type | 5 | Y | `Annotation{type:'underline', style:'ink'}`, and a `WordStyle.mark:'ink'` under a caption word | `npx shadcn@latest add @remocn/ink-underline` |
| 4 | ink-arrow | paper / effect | 5 | Y | `Annotation{type:'arrow', style:'ink'}`: a brush arrow from a callout to the detail | `npx shadcn@latest add @remocn/ink-arrow` |
| 5 | marker-highlight | type | 5 | Y | Upgrade `WordStyle.mark` and the `headline`/`wiki`/`tweet` card highlight: the marker block draws behind the phrase. Map `markerColor` to `pack.mark` | `npx shadcn@latest add @remocn/marker-highlight` |
| 6 | strikethrough-replace | type | 5 | Y SEQ | "$4B valuation → $400M", myth vs fact. A new `Card {type:'fx'}` or `kind:'fx'` shot | `npx shadcn@latest add @remocn/strikethrough-replace` |
| 7 | paper-wobble | paper / effect | 5 | Y | A wrapper on every `paper` and `mosaic` item: per-pose jitter at about 10 poses/s, so canvases feel hand-placed (lemo/vox stop-motion rule) | `npx shadcn@latest add @remocn/paper-wobble` |
| 8 | stage | layout | 5 | Y | Replace `card.type:'screenshot'` `pan` with a perspective plane plus keyframed camera `moves`, for filings, articles and long pages | `npx shadcn@latest add @remocn/stage` |
| 9 | lens-zoom | transition | 5 | Y | New `transition:'fx:lens-zoom'` (28 f at their fps; retime to 25 fps): a cut disguised as a lens punch-in with barrel, zoom blur, chroma and shake | `npx shadcn@latest add @remocn/lens-zoom` |
| 10 | caption-redact | captions | 5 | Y | New `WordStyle.treat:'redact'`: black bars pull away as each word is spoken, for leak and secret beats. Port its draw into `Captions.tsx` and keep our caption engine | `npx shadcn@latest add @remocn/caption-redact` |
| 11 | handwrite | paper / type | 4 | Y GFnt | Margin notes, dates and "?!" on paper canvases. Swap Caveat for a licensed hand font in the pack | `npx shadcn@latest add @remocn/handwrite` |
| 12 | hand-count | paper / data | 4 | Y GFnt | Hand-rewritten count-up with prefix, suffix and decimals on paper, an alternative to `card.type:'stat'` | `npx shadcn@latest add @remocn/hand-count` |
| 13 | polaroid | paper / ui-block | 4 | Y | Founder and archival photos with a hand caption: `PaperItem.frame:'polaroid'` | `npx shadcn@latest add @remocn/polaroid` |
| 14 | page-turn | transition | 4 | Y | Chapter change between paper scenes. Its default 128 f is far too slow for us; retime to about 12–15 f | `npx shadcn@latest add @remocn/page-turn` |
| 15 | glitch-cut | transition | 4 | Y HiC | A stronger version of our `glitch` for scandal beats. It needs both sides of the cut in one canvas, so use the two-sided adapter (section 4.5) | `npx shadcn@latest add @remocn/glitch-cut` |
| 16 | grain-dissolve | transition | 4 | Y GL | A grain-gradient wipe: our `dissolve` with texture, for reflective turns | `npx shadcn@latest add @remocn/grain-dissolve` |
| 17 | word-stream | type | 4 | Y | Title phrases between B-roll, paced to the voiceover: the next word looms as a blurred ghost. Use in `kind:'fx'` slates | `npx shadcn@latest add @remocn/word-stream` |
| 18 | mask-reveal-up | type | 4 | Y SEQ | Masked line reveal for headline bars (`pack.bar`) and quote cards | `npx shadcn@latest add @remocn/mask-reveal-up` |
| 19 | slot-machine-roll | type | 4 | Y | Year rolls on `timeline` cards (replaces our digit roll) and rank changes | `npx shadcn@latest add @remocn/slot-machine-roll` |
| 20 | value-swap | type | 4 | Y | In-place swap of a price, year or headcount inside a sentence card | `npx shadcn@latest add @remocn/value-swap` |
| 21 | rolling-number | data | 4 | Y GFnt SEQ | Odometer for `card.type:'stat'` (integers only; add decimals and prefix; swap the mono font for `pack.type.number`) | `npx shadcn@latest add @remocn/rolling-number` |
| 22 | typewriter | type | 4 | Y | `search` card queries and code lines, with a frame-based caret | `npx shadcn@latest add @remocn/typewriter` |
| 23 | caption-stamp | captions | 4 | Y | `WordStyle.treat:'stamp'` for "FRAUD" / "$1B" keyword stamps. Matches the lemo halftone-dossier slam (2.6× → 1 in 0.09 s) | `npx shadcn@latest add @remocn/caption-stamp` |
| 24 | pixelate-region | filter | 4 | Y HiC | Redact personal data on receipts and emails: `look.filter {rects}` (our `look.pixelate` is full-frame only) | `npx shadcn@latest add @remocn/pixelate-region` |
| 25 | halftone-print | filter | 4 | Y HiC | CMYK dots on paper for archival stills: `look.filter`. Compare with `@remotion/effects` `halftone()` and keep the cheaper one | `npx shadcn@latest add @remocn/halftone-print` |
| 26 | camera-lens | filter | 4 | Y HiC | Makes UI and screencast footage read as filmed (lens, vignette, breathing): `look.filter` on `card` shots with `bg:'media'` | `npx shadcn@latest add @remocn/camera-lens` |
| 27 | shader-grain-gradient (presets `dune`, `ink`) | background | 4 | Y GL | `background` fx under `card` and `slate` shots instead of flat black, at low opacity (atmosphere 15–25 %, HyperFrames `look.md`) | `npx shadcn@latest add @remocn/shader-grain-gradient-dune` |
| 28 | imessage-chat-flow | ui-flow | 4 | Y (raw `<img>` avatars: swap for `<Img>`) | Re-enacted leaked texts. Restyle away from Apple's exact trade dress | `npx shadcn@latest add @remocn/imessage-chat-flow` |
| 29 | animated-line-chart | data | 3 | Y SEQ | Only as a starting point. It has no axes or labels, so we'd rebuild `chart` on d3 (rule 19) and borrow its draw-head | `npx shadcn@latest add @remocn/animated-line-chart` |
| 30 | whip-pan | transition | 3 | Y | Our `whip` is already two-sided with sub-frame blur. Borrow only its chroma and shake details | `npx shadcn@latest add @remocn/whip-pan` |

**Honourable mentions, score 3:**
- **Typography:** focus-blur-resolve, matrix-decode (hack and leak beats), inline-highlight.
- **Captions:** caption-marker, highlight-box, caption-prosody.
- **UI:** simulated-cursor / cursor (vs our `Cursor`), terminal-simulator, toast.
- **Lines and shapes:** trim-burst, squiggle.
- **Filters:** vhs-filter, crt-screen.
- **Textures:** shader-weave, shader-strata.

**Gaps Remocn does not cover**, so they come from elsewhere:
- maps, globes and routes;
- lower thirds and name tags (from Elements);
- device frames (from snapcn, RemotionUI or devices.css);
- news and tweet cards (we have our own);
- charts with axes, and pie, donut or area charts;
- 3D.

### 2.4 Determinism audit (source grep of `registry/`, excluding tests)

**Clean.** These patterns appear nowhere in shipped component code:
- `Math.random`, `Date.now`, `performance.now`, `new Date(`;
- `setTimeout`, `setInterval`;
- CSS `@keyframes`, `animation:` or `transition:` (except one `transition: "none"`);
- framer-motion, motion or GSAP imports.

`random(seed)` is used correctly in 21 components, including per-frame seeds such as `` random(`vhs-wobble-${frame}`) ``. The hand-rolled PRNGs (mulberry32, `hash01`) are all seeded.

**Watch items:**
1. **`requestAnimationFrame`.** It appears only as a double-rAF first-paint gate before `continueRender`, in the 23 shader files. Every other hit is in tests or READMEs. The shaders run with `speed={0}`, and Paper's `setFrame()` draws immediately. This is fine.
2. **Raw `<img>` for avatars** in chat-flow, imessage-chat-flow and telegram-chat-flow. Remotion doesn't wait for these, so swap them for `<Img>`.
3. **DOM measurement in `useLayoutEffect`** (caption-core, caption-timeline). These need fonts loaded under `delayRender` *before* they mount.
4. **HiC filters and transitions** (16 items). Studio preview can differ from the render. Always check an actual render.
5. **Render-time network:** about 24 Google-Font components plus 3 TTF fetches. Vendor the fonts locally.
6. **SEQ timing (18 items).** Deterministic, but changing the shot length retimes the motion. Keep `durationFrames` stable after a shot is approved.
7. **Doc bug in their skill:** it says to import `random` from `@remotion/random`. The real import is `remotion`.

The full catalogue is in Appendix A.

---

## 3. Other packs and libraries, verified

### 3.1 Remotion first-party packages (all resolve at 4.0.537 on npm)

| Package | Key exports | npm licence field | Our use |
|---|---|---|---|
| `@remotion/effects` | 84 effect factories (WebGL2; cylinder and sphere use WebGPU), applied via `effects=[…]` on `<Img>`, `<Video>` (from @remotion/media), `<Solid>`, `<HtmlInCanvas>`, `<Gif>` and shapes; `createEffect()` for custom ones | UNLICENSED (Remotion License) | Grade: `lut`. Finish: `vignette`, `noise`. Paper and archive look: `paper`, `burlap`, `halftone`. Cut-outs: `tear`, `roughenEdges`, `outline`, `dropShadow`. Screens: `cornerPin`. Seams: `chromaticAberration`, `zoomBlur`, `lightLeak`. Glitch: `scanlines`, `tvSignalOff` |
| `@remotion/transitions` | `TransitionSeries` (.Sequence, .Transition, .Overlay); `linearTiming`, `springTiming`; `fade`, `slide`, `wipe`, `flip`, `clockWipe`, `iris`, `none`; WebGL presentations: zoomBlur, zoomInOut, dissolve, ripple, crosswarp, bookFlip, dreamyZoom, linearBlur, swap, crossZoom, filmBurn, pushCut, blurSlide | UNLICENSED (Remotion License) | We don't use `TransitionSeries`. We port the presentations through the adapter in section 4.5. `cube()` is a paid remotion.pro item |
| `@remotion/rough-notation` | Highlight, Underline, Box, Circle, StrikeThrough, CrossedOff, Bracket; props `progress` 0..1, `seed`, `roughness`, `color` | MIT | `Annotation` renderer, `style:'rough'` |
| `@remotion/motion-blur` (installed) | `Trail`, `CameraMotionBlur`, `HtmlInCanvasMotionBlur` (4.0.529, experimental; `shutterAngle` default 180, `samples` default 8) | MIT | A/B it against our `SubframeBlur` on whips. Measure render time on the 8 GB GPU |
| `@remotion/paths` | `evolvePath`, `interpolatePath(s)`, `getPointAtLength`, `getTangentAtLength`, `warpPath`, `cutPath`, … | MIT | Arrow and route draws, objects that follow a path |
| `@remotion/shapes` | Rect, Circle, Ellipse, Triangle, Star, Pie, Polygon, Heart, Arrow, Callout, Spark, plus `make*()` | MIT | Diagram primitives, pie progress, callouts |
| `@remotion/layout-utils` | `measureText`, `fitText`, `fitTextOnNLines`, `fillTextBox` | MIT | Size caption words "by meaning" to a width. Use `validateFontIsLoaded:true` |
| `@remotion/lottie` | `<Lottie animationData loop playbackRate direction renderer>`, `getLottieMetadata` | SEE LICENSE IN LICENSE.md | Section 3.5 |
| `@remotion/three` | `<ThreeCanvas width height>`, `<ThreeWebGPUCanvas>` | MIT | Section 3.7 |
| `@remotion/gsap` | `useGsapTimeline` | MIT | Section 3.3 |
| `@remotion/rive` | `<RemotionRiveCanvas src artboard animation onLoad>` | See LICENSE.md | Skip state machines (see Skip) |
| `@remotion/gif` | `<Gif>` (frame-synced; takes `effects`) | SEE LICENSE IN LICENSE.md | Meme and reaction overlays |
| `@remotion/animation-utils` | `makeTransform`, `interpolateStyles` | null (LICENSE file says MIT) | Keyframed style blocks |
| `@remotion/noise` (installed) | `noise2D/3D/4D(seed,…)` | MIT | Handheld drift, organic jitter |
| `@remotion/media` | `<Video>`/`<Audio>` that take `effects`; VP9 alpha decode | null (Remotion License) | Effects on footage; alpha overlays (`fallbackOffthreadVideoProps={{transparent:true}}`) |
| `@remotion/captions` | `createTikTokStyleCaptions`, `parseSrt`, `parseVtt` (new in 4.0.537) | MIT | Needed only if we vendor Remocn caption styles. Our `words[]` maps 1:1 to `Caption[]` |
| `@remotion/rounded-text-box`, `@remotion/sfx` | rounded caption plates; SFX URLs normalised to −3 dB | MIT | Optional |

**The licence rule for all of these.** Every package sits on top of the `remotion` core, which is under the Remotion License: free for individuals, non-profits and companies of up to 3 employees. QWR needs a Company License if it has 4 or more people; this is still an open item in `RESOURCES.md`. Adding packages does not change what we owe, because we already need that licence for the core.

### 3.2 Remotion Elements and the third-party libraries page

**`/elements/libraries` lists exactly three libraries**, each addable through Studio "Add to Studio" or `Config.addElementLibrary({url, displayName})` (4.0.517+). Installing copies the source into the project.

| Library | Offers | Licence |
|---|---|---|
| **Remocn** | About 400 items (section 2) | MIT |
| **Lexington Themes** | 415 templates: reels, 16:9 loops, chart/KPI cards, lower thirds, logo stings, maps. One free template, "Stanzas" | Paid commercial licence |
| **snapcn** | 21 "software-looking" product-demo components in the free registry (48 free and 60 Pro items overall) | MIT (free tier) |

The older `/docs/resources` page also lists RemotionUI, Remotion Bits, the React Video Editor templates, Onda, TikTok Text Box, and MIT template packs (RenderComp Free, cliphou.se MIT-0, SwiftClip). Their licences were not verified beyond that page.

**The first-party Elements catalogue: 45 items in 11 categories.** Licence: monorepo, Remotion License.

| Category | Items |
|---|---|
| Audio | oscilloscope, waveform-progress, mirrored-spectrum |
| Backgrounds | **notebook-paper, paper-texture**, rotating-starburst, moving-waves, moving-zigzags, liquid-contours |
| Captions | basic, rounded, moving-pill, popping-word, word-highlight |
| Commerce | product-collection, discount-callout, peel, shine, tear |
| Data | **horizontal-bar, vertical-bar, line-chart, pie-chart, number-counter** |
| Layouts | **picture-in-picture-transition, slide-to-split-screen** |
| Maps | **map-flyover** (maplibre-gl 6.4.1 + @turf/turf 7.3.2), **spinning-globe**, watercolor-map (paid) |
| Overlays | **location-lower-third, name-lower-third**, social-safe-zones |
| Storytelling | speed-lines, **on-screen-messages**, **polaroid-pictures** |
| Text | **news-article-highlight, circle-marker, crossed-off, strike-through, text-marker** (rough-notation), cylinder-text (WebGPU), spinning-text-wheel |
| YouTube | comment-highlight, end-card, subscribe-nudge |

Bold marks the ones we want.

### 3.3 GSAP inside Remotion

**Use `@remotion/gsap`.** Install: `npx remotion add @remotion/gsap` and `npm i --save-exact gsap`.

**What the hook does** (read in `packages/gsap/src/use-gsap-timeline.ts`):
- It builds a paused timeline inside `gsap.context` in a `useLayoutEffect`.
- It primes the timeline by visiting every child's start time in playback order.
- On every frame it calls `totalTime(0,true)` and then `totalTime(frame/fps,true)`. Replaying forward from zero makes the result independent of frame order and of which render tab draws the frame.
- It throws on the patterns that break determinism:
  - playback calls such as `play`, `seek` and `progress`;
  - callbacks such as `onUpdate`;
  - `"random(...)"` values and `stagger:{from:'random'}`;
  - freestanding `gsap.to`;
  - plain-object targets (use `interpolate()` for counters);
  - async builders.

**Pattern:**

```tsx
gsap.registerPlugin(SplitText, DrawSVGPlugin);        // module scope, once
const scope = useGsapTimeline<HTMLDivElement>(({timeline, selector}) => {
  const split = SplitText.create(selector('[data-title]'), {type: 'lines,words', mask: 'lines', autoSplit: false});
  timeline
    .from(split.words, {yPercent: 110, duration: 0.6, stagger: 0.04, ease: 'power3.out'})
    .from(selector('[data-rule] path'), {drawSVG: 0, duration: 0.8, ease: 'power2.inOut'}, '<0.2');
}, {dependencies: [text]});
// Mount under a font gate (delayRender until loadFont().waitUntilDone() + document.fonts.ready), and key={text}.
```

**Pitfalls:**
- **Plugins are "not supported yet" by the hook.**
  - MorphSVG and DrawSVG are time-pure and target SVG elements, so they work in practice.
  - **SplitText** rewrites React-owned DOM. Use it only with `autoSplit:false` and after fonts load, and remount on text change.
  - Verify each plugin with the frame-order test in section 4.7.
- **ScrambleText** uses internal randomness. ScrollTrigger, Draggable, Observer and Inertia mean nothing in a rendered video.
- **Use `fromTo()`** rather than stacked `from()` tweens. Otherwise `immediateRender` corrupts start values.
- **Performance:** cost grows with the number of tweens on *every* frame. Keep timelines per shot, not per film.
- **A community hook is broken:** the one in `notedit/happy-skills` uses `useEffect` + `seek()`, and its cleanup is never called.

**Licence** (GSAP Standard "no charge", Webflow as licensor):
- **Permitted:** use on any website, app or digital interface, commercial use included.
- **Prohibited:** using GSAP "in tools that allow users to build visual animations without code" that compete with Webflow's visual animation features.
- **Restrictions:** no reverse engineering to build a competing product; don't remove notices. Webflow can terminate the licence on breach.
- **For us:** rendering our own videos is fine. Turning the engine into a visual no-code animation builder would not be.

**Decision:** use GSAP only where it saves real time: ports of HyperFrames blocks, MorphSVG/DrawSVG choreography, and long multi-element timelines. Everything else stays on `interpolate`/`spring` with the pack's motion tokens, so we keep a single animation paradigm.

### 3.4 Paper Shaders (`@paper-design/shaders-react` 0.0.82, Apache-2.0, 3,802 stars, pushed 2026-10-21)

**The 30 shaders:**
- **Animated:** MeshGradient, GrainGradient, Warp, Swirl, Spiral, SmokeRing, NeuroNoise, PerlinNoise, SimplexNoise, Voronoi, Metaballs, DotOrbit, GodRays, PulsingBorder, ColorPanels, Dithering, Water, GemSmoke, LiquidMetal, Heatmap.
- **Static:** DotGrid, Waves, StaticMeshGradient, StaticRadialGradient.
- **Image filters:** FlutedGlass, HalftoneDots, HalftoneCmyk, ImageDithering, LensDistortion, PaperTexture.

**Why it's deterministic** (checked in `packages/shaders/src/shader-mount.ts`):
- `u_time = currentFrame * 0.001`, and time only advances in `render()` when `speed ≠ 0`.
- With speed 0 the rAF loop never starts, and `setFrame(ms)` draws immediately.
- The React wrapper's `frame` prop calls `setFrame`.

**Recipe:** `speed={0}`, `frame={(frame/fps)*1000*rate}`, `minPixelRatio={1}`, `webGlContextAttributes={{preserveDrawingBuffer:true}}`.

**Release `delayRender` only when** the mount exists and 2 more rAFs have passed. Before that, the canvas is still 300×150 and the noise texture is still decoding.

**Caveats:**
- **WebGL2 is required.** We already use `angle`.
- **Resolution defaults are heavy.** The defaults render a 1080p frame at 4K internally (`minPixelRatio` 2). Set it to 1, and keep the same value in preview and render (it affects grain).
- **Context limit.** Chrome allows roughly 16 WebGL contexts per page. Cap shader layers per frame (counting premounted shots), and keep `Config.setConcurrency(4)`.
- **Version pin.** The README warns that 0.0.x releases can break, so pin exactly. Remocn's 0.0.76 pin is still PolyForm (see section 0).

**Snippet:** a hardened version of Remocn's `shader-mesh-gradient`. Vendor it as `src/vendor/paper/ShaderLayer.tsx`, generalised to `{shader, colors, rate, opacity}` from the pack:

```tsx
import {MeshGradient} from '@paper-design/shaders-react'; // pin exactly "0.0.82"
import type {PaperShaderElement} from '@paper-design/shaders';
import {useEffect, useRef, useState} from 'react';
import {useCurrentFrame, useDelayRender, useVideoConfig} from 'remotion';

export const MeshBackground: React.FC<{colors: string[]; rate?: number}> = ({colors, rate = 0.25}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const {delayRender, continueRender} = useDelayRender();
  const [handle] = useState(() => delayRender('Paper shader first draw'));
  const ref = useRef<PaperShaderElement>(null);
  useEffect(() => {
    let raf = 0, released = false;
    const release = () => { if (!released) { released = true; continueRender(handle); } };
    const tick = (seen: number) => {                       // wait for the mount, then 2 rAFs (ResizeObserver + draw)
      const next = ref.current?.paperShaderMount ? seen + 1 : 0;
      if (next >= 2) { release(); return; }
      raf = requestAnimationFrame(() => tick(next));
    };
    raf = requestAnimationFrame(() => tick(0));
    return () => { cancelAnimationFrame(raf); release(); };
  }, [continueRender, handle]);
  return (
    <MeshGradient ref={ref}
      speed={0}                                            // never start Paper's own rAF loop (default speed is 1)
      frame={(frame / fps) * 1000 * rate}                  // ms of shader time: u_time = frame / 1000
      width={width} height={height} fit="cover" minPixelRatio={1}
      webGlContextAttributes={{preserveDrawingBuffer: true}}
      colors={colors} distortion={0.8} swirl={0.1} grainOverlay={0.15} />
  );
};
```

**Strict alternative:** use the vanilla `ShaderMount` from `@paper-design/shaders` with speed 0, and call `mount.setUniforms()` and `mount.setFrame(ms)` in a `useLayoutEffect`.

### 3.5 Lottie

**Sources:**

| Source | Licence |
|---|---|
| LottieFiles free animations | **Lottie Simple License** (FL 9.13.21): commercial use and modification allowed, no attribution required. You may not compile files into a competing service, and per their help centre you may not redistribute them as standalone files. **Some creators add restrictions, so check each page** |
| useAnimations | MIT, covering the code and the 300 animations. Check that v3's data files are still plain Lottie JSON before relying on it |
| Noto Animated Emoji | **CC BY 4.0**: credit "Noto Animated Emoji by Google, CC BY 4.0" |
| Lordicon free, IconScout free, Lottieflow | See Skip |

**Useful LottieFiles categories (free counts):** confetti (817), scribble (30), underline (27), hand-drawn arrow (only 4). Quality varies a lot, which is why Remocn's ink kit wins for marks.

**How @remotion/lottie behaves** (checked in source):
- It maps the Remotion frame to the Lottie frame **1:1**, so set `playbackRate = lottieFps / 25`.
- It re-initialises when the `animationData` object identity changes, so `useMemo` any transformed JSON.
- Fonts: load them first, and use `fonts.list[].origin: 0`. If the JSON has a top-level `chars` (glyph mode), characters outside the exported glyphs won't draw. Delete `chars` to force font mode; that this works is untested.

**Recolour every fill and stroke to the pack palette.** Colours are 0..1 RGBA arrays. Walk `layers[]` and `assets[].layers[]`:
- Shape layers (`ty:4`): `fl`/`st` `.c.k`, and gradients `gf`/`gs` `.g.k.k` (stops `[pos,r,g,b]×p`).
- Solid layers (`ty:1`): `sc` (a hex string).
- Text layers (`ty:5`): `t.d.k[].s.fc` and `.sc`.
- Effects: Fill/Tint colour parameters.
- Animated properties have `a:1`; map both `kf.s` and `kf.e`.
- Snap each colour to the nearest pack colour (perceptual distance), or use an explicit `Map<oldHex,newHex>`.

The two walkers, ready to vendor as `src/vendor/lottie/retarget.ts` (written for this study; untested):

```ts
type C = number[];
const hex = (h: string): C => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
const toHex = (c: C) => '#' + c.slice(0, 3).map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
const dist = (a: C, b: C) => (a[0] - b[0]) ** 2 * 0.3 + (a[1] - b[1]) ** 2 * 0.59 + (a[2] - b[2]) ** 2 * 0.11; // or OKLab
const prop = (p: any, f: (c: C) => C) => { if (!p) return;
  if (p.a === 1) p.k.forEach((kf: any) => { if (kf.s) kf.s = f(kf.s); if (kf.e) kf.e = f(kf.e); });
  else if (Array.isArray(p.k)) p.k = f(p.k); };
const grad = (g: any, f: (c: C) => C) => { const n = g.p; const ap = (a: C) => { const o = a.slice();
  for (let i = 0; i < n; i++) { const [r, gg, b] = f(a.slice(i * 4 + 1, i * 4 + 4)); o[i * 4 + 1] = r; o[i * 4 + 2] = gg; o[i * 4 + 3] = b; } return o; };
  if (g.k.a === 1) g.k.k.forEach((kf: any) => { if (kf.s) kf.s = ap(kf.s); if (kf.e) kf.e = ap(kf.e); }); else g.k.k = ap(g.k.k); };
const shapes = (its: any[] = [], f: any) => its.forEach((it) => {
  if (it.ty === 'fl' || it.ty === 'st') prop(it.c, f);
  if (it.ty === 'gf' || it.ty === 'gs') grad(it.g, f);
  if (it.ty === 'gr') shapes(it.it, f); });
const layers = (ls: any[] = [], f: any) => ls.forEach((l) => {
  if (l.ty === 4) shapes(l.shapes, f);                                   // shape layer
  if (l.ty === 1 && l.sc) l.sc = toHex(f(hex(l.sc)));                    // solid layer (hex string)
  if (l.ty === 5) l.t?.d?.k?.forEach((kf: any) => { if (kf.s.fc) kf.s.fc = f(kf.s.fc); if (kf.s.sc) kf.s.sc = f(kf.s.sc); });
  l.ef?.forEach((e: any) => e.ef?.forEach((v: any) => v.ty === 2 && prop(v.v, f))); // Fill / Tint effect colours
});

/** Snap every colour to the nearest pack colour. useMemo the result: @remotion/lottie re-inits on a new object. */
export function recolour(json: any, palette: string[]) {
  const out = structuredClone(json), pal = palette.map(hex);
  const f = (c: C) => { const p = pal.reduce((b, q) => (dist(c, q) < dist(c, b) ? q : b), pal[0]); return c.length > 3 ? [...p, c[3]] : p; };
  layers(out.layers, f); out.assets?.forEach((a: any) => layers(a.layers, f));
  return out;
}

/** Replace the text of a named text layer; optionally switch to font mode with a loaded CSS family. */
export function setText(json: any, layerName: string, text: string, o: {fName?: string; family?: string; size?: number} = {}) {
  const out = structuredClone(json);
  const visit = (ls: any[] = []) => ls.forEach((l) => { if (l.ty === 5 && l.nm === layerName)
    l.t.d.k.forEach((kf: any) => { kf.s.t = text.replace(/\n/g, '\r'); if (o.fName) kf.s.f = o.fName; if (o.size) kf.s.s = o.size; }); });
  visit(out.layers); out.assets?.forEach((a: any) => visit(a.layers));
  if (o.fName) { delete out.chars; // glyph mode cannot draw characters that were not exported
    out.fonts = {list: [{fName: o.fName, fFamily: o.family ?? o.fName, fStyle: 'Bold', origin: 0, ascent: 75}]}; }
  return out; // kf.s.f must equal fonts.list[].fName; `sz:[w,h]` on the keyframe makes wrapping box text
}
```

Mount `<Lottie>` only after the font has loaded (behind the `FontGate`).

`lottie-colorify` (MIT, 0.8.0, `replaceColors`/`flatten`) works but is stale (last push 2024-11). Our own walker is safer, and `structuredClone` the input either way.

For themed `.lottie` files, `@lottiefiles/dotlottie-web` slots (`setColorSlot`, `setTextSlot`) are cleaner, but no Remotion wrapper exists. It would need a `delayRender` + `setFrame` wrapper, and whether `setFrame` draws synchronously is unverified.

### 3.6 Rive

- Rive Marketplace and community files are CC BY 4.0, so attribution is required.
- `@remotion/rive` advances linear animations by frame deltas, so seeking is safe. It never creates a state machine. Its wasm (2.31.5) is fetched from unpkg at render time.
- **Verdict:** only author-it-yourself timeline animations. This is low priority for us.

### 3.7 Devices and 3D

**CSS frames first.** Deterministic, cheap and crisp: devices.css (MIT) covers iPhone 14 Pro, Pixel, Galaxy S8, MacBook Pro, iPad Pro, Apple Watch and others. There are also the snapcn phone and laptop frames and RemotionUI's "Maps & device" set.

**Use 3D only for XR heroes.**
- **Stack:** `@remotion/three` `<ThreeCanvas width height>`, R3F 9.8.2 (React 19 needs R3F 9.1.2 or later and three 0.171 or later), drei 10.7.9.
- **Rules:**
  - Animate from `useCurrentFrame`, never from `useFrame`.
  - Any `<Sequence>` inside the canvas needs `layout="none"`.
  - Use `gl: angle`.
- **Screen video:** mount `@remotion/media` `<Video muted headless onVideoFrame>`, draw each frame into an `OffscreenCanvas`, and mark the `CanvasTexture` as needing an update. `useOffthreadVideoTexture` is deprecated.
- **Models:**

| Model | Licence | Notes |
|---|---|---|
| Sketchfab "iPhone 17 Pro" by Ranguel | CC BY 4.0 | 51k triangles |
| "Laptop" by Aullwen | CC BY, per search snippet | The lid is a separate object, so it can hinge |
| Poly Pizza VR Headset (J-Toastie), HTC Vive (Jarlan Perez) | CC BY 3.0 | |
| MacBook Pro 2021 (KangaroOz 3D), Ray-Ban sunglasses (Qlone) | **CC BY-NC / CC BY-ND** | **Avoid** |

- **Gaps:** no CC-licensed Vision Pro, Quest 3 or Ray-Ban Meta model exists. Buy one royalty-free or model a generic headset.
- Strip logos: trademarks are separate from the mesh licence.

### 3.8 Maps and globes

| Need | Use |
|---|---|
| 2D map and default globe | Our d3-geo + world-atlas: `geoOrthographic().rotate([λ(frame), φ(frame)])`, `geoInterpolate` for great-circle routes, plus a graticule. For a COBE-style dotted globe, sample land points once with `geoContains` and memoise them |
| Flyover with real geography | MapLibre GL, following remotion.dev/docs/maps and the Elements `map-flyover` (see the recipe below) |
| 3D hero globe | three-globe with every transition duration set to 0 and `pauseAnimation()` |
| Data and tiles | Natural Earth is public domain. Self-hosted OSM vector tiles are ODbL ("© OpenStreetMap contributors"). **EOX Sentinel-2 cloudless:** the 2016 layer is CC BY 4.0; 2018–2025 layers are CC BY-NC-SA, so **flag** them. **Esri and Mapbox imagery:** video use is not addressed in their terms, so **flag** them |

**MapLibre flyover recipe** (remotion.dev/docs/maps and the Elements `map-flyover`):
1. Create the map with `interactive:false`, `fadeDuration:0` and `preserveDrawingBuffer:true`.
2. Each frame, call `map.jumpTo(…)`, take a `delayRender`, wait for `map.once('idle')`, then call `triggerRepaint()`.
3. Never call `map.remove()`.
4. Render with `--gl=angle --concurrency=1`. That makes map shots slow, so render them as a separate pass and bring them in as footage.

**Timing rules** come from remotion-dev/skills `remotion-maps/.../map-explainer-architecture.md`:
- Border 2.5 s, fill 1.0 s, label 0.7 s.
- The fill opacity overshoots to 1.25× at 60 %, then settles.
- Draw ease `bezier(.645,.045,.355,1)`.
- The draw-head is the last 3 % of the line and fades over 0.5 s after the reveal.

### 3.9 Charts

**Build on d3-scale + d3-shape (ISC)** and draw React SVG, with data interpolated per frame. visx (MIT, 21k stars) also works: SVG primitives with no animation of their own.

**Recharts and Nivo** only work with every animation off (`isAnimationActive={false}` / `animate={false}`) and a fixed size. That's extra weight for little gain.

**Chart grammar**, taken from HyperFrames `data.md` and bang-motion:
- One number at a time, set in `tabular-nums`.
- Build in reading order: axis → reference line → data → one annotation.
- Highlight one series and grey the others.
- Label only 2–3 points (start, peak, last).
- Count-ups run 1.2–1.6 s.
- No legends, pies or dashboards.
- Source line on screen.

### 3.10 Other component libraries

| Library | Licence | Stars, last push | Verdict |
|---|---|---|---|
| snapcn (`shadcn-labs/snapcn`) | MIT (free tier) | 504, 2026-10-22 | Adopt next, for UI-demo beats |
| RemotionUI (`riaz37/remotion-ui`) | MIT | 72, 2026-10-14 | Adopt next: devices, maps, render-verified components |
| remotion-bits (`av/remotion-bits`) | MIT on npm, no LICENSE file | 496, 2026-09-15 | Reference. It pulls in three and the MCP SDK |
| reactvideoeditor/remotion-templates | README says MIT, no LICENSE file | 267, 2026-04-21 | Reference for charts and counters |
| reactvideoeditor/clippkit | MIT | 66, 2025-12-18 | Unstyled basics; skip |
| remotion-animated (`stefanwittwer`) | MIT | 226, 2025-02-22 | Declarative `<Animated>`. Our tokens make it unnecessary |
| Lexington Motion | Paid | n/a | Skip |

### 3.11 Alternative engines: when to render elsewhere and composite back

| Engine | Licence and status | Alpha export | Use it when |
|---|---|---|---|
| **HyperFrames** (69.6k stars, pushed 2026-10-22) | Apache-2.0. **Telemetry on by default** (`HYPERFRAMES_NO_TELEMETRY=1`) | `--format webm` (VP9 yuva420p), `mov` (ProRes 4444), `png-sequence` | A registry block already *is* the shot. Prefer **porting** the block to `@remotion/gsap` (keep the attribution) over running the CLI. Blocks worth porting: split-flap board, bar-chart race, us-map flow, code-diff/morph, `hw-*` handwriting, `vox-annotate`, `domain-warp-dissolve` |
| **Manim CE** (41.8k stars, v0.22, pushed 2026-10-20) | MIT | `-t --format png-sequence` (RGBA) or `--format webm -t`. The default `-t` output is a huge QuickTime Animation `.mov`; don't ship that | Real math |
| **Revideo** (`midrender/revideo`, 4.1k stars) | MIT. Telemetry on (`DISABLE_TELEMETRY=true`) | `format:'webm'` with alpha, or `proRes` 4444 | Animated code diffs and LaTeX |
| **Motion Canvas** | MIT, dormant | PNG sequence only for alpha | Skip; use Revideo |

**Bringing a sidecar render back into the engine:**
- Render at exactly **25 fps, 1920×1080**, with about 5 handle frames.
- Convert: `ffmpeg -framerate 25 -i %05d.png -c:v libvpx-vp9 -pix_fmt yuva420p -crf 18 -b:v 0 -auto-alt-ref 0 out.webm`.
- Use it as `Media {src, alpha:true}` in `overlays[]` or a `footage` shot.
- Check edge fringing (straight vs premultiplied alpha) over both a bright plate and a dark plate.

---

## 4. Integration architecture

### 4.1 Principles

1. **Copy in, never depend on a moving registry.** Every third-party component lives in `src/vendor/<pack>/` with a header giving source repo, commit, licence and credit line. npm dependencies are pinned exactly, with all `@remotion/*` at 4.0.537.
2. **One registry, one vocabulary.** Storyboards name components (`"fx": {"name": "ink-arrow", …}`). Claude never imports vendor files ad hoc in a shot.
3. **The pack is the only source of look.** Every component receives its colours, fonts, easing and timing from `usePack()` through an adapter. Storyboard props may override, but defaults always come from the pack. This is what makes Remocn, Elements, snapcn and HyperFrames ports look like one film.
4. **Determinism is tested, not assumed.** There is a lint for banned APIs plus an out-of-order frame render test (section 4.7) before a component joins the registry.

### 4.2 Layout

```
engine/src/
  style/packs.ts            ← existing Pack; add `motion` tokens (4.3) and `fx` adapters (4.6)
  style/motion.ts           ← ease/spring/duration helpers built from Pack.motion
  fx/registry.ts            ← FxDef table (4.4)
  fx/FxView.tsx             ← resolves {name, props} → component, applies pack adapter, ref-size scaling, timing
  fx/Seam.tsx               ← presentation adapter for transition:'fx:<name>' (4.5)
  fx/gates.tsx              ← FontGate, GlGate (first-draw delayRender), budget counter
  vendor/remocn/…           ← copied components + their libs (stop-motion, brush, scene-motion, caption-core)
  vendor/remotion-elements/…
  vendor/paper/ShaderLayer.tsx
  vendor/hyperframes/…      ← GSAP ports via @remotion/gsap (Apache-2.0 headers)
  vendor/CREDITS.json       ← CC BY items (Noto emoji, models, Rive) → description / end-card credits
tools/fx-check.mjs          ← lint + out-of-order frame test (4.7)
docu-reel/references/fx-catalog.md  ← generated from registry for Claude (4.8)
```

### 4.3 Motion tokens: extend `Pack.motion`

Today `Pack.motion` is `{enter, stagger, entrance}` plus a single `ease`. Make easing depend on the role it plays:

```ts
import {Easing} from 'remotion';
export type SpringCfg = {mass: number; stiffness: number; damping: number};
export type MotionTokens = {
  enter: number; stagger: number; entrance: 'pop' | 'slide' | 'cut';        // existing (frames)
  ease: {
    arrive: (x: number) => number;  // things landing: expo-out  bezier(0.16,1,0.3,1)
    exit: (x: number) => number;    // leaving / zoom-through: power3.in bezier(0.5,0,0.75,0)
    move: (x: number) => number;    // camera, colour floods: power2.inOut bezier(0.65,0,0.35,1)
    draw: (x: number) => number;    // strokes, routes, borders: bezier(0.645,0.045,0.355,1)
    linear: (x: number) => number;  // rotation, progress bars, Ken Burns only
  };
  spring: {
    premium: SpringCfg;  // ζ≈0.8: {1, 170, 20.9}  — UI cards, stickers
    firm: SpringCfg;     // ζ=1:   {1, 200, 28.3}  — no bounce
    playful: SpringCfg;  // ζ=0.5: {1, 100, 10}    — Remotion default; use sparingly
  };
  exitRatio: number;     // 0.55: exits are ~45 % shorter than entrances
  overlap: number;       // 0.4: next element starts when the previous is 40 % done
  staggerS: {char: number; word: number; item: number}; // 0.04 / 0.08 / 0.06 s (char ≈ 1 frame at 25 fps)
  blurPx: {text: number; frame: number};                // directional motion blur peak: 8 / 18 px at 1080p
  hold: (words: number) => number;                      // seconds: max(1.8, 0.5 + 0.3*words); last line ≥ 2
};
```

Remotion's `spring()` `damping` is the physical coefficient, so `damping = 2·ζ·√stiffness`.

**Per-pack values:**
- **metromedia** keeps its measured `enter: 6` / `stagger: 4` frames and gets the curves above.
- **xr** keeps `entrance: 'cut'`, with `arrive` = expo-out.

The slower numbers in the source packs (enter 0.7–1.3 s) belong to slower explainers. **Our measured Metromedia baseline overrides them** (`study/critic/BASELINE.md`).

**Where tokens flow (one adapter per vendored component, section 4.6):**
- Remocn `easing` props get `ease.arrive`.
- `speed` gets `25 / theirFps × packTempo`.
- `springTiming` configs get `spring.premium`.
- GSAP ports read the GSAP names (`expo.out`, `power3.in`, `power2.inOut`) from the same roles. Remotion's `Easing.bezier` equivalents are the ones listed above.

### 4.4 The registry

```ts
// src/fx/registry.ts
import type {ComponentType} from 'react';
import type {Pack} from '../style/packs';

export type FxSlot = 'shot' | 'overlay' | 'background' | 'filter' | 'annotation' | 'word' | 'transition';
export type FxNeed = 'webgl' | 'html-in-canvas' | 'font-gate' | 'two-sided';
export type FxDef = {
  name: string;                       // 'ink-arrow', 'shader-grain-gradient', 'map-flyover', 'hf-split-flap'
  slots: FxSlot[];
  component: ComponentType<any>;
  fromPack: (pack: Pack) => Record<string, unknown>; // brand tokens → this component's props
  defaults?: Record<string, unknown>;
  refSize?: [number, number];         // [1280, 720] for Remocn → FxView scales ×1.5 to 1080p
  frames?: number;                    // native length at 25 fps (transitions), or min shot length
  stretches?: boolean;                // SEQ components: timing follows the Sequence length
  needs?: FxNeed[];
  useFor: string; avoidFor: string;   // one line each, copied into fx-catalog.md for Claude
  source: {repo: string; commit: string; licence: string; credit?: string};
};

export const FX: Record<string, FxDef> = {
  'ink-arrow': {
    name: 'ink-arrow', slots: ['annotation', 'overlay'], component: InkArrow,
    fromPack: (p) => ({color: p.mark, strokeWidth: 6}), refSize: [1280, 720],
    useFor: 'point from a callout to a detail on a receipt or document', avoidFor: 'more than 2 per shot',
    source: {repo: 'Remocn/remocn', commit: 'fd2d301', licence: 'MIT'},
  },
  // …
};
```

`FxView` does the following, in order:
1. Looks up the def.
2. Merges props: `def.fromPack(usePack())`, then `def.defaults`, then `ref.props`. Later sources win.
3. Wraps the component in `<Sequence from={at*fps} durationInFrames=…>`.
4. Applies the `refSize` scale.
5. Puts `FontGate`/`GlGate` around it according to `needs`.
6. Increments a per-frame WebGL counter, and warns when it goes above 4.

### 4.5 Storyboard schema additions (`types.ts`)

```ts
export type FxRef = {name: string; props?: Record<string, unknown>; at?: number; until?: number};

// new shot kind (full-frame component: title, chart, map flyover, chat flow, word-stream slate)
| {kind: 'fx'; fx: FxRef; bg?: 'paper' | 'black' | 'canvas' | FxRef}

// ShotBase additions
background?: FxRef;            // shader / paper texture under paper, card, slate shots
// Overlay gains an fx form:  {fx: FxRef; x; y; w; at; until}
// Annotation gains:          style?: 'svg' | 'rough' | 'ink'   ('ink' → Remocn scribble-circle / ink-arrow / ink-underline)
// Look gains:                filter?: FxRef                    (halftone-print, camera-lens, pixelate-region, vhs-filter)
// WordStyle gains:           treat?: 'redact' | 'stamp' | 'strike-replace' | 'ink-underline'
// Transition gains:          `fx:${string}`                    (lens-zoom, page-turn, grain-dissolve, glitch-cut, filmBurn …)
```

Example:

```json
{"start": 12.4, "end": 15.1, "kind": "card", "card": {"type": "headline", "outlet": "The Information", "title": "…", "highlight": "$4B"},
 "background": {"name": "shader-grain-gradient", "props": {"preset": "ink", "opacity": 0.2}},
 "annotations": [{"type": "ellipse", "style": "ink", "rect": [0.58, 0.41, 0.18, 0.09], "at": 0.6}],
 "transition": "fx:lens-zoom"}
```

**Transition adapter (`fx/Seam.tsx`).** Remotion and Remocn presentations receive `{presentationProgress, presentationDirection: 'entering'|'exiting', children}`. Our `Reel.tsx` already splits seams into an exit wrapper on the outgoing shot (`ExitPush`) and an enter wrapper on the incoming one (`EnterPush`, `TransitionIn`). With the shot overlap `lead = def.frames`, the adapter renders:
- **Outgoing shot:** `<Presentation direction="exiting" progress={p}>` over its last N frames.
- **Incoming shot:** `<Presentation direction="entering" progress={p}>` over its first N frames.
- Both use the same `p = ease(frame/N)`.

This ports CSS presentations and Remocn's lens-zoom, whip-pan, page-turn and focus-pull almost verbatim.

Components with **`needs:['two-sided']`** (Remocn's canvas-presentation transitions such as glitch-cut, and the WebGL presentations in `@remotion/transitions`) need both sides of the cut inside one `HtmlInCanvas`. For those, `Reel.tsx` renders a seam layer of N frames that contains both shots. Add `SubframeBlur` windows for fast seams as we do today.

### 4.6 Adapters: making every pack inherit the brand

| Concern | Adapter |
|---|---|
| Fonts | At the root `AbsoluteFill`, set `--font-geist-sans: <pack.type.display.family>` and `--font-geist-mono: <pack.type.number.family>`. That covers about 55 Remocn components. Pass `fontFamily` explicitly to the 16 that take it. Replace render-time Google Font and TTF fetches with local `staticFile` fonts (`fonts.ts`) |
| Colours | `fromPack` maps each component's own prop names to the semantic pack colours: `markerColor`/`accent` → `pack.mark`; `color`/`baseColor` → `pack.ink` or `inkOnPaper`; positive/negative → `pack.up`/`pack.down`; surfaces → `pack.card.bg`. For `remocn-ui`, a `RemocnTheme` is built from the pack (background, foreground, primary = `pack.hot`, radius = `pack.card.radius`) |
| Easing and timing | `fromPack` passes `ease.*`, `spring.*` and `speed` (section 4.3). Transitions are retimed to our fps with `frames` |
| Scale | Remocn and snapcn are 720p. `FxView` renders them in a `refSize` box, scaled by `1920/1280 = 1.5` (check text crispness on a still), or passes 1.5× size props where they exist |
| Grade | Vendored graphics count as "graphic pages", so add their shot kinds to `UNGRADED`. Footage-wrapping filters run *before* the house grade |
| Credits | `source.credit` entries are collected into `vendor/CREDITS.json`. The render step writes the CC BY lines (Noto emoji, CC BY models, Rive) into the video description |

### 4.7 Render-safety gates

**Font gate.**
- Use one root `delayRender` until every pack font is loaded: `FontFace.load()` plus `loadFont().waitUntilDone()` plus `document.fonts.ready`.
- Mount measuring components only after it: caption-core, SplitText, `fitText`.

**WebGL gate and budget.**
- `GlGate` holds a `delayRender` until the first draw (mount plus 2 rAFs).
- Allow at most about 4 GL layers on screen. Paper Shaders, `@remotion/effects`, HiC filters and ThreeCanvas all count.
- Keep `Config.setChromiumOpenGlRenderer('angle')`. Map flyovers render as a separate `--concurrency=1` pass.

**`tools/fx-check.mjs`** (to build). It has two parts:

1. **Lint** for `Math.random`, `Date.now`, `performance.now`, `new Date(`, `setTimeout`, `setInterval`, CSS `@keyframes`/`animation:`/`transition:`, raw `<img`, `fetch(` and `useFrame(` in `src/vendor/**`.
2. **Frame-order test** on an `FxTest` composition:
   - Render stills at frames `[last, 0, mid]` in one process.
   - Render `[mid]` again in a fresh process with `--concurrency=4`.
   - Pixel-diff the two `mid` frames. Allow a small GPU tolerance for GL items.
   - Fail the component if they differ.

   This is the benjoox "request frames out of order" check, and it is the only way to catch GSAP plugins or rAF leaks.

### 4.8 What Claude sees

Generate `docu-reel/references/fx-catalog.md` from the registry. Each row is: name | slots | use for | avoid for | native length | key props | needs. This follows the format of Remocn's `/llms-components.txt`.

The storyboard step then **picks components by name**, constrained by the motion rules in section 6. The plan-kit `lint` warns on:
- unknown names;
- more than 4 GL layers on screen;
- more than 3 transition kinds used per minute, or more than 2 of one kind in a row;
- an `fx` shot shorter than its `frames`.

### 4.9 Build order

| Phase | Work | Done when |
|---|---|---|
| 0 | Decide the Remotion Company License. Pin `@remotion/effects`, `@remotion/rough-notation`, `@remotion/transitions`, `@remotion/shapes`, `@remotion/layout-utils`, `@remotion/gsap` and `@remotion/lottie` at 4.0.537; `gsap@3.15.0`; `@paper-design/shaders-react@0.0.82` | `npm ls` shows a single remotion version |
| 1 | `Pack.motion` tokens; `registry.ts` + `FxView` + gates; the `kind:'fx'`, `overlays[].fx`, `background` and `annotations[].style` schema; vendor 10 items: paper-sticker, scribble-circle, ink-underline, ink-arrow, paper-wobble, marker-highlight, strikethrough-replace, polaroid, handwrite, hand-count | The GTA storyboard re-renders with the ink kit, and fx-check passes |
| 2 | `fx/Seam.tsx` with lens-zoom, page-turn and grain-dissolve, plus two-sided glitch-cut; `look.filter` (halftone-print, camera-lens, pixelate-region); Paper `ShaderLayer` backgrounds; `@remotion/effects` finish | The critic's seam metrics hold, and render time is within 1.3× of today |
| 3 | Data and map kit (d3 charts per rule 19; MapLibre flyover pass); Elements news-article-highlight and lower thirds; first `@remotion/gsap` HyperFrames port (split-flap board); the Lottie recolour walker | A chart, a map and a document beat each pass the critic |
| 4 | On demand: device-3d (R3F) for XR, snapcn UI beats, and the Manim/Revideo sidecar | Per video |

---

## 5. Prompt and brief library worth importing

Paraphrase these into `docu-reel/references/`. Do not copy them verbatim. Paths are relative to `C:\Users\Asus\AppData\Local\Temp\claude\skills-research\`.

| Source (licence) | File(s) | What it gives us | Import as |
|---|---|---|---|
| HyperFrames (Apache-2.0) | `heygen-com_hyperframes/skills/hyperframes/references/spec.md` | SPEC template (GOAL / OUTPUT / TIME / LOOK / OBJECTS / MOTION / SHOTS / BANNED / QA); a table that turns adjectives into numbers; the default BANNED list | Our `plan.md` header. Every adjective becomes a number |
| HyperFrames | `…/references/motion.md`, `captions.md`, `overlays.md`, `look.md`, `data.md`, `film.md` | Ease by role, springs by damping ratio, overlap, stagger, holds, a timed transition table, caption blend by brightness, chart grammar | `references/motion-rules.md` (section 6) |
| HyperFrames | `…/references/review.md`; `registry/components/CATALOG.md` | Review sheets and `t · where · problem → change · what stays` notes; per-block use-when / avoid-when | Critic brief; template for `fx-catalog.md` |
| lemo-opuscar (MIT; films CC BY 4.0) | `styles/_template/STYLE.md` | An 11-section style skeleton: essence, materials, colour logic, type and subtitles, motion, camera grammar, sound, native moves, pitfalls, engine, variation | The format for a `styles/metromedia.md` and `styles/xr.md`, the prose twin of each `Pack` |
| lemo-opuscar | `styles/{visual-investigation, caption-news, news-package, archive-lighttable, kino-montage, satellite-briefing, dataviz, halftone-dossier, swiss-motion, iso-infographic}/STYLE.md`; `DIRECTOR.md` | Ready documentary grammars with numbers, e.g. visual-investigation:<br>• circles drawn clockwise in 0.5 s, leader label at 60 %<br>• photo push ≤ 1.06×<br>• freeze → red 2.5 px circle → ×2 loupe<br>• one accent `#FF4A2E`, used only to point<br><br>DIRECTOR adds the treatment template and pacing rules: subtitle ≥ max(1.8 s, line + 0.6 s); text hold = letters ÷ 15 + 1.5 s | Mode presets in the skill: `investigation`, `news`, `archive`, `montage`, `data` |
| bang-motion (MIT, Indonesian) | `SKILL.md` (structural anti-PPT tests, style brief); `references/anti-ppt.md`, `techniques.md` §1–4c, §7c, §8; `explainer.md` | Asymmetric in/out; text "doors" with numbers; push-through limited to one per video; camera follows a UI click; background never static; explainer accretion; legibility table | Translated rules in `motion-rules.md`; the style brief fields go into plan.md |
| opus-video-skills (MIT) | `skills/kinetic-reel/references/{style-guide,sound}.md`, `template/STORYBOARD.md`; `skills/painted-animation/template/ANIMATION_GUIDE.md` | 1920×1080 layout grid (margins 140/1780, nothing below y 950); "every shot has a mechanism"; facts are sacred, so illustration is labelled SCHEMATIC; silence on half the cuts; count frames per "read" | Storyboard columns: mechanism, SCHEMATIC flag |
| benjoox/awesome-ai-motion-graphics (MIT, own templates) | `prompts/{director-brief, render-review, reference-analysis, explainer, data-story, kinetic-type, paper-collage, ui-morph, multi-format-delivery}.md`; `workflows/README.md` | Short fill-in briefs:<br>• data-story = baseline → change → hold<br>• kinetic-type = N phrases, each with one motion idea<br>• explainer arc = familiar → mechanism → worked example → recap<br><br>Also the frame-order determinism check | Brief snippets in the skill's planning step |
| remotion-dev/skills (Remotion License, paraphrase only) | `remotion-markup/{timing,transitions,text-highlights,motion-blur,light-leaks,effects}.md`, `remotion-create/video-layout.md`, `remotion-maps/techniques/*`, `remotion-render/transparent-videos.md` | API-correct Remotion-native implementations and transparent render flags (`--codec=vp9 --pixel-format=yuva420p`). Layout floors (scaled ×1.78 to 1920): key text ≥ 80 px from the sides | Engine docs, not style |
| docusphere (no licence) | `SKILL.md` | Beat-sheet CSV columns; STYLE once / ACTION per clip / locked AVOID | Ideas only, for Seedance B-roll prompts |
| claudevideo.org (no licence on prompts) | `/guides/claude-opus-5-5-video-prompts` | Prompt anatomy: format, subject, audience, visual system of 2–4 colours, numbered scenes with time ranges, determinism requirement | Ideas only |

---

## 6. Motion rules to adopt (merged, with numbers)

These rules drive the `Pack.motion` tokens and the plan-kit lint. Sources in brackets: HF = HyperFrames, BM = bang-motion, LO = lemo-opuscar, OV = opus-video-skills, RD = remotion-dev/skills. Times are in seconds; 1 frame = 0.04 s at 25 fps.

1. **Ease by role, never one curve everywhere.**
   - Arrivals: expo-out `(0.16,1,0.3,1)`.
   - Camera and colour floods: `(0.65,0,0.35,1)`.
   - Exits and zoom-throughs accelerate: `(0.5,0,0.75,0)`.
   - Linear only for rotation, progress and Ken Burns.
   - [HF, RD]
2. **Asymmetric in/out.** Exits are 40–50 % shorter than entrances. [BM, HF]
3. **Overlap.** The next element starts when the previous one is 30–50 % done. Secondary moves travel 50–70 % as far and start 0.1–0.2 s later. [HF]
4. **Stagger.** Letters 1 frame apart; words 0.06–0.12 s; list items 0.04–0.08 s. [HF, BM, OV]
5. **Springs by damping ratio ζ.** 1.0 = no bounce; 0.7–0.85 = premium; 0.4–0.6 = playful. Never on opacity or colour. Remotion's default spring is ζ 0.5. [HF; derived]
6. **Directional motion blur on fast moves.** Peaks at the fastest frame: 6–12 px on text, 15–20 px full-frame. [HF, BM; already in our engine]
7. **Titles land, then stay dead still.** Life comes from the camera, the world or cut-outs (sway ±22–28 px over 1.3–1.8 s, ±1.5°). [HF, BM]
8. **Reading holds.** 0.5 s + 0.3 s per word; at least 1.8 s and at least the spoken line + 0.6 s; the last line at least 2 s. [HF, LO]
9. **Vary text entries within a film:**
   - Blur 6 → 0 px over 0.13 s, words 0.067 s apart.
   - Grey → ink.
   - `yPercent` 60 → 0 with `scaleY` 1.3 → 1.
   - Caption slam: 1.3 → 1 over 0.13 s.
   - [HF, BM, LO]
10. **Archival push limits.** Photo ≤ 1.06–1.08×, map ≤ 1.9×. Ken Burns must not be the only motion. [LO, BM; matches our ≤ 1.15× ceiling]
11. **Transition kit.** 3–5 kinds per film, each caused by something on screen, never 3 of one kind in a row.
    - Whip: 0.13–0.3 s.
    - Zoom-through: 0.35 s.
    - Colour flood: 0.4 s.
    - Dip: 3 frames at 40 % darker.
    - Light leak: once per film.
    - **Do not adopt** HF's "at most ⅓ of seams are hard cuts": Metromedia mostly cuts hard, per our measurement. [HF, BM, OV]
12. **Liveness.** A strong action within 0.5 s of every cut; nothing flat for more than 1 s; something new every 2–4 s. [LO, HF]
13. **Annotation.** Circles drawn clockwise in 0.5 s ease-out, with the leader label at 60 %. Highlighter in `multiply` at about 0.6 opacity, wiped left to right in 0.3–0.5 s *after* the words land. One keyword per line. [LO, BM, RD]
14. **Stamp and slam.** 2.6× → 1 in 0.09 s, or 1.9× → 1 in 0.16 s. Shake 3–18 px decaying as exp(−14Δt), on the same frame as the flash and the SFX. [LO]
15. **Freeze frame.** 3–4-frame white flash, punch 1.0 → 1.12, saturation to 45 %, brackets close in. [LO]
16. **Numbers.** Count-ups run 1.2–1.6 s in `tabular-nums`, hold, then take their colour on arrival. One number at a time, with the source on screen. [HF, LO]
17. **Explainer accretion.** Each voiceover phrase adds one element, up to 3–5. Every entity named in the script appears on screen. [BM, HF]
18. **Legibility at 1080p.** Nothing below 28–30 px. Body ≥ 44 px; titles 4–9 % of frame height; keep content above y 950 so the caption band stays clear. [BM, HF, OV]
19. **Chart grammar.** Axis → reference line → data → one annotation; one highlighted series; label 2–3 points; no legends or pies. [HF, BM]
20. **Contrast pocket.** The background behind text is at most 25 % or at least 80 % luminance. Atmosphere layers at 15–25 % opacity (5 % disappears in compression). [BM, HF]
21. **Banned tells.** These go in a BANNED line in every plan.md:
    - the same entrance in every scene;
    - titles that drift after they land;
    - everything centred;
    - everything fading and sliding up;
    - glow, purple gradients or glass cards;
    - three cards in a row;
    - a dark void with small things floating.

    HF also bans the cream-paper + serif look. **Do not adopt that ban:** Metromedia uses paper canvases. [HF, BM]

---

## 7. Licence table

**Bold** marks items flagged as non-commercial, attribution-required, missing a licence, AGPL, source-available or otherwise restricted.

| Item | Exact licence | Stars, last push (2026-10-22) | Commercial use for our videos | Notes |
|---|---|---|---|---|
| remotion core + @remotion/effects, transitions, lottie, gif, rive, media | **Remotion License** (source-available). The npm fields read UNLICENSED or "SEE LICENSE IN LICENSE.md" | 66.2k, 2026-10-22 | Free for teams of ≤ 3 employees, otherwise a **Company License** | Already required by our engine |
| @remotion/three, paths, shapes, layout-utils, motion-blur, noise, captions, gsap, rough-notation, rounded-text-box, sfx, animated-emoji | MIT (npm field); animation-utils has a null field (MIT LICENSE file) | same | Yes, but they run on the core above | animated-emoji's assets are **CC BY 4.0** |
| Remotion Elements (45) | Remotion monorepo; no per-element licence | n/a | Same as the core | Verify before relying on it |
| remotion-dev/skills | No LICENSE file (monorepo is Remotion License) | 5.5k, 2026-10-19 | Paraphrase only | |
| Remocn | MIT © 2026 Remocn | 1,627, 2026-10-11 | Yes | Registry fetches are logged (OpenPanel) |
| snapcn | MIT (free tier); Pro is paid | 504, 2026-10-22 | Yes (free items) | |
| RemotionUI | MIT | 72, 2026-10-14 | Yes | |
| remotion-bits | MIT (npm field); **no LICENSE file** | 496, 2026-09-15 | Probably | Weak grant |
| reactvideoeditor/remotion-templates | README says MIT; **no LICENSE file** | 267, 2026-04-21 | Probably | Weak grant |
| clippkit, remotion-animated | MIT | 66 / 226 | Yes | |
| Lexington Motion | **Paid commercial** ($99 / $299) | n/a | With purchase | |
| @paper-design/shaders(-react) 0.0.82 | Apache-2.0 (was **PolyForm Shield 1.0.0** for v0.0.47–0.0.76) | 3,802, 2026-10-21 | Yes; no attribution needed in videos | Pin ≥ 0.0.77 |
| gsap 3.15.0, @gsap/react | **GSAP Standard "no charge" licence** (Webflow); not OSI | GSAP repo 29.6k, 2026-04-13 | Yes, for our own videos | Prohibited: no-code visual animation builders competing with Webflow |
| HyperFrames | Apache-2.0 | 69.6k, 2026-10-22 | Yes | Keep NOTICE and attribution on ports; **telemetry on by default** |
| Manim CE | MIT | 41.8k, 2026-10-20 | Yes | |
| Revideo | MIT (fork of motion-canvas) | 4.1k, 2026-07-15 | Yes | **Telemetry on by default** |
| Motion Canvas | MIT | 19.4k, 2026-07-02 (docs only) | Yes | Dormant |
| bang-motion | MIT | 681, 2026-09-15 | Yes | |
| opus-video-skills | MIT (painted-animation template © John Heibel, MIT) | 288, 2026-09-27 | Yes | |
| lemo-opuscar | MIT (code and docs); **CC BY 4.0** (films and stills); voice tracks excluded | 5.2k, 2026-10-22 | Yes | Credit LemoLab if we reuse a film or still |
| benjoox/awesome-ai-motion-graphics | MIT (own templates; linked prompts keep their rights) | 1, 2026-10-22 | Yes | |
| docusphere/claude-skill-motion-graphics | **None** (README says MIT) | 3, 2026-07-23 | Ideas only | |
| claudevideo.org | **No licence granted** on prompts or videos | n/a | Reference only | |
| lottie-web 5.13.0 | MIT | n/a | Yes | |
| LottieFiles free animations | **Lottie Simple License** (FL 9.13.21) | n/a | Yes; no attribution | No redistribution as standalone files; **some creators add terms** |
| useAnimations | MIT (code and animations) | 1,253, 2026-10-19 | Yes | |
| Noto Animated Emoji | **CC BY 4.0** | noto-emoji 5.1k (repo OFL-1.1 / Apache-2.0) | Yes, with credit | |
| Lordicon free / IconScout free / Lottieflow | **CC BY-ND-based + attribution** / **attribution required** / **no licence text** | n/a | Avoid | |
| lottie-colorify 0.8.0, @lottiefiles/dotlottie-web 0.81.0 | MIT | 47 (2024-11) / 924 (2026-10-21) | Yes | |
| python-lottie | **AGPL-3.0-or-later** | n/a | Offline tool only | |
| Rive community files | **CC BY 4.0** | n/a | Yes, with credit | |
| three 0.186.1, @react-three/fiber 9.8.2, drei 10.7.9 | MIT | n/a | Yes | |
| Sketchfab / Poly Pizza models | **Per model: CC BY 4.0 / CC BY 3.0** (avoid CC BY-NC / ND) | n/a | Yes, with credit | Logos are trademarks |
| devices.css, react-device-frameset | MIT | 2.4k (2023-12) / 111 | Yes | |
| d3-geo / d3-scale / d3-shape | ISC | n/a | Yes | |
| maplibre-gl 6.15.0 / @turf/turf 7.4.0 | BSD-3-Clause / MIT | n/a | Yes | |
| OSM data / Natural Earth | **ODbL (credit)** / public domain | n/a | Yes | |
| EOX Sentinel-2 cloudless 2018+ / Esri / Mapbox imagery | **CC BY-NC-SA** / **Esri MLA** / **Mapbox ToS** | n/a | **Not without checking** | The 2016 EOX layer is CC BY 4.0 |
| COBE, three-globe, react-globe.gl, deck.gl | MIT | 6.0k / 1.6k / 1.5k / 14.7k | Yes | COBE and globe.gl run their own rAF loops |
| visx, recharts | MIT | 21.1k / 27.6k | Yes | |
| ShaderGradient | MIT (npm field); **no LICENSE file** | 2.9k, 2026-09-23 | Probably | Skip |
| Grainient (React Bits) | **MIT + Commons Clause** | n/a | No resale of the component | Skip |
| IBM Carbon motion / Material 3 tokens / Fluent 2 | Apache-2.0 / Apache-2.0 (AOSP) / MIT | n/a | Yes | Numbers only |
| Diffusion Studio / Twick / Onda | **MPL-2.0 + watermark** / **Sustainable Use License** / **FSL-1.1-Apache-2.0** | n/a | Avoid | |

---

## Sources

**Repos (GitHub API, 2026-10-22):**
- github.com/Remocn/remocn
- github.com/paper-design/shaders
- github.com/shadcn-labs/snapcn
- github.com/riaz37/remotion-ui
- github.com/av/remotion-bits
- github.com/reactvideoeditor/remotion-templates
- github.com/heygen-com/hyperframes
- github.com/ManimCommunity/manim
- github.com/midrender/revideo
- github.com/motion-canvas/motion-canvas
- github.com/remotion-dev/skills
- github.com/bangtutorial/bang-motion
- github.com/tuzhechen2005/opus-video-skills
- github.com/docusphere/claude-skill-motion-graphics
- github.com/lemomo-ai/lemo-opuscar
- github.com/benjoox/awesome-ai-motion-graphics
- github.com/greensock/GSAP
- github.com/shuding/cobe
- github.com/vasturiano/three-globe
- github.com/useAnimations/react-useanimations
- github.com/LottieFiles/dotlottie-web
- github.com/picturepan2/devices.css

**npm:** registry.npmjs.org for every `@remotion/*@4.0.537`, plus `gsap`, `@paper-design/shaders-react`, `lottie-web`, `three`, `@react-three/fiber`, `@react-three/drei`, `maplibre-gl` and `cobe`.

**Remotion docs:**
- remotion.dev/elements and /elements/libraries
- /docs/gsap
- /docs/transitions
- /docs/effects/api
- /docs/maps
- /docs/three
- /docs/lottie
- /docs/rive/remotionrivecanvas
- /docs/videos/as-threejs-texture
- /docs/license/faq

**Licences and terms:**
- lottiefiles.com/page/license
- googlefonts.github.io/noto-emoji-files
- lordicon.com/licenses
- rive.app/docs/community/marketplace-overview
- scancode-licensedb.aboutcode.org/gsap-standard-no-charge-2025.html
- carbondesignsystem.com/elements/motion/overview
- naturalearthdata.com/about/terms-of-use
- claudevideo.org/terms

---

## Appendix A. Remocn full catalogue

**Source:** `registry.json` at Remocn/remocn `fd2d301`. The descriptions are Remocn's own, used under MIT.

**Totals:** 299 non-icon registry items. There are also 101 animated Lucide icons (`@remocn/icon-<name>`, with props `animation: draw|action|both`, `loop`, `speed`, `size`, `color`, `strokeWidth`).

**How to read the table:**
- **Install** any item with `npx shadcn@latest add @remocn/<name>`, or vendor it from the clone.
- **Deps:** `-` means remotion only. A `+x` entry is a Remocn item pulled in automatically.
- **Deterministic:**
  - `len=Sequence dur` means the timing stretches to the Sequence length.
  - `WebGL` means render with `--gl=angle`.
  - `html-in-canvas` means it needs Chrome's experimental API; other browsers get a CSS fallback.
- **Tailwind:** no item uses Tailwind classes.

**typography (71)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| soft-blur-in | Per-character fade-in with a gentle blur and upward motion. Apple's signature hero-title reveal. | - | Y |
| per-character-rise | Letters slide up from below with no blur — crisp, deliberate, kinetic. | - | Y |
| bottom-up-letters | Letters rise from below in a pronounced staircase, one symbol at a time, with zero blur. | - | Y |
| top-down-letters | Letters descend from above in a pronounced staircase, one symbol at a time, with zero blur. | - | Y |
| spring-scale-in | Words pop in with a soft overshoot scale, like a physical spring settling into place. | - | Y |
| micro-scale-fade | A calm, tiny scale pop used as subtle premium polish for labels and headings. | - | Y |
| scale-down-fade | Subtle premium settle-in with a restrained scale-down fade on exit. | - | Y (len=Sequence dur) |
| blur-out-up | Words arrive clean and depart upward with increasing blur for airy exits. | - | Y (len=Sequence dur) |
| focus-blur-resolve | A premium focus pull from heavy blur to crisp text, then a soft blur-out exit. | - | Y (len=Sequence dur) |
| line-by-line-slide | Each line enters from the left with a staggered slide and exits to the right for a flowing paragraph reveal. | - | Y (len=Sequence dur) |
| per-word-crossfade | Words gently fade into place one after another, with a short vertical drift for a calm keynote rhythm. | - | Y |
| word-stream | Voiceover-paced phrases that build word by word — the next word looms as a blurred ghost before it resolves, then the phrase cuts away. | - | Y |
| word-push | A phrase builds from its first word centered: each next word drives in from the right and pushes the line left, easing into the new center. | - | Y |
| sheen-slide-in | A title glides in from the right with an exponential settle and a slow final creep to center, while a gradient sheen sweeps once through the glyphs. | - | Y |
| squeeze-in | Characters appear one by one on a tight stagger; when the last one lands, every letter gap compresses as one and the word squeezes together. | - | Y |
| fog-rise | Display text resolves out of fog: characters sharpen from heavy blur center-out with vertical streaks dissolving above them, as if rising along the z-axis. | - | Y |
| caret-swap | A gradient caret swells into a block that consumes the first phrase right-to-left, collapses back and types the second phrase out with a blinking caret. | - | Y |
| zoom-words | A close-up word reveal: huge words fade into a long line while the camera rides the write head, the line streaming off-frame as the shot eases into focus. | - | Y |
| centered-word-build | Words appear sharply from below while the centered phrase pushes cumulatively closer on every beat, then clears through a soft left-to-right opacity wipe. | - | Y |
| inline-pill-takeover | A clipped pill expands inside a sentence, physically pushes the surrounding words apart, removes them through blur and takes over the frame with a fast camera punch-in. | - | Y |
| typed-split-wipe | A centered cursorless type build holds, then exits through opposing fixed-layout glyph wipes that leave the anchor visible longest. | - | Y |
| shadow-sweep-text | A line rises up and left while one dense dark shadow uncovers it and a second shadow sweeps back across it for the exit. | - | Y |
| outline-fill-track-text | A rising lead word gives way to an outlined value that fills from left to right while both travel on one continuous track. | - | Y |
| gradient-scale-cut-text | An oversized gradient reveal snaps to a separate compact blurred line that settles left while the reveal continues. | - | Y |
| rush-type | A resting white word blasts through vertical scale motion, separating into energy-conserving RGB shutter trails before the next word resolves. | - | Y (WebGL) |
| extrude-pop | A flat word pops up out of the plane on a solid colored 3D body, no camera involved. | - | Y |
| fade-through | A Material-style content transition: old fades out, new fades in with a soft delay. | - | Y |
| shared-axis-y | Per-word hard-cut transition with staircase timing for sharp editorial swaps. | - | Y |
| shared-axis-z | Scale-based shared-axis transition for focus shifts and context depth. | - | Y |
| short-slide-right | The whole phrase glides in from the left as one compact move while words reveal in sequence through opacity. | - | Y |
| kinetic-morph-text | Letters lift, rotate, and softly reshape into editable phrases with sampled outline trails. | - | Y |
| kinetic-warp | A coarse mesh warp bends a whole word in staccato beats, one axis per keyframe. | - | Y (canvas2D) |
| kinetic-center-build | A word appears in the center; each new word enters from the right and pushes the line until the full phrase locks centered. | - | Y |
| short-slide-down | Each new word drops in from above into its own line and pushes the stack downward until a centered three-line composition locks in place. | - | Y |
| typewriter | Character-by-character text reveal with a deterministic blinking cursor. | +remocn-ui +caret | Y |
| inline-highlight | Animates one word inside a sentence from a base color to a brand color. | - | Y (len=Sequence dur) |
| stretch-in | Letters fly in from off-canvas and smear horizontally on the way — a vertex-lag deformation, not a scale. | opentype.js | Y (fetches gstatic TTF) |
| strikethrough-replace | Draws a strike line across old text then reveals new text in its place. | - | Y (len=Sequence dur) |
| staggered-fade-up | Words fade in and slide up one after another with a configurable delay. | - | Y |
| mask-reveal-up | Lines reveal upward with a soft masked feel and compact stagger. | - | Y (len=Sequence dur) |
| tracking-in | Letter-spacing collapses and blur clears with a springy motion. | - | Y |
| shimmer-sweep | Light shine sweeps across muted text via background-clip:text. | - | Y (len=Sequence dur) |
| marker-highlight | Colored marker block draws behind a phrase as the text color shifts. | - | Y |
| slot-machine-roll | Vertical reel scrolls characters from one value to another. | - | Y |
| matrix-decode | Random scramble resolves left-to-right into the target text. | - | Y |
| rgb-glitch-text | Three RGB-offset text copies jitter for a brief glitch window. | - | Y |
| infinite-marquee | Seamlessly looping horizontal text strip with optional stroke style. | - | Y |
| gooey-morph | Bars fly in Tetris-style, land as a row, and melt into a word through a gooey blur-and-threshold morph. | - | Y |
| rolodex-flip | Cycles a word through a list of values with a 3D rolodex card flip while an invisible sizer keeps the line width and baseline stable. | - | Y |
| value-swap | Swaps a value in place with a vertical slide — the old value exits up as the new one enters from below while an invisible sizer keeps the width stable. | - | Y |
| perspective-marquee | A 3D-tilted infinite marquee with depth-of-field blur on items rolling toward the horizon. | - | Y |
| perspective-squeeze | Two lines of heavy type endlessly trade height while corner-pinned perspective bends the flat stack into receding planes. | - | Y |
| number-wheel | Mechanical odometer that rolls an integer up or down to its target, direction inferred from the values. | google-fonts | Y (GFont; len=Sequence dur) |
| rolling-number | Odometer where every place rolls at its own speed, new places rising into view, settling exactly on the target value. | google-fonts | Y (GFont; len=Sequence dur) |
| chromatic-wave | A soft wave travels down through the type; where it crosses, the letters ripple and split into RGB fringes. | - | Y |
| handwrite | Handwritten text laid down letter by letter on a quantized stop-motion clock, each glyph keeping its own slant and baseline wobble. | google-fonts +stop-motion | Y (GFont) |
| ink-underline | A hand-dragged brush underline that sweeps itself across in a few stop-motion poses, thinning to a dry tail. | +stop-motion +brush | Y |
| hand-count | A number that counts up in stop-motion poses, rewritten by hand at every pose and freezing still once it lands. | google-fonts +stop-motion | Y (GFont) |
| type-fossil | A readable word carries layers of fine contours, revises itself, then compresses into a clean typographic imprint. | - | Y |
| shader-text-reveal | Reveal words through the original OpenShaders hero shader, then settle into white type. | - | Y (WebGL) |
| inline-word-roll | Roll through words beside a fixed prefix with accelerating timing and smoothly centered width. | - | Y |
| selection-snap | A thin word in a loose viewfinder snaps into a design-tool selection while it goes from Thin to Black, pops its handles and counts up a size badge. | google-fonts | Y (GFont) |
| echo-stack | A word focuses in at the center while outline copies of it unfold above and below and keep drifting, like the one clear line on a spinning drum. | google-fonts | Y (GFont) |
| type-wall | Rows of one word fill the frame, run in alternating directions at different speeds in heavy, narrow and outline faces, with an accent band through the middle. | google-fonts | Y (GFont) |
| ring-text | Text runs around a tilted 3D band that spins, reading on the near side and mirrored on the far side. | google-fonts | Y (GFont) |
| period-drop | A word rises out of its line, then a colored dot falls from above the frame, bounces with squash and stretch, and settles as the period. | google-fonts | Y (GFont) |
| outline-trace | Every glyph contour draws itself as a stroke, letter by letter, then the fill wipes up inside each letter and the stroke fades into it. | opentype.js | Y (fetches gstatic TTF) |
| glyph-anatomy | A word builds as in a font editor, with metric guides, anchors along each contour and Bézier handles that pull straight segments into curves before the glyphs fill. | opentype.js, google-fonts | Y (fetches gstatic TTF; GFont) |
| stripe-type | A word cut into horizontal bands, as in the IBM logo, slides together from alternating sides and locks, then can pass on through. | google-fonts | Y (GFont) |
| path-ride | A line draws itself along a curve with the text riding behind its head, then the curve pulls taut and the text settles on a straight, centered baseline. | google-fonts, paths | Y (GFont) |
| type-repeater | An After Effects style repeater on a word, where copies unfold into a tunnel, a spiral or a fan behind it, breathe, then fold back into the word. | google-fonts | Y (GFont) |

**captions (31)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| caption-karaoke | Transcript captions where each word fills with colour left to right exactly as it is spoken, the whole phrase readable before the voice reaches it. | captions +caption-core | Y |
| caption-highlight-box | A solid box travels behind the word being spoken, sliding from word to word as the voice moves on. | captions +caption-core | Y |
| caption-active-pop | The word being spoken turns to the accent colour and springs up in scale, then settles back as the voice moves on. | captions +caption-core | Y |
| caption-word-pop | One large word at a time, each popping in on a spring the moment it is spoken. | captions +caption-core | Y |
| caption-bounce-in | Each word springs up into place with a little overshoot the moment it is spoken, and the phrase builds word by word. | captions +caption-core | Y |
| caption-blur-in | Each word resolves out of a soft blur the moment it is spoken, for captions that arrive quietly. | captions +caption-core | Y |
| caption-rise | Each word slides up out of a mask at its baseline the moment it is spoken, with no bounce and no scale. | captions +caption-core | Y |
| caption-typewriter | Each word types out character by character at the pace it is spoken, with a caret that blinks while the speaker pauses. | captions +caption-core | Y |
| caption-slot | One short line at a time, each new phrase rolling up into place as the previous one rolls out the top. | captions +caption-core | Y |
| caption-subtitle | Classic broadcast subtitles, a whole phrase on a translucent plate, with no word-level animation at all. | captions +caption-core | Y |
| caption-dim-progress | The whole phrase sits on screen dimmed and each word brightens the moment it is spoken, with no motion at all. | captions +caption-core | Y |
| caption-underline | A bar slides under the word being spoken, travelling from word to word while the text itself stays untouched. | captions +caption-core | Y |
| caption-scramble | Each word arrives as random glyphs at the moment it is spoken and decodes left to right into the real letters. | captions +caption-core | Y |
| caption-weight | The word being spoken swells from a light weight to a heavy one and relaxes as the voice moves on, with no layout shift. | captions +caption-core | Y |
| caption-emoji | An emoji pops up above a chosen word the moment it is spoken and stays until the phrase leaves. | captions +caption-core | Y |
| caption-speaker | Dialogue captions where every phrase takes its speaker's colour, so a conversation reads like a script. | captions +caption-core | Y |
| caption-stack | Kinetic captions stacked a couple of words per line, with the keyword of each page set large on its own line. | captions +caption-core | Y |
| caption-outline | Heavy-stroked captions that stay readable over any footage, with the spoken word switching to a contrast colour and nothing else moving. | captions +caption-core | Y |
| caption-marker | Plain captions where the words that matter get a highlighter swipe the moment they are spoken. | captions +caption-core | Y |
| caption-stamp | Plain captions where the words that matter slam down as a rubber stamp the moment they are spoken. | captions +caption-core | Y |
| caption-handwrite | Each word is inked in by hand from left to right at the pace it is spoken, every word sitting at its own slight angle. | captions +caption-core | Y |
| caption-redact | The whole phrase starts blacked out like a declassified file, and each bar pulls away the moment its word is spoken. | captions +caption-core | Y |
| caption-prosody | Word size follows the delivery, so drawn-out words land large and rushed words stay small, and the rhythm of the voice is visible with the sound off. | captions +caption-core | Y |
| caption-timeline | The whole transcript laid out on a scrolling time strip that slides under a fixed playhead, so every pause shows up as space between words. | captions +caption-core | Y |
| caption-teleprompter | The whole transcript scrolls smoothly through a short window with the current line centred, past lines fading above and the next line waiting below. | captions +caption-core | Y |
| caption-knockout | A solid plate with the words cut clean through it, each word punching out the moment it is spoken so the footage shows through the letters. | captions +caption-core | Y |
| caption-slice | Each word arrives cut in two, the top half sliding in from the left and the bottom from the right, locking together the moment it is spoken. | captions +caption-core | Y |
| caption-cube | Each new phrase turns into view as the next face of a 3D cube, the previous phrase rotating up and away on a horizontal hinge. | captions +caption-core | Y |
| caption-split-flap | Every letter sits on its own flap tile and clatters through a few characters before landing the moment the word is spoken, like a station departure board. | captions +caption-core | Y |
| caption-label-maker | Each phrase is punched letter by letter into a strip of embossing tape at the pace it is spoken, the tape feeding out as the words arrive. | captions +caption-core | Y |
| caption-drop | Each word falls into place from above and bounces as it lands the moment it is spoken, and the whole phrase drops out of frame when the speaker pauses. | captions +caption-core | Y |

**transitions (26)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| lens-zoom | A hard cut disguised as a lens punch-in: barrel distortion, zoom blur, chromatic split and camera shake around the splice. | transitions | Y |
| swirl-dissolve | A swirl shader transition that unwinds open and winds shut to reveal the next scene. | transitions +shader-swirl | Y (WebGL(paper)) |
| dither-dissolve | A dithering shader transition that dissolves one scene into the next. | transitions +shader-dithering | Y (WebGL(paper)) |
| perlin-dissolve | A perlin-noise shader transition that sweeps its noise threshold to dissolve one scene into the next. | transitions +shader-perlin-noise | Y (WebGL(paper)) |
| smoke-dissolve | A smoke-ring shader transition that expands the ring outward to reveal the next scene. | transitions +shader-smoke-ring | Y (WebGL(paper)) |
| wave-wipe | A grain-gradient wave that sweeps up across the frame, covering the outgoing scene and revealing the next one from below. | transitions +shader-grain-gradient | Y (WebGL(paper)) |
| ripple-zoom | A grain-gradient ripple transition that flies the camera through the center of the rings while the next scene approaches from the depth. | transitions +shader-grain-gradient | Y (WebGL(paper)) |
| grain-dissolve | A grain-gradient shader transition that disintegrates the outgoing scene into soft grainy shapes and condenses the next scene out of the noise. | transitions +shader-grain-gradient | Y (WebGL(paper)) |
| warp-dissolve | A domain-warp shader transition that melts the outgoing scene into a folding color field and straightens back out into the next. | transitions +shader-warp | Y (WebGL(paper)) |
| whip-pan | A whip-pan transition that flies both scenes through the frame in one move with velocity-based motion blur. | transitions | Y |
| push-through | A dolly transition that blows the outgoing scene past the camera while the next one approaches from the depth. | transitions | Y |
| focus-pull | A rack-focus transition that defocuses the outgoing scene into a bright blur and resolves the next one into focus. | transitions | Y |
| zoom-blur | A depth punch-in transition that pushes the outgoing scene through the viewer while the incoming one resolves out of blur. | transitions | Y |
| page-turn | The exiting scene swings up and away like a notebook page in stop-motion poses, staying above the scene it reveals. | transitions | Y |
| ascii-dissolve | Dissolve one scene into the next through a drifting field of ASCII glyphs. | transitions | Y (canvas2D) |
| caret-wipe | Sweep a typing caret across the frame, wiping the outgoing scene into the next. | transitions | Y |
| icon-scatter | Scatter a field of icons over the cut, hiding the scene swap at the field's peak. | transitions | Y |
| slide-swap | A scene sequencer where the outgoing content is shoved off on an accelerating curve and the next springs in from the opposite edge, on one canvas, with no overlap. | - | Y |
| spring-settle | A scene sequencer where the outgoing scene shrinks away as one group, the stage holds empty for a beat, and the next scene's items land staggered from above-1 scale. | +scene-motion | Y |
| ember-burn | The outgoing frame catches fire where it is brightest, boils in the heat, chars at the rim, and blows away as sparks carrying its own colour. | transitions +canvas-presentation | Y (html-in-canvas+CSS fallback) |
| displacement | The frame breaks into a grid of cells that shear apart into offset, colour-fringed tiles under film grain, then settle back carrying the next scene. | transitions +canvas-presentation | Y (html-in-canvas+CSS fallback) |
| grid-wave | A wave travels across the frame raising the picture into a grid of solid blocks with lit tops and shaded sides, which set back down carrying the next scene. | transitions +canvas-presentation | Y (html-in-canvas+CSS fallback) |
| particle-dissolve | The frame is ground into drifting grey dust whose specks carry real fragments of the picture, and the next scene coalesces back out of the same dust. | transitions +canvas-presentation | Y (html-in-canvas+CSS fallback) |
| glitch-cut | A broadcast-glitch hard cut: the frame tears into displaced slices with channel split and corrupted blocks, and the incoming scene takes over slice by slice at the peak. | transitions +canvas-presentation | Y (html-in-canvas+CSS fallback) |
| shader-seam | Dissolve a stationary OpenShaders material to uncover the next scene. | transitions | Y (WebGL) |
| shader-spiral-pass | Accelerate into the hero spiral and emerge through its soft center into the next scene. | transitions +shader-light-tunnel | Y (WebGL) |

**filters (10)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| hologram | Play a scene as a projection: a ghost double shimmers off the image, emission lines structure it, and only what is bright enough carries through the dark volume it hangs in. | +canvas-presentation | Y (html-in-canvas+CSS fallback) |
| security-cam | Run a scene through a cheap recorder: macroblocks flatten under a starved bitrate, colour resolution collapses to half the luma, blacks crush and shadows crawl with sensor noise. | +canvas-presentation | Y (html-in-canvas+CSS fallback) |
| camera-lens | Put a scene behind real glass: resolution falls off toward the corners, highlights bloom through the optics, colour fringes at the edges — a screencast that reads as filmed rather than rendered. | +canvas-presentation | Y (html-in-canvas+CSS fallback) |
| underwater-ripple | Hold a scene under moving water: every pixel is read through a layered refraction field that closes on a whole number of cycles, with colour fringing where the water bends hardest. | +canvas-presentation | Y (html-in-canvas+CSS fallback; len=Sequence dur) |
| halftone-print | Print a scene onto paper: each colour separates onto its own rotated screen of dots sized by the ink under them, slightly out of register the way a real press runs. | +canvas-presentation | Y (html-in-canvas+CSS fallback) |
| ascii-render | Redraw a live scene as ASCII: the frame divides into glyph cells and each one becomes the character matching the brightness of the picture inside it. | +canvas-presentation | Y (html-in-canvas+CSS fallback) |
| pixelate-region | Cover rectangles of a scene with an opaque mosaic while the rest passes through untouched — redact keys, addresses and personal data before a demo goes out. | +canvas-presentation | Y (html-in-canvas+CSS fallback) |
| sustained-glitch | Broadcast corruption held over a scene in scheduled bursts: slices tear sideways, channels split, and blocks fill with picture pulled from somewhere else — then the frame rests clean until the next hit. | +canvas-presentation | Y (html-in-canvas+CSS fallback) |
| crt-screen | Put a scene behind curved glass: the picture bulges out to the corners, an RGB phosphor mask and scanlines ride the curve, bright areas flood the mask, and the tube falls away into darkness at the rim. | +canvas-presentation | Y (html-in-canvas+CSS fallback) |
| vhs-filter | Hold a scene under analog tape: chroma bleeds sideways off every edge, rows wobble out of line, the bottom of the frame tears on the head switch, and luma noise settles over all of it. | +canvas-presentation | Y (html-in-canvas+CSS fallback) |

**effects (10)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| simulated-cursor | Animated mouse cursor moving between waypoints with click ripple feedback. | - | Y (len=Sequence dur) |
| radial-burst | Sculptural ribbons twist into a tilted ring and sweep outward through contour echoes for an expressive product introduction. | - | Y |
| confetti | Deterministic confetti burst for Remotion — seeded particles with gravity, spin, and flutter so every render is identical. Fire it on any frame as a celebratory overlay. | - | Y |
| paper-wobble | Per-pose reshoot jitter that makes any content feel hand-placed on a desk. | +stop-motion | Y |
| ink-arrow | A hand-drawn brush arrow that sweeps itself from one point to another, thickening into the head that pops on the final poses. | +stop-motion +brush | Y |
| crumple-toss | Crushes an element into a ball of paper and throws it out of frame on an arc, leaving the scene around it running. | +stop-motion | Y |
| scribble-circle | A brush circle swept around a region of the frame, opening thin and closing thick, with grain breaking up the dry opening. | +stop-motion +brush | Y |
| tv-power-off | End a scene the way a tube does: the picture collapses into a glowing horizontal line, the line pinches to a phosphor dot, the dot decays, and the frame is left dead black. | +canvas-presentation | Y (html-in-canvas+CSS fallback) |
| cursor-gravity | A rounded triangular cursor tugs a button out of the screen edge with pulsed elastic resistance. | - | Y |
| keystroke | Physical keycaps rise in for each shortcut, press in real order with the modifiers held while the letter taps, spring back with a small capped overshoot, and leave after an idle hold, firing on the same frames as the remocn-ui steps they trigger. | - | Y |

**motion-graphics (6)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| truchet-flip | Quarter-circle Truchet tiles snap a quarter turn as a wave crosses the grid, rerouting continuous lines until they settle into concentric loops, a calm field, or a circle of small rings. | - | Y |
| mondrian-split | Black lines cut the frame into a seeded De Stijl grid, primaries wipe into its cells, the grid reflows like rubber, and one cell pushes its own lines out past the edges to become a clean color field or the next scene. | - | Y |
| bauhaus-build | Flat Bauhaus circles, arcs, squares and bars tumble corner over corner on a hidden grid into an asymmetric frieze, then rebuild into two friezes around an open band for the title. | - | Y |
| squiggle | A flat line draws itself along a straight course as a traveling wave whose crests swim forward and calm down as the head runs out, in wave, zigzag, loop or coil shapes, then erases toward its end point. | - | Y |
| speed-lines | Parallel streaks trail an element as it flies in at its real speed, the element stretching with that speed and landing with a squash and a small bounce as the streaks die, or radial lines rush in from the frame edges and snap onto one point for a manga-style impact frame. | - | Y |
| trim-burst | A ring of short straight strokes shoots out from a point like Trim Paths: each end races ahead on a hard-braking ease-out while its start holds, then chases it on a smoother ease-in-out, so every stroke grows, travels and zips shut at its outer distance. | - | Y |

**layout (4)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| chat-to-preview-layout | Two-column layout where chat shrinks and preview expands. | - | Y (len=Sequence dur) |
| backdrop | Configurable full-frame background (color / gradient / image / live component) with Screen Studio-style padding and a rounded, shadowed content frame. | - | Y |
| drift | A slow linear camera push-in wrapper that scales its scene from 1 to 1+grow across the sequence so no frame is ever static. | - | Y (len=Sequence dur) |
| stage | Place a screenshot, recording, or long page on a perspective studio plane and direct an integrated camera across it with timeline keyframes. | +scene-motion | Y |

**ui-blocks (12)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| animated-line-chart | Line chart whose SVG path draws on from left to right with a leading dot. | - | Y (len=Sequence dur) |
| animated-bar-chart | Bars spring up from the baseline in a staggered cascade. | - | Y |
| terminal-simulator | Terminal window that types out commands and rolls old lines off the top. | - | Y |
| terminal-cursor-zoom | Camera locked to the typing cursor, dollying across a terminal as a command types at high zoom. | +terminal-simulator | Y |
| glass-code-block | A premium frosted-glass code editor window with a regex tokenizer and line-by-line stagger reveal. | - | Y |
| glass-code-walk | A camera that scans a glass code block top to bottom as it types, then pulls back to a centered hold. | +glass-code-block | Y |
| paper-sticker | A taped paper chip that slaps onto the scene over two stop-motion poses, keeping a hand-placed tilt and per-pose wobble. | +stop-motion | Y |
| polaroid | An instant-photo frame with a handwritten caption for video, images, or live compositions. | +stop-motion +handwrite | Y |
| check-list | A handwritten checklist that writes itself out in full, then ticks and strikes through every done item, one at a time. | +stop-motion +handwrite | Y |
| reel | A fixed centered card where images stack on the z-axis and each blooms open over the last via a centre-out mask. | - | Y |
| search-reveal | Expanding construction circles snap into a search pill, type editable text, and reveal an abstract graphic panel. | - | Y |
| code-morph | A flat code editor that morphs between versions of a file, gliding each surviving token to its new line and column while removed code dissolves and new code fades in. | - | Y |

**compositions (3)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| ecosystem-constellation | A central logo orbited by integration satellites with pulsing data lines. | - | Y |
| live-code-compilation | Split-screen where typed code on the left snaps a live UI preview on the right, HMR-style. | - | Y |
| infinite-bento-pan | A camera diagonally drifts across an oversized bento grid behind a soft vignette. | - | Y (len=Sequence dur) |

**shaders (19)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| shader-water | Caustic water-surface ripples with subtle refraction. | paper-shaders | Y (WebGL(paper)) |
| shader-spiral | Rotating spiral arms radiating from the center. | paper-shaders | Y (WebGL(paper)) |
| shader-liquid-metal | Molten metallic surface with flowing specular highlights. | paper-shaders | Y (WebGL(paper)) |
| shader-color-panels | Overlapping translucent color panels sliding past each other. | paper-shaders | Y (WebGL(paper)) |
| shader-neuro-noise | Organic neural-web noise field that slowly morphs. | paper-shaders | Y (WebGL(paper)) |
| shader-perlin-noise | Classic Perlin noise clouds drifting across the frame. | paper-shaders | Y (WebGL(paper)) |
| shader-simplex-noise | Simplex noise flow field, smoother than Perlin. | paper-shaders | Y (WebGL(paper)) |
| shader-voronoi | Animated Voronoi cells shifting and re-tessellating. | paper-shaders | Y (WebGL(paper)) |
| shader-dot-orbit | Dots orbiting on concentric paths across the frame. | paper-shaders | Y (WebGL(paper)) |
| shader-dithering | Ordered-dither shading over an animated gradient field. | paper-shaders | Y (WebGL(paper)) |
| shader-god-rays | Volumetric light rays radiating from an off-screen source. | paper-shaders | Y (WebGL(paper)) |
| shader-smoke-ring | Soft smoke ring curling and dissipating in place. | paper-shaders | Y (WebGL(paper)) |
| shader-metaballs | Organic blobs merging and splitting like lava. | paper-shaders | Y (WebGL(paper)) |
| shader-pulsing-border | Glowing border frame that pulses around the edges. | paper-shaders | Y (WebGL(paper)) |
| shader-caustics | A field of refracted light — the bright filaments light makes through a rippling surface. | - | Y (WebGL) |
| shader-gem-smoke | Paper's Gem Smoke shader driven by the frame — smoke flowing behind and inside a glassy logo. | paper-shaders | Y (WebGL(paper)) |
| shader-strata | Fine horizontal sediment layers displaced by fbm noise, each drifting at its own depth. | - | Y (WebGL) |
| shader-weave | A woven substrate of warp and weft threads crossing on a domain-warped grid, with a travelling sheen. | - | Y (WebGL) |
| shader-light-tunnel | Fly straight through a tunnel made from the original OpenShaders hero shader. | - | Y (WebGL) |

**Shader presets (40)**: standalone colour-preset items that pull in their base shader (`@remocn/<base>-<preset>`):

- shader-mesh-gradient: (default), dusk, lagoon, peach, aurora, lavender, ember, mint, synthwave, ink
- shader-grain-gradient: (default), sunrise, nebula, orb, horizon, blush, tide, arcade, dune, ultraviolet
- shader-warp: (default), silk, sunset, ocean, marble, acid, cream, deep-sea, rose-gold, storm
- shader-swirl: (default), candy, sunburst, hypno, neon, tide, citrus, ember, lilac, retro

**ui (34)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| spinner | A deterministic spinning arc that loops on the Remotion frame — a pure motion atom with no state. | - | Y |
| caret | A blinking text caret — a controlled vertical bar, or a pure motion atom that blinks deterministically from useCurrentFrame. | - | Y |
| button | A button whose idle/hover/press/loading/success state is a pure function of the timeline; the loading state composes the Spinner motion atom. | +spinner | Y |
| accordion | A disclosure whose opened/closed state is a pure function of the timeline; the panel reveal, chevron, and background are keyframed presets. | - | Y |
| alert-dialog | A modal alert dialog whose opened/closed state is a pure function of the timeline; the backdrop dim and popup zoom are keyframed presets. Self-contained — pair it with the Button as a trigger (see the example). | - | Y |
| dialog | A modal dialog whose opened/closed state is a pure function of the timeline; the backdrop dim and popup zoom are keyframed presets, with a close button and a primary action. Self-contained — pair it with the Button as a trigger (see the example). | - | Y |
| sheet | A side panel whose opened/closed state is a pure function of the timeline; the backdrop dim and right-edge slide-in are keyframed presets, with a close button and a primary action. Self-contained — pair it with the Button as a trigger (see the example). | - | Y |
| drawer | A bottom panel whose opened/closed state is a pure function of the timeline; the backdrop dim and bottom-edge slide-up are keyframed presets, with a drag handle and a primary action. Self-contained — pair it with the Button as a trigger (see the example). | - | Y |
| checkbox | A checkbox whose checked/unchecked state is a pure function of the timeline; the box fill, border, and checkmark draw are keyframed presets. | - | Y |
| radio | A radio whose checked/unchecked state is a pure function of the timeline; the ring border and inner dot pop are keyframed presets. | - | Y |
| switch | A switch whose checked/unchecked state is a pure function of the timeline; the track fill and sliding thumb are keyframed presets. | - | Y |
| input | A text input whose idle/hover/active/typing/invalid state is a pure function of the timeline; the focus ring, border, caret, and value reveal are keyframed presets. | +caret | Y |
| blur-in | A wrapper that reveals a single child with blur + opacity + a directional offset; a pure state atom, theme-independent — its context is a motion config (blur/distance/axis), not a theme. | - | Y |
| field | A static layout family for composing labeled form controls, modeled on shadcn's Field: FieldGroup ▸ Field ▸ FieldLabel / FieldControl / FieldDescription. Reads no frame and holds no state — colors come from the resolved theme. FieldControl is a relative fixed-height slot for the absolute remocn-ui controls (Input, Button). | - | Y |
| select | A select whose opened/closed state is a pure function of the timeline; the trigger reuses the Button primitive and the reveal panel composes SelectItem rows. The panel fade, scale, lift, and chevron are keyframed presets. | +button +select-item | Y |
| select-menu | A vertical option list where exactly one row is highlighted; the highlight bar and left accent slide smoothly between rows. Fully controlled via selectedIndex/state or useSelectMenuTransition. | - | Y |
| tabs | A tabs widget whose active-tab state is a pure function of the timeline; the sliding indicator, label colors, and panel crossfade are keyframed/derived presets. | - | Y |
| dropdown-menu | A dropdown menu whose opened/closed state is a pure function of the timeline; the trigger reuses the Button primitive and the reveal panel composes DropdownMenuItem rows. The panel fade, scale, lift, and chevron are keyframed presets. | +button +dropdown-menu-item | Y |
| cursor | An animated cursor that moves between waypoints, clicks (ripple), and drags. The Cursor renderer is a pure function of a numeric CursorStyle channel; useCursorPath reads the frame and eases the path, ripple, and press phases. | - | Y |
| toast | A toast notification whose hidden/visible state is a pure function of the timeline. The Toast renderer is a pure function of a ToastStyle (opacity, translateY, scale); useToastTransition eases both the slide-in enter and the auto-dismiss exit. Variants default/success/error change the leading icon and its color. | - | Y |
| command-menu | A ⌘K command palette whose opened/closed state is a pure function of the timeline; the panel zoom + backdrop dim are dialog-like keyframed presets. The search row reveals the typed query, the list is filtered by a pure case-insensitive substring on the visible query prefix, and rows reuse the CommandMenuItem row. | +command-menu-item | Y |
| tooltip | A tooltip whose hidden/visible state is a pure function of the timeline. The Tooltip renderer is a pure function of a TooltipStyle (opacity, scale, translate); useTooltipTransition eases both the show and the hide. The static `side` prop sets the enter translate axis and the arrow placement. | - | Y |
| progress | A progress bar whose fill is a pure function of a numeric value channel (value-channel deviation). The Progress renderer takes a clamped 0–100 value; useProgressTransition reads the frame and eases the fill between value steps. Muted track + primary indicator, optional floored percentage label. | - | Y |
| skeleton-block | A shimmer placeholder block — a motion atom (spinner pattern). A directional highlight gradient sweeps across deterministically from useCurrentFrame() and loops seamlessly. Configurable width/height/radius/speed and base/highlight colors. | - | Y |
| skeleton | A skeleton→content crossfade whose loading/loaded state is a pure function of the timeline. The Skeleton renderer is pure (reads no frame); only the composed SkeletonBlock shimmer reads it. SkeletonStyle opacities sum to 1 so the box never dims; real children sit in normal flow and the placeholder (a lines/card layout or a custom node) is an absolute overlay. | +skeleton-block | Y |
| slider | A slider whose fill is a numeric value channel plus a thumb idle/hover/press channel (dual-channel value-channel deviation). The Slider renderer is pure (clamped 0–100 value, thumb scale, grab-ring opacity); useSliderTransition reads the frame and eases both channels — value as a numeric lerp, the thumb visual from its state presets. Muted track + primary range + bordered thumb with a derived grab ring. | - | Y |
| combobox | A combobox whose opened/closed state is a pure function of the timeline; the panel fade/scale/lift are keyframed presets like select. The trigger reuses the Input presets (typed query + caret reveal via an injected inputStyle), the list is filtered by a pure case-insensitive substring on the visible query prefix, and rows reuse the SelectItem row. | +input +select-item | Y |
| popover | A popover/hover-card whose opened/closed state is a pure function of the timeline. The Popover renderer is a pure function of a PopoverStyle (opacity, scale, translate); usePopoverTransition eases both the open and the close. The static `side` prop sets the enter translate axis; renders title + description and/or arbitrary children in a popover card. | - | Y |
| context-menu | A right-click context menu whose opened/closed state is a pure function of the timeline; the panel scales from its top-left corner (the click point) with a fade + lift. No trigger — the caller positions it. Rows reuse the DropdownMenuItem row; items are plain string labels. | +dropdown-menu-item | Y |
| toggle-group | A segmented control whose active value is a pure function of the timeline; a raised thumb SLIDES between segments (position + width derived from a float indicator offset, no jumps) and the labels crossfade color via mixOklch. The tabs precedent without content panels. | - | Y |
| stepper | A horizontal onboarding stepper whose progress is a pure function of a continuous step index (value-channel deviation). Every circle (fill, number, stroke-dash check) and connector (primary fill fraction) derives purely from the float position; useStepperTransition reads the frame and eases position between step indices. | - | Y |
| resizable | Two panels split by a draggable handle, where the split ratio is a numeric channel plus a handle idle/hover/press channel (dual-channel value-channel deviation). The Resizable renderer is pure (clamped 0–1 ratio, handle scale, grab-ring opacity); useResizableTransition reads the frame and eases both channels — ratio as a numeric lerp, the handle visual from its state presets. Horizontal and vertical splits; 1px divider + centered grip pill with a derived grab ring. | - | Y |
| message-bubble | A chat message bubble whose hidden/visible state is a pure function of the timeline. The renderer is a pure function of a MessageBubbleStyle (opacity, translateY, scale); useMessageBubbleTransition eases the rise-in enter. The incoming/outgoing variant resolves bubble color and alignment from the theme, and an optional reaction badge pops in on its own channel. | - | Y |
| typing-indicator | A continuous typing animation: N dots bounce with a staggered sine wave. A motion atom — it reads the frame and takes color, size, gap, and speed props, defaulting to currentColor so it inherits the bubble it sits in. | - | Y |

**ui-flows (8)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| signup-flow | A signup card composition: a real shadcn-style card (header, labeled Full Name / Email / Password / Confirm fields, primary + Google-outline buttons, sign-in footer) whose cursor fills each field top-to-bottom, then clicks Create account (hover → press → loading → success) as a success toast slides in. A pure orchestrator — every channel comes from a composed primitive's transition hook. | +cursor +input +button +toast +field +blur-in | Y |
| ai-prompt-flow | An AI prompt composition: a prompt types into the field, the Generate button runs hover → press → loading, a skeleton shimmer reveals, then crossfades into the generated answer, and a ready toast slides in. A pure orchestrator — the shimmer is owned by the skeleton-block motion atom; every other channel comes from a composed primitive's hook. | +input +button +skeleton +skeleton-block +toast | Y |
| checkout-flow | A cursor-driven checkout card: the card and its fields blur-in, then the pointer flips a billing-cycle toggle, types a card number, ticks the terms checkbox, and presses Pay through to success, ending in a toast. A pure orchestrator — every channel comes from a composed primitive's transition hook. | +toggle-group +input +checkbox +button +field +blur-in +cursor +toast | Y |
| onboarding-stepper-flow | A multi-step onboarding composition: a horizontal stepper advances through panels of input, radio, and switch fields, finishing on a Finish button that runs to success. Panel crossfade derives linearly from the stepper's exposed position channel; every other channel comes from a composed primitive's hook. | +stepper +input +radio +switch +button | Y |
| settings-toggle-flow | A two-column settings card: the card and its controls blur-in, then the cursor flips a switch, opens a select, drags a labeled slider, and clicks Save, ending in a saved toast. A pure orchestrator — every channel comes from a composed primitive's transition hook. | +switch +select +slider +button +blur-in +cursor +toast | Y |
| chat-flow | A messaging composition: an outgoing message types into the composer, the send button presses, and the bubble rises in; the other side shows a typing indicator that swaps into the reply, and reactions pop in. A pure orchestrator — every channel comes from a composed primitive's hook (Input, MessageBubble, TypingIndicator). | +caret +message-bubble +typing-indicator | Y (raw <img> avatars) |
| telegram-chat-flow | A Telegram-styled messaging composition: tailed bubbles (white incoming, blue outgoing) with in-bubble timestamps and delivery checks, a header that flips to 'typing…' while the other side replies, reaction chips, and a Telegram composer that types the outgoing message before sending. Self-contained — it owns its timeline and only composes the caret primitive. | +caret | Y (raw <img> avatars) |
| imessage-chat-flow | An iMessage-styled messaging composition: gray incoming and blue outgoing bubbles with tails, an in-thread typing bubble with dots, a Delivered label, and tapback-style reaction badges. The composer types the outgoing message before sending. Chrome icons come from lucide-react; self-contained otherwise, composing the caret and typing-indicator primitives. | lucide-react +caret +typing-indicator | Y (raw <img> avatars) |

**ai (6)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| claude-chat | Animated Claude chat input — types a prompt character-by-character and the waveform button morphs into a terracotta send button the moment text appears. Warm light/dark themes. | google-fonts +caret +remocn-ui | Y (GFont) |
| chat-gpt | Animated ChatGPT composer — types a prompt into the pill input, the blue voice button morphs into a send button, and the suggestion chips fade out. Light/dark themes. | google-fonts +caret +remocn-ui | Y (GFont) |
| v0 | Animated Vercel v0 composer — types a prompt into the dark textarea and the mic button morphs into a send button. Dark/light themes. | google-fonts +caret +remocn-ui | Y (GFont) |
| claude-code | Animated Claude Code CLI welcome screen — terminal window with a dashed welcome box, recent activity and what's new panels, and a prompt line that types a command with a block cursor. Dark/light themes. | google-fonts +caret +remocn-ui | Y (GFont) |
| opencode | Animated OpenCode TUI welcome screen — two-tone wordmark, an input box with a blue accent bar that types a query, a model status line, and command hints. Dark/light themes. | google-fonts +caret +remocn-ui | Y (GFont) |
| agent-run | Animated brand-neutral AI agent run — a Thinking status and short plan, tool calls whose spinners close into checks while a timer counts real seconds, then a markdown answer with citations and a code block that streams in irregular token bursts. Light/dark themes. | - | Y |

**social (5)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| github-sponsors | Self-drawing Sponsors heart that docks to a header, every sponsor avatar blur-staggering into a grid, then a thank-you headline and a CTA. Single seek-safe timeline, 270 frames at 30fps. | google-fonts +soft-blur-in +blur-out-up | Y (GFont) |
| github-stars | Inertial fly-through of a repo's stargazers with a synced count-up odometer that locks on the total. Horizontal 16:9 or vertical 9:16. | date-fns, google-fonts +number-wheel | Y (GFont; len=Sequence dur) |
| x-follow-card | Animated X profile follow card — spring bounce-in, staggered blur-in, a synthetic cursor that clicks Follow and flips it to Following. Light/dark, horizontal or vertical. | google-fonts +cursor | Y (GFont) |
| x-followers-overview | X follow notifications cycle through as 3D flipping text — '<name> followed you · 7h' — then the total follower count pops in with a confetti burst. Hardcoded sample list (X API ready). Light/dark, horizontal or vertical. | google-fonts +confetti | Y (GFont; len=Sequence dur) |
| logo-enter | A stacked group of round brand chips that spring in one-by-one, then hold. Swap the logos to feature any set of marks. Horizontal or vertical stacking. | - | Y |

**templates (5)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| release-teaser | A 16-second cinematic release teaser with center-out typography, a procedural dimensional mark, moving edge light, and an independent fictional identity. | @fontsource/inter | Y |
| brand-guidelines | An independent 17.9-second identity film with a geometric mark, sliding palette, kinetic type specimens, and original object photography. | @fontsource/manrope, @fontsource/inter +caret | Y |
| workflow-console | An independent 46.8-second release automation demo with typed commands, environment diagrams, pipeline metrics, and an original node mark. | @fontsource/inter, @fontsource/roboto-mono +typed-split-wipe +caret | Y |
| launch-anything | An independent 26.7-second editorial product film with forest-green accents, original photography, seven editable demos, and geometric marks. | @fontsource/manrope +shader-text-reveal | Y |
| fomo-limit-orders | An independent 18-second trading-interface demo with fictional market data, graphite and amber styling, an original stepped mark, and editable camera choreography. | @fontsource/manrope | Y |

**lib (5)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| stop-motion | Quantized stop-motion clock for Remotion. Stepped frames, stepped springs, deterministic hashing, and per-pose paper jitter. | - | Y |
| scene-motion | The motion vocabulary scene content is built from: an exponential travel curve, a separate opacity ramp, three spring easings, and a compressing stagger. | - | Y |
| canvas-presentation | The html-in-canvas scaffolding the canvas transitions and scene filters share: support detection, a full-screen WebGL2 shader fed either both sides of a cut or the single scene a filter wraps, and routing to a CSS fallback where the browser lacks the API. | transitions | Y (html-in-canvas+CSS fallback) |
| caption-core | The timing engine every caption style shares: pages a timed transcript, finds the word being spoken and how far into it the voice is, and decides when a page leaves the screen. | captions | Y |
| remocn-ui | Shared timeline-fold hook, theme context, and color math for remocn UI primitives. | culori | Y |

**undocumented (4)**

| name | what it does | deps | deterministic |
|---|---|---|---|
| brush | Variable-width brush ribbons for Remotion. Pressure taper, grain displacement, and spine samplers shared by the ink marks. | +stop-motion | Y |
| select-item | A select option row whose idle/hover/press/selected state is a pure function of the timeline; the row background, label color, and check icon are keyframed presets. Composed inside the Select panel. | - | Y |
| dropdown-menu-item | A dropdown menu action row whose idle/hover/press state is a pure function of the timeline; the row background and label color are keyframed presets. Composed inside the DropdownMenu panel. | - | Y |
| command-menu-item | A command-palette row whose idle/hover/press/selected state is a pure function of the timeline. Leading icon + label + trailing shortcut kbd. Exports an inline CommandMenuItemRow (reused by CommandMenu) and a standalone CommandMenuItem atom; the row background, label color, and icon color are keyframed presets. | - | Y |
