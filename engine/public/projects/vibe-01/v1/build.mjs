// Segment 01 / 12 of "The One Thing AI Can't Vibe-Code" (vibe-code/SEGMENTS.md) — the hook, 10 s. Treatment approved
// by the user: "code as cargo". India ships code to the world (the Infosys dome → code flying out of India along
// shipping arcs); AI writes it now (the real Claude Code terminal fixing its own build); India's trade goes dark in the
// music's silence ("sell next?"); the one thing (title on the lens, the film's metaphor world): code tries to become a
// chip and can't; real hands solder a board; chips ship out of India instead.
// Style: study/ref2/STYLE.md — captions 1–3 words at the centre, S by default, one big word per beat (chrome, RGB
// split, serif italic for the question and the title); fine grain, deep blacks, more colour than the house grade.
// Audited: only clips that read on their beat stay (Codex UI, Mint talking head, 7 generic stock clips and the
// Claude Code terminal were cut). R5 = a creator's modern RoboTyper video (rights note in RECEIPTS.md).
// Voice: Artlist "Gloom" → node tools/voice-from-file.mjs vibe-01 public/projects/vibe-01/voice_raw.mp3 --wps 3.3
// Animations: FlowsMap (src/shots/Graphics.tsx); img/glyph_chip.mp4 = tools/glyph_assemble.py img/glyph_chip.mp4 --dur 1.32
// Run: node public/projects/vibe-01/build.mjs
import fs from 'node:fs';
import {templateKit} from '../../../tools/templates.mjs';
import {autoDips, bedDb, clampZoom, lint, loudness} from '../../../tools/plan-kit.mjs';

const dir = new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const P = 'projects/vibe-01/';
const KIT = 'projects/vibe-code/'; // music + SFX shared by all segments
const words = JSON.parse(fs.readFileSync(dir + 'words.json', 'utf8'));
const K = templateKit({words, dir, P});
const {S, A, ph, w} = K;
const F = 1 / 25;

// Trade map: Bengaluru → the clients of Indian IT (San Francisco, New York, Toronto, London, Frankfurt, Sydney).
const BLR = [77.59, 12.97];
const ROUTES = [[-122.42, 37.77], [-74.0, 40.71], [-79.38, 43.65], [-0.13, 51.51], [8.68, 50.11], [151.21, -33.87]].map((to) => ({to}));
const WORLD = {lon: 10, lat: 26, zoom: 1.0};
const flows = (extra) => ({type: 'flows', from: WORLD, focus: {lon: 22, lat: 24, zoom: 1.06}, origin: BLR, routes: ROUTES, highlight: ['India'], ...extra});

// 0 India's 1 biggest 2 tech 3 export 4 is 5 writing 6 code. 7 And 8 AI 9 just 10 learned 11 to 12 write 13 code.
// 14 So 15 what 16 does 17 India 18 sell 19 next? 20 There's 21 one 22 thing 23 AI 24 can't 25 vibe-code. 26 And 27 India
// 28 could 29 own 30 it.
S(0, 'footage', {media: A('receipts/R4_infosys.mp4', {trim: 0.4}), camera: {scale: [1.0, 1.08]}}, 'ironyOpen'); // "India's biggest tech"
S(w(3), 'card', {bg: 'black', card: flows({payload: 'code'})}, 'mechanism'); //                                  "export is writing code."
S(w(7), 'footage', {media: A('receipts/R5_robotyper.mp4', {trim: 0.3}), transition: 'flash', look: {bw: true, grain: 0.25},
  camera: {scale: [1.0, 1.1]}}, 'metaphor'); //                     "And AI just learned to write code." — a typewriter typing by itself
S(w(14), 'card', {bg: 'black', card: flows({payload: 'code', mode: 'dim', dimAt: 0.35})}, 'question'); //           "So what does India sell next?"
S(w(20), 'footage', {media: A('artlist/V7.c.mp4', {trim: 8.0}), transition: 'flash', camera: {scale: [1.0, 1.08]}}, 'chapterTitle'); // "There's one thing"
S(w(23), 'footage', {media: A('img/glyph_chip.mp4')}, 'metaphor'); //                                              "AI can't vibe-code."
S(w(26), 'footage', {media: A('artlist/V9.c.mp4', {trim: 3.9}), camera: {scale: [1.0, 1.06]}}, 'literal'); //    "And India"
S(w(28), 'card', {bg: 'black', card: flows({payload: 'chip'})}, 'payoff'); //                                      "could own it."

// Captions: 1–3 words at the centre, S by default, one big word per beat.
ph(0, 2, {mode: 'center', y: 0.5}, {}, {scrim: 0.3});
ph(3, 3, {mode: 'center', y: 0.5}, {3: {size: 'L'}}, {scrim: 0.25});
ph(4, 6, {mode: 'center', y: 0.5}, {6: {size: 'M'}}, {scrim: 0.25});
ph(7, 8, {mode: 'center', y: 0.5}, {8: {size: 'L'}}, {scrim: 0.45});
ph(9, 13, {mode: 'center', y: 0.5}, {}, {scrim: 0.45}); //                                       steady at the centre
ph(14, 17, {mode: 'center', y: 0.5}, {17: {size: 'M'}}, {scrim: 0.25});
ph(18, 19, {mode: 'center', y: 0.5}, {19: {size: 'L', font: 'serif'}}, {scrim: 0.25}); //       the question, in the silence
ph(20, 22, {mode: 'center', y: 0.5}, {21: {size: 'XL', font: 'serif'}, 22: {size: 'XL', font: 'serif'}}, {scrim: 0.25}); // title
ph(23, 25, {mode: 'center', y: 0.86}, {25: {size: 'L', fill: 'rgb-split'}}, {scrim: 0.3}); //    under the chip
ph(26, 27, {mode: 'center', y: 0.5}, {27: {size: 'M'}}, {scrim: 0.3});
ph(28, 30, {mode: 'center', y: 0.82}, {29: {size: 'L', color: 'yellow'}}, {scrim: 0.3}); //       gold like the chips; India stays clear

const duration = 10.0;
const {shots, phrases} = K.finish(duration);
clampZoom(shots);
autoDips(shots);

// Music: "Signal to Noise" — slam (41.77 s in the track) on the "There's one thing" cut; its dip falls under the question.
const MUSIC_ENTRY = 41.77;
const slam = w(20);
const trim = +(MUSIC_ENTRY - slam).toFixed(3);
const track = dir + '../vibe-code/music/signal_to_noise.wav';
const vL = loudness(dir + 'voice.mp3');
const introDb = bedDb({voiceLufs: vL, musicLufs: loudness(track, trim, slam), under: 15, duckDb: -5});
const fullDb = bedDb({voiceLufs: vL, musicLufs: loudness(track, MUSIC_ENTRY, duration - slam), under: 15, duckDb: -5});
const music = {src: KIT + 'music/signal_to_noise.wav', db: introDb, trim, voiceDuck: {db: -5, attack: 0.04, release: 0.35},
  ducks: [{from: slam, to: duration, db: +(fullDb - introDb).toFixed(1)}], fadeOut: {from: duration - 0.3, to: duration}};

// SFX (measured peaks, each one frame after its moment): a whoosh as the code ships, typing under the agent, a hit on
// the punch-in, a tape stop winding India's trade down, riser → shutter + impact + sub on the title (the film's
// signature), a glitch on "vibe-code." and another as the chip collapses, the shutter again on "own".
const at = (cut, peak) => +Math.max(0, cut + F - peak).toFixed(3);
const sfx = [
  {src: KIT + 'sfx/whoosh_2.wav', at: at(w(3), 0.44), db: -16},
  {src: KIT + 'sfx/AS_typewriter.wav', at: w(7), trim: 3.0, dur: w(14) - w(7) - 0.1, db: -17},
  {src: KIT + 'sfx/AS_bell.wav', at: at(w(14) - 0.15, 0.64), db: -18}, //    the carriage bell rings the line out
  {src: KIT + 'sfx/AS_tapestop.wav', at: +(w(14) - 0.95).toFixed(3), db: -17},
  {src: KIT + 'sfx/riser_1.wav', at: at(slam, 1.84), db: -16},
  {src: KIT + 'sfx/AS_shutter.wav', at: at(slam, 0.11), db: -9},
  {src: KIT + 'sfx/impact_1.wav', at: at(slam, 0.01), db: -12},
  {src: KIT + 'sfx/subdrop_1.wav', at: at(slam, 0.01), db: -14},
  {src: KIT + 'sfx/AS_glitch.wav', at: at(words[25].start, 0.06), db: -14},
  {src: KIT + 'sfx/AS_glitch.wav', at: at(w(23) + 0.62 * (w(26) - w(23)), 0.06), db: -15},
  {src: KIT + 'sfx/AS_shutter.wav', at: at(words[29].start, 0.11), db: -13},
];

const sb = {title: 'The One Thing AI Can’t Vibe-Code — 01 hook', fps: 25, width: 1920, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots,
  music, sfx, inserts: [], style: 'metromedia', finish: {grain: 0.14, vignette: 0.36, saturation: 0.75, lift: 22}};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`${shots.length} shots, ${phrases.length} phrases, ${duration} s · music trim ${trim}, intro ${introDb} dB, slam ${fullDb} dB`);
console.log(shots.map((s) => `${s.start.toFixed(2)}–${s.end.toFixed(2)} ${s.kind}`).join(' | '));
lint(sb);
