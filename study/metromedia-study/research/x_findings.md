# What X is sharing about Claude / AI agents for motion graphics and edited short videos

Research window: roughly Oct 2025 to 21 Oct 2026. Goal: inputs for a Claude Code skill that edits **documentary-style tech explainer videos from stock and archival footage** (Metro Media House / Vox / Johnny Harris look).

**Method and caveats**

- X pages are login-walled (HTTP 402). Tweet text and engagement were pulled from the public fxtwitter JSON mirror (`api.fxtwitter.com/<user>/status/<id>`). All numbers are snapshots from **2026-10-21** unless marked otherwise.
- Repo facts (stars, licence) were read from the GitHub pages on the same day. Star counts on aggregator sites often disagree with GitHub, so GitHub figures are used where available.
- Nothing was installed or run. All page content was treated as data.
- "Verdict" means usefulness for **our** skill, which works from real stock and archival footage. It is not a judgment of general quality.

---

## 0. TL;DR

1. **The wave came in three surges.**
   - **Jan 2026:** Remotion Agent Skills (@Remotion, 18.9M views, 38k bookmarks).
   - **Apr 2026:** HeyGen open-sourced HyperFrames (@liu8in, 555k views).
   - **22 Sep 2026 onward:** the Opus 5.5 "motion-designer showreel" craze. Single posts reached 2–15M views.
   Almost all of the viral output is **code-drawn motion graphics**, not edits of real footage.
2. **The pieces closest to our use case are less viral but more useful:**
   - **browser-use/video-use** (transcript-first footage editing, ~29k stars).
   - **OpenMontage's "Documentary Montage" pipeline** (Pexels / Pixabay / Unsplash / Archive.org / NASA / Wikimedia, ~70k stars, AGPL).
   - **A @shengtang135754 post** with a complete prompt for a stock-footage promo built from the Pixabay API. It has 5 chapters, VO, push-ins and crossfades, which is almost exactly our pipeline.
   - **prakhar2603/collage-skill** (Wikimedia Commons sourcing plus an automatic `CREDITS.txt`, cut-outs, Natural Earth maps).
   - **Remotion `/remotion-maps`** and the **HyperFrames `/faceless-explainer` + `/media-use`** skills.
   - **Storyblocks' official MCP** (5 Oct 2026, 10M pre-licensed clips).
   - **NLE bridges:** DaVinci Resolve 21.1 has a built-in MCP (Studio only), plus open-source Premiere and After Effects MCPs.
3. **The best "how to build the harness" content** is @0xMovez's X article "How to build motion design studio with Opus 5.5". It has 3.7M views and 28.5k bookmarks. Its core claim is "The prompt is 10% of the video. The other 90% is the harness." It covers the critique rubric, contact sheets, beat grid, -14 LUFS and determinism checks.
   @trq212 (Claude Code team) is a useful reality check on the "one-shot" claims: the viral prompt behind one demo was about 10k characters, with skills, examples and API keys.
4. **Metro Media House** (@metromedia.house, verified, ~149K IG followers):
   - **Founder:** Saksham Gaur (@whysaksham).
   - **Current format:** 45–90 s vertical, voiceover-led tech-history / founder stories. Many are **sponsored collabs with @usvchq** (AngelList's USVC), with a "comment BOOK" CTA and archival photos.
   - **Tools and fonts:** none are credited publicly.
   - **Third-party lead:** a YouTube tutorial "Edit Viral Instagram Reels Like Metro Media House | After Effect Tutorial | Edit With Madhav" plus a Gumroad "MetroMedia House Project File". This points to After Effects, but the contents couldn't be verified.
5. **Fonts:** no authoritative source names the fonts Vox, Johnny Harris or MMH use on screen. The ones tutorials and font guides cite most often:
   - Bebas Neue and Times New Roman (Johnny-Harris newspaper tutorial).
   - Oswald, Anton and Bebas Neue (documentary / news titles).
   - Playfair Display (doc titles only).
   - Montserrat and Poppins Bold (captions).
   - Newspaper mastheads: Chomsky (OFL), UnifrakturMaguntia, Pirata One.
   **Recommendation:** run font identification on 3–5 MMH reference frames rather than trusting lists.

---

## 1. Timeline of the wave (context)

| Date | Event | Source / engagement |
|---|---|---|
| 24 Jul 2025 | @jasonzhou1993: "Claude code just made this whole video using remotion. One shot." | 201k views, 1,472 likes, 1,899 bookmarks — https://x.com/jasonzhou1993/status/1948355284591956447 |
| 20 Jan 2026 | **@Remotion launches Agent Skills** (`npx skills add remotion-dev/skills`) | **18.87M views, 21.9k likes, 38.2k bookmarks, 2.1k quotes** — https://x.com/Remotion/status/2013626968386765291 |
| 23–26 Jan 2026 | Beginner guides: @itsolelehmann's article "How to create viral animated videos with Claude Code (for non-technical people)" (213k views, 3.4k bookmarks), quoted by Remotion founder @JNYBGR (98k views) | https://x.com/JNYBGR/status/2015708193167479209 |
| 29 Jan 2026 | @joshua_xu_ (HeyGen CEO) promo: a Remotion + Claude tutorial made with HeyGen Video Agent | 173k views — https://x.com/joshua_xu_/status/2016714990242439600 |
| 16 Apr 2026 | **HeyGen open-sources HyperFrames**. @liu8in (Bin Liu, VP Product, HeyGen) posted the article "Agentic Video is HTML" | **555k views, 3.5k bookmarks** — https://x.com/liu8in/status/2044827628700684463 ; repo https://github.com/heygen-com/hyperframes (68.6k stars, Apache-2.0) |
| 28 Apr 2026 | Adobe's "Adobe for creativity" connector lands in Claude chat. It does **not** control the Premiere timeline. | blackhateditors.com write-up |
| 27 May 2026 | Runway hosted MCP (Gen-4.5, Kling, Veo) for Claude | runway.com/news/mcp |
| ~20 Jun 2026 | OpenMontage hits #1 on GitHub Trending | trendshift.io |
| 6 Jul 2026 | @OriSilver: Vox-style animated-ad article (MaxFusion affiliate) | 421k views |
| 8 Sep 2026 | **DaVinci Resolve 21.1 ships a built-in MCP server** (Studio edition only) | blackhateditors.com, citing CineD / Digital Production |
| 22 Sep 2026 | Claude Opus 5.5 launches. The "showreel" prompt wave starts the same week. | see §3 |
| 24 Sep 2026 | @gregpr07 (browser-use founder): "Opus 5.5 + video-use is the best video editor I've used" | 58k views |
| 27 Sep 2026 | @0xMovez full course article | **3.7M views, 28.5k bookmarks** |
| 5 Oct 2026 | Storyblocks official MCP (10M pre-licensed assets) for Claude / ChatGPT | storyblocks.com |
| 8 Oct 2026 | **Claude Motion** beta (code-animated explainers, MP4 export). Team / Enterprise only; no video-gen model. | support.claude.com/en/articles/17454997 |

---

## 2. Useful items for our skill (ranked by relevance)

### 2A. Footage-editing engines (the core of a stock + archival editor)

| # | Item | Posted by / date | Engagement | Links | Verdict |
|---|---|---|---|---|---|
| 1 | **Stock-footage promo prompt (West Lake, Hangzhou)**. Claude Haiku 5.5 searches the **Pixabay API** by keyword and picks one clip of 16 s or less per VO segment. It normalises clips to 1920×1080 at 25 fps, muted, with slightly boosted saturation and contrast. It adds 0.8 s crossfades, a slow push-in per segment, 5 named chapters with top-left chapter labels, and bottom subtitles. BGM sits at volume 0.2 with a 3 s end card, and the VO is generated per segment (Volcano Engine TTS). Cost about ¥4. | @shengtang135754, 10 Oct 2026 | 19.7k views, 208 likes, 277 bookmarks | https://x.com/shengtang135754/status/2108934243636408790 | **Highest direct relevance.** This is a working spec for "VO-segmented stock montage with chapters". Copy its structure: segment table → per-segment clip search → normalise → push-in → crossfade → chapter cards → subs → music duck. |
| 2 | **browser-use/video-use**. It is transcript-first: one ElevenLabs Scribe pass per source produces word timestamps, packed into a ~12 KB `takes_packed.md`. It renders `timeline_view` filmstrip / waveform composites only at decision points. The agent proposes a strategy and waits for approval. It cuts filler, auto-grades each segment, adds 30 ms audio fades at cuts and burns in subs. Overlays come from HyperFrames, Remotion, Manim or PIL, with one sub-agent per animation. It self-evaluates every cut boundary up to 3 times and keeps session memory in `project.md`. | Launch push by @gregpr07 (Gregor Zunic), 24 Sep 2026 | 58k views, 381 bookmarks | https://x.com/gregpr07/status/2102984873351037161 ; https://github.com/browser-use/video-use (~29.4k stars, MIT) | **Very useful architecture** (token-cheap footage reasoning, self-QA). It is aimed at talking-head and raw takes. B-roll and archival sourcing would have to be added. |
| 3 | **OpenMontage, "Documentary Montage" pipeline**. It builds a thematic cut from a **CLIP-indexed corpus of free stock plus open archives**. Sources are Pexels, Pixabay and Unsplash (free keys), plus a **zero-key path via Archive.org, NASA and Wikimedia Commons**. It renders with Remotion (default for data-driven explainers), HyperFrames or FFmpeg. QA covers ffprobe, frame extraction, audio levels, subtitle checks and a "slideshow-risk" score. The example "How Salt Made History" uses animated maps and a timeline. | calesthio (GitHub; README names @calesthioailabs; no X launch post found). Trended Jun 2026. | ~70.4k stars / 9.1k forks per GitHub (aggregators disagree) | https://github.com/calesthio/OpenMontage | **Very useful reference design**, especially the sourcing layer and CLIP indexing. **AGPL-3.0**: borrow ideas, not code, if the skill will be closed or commercial. |
| 4 | **krusemediallc/video-editor-agent**. Its `reel-style-clone` skill reverse-engineers a reference reel frame by frame into `STYLE-GUIDE.md`. Other parts: `recap-video` (best takes plus matched B-roll), `edl-tighten`, sound design, a 4-layer `video-qa` ("verify pixels and dB, not intentions"), a review canvas with timeline comments, and a CapCut draft export. HyperFrames renderer. | GitHub only | 38 stars | https://github.com/krusemediallc/video-editor-agent | **Useful pattern for cloning the MMH look** from reference reels. The QA culture is worth copying. Small project, no licence shown. |
| 5 | **kevinbadi/open-edits**. Its `reverse-engineer` skill measures cuts, shot lengths, motion, palette, loudness and WPM of a reference video, then scaffolds a new `<style>-edit` skill. Includes `fetch_footage.py` (yt-dlp plus 1 fps contact sheet), `fetch_brand_asset.py` (Wikimedia / simple-icons logos), `fetch_figure.py` (face-cropped portraits), `apple_counter.py` (iOS-style rolling odometer for spoken numbers), and typewriter text, punch-ins and whip cuts. Fonts: Oswald Bold, Luckiest Guy, Anton, Bangers, Space Mono, Inter. | GitHub (@KevBuildsApps YouTube) | 43 stars, MIT | https://github.com/kevinbadi/open-edits | **Useful snippets** (counter, reverse-engineer metrics, portrait fetch). yt-dlp footage fetching is a **copyright risk** for archival use. |
| 6 | **DaVinci Resolve MCPs**. Resolve 21.1 (8 Sep 2026) has a **built-in MCP**, Studio only ($295), for analyzing projects, organizing media and batch rendering. **samuelgursky/davinci-resolve-mcp** offers 37 compound / 390 granular tools: timeline assembly, markers, Fusion TextPlus titles, grading, Fairlight, render. Free-edition bridge validated on 21.0.x. | Listed by @thisguyknowsai (Brady Long), 19 Oct 2026 | 3.6k views (list post) | https://github.com/samuelgursky/davinci-resolve-mcp (~3.7k stars, MIT) | **Useful as a human-finishing / hand-off target** (build the assembly, let an editor polish). Not needed for a fully code-rendered pipeline. |
| 7 | **Premiere Pro MCPs**: hetpatel-11/Adobe_Premiere_Pro_MCP (~726 stars, macOS, Claude Code plugin), antipaster/Adobe-Premiere-Pro-MCP (170+ tools, Windows, CEP), ayushozha/AdobePremiereProMCP (script + media scan → timeline), nguyenph88/Premiere-Pro-MCP (UXP + beat detection). | Brady Long list; directories | — | github links above | **Situationally useful.** Only if the team finishes in Premiere. All need a bridge panel running and are third-party. |
| 8 | **After Effects MCPs**: Dakkshin/after-effects-mcp (~250 stars, `uvx after-effects-mcp`), malkawi06/After-Effects-mcp-pro (CEP + frame-grid "vision"), JUNKDOGE-JOE/after-effects-mcp, Arman-Luthra/aftr ("Puppeteer for AE"), LobzyJay/motion-design-with-claude (AE + Blender skills). Per Vagon, there is no official AE skill. E.J. Hassenfratz's post asking for one reportedly drew ~88k views (secondhand). | Various | — | github links | **Moderate.** Lets Claude drive existing AE map / newspaper templates (GEOlayers etc.), but this path is fragile and Windows/macOS-specific. |
| 9 | **Storyblocks MCP** (official, 5 Oct 2026): 10M pre-licensed stock assets as a Claude connector (membership required). **Stockfilm MCP**: 217k vintage 8 mm home-movie clips (1930s–80s), licensed via Pond5 at $79–299 per clip. | Vendor announcements | — | storyblocks.com resources; claudemarketplaces.com/mcp/com.stockfilm/mcp-server | **Useful for licence-clean stock** (Storyblocks) and a period / archival texture source (Stockfilm). |
| 10 | **Runway MCP → "Netflix-style documentary about superintelligence for normies"**. A Claude agent ("Fig") used the Runway MCP to generate footage, giving a 5:15 film. | @gavinpurcell, 25 Sep 2026 | **913k views, 3.7k bookmarks** | https://x.com/gavinpurcell/status/2103304514329854102 | **Partly useful.** Shows agent-orchestrated generated B-roll as filler between real archival shots. Not suitable for factual archival claims. |

### 2B. Graphics-layer renderers and documentary-flavoured skills

| # | Item | Posted by / date | Engagement | Links | Verdict |
|---|---|---|---|---|---|
| 11 | **Remotion Agent Skills**: `/remotion-best-practices`, `-create`, `-markup` (typography / fonts / audio / effects), `-studio`, `-render`, **`-maps`** (static maps, animated routes / markers, GeoJSON, CesiumJS 3D flyovers, Mapbox / MapLibre / MapTiler), `-captions`, `-interactivity`, `-docs`, `-multimedia`. | @Remotion, 20 Jan 2026 | 18.87M views | https://www.remotion.dev/docs/ai/skills | **Core dependency candidate.** `/remotion-maps` covers Johnny-Harris-style routes and zooms. **Licence:** free for individuals and companies with ≤3 employees; paid company licence above that. |
| 12 | **HyperFrames skills**: 21 shipped, including `/faceless-explainer` (text → storyboard → script → narration → per-frame sub-agents → lint / check / snapshot → render) and `/media-use` (resolve music, SFX via Openverse CC0 / CC-BY, logos from official sources, treatments, captions). The catalog has transitions, overlays, captions, charts, maps and effects. CLI includes `lint`, `check`, `snapshot`, `cloud render`, `lambda`. | @liu8in, 16 Apr 2026 | 555k views | https://github.com/heygen-com/hyperframes (68.6k stars, Apache-2.0) | **Core dependency candidate** with a friendlier licence than Remotion. `/faceless-explainer` invents visuals rather than using footage, so a footage-aware variant is needed. |
| 13 | **charlie947/motion-graphics-skills**. Includes **`vox-explainer`** (30–60 s documentary explainer that "finds a source for every fact before drawing", writes the script, adds a voice, renders), `reference-to-motion` (breaks down a reference video → scene-by-scene prompt), `brand-intake` (brand.md / MOTION.md), `animated-chart` (keeps values exact), `reel-export` (1080×1920). HyperFrames export. | Charlie Hills (@charliejhills; newsletter charliehills.substack.com), Sep 2026 | 355 stars, MIT. His 16-graphic post: 136k views (per AY Automate) | https://github.com/charlie947/motion-graphics-skills | **Useful template for skill structure** (brand intake → brief → fact-sourced script). Read `vox-explainer` and `reference-to-motion` first. |
| 14 | **prakhar2603/collage-skill**: `/collage <topic>`. Reads the Wikipedia article and logs `FACTS.md`. `tools/photos.mjs` searches **Wikimedia Commons**, downloads only reusable-licence images and **auto-writes `CREDITS.txt`**. Cut-outs use macOS "lift subject" (fallback: a person-cutout model). Look: torn paper, **old maps from Natural Earth**, halftone, red sticker borders, stamps, marker circles, stop-motion, ffmpeg paper SFX. HyperFrames. | GitHub only | 2 stars, MIT | https://github.com/prakhar2603/collage-skill | **Small but very on-target.** It shows the exact archival-photo sourcing, licence ledger and cut-out pipeline we need. |
| 15 | **haidrrrry/claude-remotion-skill**: five-layer stack (bg → assets → graphics → **colour grade → grain + vignette**). **Ken Burns on every still**, `OffthreadVideo` for footage, word-synced captions, synthesized SFX, mandatory render → extract frames → fix loop ("Never ship unverified"). | GitHub | 558 stars, MIT | https://github.com/haidrrrry/claude-remotion-skill | **Useful component reference** (grain, grade, Ken Burns) for the archival look in Remotion. |
| 16 | **fltman/infofilm**: 5–15 min narrated infographic films in a 1950s newsreel style. Pipeline: research → fact-checked script → ElevenLabs with per-character timestamps → Remotion 4 components (Card, Plate, **Counter**, KineticLyrics) → −14 LUFS master + SRT. Fonts: **Bowlby One SC, Jost, Lobster**. | GitHub | 9 stars, MIT | https://github.com/fltman/infofilm | **Useful pattern** (fact-check gate, Counter component, loudness target). The style itself is too kitsch for MMH. |
| 17 | **Map skills**: iart-ai/map-animation-skills (zoom / orbit / pan, pins, drawn routes, region highlights; Google Earth Studio → AE or GeoJSON / SVG; "Vox-style" 12 fps stutter; 19 stars, MIT). SpaceZephyr/map-motion (real Amap routes, 12 styles; 78 stars). | GitHub | — | https://github.com/iart-ai/map-animation-skills | **Useful** for the map beat. Pair with `/remotion-maps`. |
| 18 | **erduo1998-cell/erduo-broll-loop-engineering**: **SRT-driven B-roll**. Groups subtitle lines by meaning into shots, then a Director → Creators → independent Reviewer loop. Pexels search only when a shot needs ordinary media. HyperFrames by default. | GitHub (Chinese docs) | ~222 stars, MIT | https://github.com/erduo1998-cell/erduo-broll-loop-engineering | **Useful logic** for VO → shot segmentation and reviewer loops. The Claude Code path is marked experimental. |
| 19 | **vincentsch/explainroo**: script.md plus scenes.js, Kokoro TTS, Whisper word timing, Rough.js / Lucide drawings, 6 looks including "editorial". Outputs subtitles, YouTube chapters and a cover image. | GitHub | 622 stars, MIT | https://github.com/vincentsch/explainroo | **Moderate.** Good word-timed scene triggering; drawn rather than footage. |
| 20 | **zerocrew-ai/faceless-video-skill**: research 3–5 sources → 30–90 s script → "editing desk" look (index cards, marker strokes, rubber stamp, word-by-word captions, "one accent colour, one thing moves at a time"). Chroma-keyed cut-outs. HyperFrames. Textures and props CC0, fonts OFL. | GitHub (IG @zerocrew.ai) | 0 stars | https://github.com/zerocrew-ai/faceless-video-skill | **Moderate.** Good art-direction rules and CC0 props; generated imagery rather than archival. |

### 2C. Craft and harness knowledge (read before writing the skill)

| # | Item | Posted by / date | Engagement | Links | Verdict |
|---|---|---|---|---|---|
| 21 | **"How to build motion design studio with Opus 5.5 (Full-course)"**, a 12-step X article. Claims: "prompt is 10% … 90% is the harness". Every film is a pure function `seek(t)`. No `Math.random` (use seeded noise). Something new must happen every 2–4 s. One display face plus one UI face, one accent colour. Banned defaults include centred title on gradient, everything fading in and generic particles. Reference workflow: ffmpeg-extract frames every 0.5 s → write `docs/style_guide.md` (hex palette, type family / weight / tracking, shot lengths, transitions, grain, text in/out). Critique loop: render contact sheets, score 1–10 on hook-in-2 s / phone readability / motion / variety / brand / sound sync, fix the worst 3 and repeat until all are 8 or above. librosa `beats.json`, master to −14 LUFS, and a determinism check (hash the same frame twice). Exports 9:16, 1:1 and 16:9 from one timeline, packaged as a reusable skill. | @0xMovez, 27 Sep 2026 | **3.72M views, 9.6k likes, 28.5k bookmarks** | https://x.com/0xMovez/status/2104216919033192746 (mirror: threadnavigator.com/thread/2104216919033192746/) | **Highly useful.** Its rubric, reference → style-guide step and determinism rules transfer directly to a documentary skill. |
| 22 | **"Claude one-shot this"**: quotes @donaldjewkes' ~10k-character prompt ("good takes plus skills, examples and API keys"). | @trq212 (Thariq, Claude Code team), 23 Sep 2026 | 265k views | https://x.com/trq212/status/2102870353781641416 | **Useful reality check.** Budget for long director briefs, not one-liners. |
| 23 | Opus 5.5 defaults to one `index.html` + Playwright `seek()` + ffmpeg and avoids Remotion unless asked. It extracted beat timestamps with Python and hardcoded them. | @__morse (Tommy Rossi), 25 Sep 2026 | 30k views | https://x.com/__morse/status/2103485566570369333 ; gist https://gist.github.com/remorses/3d467b50a0519ef7859823046dc9c427 | **Useful.** Pin the renderer explicitly in the skill. |
| 24 | Prompt-engineering rules from tests. Prompt order: duration / canvas → framework → exact text in quotes → timestamped beats → style → motion (allowed properties + easing) → end behaviour → setup (bundle fonts and GSAP locally, extract frames before final render). Animate transforms and opacity only. One tween per property. `gsap.set()` start states. ProRes 4444 / WebM for alpha. Bundle webfonts with the weights you need. Includes a **route-map example** that asks for real coordinates and stated data source. | @KangarooHere (roo.beehiiv) | — | https://roo.beehiiv.com/p/claude-motion-graphics-prompts (paid prompt pack: aiunfiltered.gumroad.com/l/claude-motion-graphics-prompts) | **Useful** practical gotchas. |
| 25 | Prompt templates for **Cinematic Documentary** (research outline before animating; maps, timelines, diagrams carry the story), **Geographic Explainer** (global → regional → local camera, accurate labels) and **Data Viz Film** (never invent numbers). Verification: stills at key timestamps as a contact sheet; "Do not assume that code that runs successfully is visually correct." | aiidelist.com | — | https://aiidelist.com/blog/opus-5-5-motion-design.md | **Useful** starting text for sub-prompts. |
| 26 | **Indexes and galleries**: zhuyansen/awesome-claude-video-skills (180–323 repos, security-graded; has Explainers / Map / Captions / B-roll / Editing / NLE-MCP sections). guanmo-ai/awesome-ai-motion (1,218 works with original X links; 248 "educational explainer"). athemeroy/awesome-opus-5-5-videos (424 source posts with prompts). joeseesun/opus-video-prompts. AY Automate gallery (48 posts with views). | Various | 397–565 stars | https://github.com/zhuyansen/awesome-claude-video-skills ; https://github.com/guanmo-ai/awesome-ai-motion ; https://github.com/athemeroy/awesome-opus-5-5-videos ; https://www.ayautomate.com/resources/claude-opus-5-5-motion-graphics | **Useful for discovery.** None has a "documentary from archival footage" category, which is the gap our skill would fill. |

---

## 3. Viral showcase posts (inspiration; mostly hype for this specific use case)

All are Opus 5.5 era unless noted. None uses real archival footage except where marked.

| Post | Date | Views / likes / bookmarks | What it is | Verdict |
|---|---|---|---|---|
| @IterIntellectus: "i asked claude to make a video on western civiization" — https://x.com/IterIntellectus/status/2103212539895017864 | 24 Sep 2026 | **15.16M / 61.5k / 33.7k** (10.6k RTs) | 2:16 history explainer; workflow undisclosed | Shows the **appetite for history explainers**. No method shared, so not reusable. |
| @donaldjewkes: one dictated prompt, Claude worked 12 h — https://x.com/donaldjewkes/status/2102801274173587569 (prompt: /status/2102801469976248500) | 23 Sep 2026 | **4.02M / 11.2k / 12.0k** | 2:22 music video (P(doom) song); papery JS animation + Seedance + ElevenLabs. Source: https://github.com/JohnHeibel/PDoomVideo | Hype for us. The **director-brief format** is a useful model. |
| @other__reality: "best visual design of any model" — https://x.com/other__reality/status/2102514581684052169 | 22 Sep 2026 | 2.91M / 7.3k / 4.7k | Quotes the P(doom) video | Hype |
| @stephanlivera: the "incredible motion designer… showreel… go all out" prompt — https://x.com/stephanlivera/status/2103315922098470926 | 25 Sep 2026 | **2.30M / 17.2k / 13.1k** | 15 s abstract showreel | Hype. Spawned dozens of copies (@ajith_io 588k, @ayushunleashed, @monokern $14 / 1.5 h, @jasonzhou1993 22k). Commenters noted the outputs look alike. |
| @twoclipping: UI motion template (8–12 UI states, single morphing shape, closed-form springs, 120 BPM) — https://x.com/twoclipping/status/2103273003555402193 | 24 Sep 2026 | 1.17M / 12.7k / 21.0k | Product-UI film template (open source) | Not our genre. **Spec-as-state-list** is a good idea. |
| @gavinpurcell: Runway MCP "Netflix-style documentary" | 25 Sep 2026 | 913k / 4.3k / 3.7k | 5:15 doc with generated footage | See §2A #10 |
| @brivael: turned his viral French-theory thread into a 5.5 min video — https://x.com/brivael/status/2104216601864106226 | 27 Sep 2026 | 725k / 2.3k / 1.1k | Text → explainer | Shows **thread-to-explainer** demand. Workflow not shared. |
| @WinterArc2125: *Austerlitz, 2 December 1805*, 5:01 WebGL film (real SRTM terrain, Natural Earth campaign map, grain, 2.35:1 letterbox, Kokoro TTS) — https://x.com/WinterArc2125/status/2103116235009347650 ; https://github.com/WinterArc21/Battle-of-Austerlitz-Film | 24 Sep 2026 | 650k / 2.6k / 1.6k | ~$40 cloud credits, 90 min build, 4 h render | **Partly useful.** Real-data maps plus grain and letterbox show "documentary craft in code". No footage. |
| @EricBuess: roundup "Opus 5.5 can't generate video… it can write code that draws, animates and edits one" — https://x.com/EricBuess/status/2103226548413182366 | 24 Sep 2026 | 421k / 3.2k / 4.5k | Curation thread | Discovery only |
| @kimmonismus: 3-min "history of AI" film, ~7,400 lines of React/TS on **Remotion**, SVG / Canvas art, open-source TTS, Python-synth score, "no stock footage", ~1 h, 7% of weekly limit — https://x.com/kimmonismus/status/2102844654169575547 | 23 Sep 2026 | 205k / 2.7k / 1.7k | Code-only doc | **Moderately useful** as proof that a long Remotion explainer is feasible in one session. |
| @tobiaschneider: 18-minute explainer "How Bombs Kill" from ~3 min of rambling, ~$5 API — https://x.com/tobiaschneider/status/2104538351504068848 | 28 Sep 2026 | 99k / 474 / 578 | Long-form explainer | Interesting on length and cost. No method shared. |
| @achxvi: launch video "in 45 minutes" — https://x.com/achxvi/status/2104014659615392078 | 27 Sep 2026 | 68k | Product video; later sold as a service (per 0xMovez) | Hype |
| @jerrod_lew: "This entire video was created with Claude Code, using HyperFrames" — https://x.com/jerrod_lew/status/2044834195713794245 | 16 Apr 2026 | 9k | HyperFrames demo | Low |
| @thisguyknowsai (Brady Long): "You don't need to open Premiere Pro anymore… 10 open-source GitHub repos" — https://x.com/thisguyknowsai/status/2112110489560027144 | 19 Oct 2026 | 3.6k | Listicle: video-use, Resolve MCP, Premiere MCP, Remotion, HyperFrames, digitalsamba/claude-code-video-toolkit, op7418/Youtube-clipper-skill, video-edit-mcp, seedprod video editor, KyaniteLabs/mcp-video | Useful as a **link list**. The headline is hype. |

---

## 4. Metro Media House (@metromedia.house): what can be established

- **Identity:**
  - IG @metromedia.house: verified, **~148–149K followers**, ~299 posts, 193 following.
  - Bio: "The Distribution Partners for industry leaders in VC & Tech. Work with us↓"
  - X: @metromediahouse (company), founder **Saksham Gaur, @whysaksham** (bio: "building organic content distribution for VCs and tech startups"). YouTube @metromediahouse; Substack whysaksham.substack.com.
  - A GST listing shows "Metro Media House" as a proprietorship of Saksham Gaur, with audiovisual post-production among its activities.
- **Website** (metromediahouse.co):
  - Tagline "Content infrastructure for the companies that define their space."
  - Tiers: Core (20 short-form videos + 5 carousels / month, "custom editing style for your brand"), OS (strategy, scripting, shoot direction, distribution), Enterprise (100+ videos / month, clipping team).
  - Claims "1B+ views", "8,000+ videos", "own editing trends in the industry". A 3-month minimum and 2–3 new clients per quarter.
  - Named clients and testimonials include Steven Bartlett, Andrew Ross Sorkin, Maple (33% CPA drop), Krave Beauty, Mike Posner and Arthur Brooks. Testimonials praise pacing, hooks, "crisp" edits, B-roll and fonts.
  - The older site (/old-home) shows a personal-brand-coach era: 250M+ views, 5,000+ videos.
- **Current content format** (IG embeds, Oct 2026):
  - Short **voiceover-driven tech-history / founder-story reels**, many as **paid collabs with @usvchq** ("Presented by USVC… Paid for by USVC's adviser AngelList Asset Management").
  - Examples, with likes:
    - Jobs at Xerox PARC → Macintosh: 987 likes.
    - Jan Koum rejected by Facebook in 2009 → $19B sale: 991.
    - Einstein vs Bohr at Solvay 1927 → probability → semiconductors → LLM next-token prediction: **4,281 likes, 224 comments**.
    - Demis Hassabis chess → DeepMind → AlphaFold / Nobel: 2,067.
  - Non-sponsored analogy pieces: McConaughey "perception moved first, value followed": 3,163; Man City as a VC-backed startup: 1,185.
  - CTA: "comment BOOK" for a PDF of Silicon Valley stories. Audio is listed as "Original audio" (VO + bed).
  - Thumbnail alt-text points to **archival photos** (people smoking, typewriter, computer), Twitter / X screenshots, posters, illustrations and memes, all with text overlays.
- **Tools, fonts, editors credited:** none publicly. Hiring posts look for editors "who can pull off our style of content" (fully remote).
  - Third-party evidence: a YouTube tutorial **"Edit Viral Instagram Reels Like Metro Media House | After Effect Tutorial | Edit With Madhav"** (https://www.youtube.com/watch?v=FVW5lYSdDMc) and a Gumroad listing **"MetroMedia House Project File"** by editwithmadhav (https://editwithmadhav.gumroad.com/l/kdllpk). The listing is JS-rendered, so its contents and price couldn't be read.
  - This suggests the look is commonly recreated in **After Effects**. It is not confirmed as MMH's own stack.
- **Implication for the skill:** treat MMH as the **reference style to clone**, not as a documented toolchain. Use a `reel-style-clone` / `reverse-engineer` step (krusemediallc, open-edits, 0xMovez's style-guide method) on 3–5 downloaded reference reels the user owns or has rights to view:
  1. Extract frames every 0.5 s.
  2. Measure shot lengths, WPM and loudness.
  3. Identify fonts with a font-ID tool.
  4. Write `STYLE-GUIDE.md`.
  The structure to target: hook (0–2 s) → chronological story beats with an archival photo or clip per beat, plus text callouts → modern-AI tie-in → CTA.

---

## 5. Template packs and assets for the "documentary explainer" look

| Item | Type / price | What it covers | Verdict |
|---|---|---|---|
| Denys Zhylin, **"Johnny Harris Maps"** AE template (Patreon) | Free post; AE CC2022+ | Map scenes incl. South America / Africa. A separate "How to Make a Documentary Map Animation like Johnny Harris" project file sits in the paid "Ultimate" tier (AE 2024, 24 fps). | Useful reference for map grammar. AE-only. |
| **GEOlayers 3** (aescripts) + Boone Loves Video "Johnny Harris Style Animated Map Montage" tutorial; FlatPack FX course | Paid plugin / course | Real map data, camera moves, markers in AE | Industry standard for AE maps. Code-side equivalent: `/remotion-maps` + MapLibre / Natural Earth. |
| **Google Earth Studio** | Free | 3D flyover camera moves (referenced by iart-ai map skill) | Useful for satellite push-ins. Check attribution rules. |
| "Vox Style in Minutes — Documentary Pack" (Nuclear Motion, Gumroad); "Documentary Titles - Vox Style" AE template (ghyggg1gmail.gumroad.com/l/voxstyle) | Paid AEP / MOGRT | Vox-style titles | Contents unverified (JS pages). Low confidence. |
| Motion Array "Newspaper History" (3D tracking across headlines, grainy B&W), "Documentary Imagery" (8 typographic scenes); TemplateMonster "Retro Documentary Pack" (750+ elements, last updated 2022); VideoHive "documentary" (~3,334 AE templates) | Paid | Newspaper and headline scenes, titles, grades | Fine for human editors. Not code-usable. |
| **Grain / film look**: HolyGrain free 35 mm plate (dust and scratches); Motion Array 19 free grains (Overlay blend); **Osmo Film Emulation** (free; Resolve / Premiere / FCP plug-ins) | Free | Grain, scratches, film emulation | **Useful.** A grain plate can be overlaid in Remotion / HyperFrames via blend modes. |
| **Paper / newspaper textures**: tolgaoguz torn paper (4K, ~A$5); okedits free crumpled paper (18 PNG); videolancer paper transitions; Max Ulichney paper pack (incl. newsprint) | Free / cheap | Torn-newspaper overlays | Useful. Bundle CC0 equivalents where possible. |
| **Code-native kits**: collage-skill `kit/` (torn paper, halftone, stamps, Natural Earth maps; CC0 / OFL / CC BY-SA photos); zerocrew desk props (CC0); open-design `video-template-frame-light-leak-cinema` (HyperFrames: light leaks, grain, 16:9 letterbox, large serif chapter cards) | Free, open source | Archival / collage / chapter-card look in code | **Most useful** for a Claude-driven pipeline. |
| Technique notes (indianfunmedia, fcpxfullaccess) | Free articles | Torn-newspaper overlays via masks on paper PNGs, **typewriter reveal + typewriter SFX**, slow zooms on maps and headlines, luma / matte transitions, **sepia + grain**, minimal camera moves timed to VO pauses. Vox-style graphics are animated at **~12 fps inside a 24 fps edit**. | **Useful.** Encode these as house rules. |

---

## 6. Fonts commonly cited for this genre (with confidence)

| Font | Use | Evidence | Confidence |
|---|---|---|---|
| **Bebas Neue** | All-caps titles / hooks | Johnny-Harris newspaper tutorial (indianfunmedia); multiple 2026 font guides | Medium (tutorial-level) |
| **Times New Roman** | Newspaper body / headlines | Same Johnny-Harris tutorial | Medium |
| **Oswald** | Condensed news / documentary titles, lower thirds | spotlightfx and Blitzcut 2026 guides ("best for documentary content, news-style videos"); open-edits overlays | Medium |
| **Anton** | Heavy titles | Font guides; open-edits | Medium |
| **Playfair Display** | Long-form documentary titles / chapter cards (not captions; thin serifs vanish at caption size) | spotlightfx guide | Medium |
| **Montserrat / Poppins (Bold+)** | Captions | Multiple caption-font guides | Medium-high (general reels) |
| **Chomsky** (SIL OFL, NYT-masthead-like), **UnifrakturMaguntia**, **Pirata One** | Newspaper mastheads | sessions.edu, Debian fonts-chomsky, NYT-font articles | High as free stand-ins |
| **Vollkorn, Sorts Mill Goudy** | Free stand-ins for NYT's Cheltenham headlines | NYT-font article | Medium |
| **Balto, Harriet, Alright Sans** | Vox's **website** identity (2014) | Fonts In Use, Typewolf | Low for video (not confirmed on-screen) |
| Bowlby One SC, Jost, Lobster | Newsreel-retro look | infofilm template | High (for that repo only) |
| Druk / Tungsten | Condensed display faces | No evidence linking them to Vox, Johnny Harris or MMH | Unverified; don't assume |

- **No source names the exact fonts** used by Vox video, Johnny Harris or Metro Media House. One "Edit like Johnny Harris" AE tutorial links two unnamed Envato fonts.
- **Typewriter text:** no source in this research named a specific face. Common free options such as Courier Prime and Special Elite are my suggestion, not research findings.
- **Recommendation:** run font identification on MMH frames and ship OFL equivalents with the skill.

---

## 7. Hype and low-value items (and why)

- **Opus 5.5 "showreel" wave** (@stephanlivera 2.3M, @shneural 1.8M, @ajith_io 588k, @ayushunleashed, @monokern, @himanshutwtxs, etc.). The output is abstract and code-drawn, commenters said the results look similar, and @trq212 / @0xMovez note that the real prompts are long. Irrelevant to footage editing.
- **Vendor and affiliate posts:**
  - @OriSilver's Vox-style ad article (421k views) ends in a MaxFusion referral link and uses generated video (Omni Flash), not archival.
  - @joshua_xu_'s HeyGen Video Agent promo.
  - Filmit, EditAssist, Jumper and Black Hat Editor Tools pages are vendor claims.
- **Gen-AI "Vox collage" skills** (Alisa0808/vox-director 2.4k stars, Anil-matcha/vox-ai-motion-graphics-generator, MegaTroll222/VOX-COLLAGE-BROLL, gbro-collage-broll 1.5k). The look is right, but the imagery is **generated** (Nano Banana / Kling / Atlas Cloud), which is wrong for factual archival explainers and costs API credits. Borrow only their beat-map and approval-gate structure.
- **Code-only "documentaries"** (@IterIntellectus 15M, @kimmonismus, Austerlitz, @tobiaschneider) prove the demand and Claude's long-form stamina. They solve a different problem: no real footage, rights or archival sourcing.
- **Star-count noise.** OpenMontage is reported at anywhere from 0 (gitee mirror) to 69k depending on source. Awesome lists include 0–10-star repos. Prefer GitHub numbers.
- **Copyright traps.** yt-dlp-based footage fetchers (open-edits `fetch_footage.py`, video-use's optional yt-dlp) and "clone a channel" tools (generalizingai/shadowcast). The skill should default to licensed or public-domain sources (Storyblocks, Pexels, Pixabay, Wikimedia Commons with a credits ledger, Archive.org / NASA) and user-supplied clips.
- **Low-signal:** @PamelaRey0 / @zolihonig "remotion + claude code… every news organization should have someone on this" (1.1k views). The handle attribution is inconsistent between search index and mirror. @jerrod_lew HyperFrames demo (9k).

---

## 8. Synthesis: building blocks for a "documentary tech-explainer from stock + archival" Claude Code skill

1. **Brief and research gate.** Fact list with sources, as in charlie947 `vox-explainer`, infofilm and collage-skill `FACTS.md`. Write a 45–90 s VO script in MMH beat structure: hook → dated story beats → modern tie-in → CTA.
2. **VO-first timing.** TTS (ElevenLabs or Kokoro) with word timestamps (video-use / explainroo). Segment the VO into shots by meaning, not per subtitle line (erduo B-roll loop).
3. **Asset sourcing with a licence ledger:**
   - Storyblocks MCP or the Pexels / Pixabay APIs for stock.
   - Wikimedia Commons / Archive.org / NASA / LoC for archival.
   - Auto-generate `CREDITS.txt` (collage-skill, OpenMontage zero-key path).
   - Optionally a CLIP index for retrieval (OpenMontage).
   - Real logos only (HyperFrames `/media-use`).
4. **Assembly and graphics in Remotion or HyperFrames.** Decide on licence: Remotion needs a company licence above 3 employees; HyperFrames is Apache-2.0. Components to build:
   - Ken Burns on stills and push-ins on clips (shengtang prompt, haidrrrry).
   - Archival treatment: grade, sepia, grain plate, vignette, optional halftone.
   - Newspaper / headline callout with highlighter sweep.
   - Cut-out photo with drop shadow and sticker border.
   - Typewriter text with SFX.
   - Rolling counter (open-edits `apple_counter`, infofilm Counter).
   - Map route / zoom (`/remotion-maps`, Natural Earth, MapLibre).
   - X / tweet screenshot card.
   - Chapter cards.
   - Word-chunk captions.
5. **Style lock.** Run `reel-style-clone` on MMH reference reels → `STYLE-GUIDE.md` (fonts, palette, shot length, caption style, transition grammar, ~12 fps graphics stutter).
6. **QA loop.** Contact sheets, phone-width strip, rubric scored until 8 or above, ffprobe, −14 LUFS, determinism hash, subtitle and safe-area checks (0xMovez, krusemediallc, OpenMontage).
7. **Optional human finish.** Push the assembly to Resolve (built-in 21.1 MCP or samuelgursky) or Premiere via MCP, or to a CapCut draft (krusemediallc).

---

## Sources (primary links used)

- **X posts** (via api.fxtwitter.com):
  - @Remotion: 2013626968386765291
  - @JNYBGR: 2015708193167479209
  - @joshua_xu_: 2016714990242439600
  - @jasonzhou1993: 1948355284591956447, 2103663364958515541
  - @jerrod_lew: 2044834195713794245 (quotes @liu8in 2044827628700684463)
  - @gregpr07: 2102984873351037161
  - @0xMovez: 2104216919033192746
  - @trq212: 2102870353781641416
  - @__morse: 2103485566570369333 (quotes @twoclipping 2103273003555402193)
  - @stephanlivera: 2103315922098470926
  - @donaldjewkes: 2102801274173587569
  - @other__reality: 2102514581684052169
  - @IterIntellectus: 2103212539895017864
  - @gavinpurcell: 2103304514329854102
  - @kimmonismus: 2102844654169575547
  - @brivael: 2104216601864106226
  - @tobiaschneider: 2104538351504068848
  - @WinterArc2125: 2103116235009347650
  - @EricBuess: 2103226548413182366
  - @achxvi: 2104014659615392078
  - @shengtang135754: 2108934243636408790
  - @OriSilver: 2074089635177746707
  - @thisguyknowsai: 2112110489560027144
  - @PamelaRey0 / zolihonig: 2033911539913167145
- **Repos:**
  - github.com/heygen-com/hyperframes (and skills/faceless-explainer, skills/media-use SKILL.md)
  - remotion.dev/docs/ai/skills
  - github.com/browser-use/video-use
  - github.com/calesthio/OpenMontage
  - github.com/charlie947/motion-graphics-skills
  - github.com/prakhar2603/collage-skill
  - github.com/haidrrrry/claude-remotion-skill
  - github.com/fltman/infofilm
  - github.com/krusemediallc/video-editor-agent
  - github.com/kevinbadi/open-edits
  - github.com/zerocrew-ai/faceless-video-skill
  - github.com/erduo1998-cell/erduo-broll-loop-engineering
  - github.com/vincentsch/explainroo
  - github.com/iart-ai/map-animation-skills
  - github.com/Alisa0808/vox-director
  - github.com/WinterArc21/Battle-of-Austerlitz-Film
  - github.com/samuelgursky/davinci-resolve-mcp
  - github.com/zhuyansen/awesome-claude-video-skills
  - github.com/guanmo-ai/awesome-ai-motion
  - github.com/athemeroy/awesome-opus-5-5-videos
- **MMH:**
  - metromediahouse.co and /old-home
  - instagram.com/metromedia.house (plus reel embeds DekHmZOR_gL, DeubjvURpH8, Dee-mp9BJqG, DehXGq_Bgss, DePRLwPoANZ, DeKHcthhKyd)
  - x.com/whysaksham (search snippet)
  - whysaksham.substack.com
  - youtube.com/watch?v=FVW5lYSdDMc
  - editwithmadhav.gumroad.com/l/kdllpk
- **Other:**
  - charliehills.substack.com (claude-code-motion-graphics, how-claude-made-my-map-explainer)
  - roo.beehiiv.com/p/claude-motion-graphics-prompts
  - aiidelist.com/blog/opus-5-5-motion-design.md
  - ayautomate.com/resources/claude-opus-5-5-motion-graphics
  - officechai.com/ai/claude-opus-5-5-motion-graphic-videos/
  - blackhateditors.com/blog/en/claude-davinci-resolve-premiere-pro/
  - support.claude.com/en/articles/17454997
  - storyblocks.com (MCP announcement)
  - indianfunmedia.com (Johnny Harris newspaper tutorial)
  - aescripts.com (GEOlayers map montage)
  - patreon.com/DenysZhylin
  - youmind.com/landing/x-viral-articles/build-vox-style-animated-ads
  - font guides: spotlightfx, blitzcutai, sessions.edu (Chomsky), typewolf / fontsinuse (Vox web fonts)
