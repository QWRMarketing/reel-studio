// Storyboard for "GTA 6 vs world models" (16:9, Metromedia look). Run: node public/projects/gta-world-model/build.mjs
// Shots start on word onsets (words.json from tools/tts.mjs, or tools/estimate-words.mjs for the animatic).
// Assets resolve by id: receipts/<R>.mp4, artlist/<A>.c.mp4, plan.json `file`, else a labelled placeholder card in ph/.
// Pacing target (STYLE.md): a new picture every ~0.5–1 s → one shot per 1–3 words, bursts on lists.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {autoDips, bedDb, clampZoom, cutAt, lint, loudness, sfxTakes} from '../../../tools/plan-kit.mjs';

const dir = new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const P = 'projects/gta-world-model/';
const words = JSON.parse(fs.readFileSync(dir + 'words.json', 'utf8'));
const inserts = JSON.parse(fs.readFileSync(dir + 'inserts.json', 'utf8'));
const plan = JSON.parse(fs.readFileSync(dir + 'plan.json', 'utf8')).assets;
fs.mkdirSync(dir + 'ph', {recursive: true});

const placeholder = (id) => {
  const file = `ph/${id}.png`;
  if (!fs.existsSync(dir + file)) {
    const a = plan[id] ?? {};
    const label = `${id}  ${(a.what ?? a.query ?? '').replace(/[^\w ,.\-]/g, '').slice(0, 70)}`;
    const src = id.startsWith('R') ? 'RECEIPT (needs approval)' : id.startsWith('A') ? 'ARTLIST (download)' : 'ASSET';
    // Each id gets its own tint so the animatic still reads as separate shots.
    const hue = [...id].reduce((h, c) => h + c.charCodeAt(0) * 37, 0) % 360;
    const rgb = [0, 120, 240].map((o) => Math.round(45 + 25 * Math.cos(((hue + o) * Math.PI) / 180)));
    const color = '0x' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('');
    execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', `color=c=${color}:s=1920x1080`, '-frames:v', '1', '-vf',
      `drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='${src}':x=(w-tw)/2:y=h/2-110:fontsize=54:fontcolor=0xf5c542,drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='${label}':x=(w-tw)/2:y=h/2:fontsize=40:fontcolor=white`,
      dir + file]);
  }
  return {src: P + file};
};
const A = (id, extra = {}) => {
  const a = plan[id] ?? {};
  const cands = [a.file, `receipts/${id}.mp4`, `artlist/${id}.c.mp4`].filter(Boolean);
  const hit = cands.find((c) => fs.existsSync(dir + c));
  return hit ? {src: P + hit, ...extra} : {...placeholder(id)};
};
// Shot starts lead their word by 1–3 frames (craft-rules §2); captions still land on the onset.
const w = (i) => cutAt(words, i);
// Source-audio inserts (a quote may be split into segments to cut its pauses, Metromedia-tight).
const sut = inserts.filter((x) => x.src.includes('R8'));
const lec = inserts.filter((x) => x.src.includes('R13'));

const shots = [];
const S = (start, kind, props) => shots.push({start, kind, ...props});
// Footage shot at word i; `media` holds per-use options (trim, focus) merged into the resolved asset.
const F = (i, id, {media: m = {}, ...rest} = {}) => S(w(i), 'footage', {media: A(id, m), ...rest});
const push = {scale: [1.0, 1.08]};

// HOOK: the city reacts (GTA VI is the pop-culture spine: hook, the split, the twist)
// Trims picked from the receipt check sheets (seconds into each downloaded section).
F(0, 'R16', {transition: 'grid-blocks', camera: push, logic: 'POP-CULTURE'});
F(2, 'R1', {camera: push});
F(4, 'R14', {media: {trim: 1.0}});
F(5, 'R11', {camera: {scale: [1.15, 1.0]}});
F(8, 'R11', {media: {trim: 1.2}, look: {bw: true, blur: [0, 16]}, logic: 'EMOTION: invisible'});
F(9, 'R17', {media: {trim: 1.6}, transition: 'flash'});
F(12, 'R1', {media: {trim: 1.4}});
F(14, 'R1', {media: {trim: 0.1}, camera: {steps: [{at: 0, scale: 1}, {at: 0.3, scale: 1.25}, {at: 0.55, scale: 1.55}]}, logic: 'LITERAL: it flips'});
// R2 cuts away from the fire at ~2.0 s: keep all three uses inside 0.7–1.9 s.
F(16, 'R2', {media: {trim: 0.7}, transition: 'whip'});
F(18, 'R2', {media: {trim: 1.0}});
F(20, 'R2', {media: {trim: 1.25}, camera: push});
S(w(22), 'burst', {items: [['R3', 1.2], ['R4', 0.6], ['R5', 0.2], ['R12', 0.2], ['R15', 2.2], ['R17', 0.1]].map(([k, t]) => A(k, {trim: t})), logic: 'LITERAL: the whole city'});
// THE RULES WERE AUTHORED
S(w(26), 'card', {bg: 'black', transition: 'glitch', logic: 'RECEIPT/METAPHOR: hand-built rules',
  card: {type: 'code', title: 'npc_reactions.cpp',
    lines: ['if (shot_at(cop_truck))  truck.flip();', 'if (on_fire(car))        crowd.flee();', 'if (crash)               police.dispatch();', 'if (explosion)           npc.film_on_phone();']}});
F(31, 'A16');
F(33, 'A17');
S(w(35), 'card', {bg: 'black', logic: 'EMOTION: none of it learned',
  card: {type: 'code', title: 'npc_reactions.cpp', strikeAt: 0.25,
    lines: ['if (shot_at(cop_truck))  truck.flip();', 'if (on_fire(car))        crowd.flee();', 'if (crash)               police.dispatch();', 'if (explosion)           npc.film_on_phone();']}});
// AI LEARNS BY WATCHING
F(40, 'R6', {transition: 'dissolve', overlap: 6, logic: 'LITERAL: AI learning a world'});
F(43, 'R6', {media: {trim: 1.5}});
F(46, 'R7', {media: {trim: 1.4}});
F(48, 'A1', {transition: 'zoom-blur', logic: 'METAPHOR: watching'});
// WHAT IS A WORLD MODEL
S(w(51), 'slate', {bg: 'white', transition: 'flash', logic: 'BRIDGE: name the idea'});
F(56, 'A2', {media: {trim: 6.5}, transition: 'zoom-blur', camera: push, logic: 'METAPHOR: simulator'});
F(58, 'A18');
F(61, 'A3', {logic: 'EMOTION: you have one'});
F(65, 'A4', {media: {trim: 2.0, rate: 1.5}, look: {blur: [10, 0]}, logic: 'LITERAL: glass'});
F(68, 'A4', {media: {trim: 4.5, rate: 1.5}, camera: {scale: [1.2, 1.3]}});
F(70, 'A19', {media: {trim: 1.5}, camera: {scale: [1.1, 1.25]}});
S(w(75), 'split', {layout: '1x2', panes: [A('A5'), A('A5', {trim: 1})], transition: 'flash', logic: 'RECEIPT: next word'});
S(w(80), 'split', {layout: '1x2', panes: [A('A5'), A('R1', {trim: 2.5})], logic: 'RECEIPT: next moment'});
// WHY NOW
S(w(87), 'slate', {bg: 'black', transition: 'invert', logic: 'BRIDGE: turn'});
S(w(89), 'card', {bg: 'paper', logic: 'METAPHOR: end of the internet',
  card: {type: 'search', engine: 'Search', query: 'new human-written internet text', highlight: 'end of the internet',
    results: [{title: 'No more results', url: 'internet', snippet: "You've reached the end of the internet."}]}});
F(94, 'A20', {transition: 'pixelate'});
// The talk upload shows his slide ("We have but one internet / The fossil fuel of AI") under the quote: a step-zoom per segment.
sut.forEach((x, i) =>
  S(x.at, 'footage', {media: A('R8', {trim: x.trim}), logic: 'RECEIPT: his own words', transition: i ? 'cut' : 'flash',
    camera: {steps: [{at: 0, scale: i ? 1.3 : 1}, {at: 0.9, scale: i ? 1.6 : 1.2}]}}));
F(95, 'A21', {transition: 'flash'});
F(98, 'A22');
S(w(101), 'burst', {items: [['A6', 9], ['A23', 1.9], ['A7', 5], ['A24', 8]].map(([k, t]) => A(k, {trim: t})), logic: 'LITERAL: crashing real cars'});
F(106, 'R10', {transition: 'whip', logic: 'RECEIPT: rehearsing in simulation'});
F(109, 'R10', {media: {trim: 1.2}});
F(112, 'R9');
// THE SPLIT: bigger map vs better physics
S(w(114), 'split', {layout: '2x2', panes: ['S1', 'S2', 'S3', 'S4'].map((k) => A(k)), transition: 'flash', logic: 'LITERAL: the names'});
S(w(117), 'burst', {items: ['S1', 'S2', 'S5', 'S3', 'S4'].map((k) => A(k)), logic: 'LITERAL: one face per beat'});
F(121, 'R18', {camera: {scale: [1.35, 1.0]}, logic: 'POP-CULTURE: bigger map'});
F(124, 'R11', {media: {trim: 1.6}});
F(126, 'R11', {media: {trim: 2.2}, camera: {scale: [1.0, 0.9]}});
S(w(128), 'paper', {items: [{media: A('S1'), x: 0.5, y: 0.5, w: 0.26, frame: 'pin', rot: -2}], transition: 'flash', logic: 'LITERAL: Altman'});
S(w(131), 'card', {bg: 'paper', transition: 'push-through', rect: {x: 0.5, y: 0.5, w: 0.26}, logic: 'RECEIPT: his blog',
  card: {type: 'screenshot', image: P + 'img/altman_blog.png', highlight: [15.9, 79.6, 17.4, 2.2], pan: {from: [0, 0, 1], to: [6, 52, 1.6]}}});
F(134, 'A25');
F(137, 'A8', {transition: 'zoom-blur', logic: 'LITERAL: data centers',
  overlays: [{media: {src: P + 'img/zuckerberg_cut.png'}, x: 0.78, y: 0.6, w: 0.28, at: 0.15, anim: 'rise', outline: 'sticker'}]});
F(140, 'A9');
F(142, 'A8', {media: {trim: 1}, camera: {scale: [1.0, 1.15]}});
F(146, 'R12');
F(150, 'R11', {media: {trim: 0.4}});
F(153, 'R19', {media: {trim: 0.5}});
F(156, 'R15', {media: {trim: 2.0}});
// LeCun is on camera only for the first ~1.2 s of the section (then it cuts to Lex): live footage, then a still of him.
for (const x of lec) {
  S(x.at, 'footage', {media: A('R13', {trim: x.trim}), logic: 'RECEIPT: LeCun in his own words', transition: 'flash'});
  S(x.at + Math.max(0.3, 1.15 - x.trim), 'still', {media: {src: P + 'receipts/R13_lecun.jpg'},
    camera: {steps: [{at: 0, scale: 1.12}, {at: 0.6, scale: 1.3}, {at: 1.1, scale: 1.5}]}});
}
S(w(158), 'paper', {items: [{media: A('S3'), x: 0.5, y: 0.5, w: 0.3, frame: 'polaroid', rot: 3}], transition: 'flash', logic: 'LITERAL: name'});
F(160, 'A26');
F(163, 'A27');
S(w(165), 'card', {bg: 'paper', logic: 'RECEIPT: the round',
  card: {type: 'headline', outlet: 'TechCrunch', title: "Yann LeCun's AMI Labs raises $1.03 billion to build world models", dek: 'March 9, 2026', highlight: '$1.03 billion'}});
S(w(172), 'mosaic', {center: A('S4'), tiles: ['S1', 'S2', 'S3', 'S5', 'A33', 'A34'].map((k) => A(k)), logic: 'METAPHOR: taught AI to see'});
F(175, 'A28');
S(w(179), 'card', {bg: 'black', transition: 'whip', logic: 'RECEIPT: the deal',
  card: {type: 'screenshot', image: P + 'img/amd_worldlabs.png', highlight: [32, 27.2, 32.5, 8.6], pan: {from: [0, 0, 1], to: [20, 14, 1.5]}}});
F(186, 'A9', {media: {trim: 1}, camera: push});
// THE TWIST
S(w(190), 'slate', {bg: 'white', transition: 'flash', logic: 'BRIDGE: the twist'});
F(193, 'R14', {media: {trim: 1.3}});
F(197, 'R11', {media: {trim: 0.9}});
F(200, 'A10', {logic: 'LITERAL: console'});
F(202, 'A30', {transition: 'whip'});
F(206, 'A1', {media: {trim: 1}, transition: 'zoom-blur', logic: 'METAPHOR: eyes'});
S(w(209), 'burst', {items: ['A11', 'A12', 'A13'].map((k) => A(k)), logic: 'LITERAL: one per word'});
F(212, 'A33', {media: {trim: 2}, camera: push, logic: 'LITERAL: someone builds them'});
F(215, 'A34', {media: {trim: 3}, camera: {steps: [{at: 0, scale: 1}, {at: 0.35, scale: 1.3}]}});
// CTA + CLOSE
S(w(217), 'slate', {bg: 'white', transition: 'flash', logic: 'CTA'});
F(222, 'A13', {media: {trim: 1}});
F(225, 'A14');
F(228, 'A31');
F(230, 'A32', {look: {bw: true}, camera: {scale: [1.14, 1.2]}, logic: 'CONTRAST: the past, assembled'});
F(233, 'A33', {media: {trim: 8}, look: {bw: true}});
F(235, 'A15', {transition: 'flash', logic: 'CONTRAST: now, built'});
F(237, 'A34', {media: {trim: 10}, camera: {scale: [1.0, 1.12]}});

shots.sort((a, b) => a.start - b.start);
const vEnd = words[words.length - 1].end;
const duration = +(vEnd + 2.5).toFixed(2);
shots.forEach((s, i) => (s.end = i < shots.length - 1 ? shots[i + 1].start : duration));
// Craft-rule auto-fixes: zooms squeezed to ×1.15, white page → footage hard cuts become dips.
const nZoom = clampZoom(shots);
const nDip = autoDips(shots);

// Keep every trim inside its clip: a use that would run past the end starts earlier; a shot longer than the
// whole clip plays it slower (down to 0.5×) instead of freezing on the last frame.
const durCache = {};
const clipDur = (src) => {
  if (!/\.(mp4|mov|webm)$/i.test(src)) return Infinity;
  if (!(src in durCache)) {
    const f = dir + src.slice(P.length);
    durCache[src] = fs.existsSync(f) ? Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], {encoding: 'utf8'})) : Infinity;
  }
  return durCache[src];
};
const fit = (m, len) => {
  const d = clipDur(m.src);
  if (!Number.isFinite(d)) return;
  if (len > d - 0.04) {
    m.trim = 0;
    m.rate = +Math.max(0.5, (d - 0.04) / len).toFixed(3);
  } else if ((m.trim ?? 0) + len > d - 0.04) m.trim = +Math.max(0, d - len - 0.04).toFixed(3);
};
for (const s of shots) {
  const len = s.end - s.start + (s.overlap ?? 0) / 25;
  if (s.media) fit(s.media, len);
  if (s.kind === 'burst') s.items.forEach((m) => fit(m, len / s.items.length));
  if (s.kind === 'split') s.panes.forEach((m) => fit(m, len));
}

// Captions: one phrase per idea; emphasis on names, numbers, the charged word.
const ph = (from, to, layout, style = {}, extra = {}) => ({from, to, layout, style, ...extra});
const XL = {size: 'XL'};
const L = {size: 'L'};
const serif = {size: 'XL', font: 'serif'};
const money = {size: 'XL', color: 'green', build: 'chars'};
const phrases = [
  ph(0, 4, {mode: 'row', y: 0.5}, {}, {base: {size: 'M'}}),
  ph(5, 8, {mode: 'flank', y: 0.5, split: 2, gap: 0.12}, {5: L, 6: L, 8: serif}),
  ph(9, 15, {mode: 'flank', y: 0.55, split: 5, gap: 0.2}, {12: L, 13: L, 15: XL}),
  ph(16, 21, {mode: 'stack', align: 'right', x: 0.94, y: 0.5}, {18: L, 21: XL}),
  ph(22, 25, {mode: 'center', y: 0.5}, {25: XL}, {flicker: true}),
  ph(26, 34, {mode: 'free', x: 0.5, y: 0.8}, {32: L, 34: L}),
  ph(35, 39, {mode: 'free', x: 0.5, y: 0.86}, {39: serif}),
  ph(40, 47, {mode: 'flank', y: 0.5, split: 3, gap: 0.16}, {43: L}),
  ph(48, 50, {mode: 'center', y: 0.62}, {50: serif}),
  ph(51, 55, {mode: 'center', y: 0.5}, {54: XL, 55: XL}, {color: 'charcoal'}),
  ph(56, 60, {mode: 'center', y: 0.5}, {57: L}),
  ph(61, 64, {mode: 'row', y: 0.5}),
  ph(65, 69, {mode: 'stack', align: 'left', x: 0.06, y: 0.5}, {68: L, 69: XL}),
  ph(70, 74, {mode: 'stack', align: 'right', x: 0.94, y: 0.5}, {74: L}),
  ph(75, 79, {mode: 'stack', align: 'left', x: 0.05, y: 0.5}, {75: L, 79: XL}),
  ph(80, 86, {mode: 'stack', align: 'right', x: 0.95, y: 0.5}, {81: L, 82: L, 86: XL}),
  ph(87, 88, {mode: 'center', y: 0.5}, {88: serif}),
  ph(89, 93, {mode: 'free', x: 0.5, y: 0.12}, {}, {color: 'charcoal'}),
  ph(94, 94, {mode: 'center', y: 0.5}, {94: XL}),
  ph(95, 100, {mode: 'row', y: 0.5}),
  ph(101, 105, {mode: 'center', y: 0.5}, {103: XL}, {flicker: true}),
  ph(106, 113, {mode: 'flank', y: 0.5, split: 4, gap: 0.14}, {109: L}),
  ph(114, 120, {mode: 'center', y: 0.5}, {115: XL}, {flicker: true}),
  ph(121, 127, {mode: 'center', y: 0.5}, {126: XL, 127: XL}),
  ph(128, 130, {mode: 'flank', y: 0.5, split: 1, gap: 0.32}, {128: L}, {color: 'charcoal'}),
  ph(131, 136, {mode: 'free', x: 0.5, y: 0.12}, {131: L}, {color: 'charcoal'}),
  ph(137, 141, {mode: 'stack', align: 'left', x: 0.05, y: 0.5}, {137: L}),
  ph(142, 145, {mode: 'stack', align: 'left', x: 0.05, y: 0.5}, {142: money, 143: {size: 'L', color: 'green'}}),
  ph(146, 152, {mode: 'row', y: 0.5}),
  ph(153, 157, {mode: 'stack', align: 'right', x: 0.94, y: 0.5}, {157: XL}),
  ph(158, 159, {mode: 'flank', y: 0.5, split: 1, gap: 0.34}, {158: XL, 159: XL}, {color: 'charcoal'}),
  ph(160, 164, {mode: 'center', y: 0.5}, {160: L, 163: L}),
  ph(165, 171, {mode: 'free', x: 0.5, y: 0.1}, {167: money, 168: {size: 'L', color: 'green'}}, {color: 'charcoal'}),
  ph(172, 178, {mode: 'flank', y: 0.5, split: 2, gap: 0.42}, {172: XL, 173: XL, 178: serif}),
  ph(179, 189, {mode: 'free', x: 0.5, y: 0.8}, {186: L, 188: money, 189: {size: 'L', color: 'green'}}),
  ph(190, 192, {mode: 'center', y: 0.5}, {192: XL}, {color: 'charcoal'}),
  ph(193, 201, {mode: 'flank', y: 0.5, split: 2, gap: 0.3}, {194: L, 201: XL}),
  ph(202, 208, {mode: 'center', y: 0.5}, {208: serif}),
  ph(209, 211, {mode: 'row', y: 0.5}, {209: L, 210: L, 211: L}),
  ph(212, 216, {mode: 'center', y: 0.5}, {215: XL}),
  ph(217, 221, {mode: 'center', y: 0.5}, {218: {size: 'XXL'}}, {color: 'charcoal'}),
  ph(222, 229, {mode: 'flank', y: 0.5, split: 4, gap: 0.2}, {228: XL}),
  ph(230, 234, {mode: 'stack', align: 'left', x: 0.06, y: 0.5}, {232: L, 234: XL}),
  ph(235, 238, {mode: 'center', y: 0.5}, {238: XL}),
];
// The VO phrase before a source-audio insert clears when the (first segment of the) insert starts.
for (const x of inserts) {
  const before = phrases.filter((p) => words[p.to].end <= x.at + 0.01).pop();
  if (before && before.until === undefined) before.until = x.at;
}
// Insert captions: `tools/align.py receipts/<id>.mp4 receipts/<id>.words.json` gives the clip's word timings; they are
// appended as extra caption words (no VO), last two words XL as a stack. Charcoal where the receipt is a white slide.
const insertInk = {R8: 'charcoal'};
for (const x of inserts) {
  const wf = dir + x.src.replace(/\.mp4$/, '.words.json');
  if (!fs.existsSync(wf)) continue;
  const iw = JSON.parse(fs.readFileSync(wf, 'utf8')).filter((q) => q.start >= x.trim - 0.05 && q.start < x.trim + x.duration);
  if (!iw.length) continue;
  const from = words.length;
  for (const q of iw) words.push({text: q.text, start: +(x.at + Math.max(0, q.start - x.trim)).toFixed(3), end: +(x.at + q.end - x.trim).toFixed(3)});
  const to = words.length - 1;
  const id = x.src.match(/R\d+/)?.[0];
  phrases.push(ph(from, to, {mode: 'stack', align: 'right', x: 0.94, y: 0.5}, {[to - 1]: XL, [to]: XL}, {until: x.at + x.duration, color: insertInk[id]}));
}
// Music: Artlist bed saved as artlist/AM.(mp3|wav|m4a). Drop to silence under the whole Sutskever quote, duck under LeCun.
const am = fs.existsSync(dir + 'artlist') ? fs.readdirSync(dir + 'artlist').find((f) => /^AM\.(mp3|wav|m4a)$/i.test(f)) : undefined;
const span = (xs) => (xs.length ? [{from: xs[0].at, to: xs[xs.length - 1].at + xs[xs.length - 1].duration}] : []);
// "Pulse" (Theatre of Delays): quiet pulsing intro, then the full beat enters at 70.365 s. Offset the track so that entry
// is the slam-back right after the Sutskever silence. Levels are measured, not guessed: each section sits UNDER LU below
// the voice while the voice-keyed duck holds it down (it comes up DUCK dB between sentences and under the end card).
const slam = span(sut)[0]?.to ?? 0;
const MUSIC_ENTRY = 70.365;
const UNDER = 17;
const DUCK = -5;
let music;
if (am) {
  const trim = +(MUSIC_ENTRY - slam).toFixed(3);
  const vL = loudness(dir + 'voice.mp3');
  const introDb = bedDb({voiceLufs: vL, musicLufs: loudness(dir + 'artlist/' + am, trim, slam), under: UNDER, duckDb: DUCK});
  const fullDb = bedDb({voiceLufs: vL, musicLufs: loudness(dir + 'artlist/' + am, MUSIC_ENTRY, duration - slam), under: UNDER, duckDb: DUCK});
  music = {src: P + 'artlist/' + am, db: introDb, trim, fadeIn: 0.3, drops: span(sut), voiceDuck: {db: DUCK, attack: 0.04, release: 0.35},
    ducks: [{from: slam, to: duration, db: +(fullDb - introDb).toFixed(1)}, ...span(lec).map((d) => ({...d, db: -6}))], fadeOut: {from: duration - 2.5, to: duration}};
  console.log(`music: voice ${vL} LUFS → intro ${introDb} dB, full section ${fullDb} dB (${UNDER} LU under while ducked ${DUCK} dB)`);
}

// SFX on the cuts, peak aligned to the cut: whoosh on moving transitions, glitch on digital ones, an impact on section
// slates and on the music slam-back. Nothing inside the quote silence; at most one effect per 0.35 s.
// Two or three takes per sound (Artlist + tools/make_sfx.py takes), rotated so no hit repeats back to back.
const take = (f, peak) => (fs.existsSync(dir + f) ? {src: P + f, peak} : null);
const TAKES = {
  whoosh: sfxTakes([take('sfx/whoosh.wav', 0.42), take('sfx/whoosh_1.wav', 0.32), take('sfx/whoosh_2.wav', 0.36)]),
  glitch: sfxTakes([take('sfx/glitch.wav', 0.14)]),
  impact: sfxTakes([take('sfx/impact.wav', 0.05), take('sfx/impact_1.wav', 0.02), take('sfx/impact_2.wav', 0.02)]),
};
const SFX = {whoosh: {db: -15}, glitch: {db: -17}, impact: {db: -11}};
const kindFor = (s) =>
  s.kind === 'slate' ? 'impact' : ['whip', 'zoom-blur', 'push-through', 'diagonal-wipe'].includes(s.transition) ? 'whoosh'
    : ['glitch', 'pixelate', 'grid-blocks', 'invert', 'scanline'].includes(s.transition) ? 'glitch' : null;
const hits = shots.map((s) => [s.start, kindFor(s)]).filter(([, k]) => k);
if (am && slam) hits.push([slam, 'impact']);
const sfx = [];
for (const [t, k] of hits.sort((a, b) => a[0] - b[0])) {
  if (span(sut).some((d) => t > d.from - 0.2 && t < d.to - 0.05)) continue;
  if (sfx.length && t - sfx[sfx.length - 1].t < 0.35) continue;
  const tk = TAKES[k]();
  // The peak lands one frame after the cut (an early hit reads sloppy).
  sfx.push({t, src: tk.src, at: +Math.max(0, t + 1 / 25 - tk.peak).toFixed(3), db: SFX[k].db});
}

// Contrast pass: sample the footage under each caption (grade applied) and pick the ink. All-bright backgrounds get
// charcoal text; bright or busy patches under white text get a soft dark scrim. Designed shots (paper, slates, cards)
// already carry their colour. Writes contrast.txt for review.
const DESIGNED = new Set(['slate', 'end-card', 'paper', 'card', 'space', 'color-block', 'logo']);
const lumaCache = {};
const sample = (src, t) => {
  const f = dir + src.slice(P.length);
  const key = `${f}@${t.toFixed(2)}`;
  if (!(key in lumaCache)) {
    const still = /\.(png|jpe?g|webp)$/i.test(f);
    lumaCache[key] = fs.existsSync(f)
      ? execFileSync('ffmpeg', ['-v', 'error', ...(still ? [] : ['-ss', t.toFixed(3)]), '-i', f, '-frames:v', '1', '-vf', 'scale=96:54,format=gray', '-f', 'rawvideo', '-'], {maxBuffer: 1e6})
      : null;
  }
  return lumaCache[key];
};
const areaOf = (layout = {mode: 'center', y: 0.5}) => {
  if (layout.mode === 'stack') return {cx: layout.align === 'left' ? layout.x + 0.17 : layout.x - 0.17, cy: layout.y, rx: 0.3, ry: 0.42};
  if (layout.mode === 'free') return {cx: layout.x, cy: layout.y, rx: 0.42, ry: 0.16};
  if (layout.mode === 'row' || layout.mode === 'flank') return {cx: 0.5, cy: layout.y ?? 0.5, rx: 0.62, ry: 0.22};
  return {cx: 0.5, cy: layout.y ?? 0.5, rx: 0.48, ry: 0.22};
};
const stats = (buf, a) => {
  const vals = [];
  for (let y = Math.max(0, Math.floor((a.cy - a.ry * 0.6) * 54)); y < Math.min(54, Math.ceil((a.cy + a.ry * 0.6) * 54)); y++)
    for (let x = Math.max(0, Math.floor((a.cx - a.rx * 0.7) * 96)); x < Math.min(96, Math.ceil((a.cx + a.rx * 0.7) * 96)); x++) vals.push(22 + (buf[y * 96 + x] * 216) / 255);
  vals.sort((p, q) => p - q);
  const mean = vals.reduce((s, v) => s + v, 0) / vals.length;
  const sd = Math.sqrt(vals.reduce((s, v) => s + (v - mean) ** 2, 0) / vals.length);
  return {mean, p80: vals[Math.floor(vals.length * 0.8)], sd};
};
// What is on screen at time t: [src, source time] pairs (all panes of a split, the current burst item).
const mediaAt = (s, t) => {
  const local = t - s.start;
  const at = (m, l) => [m.src, (m.trim ?? 0) + l * (m.rate ?? 1)];
  if (s.kind === 'burst') {
    const n = s.items.length;
    const i = Math.min(n - 1, Math.floor((local / (s.end - s.start)) * n));
    return [at(s.items[i], local - (i * (s.end - s.start)) / n)];
  }
  if (s.kind === 'split') return s.panes.map((m) => at(m, local));
  return s.media ? [at(s.media, local)] : [];
};
const sortedPh = [...phrases].sort((a, b) => words[a.from].start - words[b.from].start);
const report = [];
sortedPh.forEach((p, i) => {
  if (p.color || p.behind) return;
  const ps = words[p.from].start;
  const pe = p.until ?? (sortedPh[i + 1] ? words[sortedPh[i + 1].from].start : duration);
  const area = areaOf(p.layout);
  const got = [];
  for (const s of shots) {
    if (s.end <= ps || s.start >= pe || DESIGNED.has(s.kind)) continue;
    const a = Math.max(ps, s.start);
    const b = Math.min(pe, s.end);
    for (const t of [a + 0.05, (a + b) / 2]) for (const [src, st] of mediaAt(s, t)) {
      const buf = sample(src, st);
      if (buf) got.push(stats(buf, area));
    }
  }
  if (!got.length) return;
  const minMean = Math.min(...got.map((g) => g.mean));
  const worst = Math.max(...got.map((g) => g.p80));
  const busy = Math.max(...got.map((g) => g.sd));
  if (minMean > 165) p.color = 'charcoal';
  else if (worst > 205) p.scrim = 0.5;
  else if (worst > 180) p.scrim = 0.4;
  else if (worst > 150) p.scrim = 0.3;
  report.push(`${String(p.from).padStart(3)}-${String(p.to).padEnd(3)} "${words.slice(p.from, p.to + 1).map((w) => w.text).join(' ').slice(0, 42).padEnd(42)}" mean≥${minMean.toFixed(0).padStart(3)} p80≤${worst.toFixed(0).padStart(3)} sd${busy.toFixed(0).padStart(3)} → ${p.color ?? (p.scrim ? 'scrim ' + p.scrim : 'white')}`);
});
fs.writeFileSync(dir + 'contrast.txt', report.join('\n') + '\n');
const phrasesOut = phrases.map((p) => ({...p, style: Object.fromEntries(Object.entries(p.style).map(([k, v]) => [String(k), v]))}));

const sb = {title: 'GTA 6 vs world models', fps: 25, width: 1920, height: 1080, duration, voice: P + 'voice.mp3', words, phrases: phrasesOut, shots,
  // J/L cuts: the quote's own sound starts 0.2 s early under the VO tail and tails 0.25 s into the next line. A quote
  // split into segments gets the J on its first segment and the L on its last only.
  inserts: inserts.filter((x) => fs.existsSync(dir + x.src)).map((x, i, all) => {
    const prev = all[i - 1];
    const next = all[i + 1];
    const first = !(prev && prev.src === x.src && x.at - (prev.at + prev.duration) < 0.3);
    const last = !(next && next.src === x.src && next.at - (x.at + x.duration) < 0.3);
    return {...x, src: P + x.src, ...(first ? {pre: 0.2, preDb: -14} : {}), ...(last ? {post: 0.25} : {})};
  }), music, sfx: am ? sfx.map(({t, ...x}) => x) : [],
  fontPreset: 'helvetica', finish: {grain: 0.1, vignette: 0.38, saturation: 0.62, lift: 22}};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
const missing = [...new Set(JSON.stringify(shots).match(/ph\/[A-Z]\d+/g) ?? [])].map((s) => s.slice(3));
const changes = shots.length + shots.reduce((n, s) => n + (s.kind === 'burst' ? s.items.length - 1 : 0) + (s.camera?.steps ? s.camera.steps.length - 1 : 0), 0);
const lens = shots.map((s) => s.end - s.start).sort((a, b) => a - b);
console.log(`${shots.length} shots (${changes} visual changes incl. bursts/steps), median shot ${lens[Math.floor(lens.length / 2)].toFixed(2)} s, ${phrases.length} phrases, ${duration} s`);
console.log(`placeholders: ${missing.join(' ') || 'none'}`);
console.log(`auto-fixes: ${nZoom} zooms squeezed to ×1.15, ${nDip} white→footage cuts turned into dips`);
lint(sb);
