// Shared helpers for every project's build.mjs: the craft rules (skill references/craft-rules.md) as code.
//   import {cutAt, holdFor, sfxTakes, loudness, bedDb, lint} from '../../../tools/plan-kit.mjs';
// cutAt   — picture leads the word by 1–3 frames (refs' median cut→onset offset ≈ 2 f), varied, never snapped.
// holdFor — reading time for text that must be read: 0.75 × (0.5 s + 0.3 s/word), ≥ 1.5 s for receipts.
// sfxTakes — rotate through 2–3 takes of a sound so repeated hits don't sound copy-pasted.
// loudness / bedDb — measure (ebur128) instead of guessing the music level under the voice.
// lint    — prints the craft-rule checks for a storyboard before anything renders (WARN lines + a table).
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';

const hash = (n) => {
  let x = (n + 1) * 2654435761;
  x ^= x >>> 13;
  return Math.abs(x) % 997;
};

/** Cut time for a shot starting on word i: 1–3 frames before the onset (deterministic per index). */
export const cutAt = (words, i, {fps = 25, min = 1, max = 3} = {}) => {
  const lead = min + (hash(i) % (max - min + 1));
  return Math.max(0, +(words[i].start - lead / fps).toFixed(3));
};

/** Seconds a text-bearing shot must hold for `n` words meant to be read. */
export const holdFor = (n, {receipt = false} = {}) => Math.max(receipt ? 1.5 : 0.6, 0.75 * (0.5 + 0.3 * n));

/** Round-robin picker over takes: const whoosh = sfxTakes(['sfx/whoosh_1.wav', …]); whoosh() → next file. */
export const sfxTakes = (files) => {
  let k = 0;
  const list = files.filter((f) => f);
  return () => list[k++ % list.length];
};

/** Integrated loudness (LUFS) of a file, optionally of a section [from, from + dur]. */
export const loudness = (file, from = 0, dur) => {
  const args = ['-hide_banner', '-nostats', ...(from ? ['-ss', String(from)] : []), ...(dur ? ['-t', String(dur)] : []), '-i', file, '-af', 'ebur128', '-f', 'null', '-'];
  const out = String(spawnSync('ffmpeg', args, {encoding: 'utf8'}).stderr);
  const m = [...out.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop();
  return m ? Number(m[1]) : NaN;
};

/**
 * Gain (dB) for a music cue so that, while the voice ducks it by `duckDb`, the bed sits `under` LU below the voice.
 * Measure the music over the section actually used (trim … trim + dur).
 */
export const bedDb = ({voiceLufs, musicLufs, under = 17, duckDb = 0}) => +(voiceLufs - under - musicLufs - duckDb).toFixed(1);

const TEXT_KEYS = ['title', 'dek', 'query', 'lines', 'text', 'outlet', 'headline', 'body'];

const isWhitePage = (s) => (s.kind === 'slate' && s.bg === 'white') || (s.kind === 'card' && (s.bg ?? 'paper') === 'paper') || (s.kind === 'paper' && (s.tone ?? 'white') === 'white');
const SOFT_IN = ['dip', 'flash', 'invert', 'whip', 'zoom-blur', 'push-through', 'pixelate', 'glitch', 'grid-blocks'];

/** Auto-fix: a hard cut from a white page (paper, paper card, white slate) into footage becomes a `dip`. */
export const autoDips = (shots) => {
  let n = 0;
  for (let i = 1; i < shots.length; i++) {
    const b = shots[i];
    if (isWhitePage(shots[i - 1]) && ['footage', 'still', 'mosaic', 'burst', 'split'].includes(b.kind) && !SOFT_IN.includes(b.transition) && (b.transition ?? 'cut') === 'cut') {
      b.transition = 'dip';
      n++;
    }
  }
  return n;
};

/**
 * Auto-fix: squeeze every camera push (`scale` pairs) into ×`ceiling` and into a zoom *rate* of `rate` per second — a
 * ×1.12 push is calm over 1 s and a violent punch over 0.2 s (the critic's zoom-rate p95 on the references is ≈ 0.23/s).
 * Step-zooms are hard reframes (cuts), so they are left as authored.
 */
export const clampZoom = (shots, ceiling = 1.15, rate = 0.22) => {
  let n = 0;
  for (const s of shots) {
    const c = s.camera;
    if (!c) continue;
    const all = c.scale ?? []; // step-zooms are hard reframes (cuts), not moves: the push ceiling and rate cap skip them
    if (!all.length) continue;
    const lo = Math.min(...all);
    const hi = Math.max(...all);
    const cap = Math.min(ceiling, 1 + rate * Math.max(0.1, (s.end ?? s.start + 1) - s.start));
    if (hi / lo <= cap + 0.005) continue;
    const k = Math.log(cap) / Math.log(hi / lo);
    const map = (v) => +(lo * Math.pow(v / lo, k)).toFixed(3);
    if (c.scale) c.scale = c.scale.map(map);
    n++;
  }
  return n;
};

/**
 * Craft-rule lint. Returns {warns, table}; prints both unless quiet. `opts.bright(shot)` may return a 0–255 luma for
 * footage (e.g. the build's contrast sampler) to check white-card → dark-footage seams.
 */
// House bands per style pack (p10–p90 of the measured reference reels): Metromedia study/critic/BASELINE.md,
// edo study/edo/critic/BASELINE.md (4:3 case-file reels: faster, evener cutting, shorter holds, 2-line subtitles).
const BANDS = {
  metromedia: {median: [0.64, 1.1], cv: [0.85, 1.1], longest: [5.5, 7], minLongest: 4.5, holds: [3.5, 9], flash: [15, 37], words: 7, wps: [3.0, 3.7]},
  edo: {median: [0.47, 0.85], cv: [0.6, 1.0], longest: [2.8, 6], minLongest: 2.8, holds: [1.8, 5.6], flash: [15, 49], words: 12, wps: [2.7, 3.2]},
};
const band = (b) => `${b[0]}–${b[1]}`;

export const lint = (sb, {quiet = false, fps = sb.fps ?? 25, bright} = {}) => {
  const warns = [];
  const style = sb.style ?? 'metromedia';
  const H = BANDS[style] ?? BANDS.metromedia;
  const W = sb.words ?? [];
  const shots = sb.shots;
  // Visual changes (shot starts + burst sub-cuts) → shot lengths.
  const ts = new Set([0]);
  for (const s of shots) {
    ts.add(+s.start.toFixed(3));
    if (s.kind === 'burst') for (let i = 1; i < s.items.length; i++) ts.add(+(s.start + (i * (s.end - s.start)) / s.items.length).toFixed(3));
  }
  const cuts = [...ts].sort((a, b) => a - b);
  const lens = cuts.map((t, i) => (cuts[i + 1] ?? sb.duration) - t).filter((x) => x > 0);
  const mean = lens.reduce((a, b) => a + b, 0) / lens.length;
  const cv = Math.sqrt(lens.reduce((a, b) => a + (b - mean) ** 2, 0) / lens.length) / mean;
  const sorted = [...lens].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  const longest = sorted[sorted.length - 1];
  const holds = lens.filter((x) => x >= 2).length / (sb.duration / 60);
  const flash = lens.filter((x) => x < 0.45).length / lens.length;
  if (cv < H.cv[0]) warns.push(`rhythm too even: shot-length CV ${cv.toFixed(2)} (house ${band(H.cv)}) — add flash runs and real holds`);
  if (longest < H.minLongest) warns.push(`no long hold: longest shot ${longest.toFixed(1)} s (house ${band(H.longest)}) — hold the key quote / receipt / payoff`);
  if (median > H.median[1] * 1.1) warns.push(`slow cutting: median shot ${median.toFixed(2)} s (house ${band(H.median)}) — more pictures per line`);
  // Cut offsets vs word onsets.
  const onsets = W.map((w) => w.start);
  const near = (t) => Math.min(...onsets.map((o) => Math.abs(o - t)));
  const exact = shots.filter((s) => s.start > 0.01 && onsets.length && near(s.start) < 0.015).length / Math.max(1, shots.length - 1);
  if (exact > 0.5) warns.push(`${Math.round(exact * 100)} % of cuts sit exactly on a word onset — use cutAt() so picture leads by 1–3 f`);
  // One type system per video: captions and graphics share the style pack's faces (src/style/packs.ts). Graphics take
  // theirs from the pack by construction; check what the storyboard can still mix in by hand.
  const own = {metromedia: ['helvetica', 'sf'], xr: ['xr'], edo: ['edo']}[style] ?? [];
  if (sb.fontPreset && own.length && !own.includes(sb.fontPreset)) warns.push(`type system: fontPreset '${sb.fontPreset}' belongs to another pack than style '${style}' (uses ${own.join('/')}) — remove it`);
  if (style === 'metromedia') {
    const roles = {condensed: 0, display: 0, serif: 0};
    for (const p of sb.phrases ?? []) for (const st of [p.base, ...Object.values(p.style ?? {})]) if (st?.font in roles) roles[st.font]++;
    const perMin = (n) => n / (sb.duration / 60);
    if (roles.display) warns.push(`type system: ${roles.display} caption word(s) use font 'display' — not a Metromedia face (Helvetica Neue Bold; serif italic; condensed caps for callouts only)`);
    if (perMin(roles.condensed) > 3) warns.push(`type system: ${roles.condensed} condensed-caps words (${perMin(roles.condensed).toFixed(1)}/min) — Metromedia keeps condensed caps for a film title / punch word, ≤ 3/min`);
    if (perMin(roles.serif) > 4) warns.push(`type system: ${roles.serif} serif-italic words (${perMin(roles.serif).toFixed(1)}/min) — serif is for reflective words and questions only`);
  }
  // Zoom ceiling.
  for (const s of shots) {
    const c = s.camera;
    if (!c) continue;
    const sc = c.scale ?? [];
    if (sc.length && Math.max(...sc) / Math.min(...sc) > 1.16) warns.push(`zoom ×${(Math.max(...sc) / Math.min(...sc)).toFixed(2)} at ${s.start.toFixed(2)} s (ceiling ×1.15)`);
    if ((c.steps ?? []).length > 3) warns.push(`step-zoom with ${c.steps.length} steps at ${s.start.toFixed(2)} s (max 2 steps)`);
  }
  // Reading time for cards. A chat prompt box is a prop to glance at, not evidence: plain reading time, no receipt floor.
  for (const s of shots) {
    if (!s.card) continue;
    const glance = ['chat', 'diagram', 'timeline', 'map', 'versus', 'flows'].includes(s.card.type); // graphics, not evidence
    const txt = [...TEXT_KEYS, 'placeholder', 'typed'].map((k) => s.card[k]).filter(Boolean).flat().join(' ');
    const n = s.card.read ?? txt.split(/\s+/).filter(Boolean).length;
    const need = holdFor(Math.min(n, 14), {receipt: !glance});
    if (s.end - s.start < need - 0.05)
      warns.push(n ? `${s.card.type} card at ${s.start.toFixed(2)} s holds ${(s.end - s.start).toFixed(2)} s, needs ${need.toFixed(1)} s for ~${n} words (set card.read to the words meant to be read)`
        : `${s.card.type} receipt at ${s.start.toFixed(2)} s holds ${(s.end - s.start).toFixed(2)} s (receipts ≥ 1.5 s)`);
  }
  // Caption load.
  for (const p of sb.phrases ?? []) if (!p.stat && p.to - p.from + 1 > H.words) warns.push(`caption “${W.slice(p.from, p.to + 1).map((w) => w.text).join(' ').slice(0, 50)}” has ${p.to - p.from + 1} words (≤ ${H.words})`);
  // Accent density: non-cut transitions, ≤ 2 in any 3 s.
  const acc = shots.filter((s) => s.transition && !['cut', 'dissolve', 'dip'].includes(s.transition)).map((s) => s.start);
  for (let i = 0; i + 2 < acc.length; i++) if (acc[i + 2] - acc[i] < 3) {
    warns.push(`3 transition accents within ${(acc[i + 2] - acc[i]).toFixed(1)} s at ${acc[i].toFixed(2)} s (≤ 2 per 3 s)`);
    i += 2;
  }
  // White page → footage seams without a dip/flash.
  for (let i = 1; i < shots.length; i++) {
    const a = shots[i - 1];
    const b = shots[i];
    const dark = b.kind === 'footage' || b.kind === 'mosaic' || b.kind === 'burst' ? (bright ? bright(b) < 70 : true) : false;
    if (isWhitePage(a) && dark && !SOFT_IN.includes(b.transition)) warns.push(`white ${a.kind} → ${b.kind} at ${b.start.toFixed(2)} s with a hard cut — use transition 'dip' (autoDips) or a mid-tone shot between`);
  }
  // SFX variety.
  const uses = {};
  for (const x of sb.sfx ?? []) uses[x.src] = (uses[x.src] ?? 0) + 1;
  for (const [src, n] of Object.entries(uses)) if (n > 3) warns.push(`${src.split('/').pop()} used ${n}× — rotate 2–3 takes (sfxTakes)`);
  // Pace.
  if (W.length > 1) {
    const voiceWords = W.filter((w) => !(sb.inserts ?? []).some((x) => w.start >= x.at - 0.01 && w.start < x.at + x.duration));
    const wps = voiceWords.length / (voiceWords[voiceWords.length - 1].end - voiceWords[0].start - (sb.inserts ?? []).reduce((a, x) => a + x.duration, 0));
    if (wps < H.wps[0]) warns.push(`VO pace ${wps.toFixed(2)} words/s (house ${band(H.wps)}) — re-run voice-from-file with --wps ${(H.wps[0] + 0.2).toFixed(1)}`);
  }
  const table = [
    ['shots (visual changes)', lens.length],
    ['median shot (s)', median.toFixed(2), band(H.median)],
    ['shot-length CV', cv.toFixed(2), band(H.cv)],
    ['longest hold (s)', longest.toFixed(1), band(H.longest)],
    ['holds ≥ 2 s / min', holds.toFixed(1), band(H.holds)],
    ['flash shots < 0.45 s (%)', Math.round(flash * 100), band(H.flash)],
    ['cuts exactly on onsets (%)', Math.round(exact * 100), '< 50'],
  ];
  if (!quiet) {
    console.log(`plan lint (craft-rules.md, ${style} bands):`);
    for (const [k, v, t] of table) console.log(`  ${k.padEnd(28)} ${String(v).padStart(6)}${t ? `   house ${t}` : ''}`);
    for (const w of warns) console.log(`  WARN ${w}`);
    if (!warns.length) console.log('  no warnings');
  }
  return {warns, table};
};

/** CLI: node tools/plan-kit.mjs <storyboard.json> → lint an existing storyboard. */
if (process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('tools/plan-kit.mjs') && process.argv[2]) {
  lint(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')));
}
