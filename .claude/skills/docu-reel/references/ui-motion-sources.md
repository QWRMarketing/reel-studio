# UI & motion sources: when to borrow, and how to port into Remotion

Web component libraries and motion galleries are a fast source of *designs* for receipts, stat cards, text effects and
backdrops. Borrow the look and rebuild the motion: every animation in a Remotion render must be a pure function of
`useCurrentFrame()` (`interpolate`, `spring`). Motion/Framer Motion, CSS transitions/keyframes, hover, scroll and
`requestAnimationFrame` are time-based, so they drift or freeze when frames render out of order. Never install those
libraries into the engine for an effect; port the component.

Checked 2026-10-22.

**Priority order.** Use what's already frame-pure first, then port from the web:
1. The Remotion-native packs in `study/research/motion-stack_2026-10-22.md`: Remocn (MIT, ~400 frame-pure
   components, including the paper kit), Remotion Elements, snapcn and RemotionUI. These are **planned, not vendored
   yet**: `src/vendor/` doesn't exist so far. Once a pack is vendored and registered (motion-stack §4), it needs no
   porting. Until then, copying one in is the same small job as the Kokonut recipe, minus the motion rewrite.
2. **Kokonut UI**, below, when it has a design those packs lack (split-flap board, receipt printer, AI diff review,
   liquid gauge, halftone backdrop). Port it with the recipe.
3. 21st.dev components (check each one's licence), and v0 / UX Pilot screens as screenshot receipts.
4. Galleries (motionin.design, Inspora, landing.gallery) for ideas only.
The motion-stack doc's skip list applies here too: no clones of real products' trade dress (its "Remocn `ai/*`"
entry), and no tools with telemetry in the pipeline.

## Sources

| Source | What it is | Licence / cost | Use for | Use it how |
|---|---|---|---|---|
| **Kokonut UI**: kokonut-labs/kokonutui (kokonutui.com) | ~100 animated React + Tailwind + Motion components, shadcn registry | **MIT**, free (Pro templates paid) | Text effects, stat cards, AI-UI mocks, paper props, backgrounds (list below) | Read the source in `components/kokonutui/<name>.tsx` on GitHub and port it (recipe below). Keep the MIT notice in CREDITS.md |
| **21st.dev** (+ `21st-dev/magic-mcp`, ISC) | 12,000+ community React/Tailwind components, templates, shaders; an MCP/CLI for agents | Browsing free, 2 copies/day free, membership for more; **per-component licence not stated**, so check each author before copying | Dashboards, pricing tables, hero sections, chat UIs, shader backdrops as receipt mocks | Copy the component's code, check its licence, port it. The Magic MCP needs a 21st API key; don't install without the user's OK |
| **motionin.design** | Interactive web sections ("Copy Prompt → Ship it"): iris-shutter photo transition, 3D card deck, film reel, staged reveals, explorable globe | Free/paid per entry; licence not shown | Transition and reveal ideas, e.g. **Iris** (lens-shutter transition) for camera/vision themes | Reference only. Re-implement the idea as a `fx/Transition` kind or a shot; copy code only from entries marked free with clear terms |
| **v0** (v0.app, Vercel) | AI agent that generates Next.js + Tailwind + shadcn UI | Account; pricing/ownership in its FAQ/terms (check) | A realistic unbranded app/product screen for a receipt in minutes | Generate, open locally, screenshot at 1920×1080 with a headless browser → `card.type: 'screenshot'`; or port the JSX |
| **UX Pilot** (uxpilot.ai) | AI UI/UX screens and flows; Figma and code export | Free start, paid plans | Same as v0, when a full multi-screen app flow is needed | Export PNG/Figma → screenshot cards |
| **skill-issue.in** | Ranked directory of agent skills (design, frontend, **motion graphics**) | Open-source links; some flagged "unverified" by the site | Finding skills: `remotion-best-practices`, `taste-skill`, `frontend-design` | Read a skill's repo before installing anything |
| **Inspora** (inspora.design) | Design inspiration feed with a **Motion** category, updated hourly | Free to browse | Type, layout and motion references for a look | Look only |
| **landing.gallery** | 1,847+ landing pages, filterable | Free to browse | Layout and type references | Look only |
| **base44** (Wix) | No-code app builder | Free/paid | Not useful for video | Skip |

## Kokonut components worth porting (by beat)

- **Numbers, dates, counters**: `split-flap-text` (airport-board flip; "$145B", "2026"), `dynamic-text` (cycling word), `glitch-text`.
- **Typing / reveal beats**: `type-writer`, `marker-text` (highlighter; we have `mark`), `spoiler-text`, `plucked-text`, `swoosh-text`, `shadow-text`, `cradle-text`.
- **Captions against picture**: `synced-transcript` (karaoke transcript), for a quote played as a transcript.
- **Stats as receipts**: `metric-card`, `liquid-gauge`, `spending-ring`, `apple-activity-card`, `uptime-card`, `activity-terrain`, `ai-context-meter`.
- **AI as a visual without trademarks**: `ai-prompt`, `ai-loading`, `ai-text-loading`, `ai-autocomplete`, `ai-diff-review` (code being rewritten), `ai-model-selector`, `ai-agent-lanes`, `ai-citations`, `ai-voice`.
- **Paper / proof props**: `receipt-printer` (literal receipt printing), `boarding-pass`, `contact-sheet`, `page-flip`, `lightbox-grid`, `notification-stack` (phone notifications piling up), `status-island`, `card-stack`, `card-flip`.
- **Backdrops**: `halftone-background` (matches our halftone finish), `dot-field`, `topo-background`, `caustics-background`, `ink-background`, `rain-glass-background`, `flow-field`, `background-paths`.
- **Editor beat**: `clip-trimmer`.

## Porting recipe (component → engine)

1. Read the source (GitHub raw). Note each animated property and its Motion `initial → animate`, `transition` (duration,
   delay, ease or spring stiffness/damping) and stagger.
2. Drop interactivity: hover, drag, click, scroll and state become a timeline driven by the shot's local frame.
3. Tailwind → inline `style` objects (the engine has no Tailwind). Fonts come from the video's single type pack, never
   the component's own (memory: one type system per video).
4. Motion → frames: `duration` s × fps = frames; `delay` → start frame; `ease` → `Easing.bezier(...)`;
   `type: 'spring'` → `spring({frame: f - start, fps, config: {stiffness, damping, mass}})`; children stagger →
   `start + i × staggerFrames`; looping → `f % loopFrames`.
5. Randomness (particles, glitch) → seeded by index/frame (`random(seed)` from remotion), never `Math.random()`.
6. Add it as a new card type in `src/shots/UiKit.tsx` (data in, no network), or as a text style in `Captions.tsx`;
   type it in `types.ts`; render a still at the key frame and check it reads on a phone.
7. Credit: add "Design adapted from Kokonut UI (MIT), component <name>" to the project's CREDITS.md.

## Guardrails

- One motion language per video (craft-rules.md): borrow a component's shape, then match its timing to ours
  (entrances 6–10 f, exits faster).
- Mock UIs must not impersonate a real product's trademarked screen. Real product screens are receipts and come from
  real screenshots/recordings.
- No new npm runtime dependencies in the engine for a single effect.
