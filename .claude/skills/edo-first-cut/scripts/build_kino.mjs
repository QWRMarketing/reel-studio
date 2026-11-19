// Build the Kino timeline for an edo reel from the reel's hand-off files. Writes code into the Kino mount (0 MCP calls).
//
//   node build_kino.mjs <reel_dir> [--kit] [--dry] [--style=metro|editorial|edo] [--theme=humbl|agi]
//
// Motion pack (kit/kino-template/styles/README.md): "metro" (DEFAULT since 2026-11-06, the user's pick: the Metromedia
// caption system from the docu-reel engine: Helvetica Neue Bold look (TeX Gyre Heros, embedded), one weight, emphasis by
// SIZE, white / acid-green money / one red enemy name / serif-italic questions, words landing on their onset, matte
// colour footage + grain; kino.json "metro": {enemy, reflect, title, logos}). Or "editorial" (the AGI money reel's layout
// grammar and kinetic timing) dressed by a THEME, kino.json "theme": "humbl" (DEFAULT, the HUMBL Liquid Chrome design
// system: Hanken Grotesk captions on a dark liquid-glass strip with the key words in DM Serif Display italic + the
// iridescent gradient, white pages, hairline r22 cards, dark-slab pivot) | "agi" (the AGI reel's own look). Footage is
// COLOUR under grain (kino.json "look": a grade in the theme's GRADES, default "color"; "mono" only on request; "dots":
// 0.95 turns the AGI dot screen on). Or style "edo" (the first kit: small Inter subtitles with a key box, black slate).
// Pick it with --style=…, the STYLE env var, or "style" in 06-cut/kino.json (that order wins).
//
// Reads  06-cut/kino.json            {projectId, mountDir, voMediaId, voFrames?, media: {"<asset path>": {id, w, h}}}
//        04-visuals/shotlist.json    shots with t0/t1, kind, type, asset {path, in, crop?, audio?}, dim?, push?
//        07-captions/captions.kino.json   (optional) caption segments in Kino's caption format, from edo-captions
//        07-captions/type-events.json     (optional) big type: money / year / title / logo / strike
// Writes <mountDir>/App.tsx (+ the kit files with --kit or when missing), 06-cut/cutplan.json, 06-cut/metrics.json
//
// Design: one unrolled <Sequence layout="none"> per shot (Kino labels and edits each), hard cuts, a gentle push on every
// shot (every third drifts out), low-key grade on footage, black slate for the pivot, placeholders for missing assets
// (so the cut can be reviewed as an animatic before sourcing is done), VO on its own clip, captions + type on top.
// Page receipts use the chosen look, B · Lift-out (kit/edo/receipts.tsx); kino.json "receiptLook": "plain" opts out.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FPS = 30;
const HERE = dirname(fileURLToPath(import.meta.url));
const KIT = join(HERE, "..", "..", "..", "..", "kit", "kino-template");
const reel = process.argv[2];
if (!reel) { console.log("usage: node build_kino.mjs <reel_dir> [--kit] [--dry]"); process.exit(1); }
const flag = (f) => process.argv.includes(f);
const J = (p, d) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : d);

const kino = J(join(reel, "06-cut", "kino.json"), null);
if (!kino?.mountDir) throw new Error("06-cut/kino.json needs mountDir (from getCurrentKinoContext/openProject)");
const shots = J(join(reel, "04-visuals", "shotlist.json"), []);
const captions = J(join(reel, "07-captions", "captions.kino.json"), null);
const typeEvents = J(join(reel, "07-captions", "type-events.json"), []);
// receipt look: the user chose B · Lift-out (2026-11-06). "plain" = page centred on black, for tests or a per-reel opt-out.
const RECEIPT_LOOK = kino.receiptLook ?? "LiftOut";
const WORDS = J(join(reel, "03-voice", "words.json"), []); // to sync the Lift-out marker to the VO saying the phrase
const mode = (readFileSync(join(reel, "02-script", "SCRIPT.md"), "utf8").match(/^mode\s*:\s*(\w+)/im)?.[1] ?? "case").toLowerCase().startsWith("inv") ? "investigation" : "case";

const fr = (s) => Math.round(s * FPS);
const q = (s) => JSON.stringify(s);
// edo low-key grade on footage (edo-grade); a shot's `grade` object overrides single fields, e.g. {exposure: 0}
const GRADE_BASE = { exposure: -0.29, contrast: 1.08, highlights: -0.15, saturation: 0.7, ...(kino.grade ?? {}) };
const gradeFor = (s) => `colorCorrection(${JSON.stringify({ ...GRADE_BASE, ...(s.grade ?? {}) }).replace(/"(\w+)":/g, "$1: ")})`;
const END = fr(Math.max(...shots.map((s) => s.t1)));

const STYLE = (process.argv.find((a) => a.startsWith("--style="))?.split("=")[1] ?? process.env.STYLE ?? kino.style ?? "metro").toLowerCase();
// "metro" and "editorial" share this build path (same component names and props); "edo" is the first kit
const ED = STYLE === "editorial" || STYLE === "metro";
if (!["metro", "editorial", "edo"].includes(STYLE)) throw new Error(`unknown style "${STYLE}" (metro | editorial | edo)`);
const PK = STYLE; // the pack's folder, in kit/kino-template/styles/ and in the Kino mount
const METRO = kino.metro ?? {}; // metro reel settings: {enemy: ["North Korea"], reflect: [...], title: [...], logos: {"Binance": "<asset path>"}}

// kit files into the mount (first build, or --kit to refresh after a kit change)
const THEME = (process.argv.find((a) => a.startsWith("--theme="))?.split("=")[1] ?? process.env.THEME ?? kino.theme ?? "humbl").toLowerCase();
if (STYLE === "editorial" && !existsSync(join(KIT, "styles", "editorial", `theme.${THEME}.ts`))) throw new Error(`unknown theme "${THEME}" (humbl | agi)`);
const PACK_FILES = STYLE === "metro"
  ? ["style.ts", "kit.tsx", "shot.tsx", "gfx.tsx", "motion.tsx", "captions.tsx", "receipts.tsx"]
  : ["style.ts", "theme.humbl.ts", "theme.agi.ts", "kit.tsx", "shot.tsx", "gfx.tsx", "captions.tsx", "receipts.tsx"];
const PACK = PACK_FILES.map((f) => [`styles/${PK}/${f}`, `${PK}/${f}`]);
const kitFiles = ED ? PACK : ["tokens.ts", "edo/kit.tsx", "captions/MinimalCaptions.tsx", "edo/receipts.tsx"].map((f) => [f, f]);
for (const [f, to] of kitFiles) {
  const src = join(KIT, f), dst = join(kino.mountDir, to);
  if (existsSync(src) && (flag("--kit") || !existsSync(dst))) {
    if (!flag("--dry")) { mkdirSync(dirname(dst), { recursive: true }); copyFileSync(src, dst); }
    console.log(`kit → ${to}`);
  }
}
// the theme switch: one line in the mount's editorial/style.ts (always rewritten, so a theme change needs no --kit)
if (STYLE === "editorial" && !flag("--dry")) {
  const sp = join(kino.mountDir, "editorial", "style.ts");
  const want = `// Theme switch, written by build_kino.mjs from kino.json "theme" (humbl | agi). Tokens live in theme.<name>.ts.\nexport * from "./theme.${THEME}.ts";\n`;
  if (!existsSync(sp) || readFileSync(sp, "utf8") !== want) { mkdirSync(dirname(sp), { recursive: true }); writeFileSync(sp, want); console.log(`theme → ${THEME}`); }
}
// metro palette switch: kino.json "palette" ("metro" | "pantone1" | "pantone2") rewrites the one PALETTE line in the
// mount's metro/style.ts (always checked, so a palette change needs no --kit); without it the pack default stands
if (STYLE === "metro" && kino.palette && !flag("--dry")) {
  if (!["white", "metro", "pantone1", "pantone2"].includes(kino.palette)) throw new Error(`unknown palette "${kino.palette}" (white | metro | pantone1 | pantone2)`);
  const sp = join(kino.mountDir, "metro", "style.ts");
  const cur = existsSync(sp) ? readFileSync(sp, "utf8") : "";
  const next = cur.replace(/export const PALETTE: Palette = "[a-z0-9]+";/, `export const PALETTE: Palette = "${kino.palette}";`);
  if (cur && next !== cur) { writeFileSync(sp, next); console.log(`palette → ${kino.palette}`); }
}
// metro accent switch: kino.json "metro": {"accent": "red+label"} (modes joined by "+") rewrites ACCENT_MODE likewise
if (STYLE === "metro" && METRO.accent && !flag("--dry")) {
  const acc = Array.isArray(METRO.accent) ? METRO.accent.join("+") : String(METRO.accent);
  for (const m of acc.split("+")) if (!["none", "yellow", "red", "underline", "knockout", "label"].includes(m.trim())) throw new Error(`unknown accent "${m}" (none | yellow | red | underline | knockout | label, joined by +)`);
  const sp = join(kino.mountDir, "metro", "style.ts");
  const cur = existsSync(sp) ? readFileSync(sp, "utf8") : "";
  const next = cur.replace(/export const ACCENT_MODE: string = "[^"]*";/, `export const ACCENT_MODE: string = "${acc}";`);
  if (cur && next !== cur) { writeFileSync(sp, next); console.log(`accent → ${acc}`); }
}
const hasReceipts = existsSync(join(KIT, ED ? `styles/${PK}/receipts.tsx` : "edo/receipts.tsx"));

let pushN = 0;
const push = (s, e, amt = 0.05) => {
  const out = pushN++ % 3 === 2; // mostly push in; every third shot drifts out so the camera isn't one-note
  const [a, b] = out ? [1 + amt, 1] : [1, 1 + amt];
  return `String(interpolate(frame, [${s}, ${e}], [${a}, ${b}], CL))`;
};

const isPage = (s) => s.kind === "receipt" && /\.(png|jpe?g|webp)$/i.test(s.asset?.path ?? "");
const animatedPages = hasReceipts && RECEIPT_LOOK !== "plain";
// A Lift-out is one continuous move: re-crops of the same page (plan_shots makes 2–4) become one clip.
const clips = [];
for (const s of shots) {
  const prev = clips.at(-1);
  if (animatedPages && prev && isPage(s) && isPage(prev) && prev.asset.path === s.asset.path) prev.merged = (prev.merged ?? 1) + 1;
  else clips.push({ ...s });
}
const tnorm = (w) => w.toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9'$%]/g, "");
/** frame (relative to `from`) where the VO starts saying `phrase` inside [t0, t1 + 1 s], or null */
const voOnset = (phrase, t0, t1, from) => {
  const q = (phrase ?? "").split(/\s+/).map(tnorm).filter(Boolean);
  if (!q.length) return null;
  for (let i = 0; i + q.length <= WORDS.length; i++) {
    if (WORDS[i].s < t0 - 0.2 || WORDS[i].s > t1 + 1) continue;
    if (q.every((t, j) => tnorm(WORDS[i + j].w) === t)) return Math.max(0, fr(WORDS[i].s) - from);
  }
  return null;
};

// ---- editorial pack helpers ----------------------------------------------------------------------------------
/** VO words spoken in [t0, t1) as [text, absolute frame] pairs */
const voWords = (t0, t1) => WORDS.filter((w) => w.s >= t0 - 0.05 && w.s < t1).map((w) => [w.w, fr(w.s)]);
const TIME_KEYS = new Set(["at", "start", "end", "wordAt", "subAt", "split", "fall", "printEnd", "replaceAt", "strikeAt"]);
/** gfx props: reel seconds → absolute frames for time keys and [text, sec] word lists; asset paths → kino ids */
const gfxProps = (v, key, s) => {
  if (Array.isArray(v)) {
    if (key === "words" || key === "words2") return v.map(([t, sec]) => [t, typeof sec === "number" ? fr(sec) : sec]);
    return v.map((x) => gfxProps(x, null, s));
  }
  if (v && typeof v === "object") {
    const o = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, gfxProps(x, k, s)]));
    // a clip path becomes a kino id with no extension: tell the component it is a video
    if (typeof v.src === "string" && /\.(mp4|mov|webm|m4v)$/i.test(v.src) && v.video == null) o.video = true;
    return o;
  }
  if (typeof v === "number" && TIME_KEYS.has(key)) return fr(v);
  if (typeof v === "string") {
    if ((key === "words" || key === "words2") && v === "vo") return voWords(s.t0, s.t1);
    const mm = kino.media?.[v] ?? kino.media?.[v.replace(/\\/g, "/")];
    if (mm) return `kino:${mm.id}`;
  }
  return v;
};
// metro/motion.tsx pages: which are dark (captions stay white) and which show the spoken words themselves (quiet: no
// caption under them). A shot's props.paper / props.quiet / props.dark / props.bg override.
const MOTION_META = {
  BinanceDrain: { dark: 1, quiet: 1 }, SignedPrint: { dark: 1, quiet: 1 }, MultiplyLaptops: { dark: 1, quiet: 1 }, CrackClose: { dark: 1, quiet: 1 },
  HeistTimeline: { quiet: 1 }, SwarmNodes: { quiet: 1 }, PriceTag: { quiet: 1 }, SplitBars: { quiet: 1 }, TileShot: {},
};
const film = [], paperR = [], quiet = [], overlays = [], usedGfx = new Set();
const reelGfx = new Map(); // gfx.file -> component names, imported from "/reel/<file>.tsx" (06-cut/<file>.tsx)
let edPush = 0;
const edLook = (s) => s.look ?? (s.kind === "receipt" || s.kind === "ui" ? "none" : kino.look ?? "color");
/** a shot's crop {cx, cy, z} in source px → Shot/Still framing */
const framing = (s, m) => {
  const c = s.asset?.crop;
  const out = { mw: m.w ?? undefined, mh: m.h ?? undefined };
  if (c && m.w && m.h) Object.assign(out, { zoom: c.z, fx: +(c.cx / m.w).toFixed(4), fy: +(c.cy / m.h).toFixed(4) });
  if (s.mono) Object.assign(out, s.mono); // per-shot measured levels {lo, hi, g}
  if (s.grade) out.grade = s.grade;
  if (s.focus) Object.assign(out, s.focus); // {focus: [x, y], fw, fh, inner, soft, dark}
  return out;
};
const attrs = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== null)
  .map(([k, v]) => typeof v === "string" ? `${k}=${q(v)}` : `${k}={${JSON.stringify(v)}}`).join(" ");
/** quote info for a clip with its own audio: shot.quote, or a sidecar <clip>.json {name|speaker, detail|context, words} */
const quoteOf = (s) => {
  if (s.quote) return s.quote;
  if (!s.asset?.audio) return null;
  const side = J(join(reel, s.asset.path + ".json"), null) ?? J(join(reel, "04-visuals", s.asset.path + ".json"), null);
  if (!side) return null;
  return { name: side.name ?? side.speaker, detail: side.detail ?? side.context, words: side.words };
};

const lines = [], plan = [], missing = [];
clips.forEach((s, i) => {
  const shots = clips; // timing below runs over clips (merged pages count as one cut)
  const from = fr(s.t0);
  const to = i + 1 < shots.length ? fr(shots[i + 1].t0) : END;
  const dur = Math.max(1, to - from);
  const name = `${s.shot}${s.merged ? `+${s.merged - 1}` : ""} ${s.kind}${s.spoken ? " – " + s.spoken.slice(0, 40) : ""}`;
  const head = `<Sequence name={${q(name)}} from={${from}} durationInFrames={${dur}}`;
  const m = s.asset?.path ? kino.media?.[s.asset.path] : null;
  const dim = s.dim ? `<div name="Dim" style={{ position: "absolute", inset: 0, background: "#000", opacity: ${s.dim} }} />` : "";
  const sc = push(from, from + dur, s.push ?? (s.motion ? 0 : 0.05)); // a built motion insert moves itself: no push
  let jsx, look;
  if (ED) {
    const pushDir = s.pushDir ?? (edPush++ % 3 === 2 ? -1 : 1);
    if (s.kind === "slate") {
      // pivot: glitch in on paper, the line spread across the page, its last word (or shot.punch) slams in red
      const ws = voWords(s.t0, to / FPS);
      const strip = (t) => t.replace(/[.,!?;:"“”]+$/g, "").replace(/^["“]+/, "");
      let pk = s.punch ? ws.findIndex(([t]) => strip(t).toLowerCase() === s.punch.toLowerCase()) : -1;
      if (pk < 0) pk = ws.length - 1;
      const rest = ws.filter((_, k) => k !== pk);
      const punch = ws[pk];
      // the theme decides the page: HUMBL = dark slab + iridescent punch word; AGI = paper + red punch
      jsx = `${head} layout="none"><Pivot from={${from}} words={${JSON.stringify(rest)}}${punch ? ` punch={${JSON.stringify([s.punch ?? strip(punch[0]), punch[1]])}}` : ""} seed=${q(s.shot)} /></Sequence>`;
      quiet.push([from, to]); look = "pivot";
    } else if (s.kind === "gfx" && s.gfx?.use) {
      const props = gfxProps(s.gfx.props ?? {}, null, s);
      if (s.gfx.file) { if (!reelGfx.has(s.gfx.file)) reelGfx.set(s.gfx.file, new Set()); reelGfx.get(s.gfx.file).add(s.gfx.use); }
      else usedGfx.add(s.gfx.use);
      jsx = `${head} layout="none"><${s.gfx.use} from={${from}} {...${JSON.stringify(props)}} /></Sequence>`;
      // metro motion pages: a dark page keeps white captions; a page that shows its own words gets no caption under it
      const meta = s.gfx.file ? {} : MOTION_META[s.gfx.use] ?? {};
      const dark = props.dark != null ? !!props.dark : props.bg != null ? props.bg === "dark" : !!meta.dark;
      if (props.paper ?? !dark) paperR.push([from, to]);
      if (props.words?.length || (props.quiet ?? meta.quiet)) quiet.push([from, to]); // the page sets the spoken words itself: no caption under it
      look = `gfx:${s.gfx.use}`;
    } else if (!m) {
      missing.push(s.shot);
      jsx = `${head} layout="none"><AbsoluteFill name="Placeholder" style={{ background: "#1a1a1a", alignItems: "center", justifyContent: "center", color: "#777", fontSize: 30, fontFamily: "monospace", padding: 120, textAlign: "center" }}>${s.shot} · ${s.kind}<br />${(s.want || s.spoken || "").replace(/[{}<>]/g, "")}</AbsoluteFill></Sequence>`;
    } else if (isPage(s)) {
      const page = J(join(reel, s.asset.path + ".json"), null) ?? J(join(reel, "04-visuals", s.asset.path + ".json"), { boxes: [], lines: [], source: {} });
      const quote = (page.quotes ?? [])[0] ?? {};
      const sentence = s.asset.sentence ?? quote.sentence ?? quote.exact ?? "";
      const phrase = s.asset.phrase ?? quote.exact ?? quote.phrase ?? "";
      const hlAt = voOnset(phrase, s.t0, (clips[i + 1]?.t0 ?? END / FPS), from);
      const lift = animatedPages && sentence;
      if (animatedPages && !sentence) console.log(`${s.shot}: page has no captured sentence; re-run headline.py on it (falls back to plain)`);
      look = lift ? "liftout" : "plain";
      if (!lift) paperR.push([from, to]); // a plain (bright) page: captions go dark on light (charcoal), like on paper
      jsx = lift
        ? `${head} layout="none"><LiftOut src="kino:${m.id}" sentence={${q(sentence)}} phrase={${q(phrase)}} boxes={${JSON.stringify(page.boxes ?? [])}} source={${JSON.stringify(page.source ?? {})}}${hlAt != null ? ` highlightAt={${hlAt}}` : ""} /></Sequence>`
        : `${head} layout="none"><Still src="kino:${m.id}" dur={${dur}} fit="contain" bg="#0d0d0d" look="none" ${attrs({ mw: m.w, mh: m.h })} /></Sequence>`;
    } else if (/\.(png|jpe?g|webp|svg)$/i.test(s.asset.path)) {
      const lk = edLook(s);
      jsx = `${head} layout="none"><Still src="kino:${m.id}" dur={${dur}} push={${pushDir}} look=${q(lk)} ${attrs({ ...framing(s, m), dim: s.dim })} /></Sequence>`;
      if (lk !== "none") film.push([from, to]);
      look = lk;
    } else {
      const trim = fr(s.asset.in ?? 0);
      const lk = edLook(s);
      const qt = quoteOf(s);
      jsx = `${head} trimBefore={${trim}} layout="none"><Shot src="kino:${m.id}" t0={${trim}} dur={${dur}} push={${pushDir}} look=${q(lk)} muted={${!s.asset.audio}} ${attrs({ ...framing(s, m), dim: s.dim })} /></Sequence>`;
      if (lk !== "none") film.push([from, to]);
      look = lk;
      if (qt?.name) overlays.push(`<Sequence name={${q(`TAG ${qt.name}`)}} from={${from}} durationInFrames={${dur}} layout="none"><NameTag from={${from}} name=${q(String(qt.name).toUpperCase())} detail=${q(String(qt.detail ?? "").toUpperCase())} /></Sequence>`);
      if (qt?.words?.length) {
        const qw = qt.words.map(([t, sec]) => [t, fr(sec)]);
        overlays.push(`<Sequence name={${q(`QUOTE ${qt.name ?? ""}`)}} from={${from}} durationInFrames={${dur}} layout="none"><FreeLine from={${from}} words={${JSON.stringify(qw)}} y={0.72} serif={${JSON.stringify(qt.serif ?? [])}} red={${JSON.stringify(qt.red ?? [])}} /></Sequence>`);
        quiet.push([from, to]);
      }
    }
    if (s.quiet) quiet.push([from, to]);
    lines.push(jsx);
    plan.push({ shot: s.shot, start: +(from / FPS).toFixed(3), dur: +(dur / FPS).toFixed(3), media: m?.id ?? null, sourceStart: s.asset?.in ?? 0, kind: s.kind, ...(look ? { look } : {}), ...(s.merged ? { merged: s.merged } : {}) });
    return;
  }
  if (s.kind === "slate") {
    jsx = `${head} layout="none"><BlackSlate /></Sequence>`;
  } else if (s.kind === "gfx" && s.gfx?.use && s.gfx.file) {
    // edo: a reel page (06-cut/<file>.tsx, mounted as /reel/<file>.tsx) drawn on the case-file kit's Page / FONT / INK
    const props = gfxProps(s.gfx.props ?? {}, null, s);
    if (!reelGfx.has(s.gfx.file)) reelGfx.set(s.gfx.file, new Set());
    reelGfx.get(s.gfx.file).add(s.gfx.use);
    jsx = `${head} layout="none"><${s.gfx.use} from={${from}} {...${JSON.stringify(props)}} /></Sequence>`;
    look = `gfx:${s.gfx.use}`;
  } else if (!m) {
    if (s.kind === "gfx" && s.gfx?.use) console.log(`${s.shot}: gfx "${s.gfx.use}" has no gfx.file; the edo pack only draws reel pages (06-cut/<file>.tsx): placeholder`);
    missing.push(s.shot);
    jsx = `${head} layout="none"><AbsoluteFill name="Placeholder" style={{ background: "#1a1a1a", alignItems: "center", justifyContent: "center", color: "#777", fontSize: 30, fontFamily: "monospace", padding: 120, textAlign: "center" }}>${s.shot} · ${s.kind}<br />${(s.want || s.spoken || "").replace(/[{}<>]/g, "")}</AbsoluteFill></Sequence>`;
  } else if (s.kind === "receipt" && /\.(png|jpe?g|webp)$/i.test(s.asset.path)) {
    const page = J(join(reel, s.asset.path + ".json"), null) ?? J(join(reel, "04-visuals", s.asset.path + ".json"), { boxes: [], lines: [], source: {} });
    const comp = animatedPages ? RECEIPT_LOOK : null;
    const quote = (page.quotes ?? [])[0] ?? {};
    const sentence = s.asset.sentence ?? quote.sentence ?? quote.exact ?? "";
    const phrase = s.asset.phrase ?? quote.exact ?? quote.phrase ?? "";
    if (comp && !sentence) console.log(`${s.shot}: page has no captured sentence; re-run headline.py on it (falls back to plain)`);
    const hlAt = voOnset(phrase, s.t0, (clips[i + 1]?.t0 ?? END / FPS), from);
    look = comp && sentence ? "liftout" : "plain";
    jsx = comp && sentence
      ? `${head} layout="none"><${comp} src="kino:${m.id}" sentence={${q(sentence)}} phrase={${q(phrase)}} boxes={${JSON.stringify(page.boxes ?? [])}} source={${JSON.stringify(page.source ?? {})}}${hlAt != null ? ` highlightAt={${hlAt}}` : ""} /></Sequence>`
      : `${head} layout="none"><AbsoluteFill name="Receipt (plain)" style={{ background: "#0d0d0d" }}><Img src="kino:${m.id}" style={{ width: "100%", height: "100%", objectFit: "contain", scale: ${sc} }} /></AbsoluteFill></Sequence>`;
  } else if (/\.(png|jpe?g|webp|svg)$/i.test(s.asset.path)) {
    jsx = `${head} layout="none"><Img src="kino:${m.id}" style={{ width: "100%", height: "100%", objectFit: "cover", scale: ${sc} }} />${dim}</Sequence>`;
  } else {
    const trim = fr(s.asset.in ?? 0);
    const muted = s.asset.audio ? "" : " muted";
    const fx = s.kind === "receipt" || s.kind === "ui" || s.motion ? "" : ` effects={[${gradeFor(s)}]}`;
    if (s.asset.crop && m.w && m.h) {
      const k = Math.max(1440 / m.w, 1080 / m.h) * s.asset.crop.z;
      const W = m.w * k, H = m.h * k;
      const L = Math.min(0, Math.max(1440 - W, 720 - s.asset.crop.cx * k));
      const T = Math.min(0, Math.max(1080 - H, 540 - s.asset.crop.cy * k));
      jsx = `${head} trimBefore={${trim}} layout="none"><div name="Crop frame" style={{ position: "absolute", inset: 0, overflow: "hidden", scale: ${sc} }}><Video src="kino:${m.id}"${muted} objectFit="cover" style={{ position: "absolute", left: ${L.toFixed(1)}, top: ${T.toFixed(1)}, width: ${W.toFixed(1)}, height: ${H.toFixed(1)} }}${fx} /></div>${dim}</Sequence>`;
    } else {
      jsx = `${head} trimBefore={${trim}} layout="none"><Video src="kino:${m.id}"${muted} objectFit="cover" style={{ width: "100%", height: "100%", scale: ${sc} }}${fx} />${dim}</Sequence>`;
    }
  }
  lines.push(jsx);
  plan.push({ shot: s.shot, start: +(from / FPS).toFixed(3), dur: +(dur / FPS).toFixed(3), media: m?.id ?? null, sourceStart: s.asset?.in ?? 0, kind: s.kind, ...(look ? { look } : {}), ...(s.merged ? { merged: s.merged } : {}) });
});

// big type over the picture (edo kit): times in reel seconds → frames; `at` inside each component is relative
// editorial: a count IS the caption for its number (the line ends where the count lands); other big type pushes an
// overlapping mid-frame caption down to the low slot so they never collide
const lowR = [], countR = [];
if (ED) for (const e of typeEvents) {
  if (fr(e.start) >= END) continue;
  const r = [fr(e.start), Math.min(fr(e.end), END)];
  (e.kind === "money" || e.kind === "count" ? countR : lowR).push(r);
}
const over = typeEvents.filter((e) => fr(e.start) < END).map((e) => {
  const from = fr(e.start), dur = Math.max(1, Math.min(fr(e.end), END) - from);
  const head = `<Sequence name={${q(`${e.kind} ${e.label ?? e.value ?? e.lines?.join(" ") ?? ""}`)}} from={${from}} durationInFrames={${dur}} layout="none">`;
  if (ED) {
    // editorial: absolute frames; `at` (frames into the event, default 2) is when it lands
    const at = from + (e.at ?? 2);
    const onPaper = paperR.some(([a, b]) => from >= a && from < b);
    if (e.kind === "money" || e.kind === "count") {
      // a unit that starts with a symbol ("% of the world's memory", "× the factory space") puts the symbol on the number
      const um = /^([%×x¢])\s*(.*)$/.exec(e.unit ?? "");
      const suffix = um ? (um[1] === "x" ? "×" : um[1]) : "";
      const unit = um ? um[2] : e.unit ?? "";
      const begin = e.from != null && e.value ? +(e.from / e.value).toFixed(3) : 0.85;
      const kick = STYLE === "metro" && String(METRO.accent ?? "").includes("label")
        ? Object.entries(METRO.labels ?? {}).find(([k]) => `${e.said ?? ""} ${e.prefix ?? ""}${e.value}`.toLowerCase().includes(k.toLowerCase()))?.[1] : null;
      return `${head}<Count from={${from}} start={${at}} end={${at + (e.land ?? 14)}} value={${e.value}} begin={${begin}} decimals={${e.decimals ?? 0}} prefix=${q(e.prefix ?? "")} suffix=${q(suffix)} unit=${q(unit)} dim={${onPaper ? 0 : e.dim ?? 0.35}} tone=${q(onPaper ? "page" : "film")}${kick ? ` kicker=${q(kick)}` : ""} /></Sequence>`;
    }
    if (e.kind === "year") return `${head}<SerifWord from={${from}} at={${at}} text=${q(String(e.value))} size={320} italic iri dark={${!onPaper}} glow color={${onPaper ? "C.ink" : "C.captionSerif"}} dim={${onPaper ? 0 : e.dim ?? 0.35}} /></Sequence>`;
    if (e.kind === "logo") {
      const src = e.src ? kino.media?.[e.src]?.id : null;
      usedGfx.add("LogoRow");
      return `${head}<LogoRow from={${from}} items={${JSON.stringify([{ name: String(e.value), at, ...(src ? { src: `kino:${src}` } : {}) }])}} paper={false} y={0.5} size={110} /></Sequence>`;
    }
    if (e.kind === "strike") return `${head}<StrikeWord from={${from}} at={${at}} text=${q(String(e.value))}${e.to ? ` replace=${q(e.to)}` : ""} theme=${q(onPaper ? "paper" : "film")} /></Sequence>`;
    const text = e.lines ? e.lines.join(" ") : String(e.value ?? "");
    return `${head}<Punch from={${from}} at={${at}} text=${q(text)} width={${Math.min(0.7, 0.12 + text.length * 0.05)}} box={${onPaper}} onFilm={${!onPaper}} /></Sequence>`;
  }
  if (e.kind === "money" || e.kind === "count")
    return `${head}<Stat name={${q(String(e.label ?? e.value))}} value={${e.value}} decimals={${e.decimals ?? 0}} prefix=${q(e.prefix ?? "")} unit=${q(e.unit ?? "")} at={${e.at ?? 3}} start={${e.from && e.value ? +(e.from / e.value).toFixed(3) : 0.85}} dim={${e.dim ?? 0.55}} side=${q(e.side ?? "center")} /></Sequence>`;
  if (e.kind === "year") return `${head}<YearStamp year=${q(String(e.value))} at={${e.at ?? 3}} /></Sequence>`;
  if (e.kind === "title") return `${head}<CoinedTitle lines={${JSON.stringify(e.lines)}} ats={${JSON.stringify(e.ats ?? e.lines.join(" ").split(" ").map((_, i) => 3 + i * 4))}} dim={${e.dim ?? 0.5}} /></Sequence>`;
  if (e.kind === "logo") return `${head}<WhiteMark text=${q(e.value)} at={${e.at ?? 3}} /></Sequence>`;
  return `${head}<CoinedTitle lines={${JSON.stringify([String(e.value)])}} ats={[3]} /></Sequence>`;
});

const CAP = captions ? `/captions/${kino.voMediaId}.json` : null;
if (captions) {
  // phrases.py doesn't know Kino's ids: link the captions to the imported VO here
  captions.mediaId = kino.voMediaId;
  captions.ownerId = CAP;
  // nothing may outlive the picture: Kino sizes the composition to its longest clip, so a caption past END would
  // add black frames at the end (caught by final_qa on the smoke test: +0.87 s of black)
  captions.segments = captions.segments.filter((g) => g.from < END)
    .map((g) => ({ ...g, durationInFrames: Math.min(g.durationInFrames, END - g.from) }));
  if (!ED) {
    // edo subtitles per shot: a shot's "cap" (else kino.json "caps": {"<shot kind>": ...}) hides or moves the subtitle
    // while that shot is on screen. "hide" | "low" (top 70%: centred in the y 0.60–0.80 band motion clips keep free) |
    // a number (y centre, 0..1) | a style object ({"top": "74%", "pill": true}). A phrase that runs across a cut jumps at
    // the cut (segment.jumps, merged with any jumps phrases.py already set).
    const styleOf = (cap) => cap == null ? null : cap === "hide" || cap === false ? { display: "none" }
      : cap === "low" ? { top: "70%" } : typeof cap === "number" ? { top: `${(cap * 100).toFixed(1)}%` } : typeof cap === "object" ? cap : null;
    const spans = clips.map((c, i) => ({ a: fr(c.t0), b: i + 1 < clips.length ? fr(clips[i + 1].t0) : END, st: styleOf(c.cap ?? (c.motion ? kino.caps?.motion : undefined) ?? kino.caps?.[c.kind]) }));
    let moved = 0, hidden = 0;
    if (spans.some((x) => x.st)) captions.segments = captions.segments.map((g) => {
      const g0 = g.from, g1 = g.from + g.durationInFrames;
      const over = spans.filter((x) => x.b > g0 && x.a < g1);
      if (!over.some((x) => x.st)) return g;
      if (over.every((x) => x.st?.display === "none")) { hidden++; return { ...g, style: { ...(g.style ?? {}), display: "none" } }; }
      const own = g.jumps ?? [];
      const at = [...new Set([0, ...own.map(([f]) => f), ...over.map((x) => Math.max(0, x.a - g0))])].sort((x, y) => x - y);
      const jumps = at.map((f) => {
        const j = own.filter(([k]) => k <= f).pop();
        const x = over.filter((o) => Math.max(0, o.a - g0) <= f).pop();
        return [f, { ...(j ? j[1] : {}), ...(x?.st ?? {}) }];
      });
      moved++;
      return { ...g, jumps };
    });
    if (moved || hidden) console.log(`edo subtitles: ${moved} moved per shot, ${hidden} hidden`);
  }
  if (ED) {
    // the pivot page and a quote's own caption are the text on screen there: VO captions end at their first frame and
    // a caption that starts inside one is hidden
    // reflow every caption around the quiet ranges: it starts after a range it began in, ends where the next one
    // begins, and keeps only the words spoken inside what is left (indexes of serif / red / key follow the words)
    const Q = [...quiet.map((r) => [...r, "q"]), ...countR.map((r) => [...r, "count"])].sort((x, y) => x[0] - y[0]);
    captions.segments = captions.segments.map((g) => {
      if (g.style?.display === "none") return g;
      let start = g.from, end = g.from + g.durationInFrames, cutBy = null;
      for (const [a, b, why] of Q) {
        if (b <= start || a >= end) continue;
        if (a <= start) start = Math.max(start, b);
        else { end = a; cutBy = why; break; }
      }
      if (start === g.from && end === g.from + g.durationInFrames) return g;
      const idx = g.words.map((w, k) => [k, g.from + w.from]).filter(([, at]) => at >= start - 1 && at < end).map(([k]) => k);
      if (!idx.length || end - start < 4) return { ...g, style: { ...(g.style ?? {}), display: "none" } };
      const map = new Map(idx.map((k, n) => [k, n]));
      const remap = (arr) => (arr ? arr.filter((k) => map.has(k)).map((k) => map.get(k)) : arr);
      const out = { ...g, from: start, durationInFrames: end - start,
        words: idx.map((k) => ({ ...g.words[k], from: Math.max(0, g.from + g.words[k].from - start) })),
        serif: remap(g.serif), red: remap(g.red) };
      if (g.key) { const k0 = map.get(g.key[0]), k1 = map.get(g.key[1]); if (k0 == null || k1 == null) delete out.key; else out.key = [k0, k1]; }
      // cut by a count: the number is gone from the line, so it goes back to mid-frame (it was moved under the count)
      if (cutBy === "count" && out.style?.top === "82%") out.style = { ...out.style, top: "50%" };
      return out;
    });
    captions.segments = captions.segments.map((g) => {
      for (const [a, b] of lowR) {
        const top = g.style?.top ?? "50%";
        if (top === "50%" && g.from < b && g.from + g.durationInFrames > a) g = { ...g, style: { ...(g.style ?? {}), top: "82%" } };
      }
      return g;
    });
    if (STYLE === "metro") {
      // metro layouts per phrase (styles/metro/MENU.md "Layouts"): a shot's `cap` wins ("lower" or {preset, x, y, gap,
      // split}); else short punch lines (≤ 3 words with a key, money or the enemy) slam in the centre, long calm lines
      // on a quiet shot (≥ 1.2 s, no money / enemy) get a small spaced layout, rotating; the rest keep the default
      // rotation. A layout already in the captions file (hand-set) is never touched.
      const clipAt = (f) => { let c = null; for (const x of clips) { if (fr(x.t0) <= f) c = x; else break; } return c; };
      const enemyRe = (METRO.enemy ?? []).map((e) => e.toLowerCase());
      const QUIET = ["lower", "row", "stack-right", "lower", "stack-left"];
      let qn = 0;
      // reel rules (kino.json "metro": {"layouts": [{"beats": ["B05", ...] | "match": "regex", "use": ["lower", "row"]}]}):
      // a phrase in a listed beat (or whose text matches) takes the rule's presets in rotation. "split" only fits short
      // phrases (≤ 3 words): a longer phrase takes the rule's next preset instead.
      const BEATS = J(join(reel, "03-voice", "beats-timed.json"), []);
      const beatAt = (f) => BEATS.find((b) => b.start != null && fr(b.start) - 2 <= f && f < fr(b.end ?? b.start + 99) + 2);
      const rules = (METRO.layouts ?? []).map((r) => ({ ...r, re: r.match ? new RegExp(r.match, "i") : null, n: 0 }));
      captions.segments = captions.segments.map((g) => {
        if (g.style?.display === "none" || g.layout || g.metro?.preset || g.metro?.layout) return g;
        const c = clipAt(g.from);
        if (c?.cap) return { ...g, metro: { ...(g.metro ?? {}), ...(typeof c.cap === "string" ? { preset: c.cap } : c.cap) } };
        {
          const txt0 = g.words.map((w) => w.text).join(" ");
          const beat = beatAt(g.from);
          const rule = rules.find((r) => (r.beats && beat && r.beats.includes(beat.id)) || (r.re && r.re.test(txt0)));
          if (rule && rule.use?.length) {
            let pr = rule.use[rule.n++ % rule.use.length];
            if (pr === "split" && g.words.length > 3) pr = rule.use.find((u) => u !== "split") ?? "center";
            if ((pr === "stack-right" || pr === "stack-left") && g.words.length > 5) pr = "lower";
            return { ...g, metro: { ...(g.metro ?? {}), preset: pr, ...(rule.x != null ? { x: rule.x } : {}), ...(rule.y != null ? { y: rule.y } : {}), ...(rule.slam ? { slam: true } : {}) } };
          }
        }
        if (g.style?.top === "82%") return g;
        const txt = g.words.map((w) => w.text).join(" ");
        const n = g.words.length;
        const money = /\$|\b(dollars?|billion|million|trillion)\b/i.test(txt);
        const enemy = enemyRe.some((e) => txt.toLowerCase().includes(e));
        const keyed = (g.serif?.length ?? 0) + (g.red?.length ?? 0) > 0;
        const i = c ? clips.indexOf(c) : -1;
        const shotDur = c ? ((i + 1 < clips.length ? clips[i + 1].t0 : END / FPS) - c.t0) : 0;
        // a punch is a whole short sentence (capitalised start, . ! ? end), not a fragment left by the phrase split
        const whole = /^[A-Z0-9$"“]/.test(g.words[0]?.text ?? "") && /[.!?]["”']?$/.test(g.words[n - 1]?.text ?? "");
        if (whole && n <= 4 && (keyed || money || enemy)) return { ...g, metro: { ...(g.metro ?? {}), preset: "center", slam: true } };
        if (n >= 5 && !money && !enemy && shotDur >= 1.2) {
          let pr = QUIET[qn++ % QUIET.length];
          if (pr.startsWith("stack") && n > 5) pr = "lower";
          if (pr === "row" && n > 8) pr = "lower";
          return { ...g, metro: { ...(g.metro ?? {}), preset: pr } };
        }
        return g;
      });
    }
  }
}
// --layouts: print each caption phrase with the metro preset it got (works with --dry)
if (captions && flag("--layouts")) for (const g of captions.segments) if (g.style?.display !== "none") console.log(`${(g.from / FPS).toFixed(1).padStart(6)}s  ${String(g.metro?.preset ?? (typeof g.layout === "string" ? g.layout : "auto")).padEnd(11)}${g.metro?.slam ? " slam" : "     "}  ${g.words.map((w) => w.text).join(" ")}`);
if (captions && !flag("--dry")) {
  mkdirSync(join(kino.mountDir, "captions"), { recursive: true });
  writeFileSync(join(kino.mountDir, CAP), JSON.stringify(captions, null, "\t"));
}
const voLen = Math.min(kino.voFrames ?? END, END);
// post: music bed + SFX from edo-mix-master (08-post/audio-render.json); volumes are already in 0–1 (fore applied)
const audio = J(join(reel, "08-post", "audio-render.json"), null);
const aid = (x) => x.kinoId ?? kino.media?.[x.file]?.id ?? kino.media?.[x.file?.replace(/\\/g, "/")]?.id;
const sound = [];
if (audio) {
  for (const m of audio.music) {
    const id = aid(m);
    if (!id) { console.log(`music not in Kino yet (run import_media.py): ${m.file}`); continue; }
    const ks = m.keys.map((k) => k[0]), gs = m.keys.map((k) => k[1]);
    sound.push(`<Sequence name={${q(m.name)}} from={${m.from}} durationInFrames={${m.to - m.from}}${m.trim ? ` trimBefore={${m.trim}}` : ""} layout="none"><Audio src="kino:${id}" volume={interpolate(frame, [${ks.join(", ")}], [${gs.join(", ")}], CL)} /></Sequence>`);
  }
  for (const h of audio.hits) {
    const id = aid(h);
    if (!id) { console.log(`sfx not in Kino yet (run import_media.py): ${h.file}`); continue; }
    sound.push(`<Sequence name={${q(`SFX ${h.role} – ${h.label}`)}} from={${h.from}} durationInFrames={${Math.max(1, h.dur)}} layout="none"><Audio src="kino:${id}" volume={${h.vol}} /></Sequence>`);
  }
}
const voVol = audio ? ` volume={${audio.fore}}` : "";
const merge = (r) => r.sort((a, b) => a[0] - b[0]).reduce((o, x) => (o.length && x[0] <= o.at(-1)[1] ? (o.at(-1)[1] = Math.max(o.at(-1)[1], x[1]), o) : [...o, [...x]]), []);
// metro: the reel's enemy / reflect / title words and logo-for-name swaps, logos resolved to Kino media ids
const metroProps = STYLE !== "metro" ? "" : ` enemy={${JSON.stringify(METRO.enemy ?? [])}} reflect={${JSON.stringify(METRO.reflect ?? [])}} title={${JSON.stringify(METRO.title ?? [])}} labels={${JSON.stringify(METRO.labels ?? {})}} logos={${JSON.stringify(Object.fromEntries(Object.entries(METRO.logos ?? {}).map(([k, v]) => [k, kino.media?.[v] ? `kino:${kino.media[v].id}` : v]).filter(([, v]) => String(v).startsWith("kino:"))))}}`;
const appEd = `${CAP ? `import captionTranscript from "${CAP}";\nimport { EditorialCaptions } from "/${PK}/captions.tsx";\n` : ""}import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Count, Finish, FreeLine, NameTag, Pivot, Punch, SerifWord, StrikeWord } from "/${PK}/kit.tsx";
import { C } from "/${PK}/style.ts";
import { Shot, Still } from "/${PK}/shot.tsx";
${usedGfx.size ? `import { ${[...usedGfx].sort().join(", ")} } from "/${PK}/gfx.tsx";\n` : ""}${[...reelGfx].map(([f, set]) => `import { ${[...set].sort().join(", ")} } from "/reel/${f}.tsx";\n`).join("")}${hasReceipts ? `import { LiftOut } from "/${PK}/receipts.tsx";\n` : ""}
// Generated by edo-first-cut/scripts/build_kino.mjs (motion pack: ${PK}) from ${reel.replace(/\\/g, "/")} — edit the
// reel's files and rebuild, don't hand-edit this file (hand edits are lost on the next build; log them in LOG.md instead).
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export default function GeneratedScene() {
\tconst frame = useCurrentFrame();
\treturn <>
${[...lines, ...overlays, ...over].map((l) => "\t\t" + l).join("\n")}
\t\t<Sequence name="Finish" from={0} durationInFrames={${END}} layout="none"><Finish film={${JSON.stringify(merge(film))}} dots={${kino.dots ?? 0}} /></Sequence>
\t\t<Sequence name="Voice-over" from={0} durationInFrames={${voLen}} layout="none"><Audio src="kino:${kino.voMediaId}"${voVol}${CAP ? ` data-kino-caption-owner="${CAP}"` : ""} /></Sequence>
${sound.map((l) => "\t\t" + l).join("\n")}${sound.length ? "\n" : ""}${CAP ? `\t\t<EditorialCaptions transcript={captionTranscript} paper={${JSON.stringify(merge(paperR))}}${metroProps} />\n` : ""}\t</>;
}
`;
// reel page files (06-cut/<file>.tsx) go to <mount>/reel/<file>.tsx on every build
for (const f of reelGfx.keys()) {
  const src = join(reel, "06-cut", `${f}.tsx`), dst = join(kino.mountDir, "reel", `${f}.tsx`);
  if (!existsSync(src)) throw new Error(`gfx.file "${f}": ${src} not found`);
  if (!flag("--dry")) { mkdirSync(dirname(dst), { recursive: true }); copyFileSync(src, dst); }
  console.log(`reel page -> reel/${f}.tsx`);
}
const app = ED ? appEd : `${CAP ? `import captionTranscript from "${CAP}";\nimport { MinimalCaptions } from "/captions/MinimalCaptions.tsx";\n` : ""}import { AbsoluteFill, Img, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Audio, Video } from "@remotion/media";
import { colorCorrection } from "@remotion/effects/color-correction";
import { BlackSlate, CL, CoinedTitle, Finish, Stat, WhiteMark, YearStamp } from "/edo/kit.tsx";
${[...reelGfx].map(([f, set]) => `import { ${[...set].sort().join(", ")} } from "/reel/${f}.tsx";\n`).join("")}${hasReceipts && RECEIPT_LOOK !== "plain" ? `import { ${RECEIPT_LOOK} } from "/edo/receipts.tsx";\n` : ""}
// Generated by edo-first-cut/scripts/build_kino.mjs from ${reel.replace(/\\/g, "/")} — edit the reel's files and rebuild,
// don't hand-edit this file (hand edits are lost on the next build; log them in LOG.md instead).
export default function GeneratedScene() {
\tconst frame = useCurrentFrame();
\treturn <>
${[...lines, ...over].map((l) => "\t\t" + l).join("\n")}
\t\t<Sequence name="Finish" from={0} durationInFrames={${END}} layout="none"><Finish /></Sequence>
\t\t<Sequence name="Voice-over" from={0} durationInFrames={${voLen}} layout="none"><Audio src="kino:${kino.voMediaId}"${voVol}${CAP ? ` data-kino-caption-owner="${CAP}"` : ""} /></Sequence>
${sound.map((l) => "\t\t" + l).join("\n")}${sound.length ? "\n" : ""}${CAP ? "\t\t<MinimalCaptions transcript={captionTranscript}></MinimalCaptions>\n" : ""}\t</>;
}
`;

// pacing against the style bible's bands
const durs = plan.map((p) => p.dur);
const sorted = [...durs].sort((a, b) => a - b);
const med = sorted[Math.floor(sorted.length / 2)];
const mean = durs.reduce((a, b) => a + b, 0) / durs.length;
const cv = Math.sqrt(durs.reduce((a, b) => a + (b - mean) ** 2, 0) / durs.length) / mean;
const metrics = {
  mode, shots: durs.length, seconds: +(END / FPS).toFixed(2), cuts_per_min: +((durs.length - 1) / (END / FPS / 60)).toFixed(1),
  median_shot: +med.toFixed(2), under_1s: +(durs.filter((d) => d < 1).length / durs.length).toFixed(2), cv: +cv.toFixed(2),
  longest: +sorted.at(-1).toFixed(2), missing_assets: missing.length,
};
const band = mode === "investigation" ? "47–70 cuts/min, median 0.73–0.85 s" : "75–97 cuts/min, median 0.43–0.68 s";
console.log(`${mode}: ${metrics.shots} shots · ${metrics.cuts_per_min} cuts/min · median ${metrics.median_shot} s · under 1 s ${(metrics.under_1s * 100).toFixed(0)}% · CV ${metrics.cv} · longest ${metrics.longest} s  (edo ${band})`);
if (missing.length) console.log(`placeholders for ${missing.length} shots without an imported asset: ${missing.slice(0, 15).join(" ")}${missing.length > 15 ? " …" : ""}`);
if (!flag("--dry")) {
  writeFileSync(join(kino.mountDir, "App.tsx"), app);
  mkdirSync(join(reel, "06-cut"), { recursive: true });
  writeFileSync(join(reel, "06-cut", "cutplan.json"), JSON.stringify(plan, null, 1));
  writeFileSync(join(reel, "06-cut", "metrics.json"), JSON.stringify(metrics, null, 1));
  console.log(`wrote ${join(kino.mountDir, "App.tsx")} (${lines.length + over.length} clips)`);
}
