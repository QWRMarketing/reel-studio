// Segment 01 / 12 of "The One Thing AI Can't Vibe-Code" (vibe-code/SEGMENTS.md) — the hook. v3: rapid and varied,
// after the user's verdicts on v1 ("very slow", "animation too basic and slow") and on the map coming back three times
// ("why are you using the same india motion everywhere … make it rapid and crazy and creative"). Every beat is a new
// visual idea; the map appears once, as a 0.46 s hit. ~24 visual changes in 8.8 s (16 shots + step-zooms + the stamp
// and its multiplications); the reference has 18 in its first 10 s. v1/ and v2/ keep the earlier cuts.
// Treatment "code as cargo": India ships code (Infosys → Nasscom's export figure → code firing out to its client
// cities → a wall of code being written); AI learned to write it (a run of machines and real coding agents); the
// question (Mint on the IT index, the Infosys dome frozen, a lens); the one thing (title on the lens, the film's
// metaphor world); code tries to become a chip and breaks on "vibe-code."; a gold chip stamped MADE IN INDIA
// multiplies into a market on "could own it."
// Style: captions 1–3 words at the centre, steady while the picture cuts under them (that is what keeps a 0.2 s cut
// readable), S by default, one big word per beat; under a page or an object they drop below it, ink on paper.
// Sources: R1 Claude Code, R3 Mint, R4 Infosys, R5 RoboTyper (receipts, RECEIPTS.md) · Nasscom FY26 exports
// "$246 billion" (Nasscom post of 24 Feb 2026, quoted by ETV Bharat) · D4/D5/D8 Destockd (FedFlix, public domain;
// CREDITS.md) · V7 Artlist (ARTLIST_CREDITS.md). R2 Codex: its white UI doesn't read at speed, cut again.
// Voice: node tools/voice-from-file.mjs vibe-01 public/projects/vibe-01/voice_raw.mp3 --wps 3.9 --max-tempo 1.3 --hold 20:0.45
// Built clips (…/python.exe -I tools/<x>.py public/projects/vibe-01/img/<out>.mp4 …):
//   code_wall.py code_wall.mp4 --dur 0.85 --zoom-at 0.43
//   glyph_assemble.py glyph_chip_v3.mp4 --dur 1.15 --assemble 0.22 --break 0.42
//   stamp_chip.py stamp_chip.mp4 --dur 1.78 --stamp 0.04 --steps 0.61:3x2,0.85:7x3,1.03:15x6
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
const PRE = 3 * F; // card preroll: a card's own clock starts 3 frames before its cut
const at = (cut, peak) => +Math.max(0, cut + F - peak).toFixed(3); // SFX start so its peak lands one frame after `cut`
const step = (s, t, scale, x = 0, y = 0, pre = 0) => ({at: +(t - s + pre).toFixed(3), scale, x, y}); // step-zoom at absolute time t

// Trade map (once): Bengaluru → the clients of Indian IT; tempo 4 = all six arcs land inside 0.45 s.
const BLR = [77.59, 12.97];
const CITIES = [['SAN FRANCISCO', -122.42, 37.77, 'ne'], ['NEW YORK', -74.0, 40.71, 'se'], ['TORONTO', -79.38, 43.65, 'nw'], ['LONDON', -0.13, 51.51, 'nw'],
  ['FRANKFURT', 8.68, 50.11, 'ne'], ['SYDNEY', 151.21, -33.87, 'nw']];
const ROUTES = CITIES.map(([name, lon, lat, label]) => ({to: [lon, lat], name, label}));
const BW = (grain = 0.2) => ({bw: true, grain});

// 0 India's 1 biggest 2 tech 3 export 4 is 5 writing 6 code. 7 And 8 AI 9 just 10 learned 11 to 12 write 13 code.
// 14 So 15 what 16 does 17 India 18 sell 19 next? 20 There's 21 one 22 thing 23 AI 24 can't 25 vibe-code. 26 And 27 India
// 28 could 29 own 30 it.
S(0, 'footage', {media: A('receipts/R4_infosys.mp4', {trim: 0.4}), camera: {steps: [{at: 0, scale: 1.0}, {at: 0.2, scale: 1.5, x: 16.5, y: -16.5}]},
  logic: 'RECEIPT: Indian IT, step-zoom onto the dome'}, 'ironyOpen');
S(w(1), 'card', {bg: 'paper', card: {type: 'headline', outlet: 'NASSCOM  ·  24 FEB 2026', title: 'Exports are expected to rise 5.6% to $246 billion in FY26.',
  highlight: '$246 billion', read: '$246 billion'}, camera: {steps: [{at: 0, scale: 1}, step(w(1), w(1) + 0.16, 1.45, 17.6, -6.7, PRE)]},
  logic: 'RECEIPT: the export figure, step-zoom on the highlight as soon as it is marked'}, 'number');
S(w(3), 'card', {bg: 'black', card: {type: 'flows', from: {lon: 10, lat: 26, zoom: 1.0}, focus: {lon: 22, lat: 24, zoom: 1.06}, origin: BLR, routes: ROUTES,
  highlight: ['India'], payload: 'code', tempo: 4}, logic: 'MECHANISM: code ships out of India (the only map)'}, 'mechanism');
S(w(4), 'footage', {media: A('img/code_wall.mp4'), logic: 'LITERAL: a wall of code being written, cut-in on the line'}, 'mechanism');
S(w(7), 'footage', {media: A('stock/D4_computer_room.mp4', {trim: 0.6}), transition: 'glitch', look: BW(), logic: 'METAPHOR: the machine (archive)'}, 'metaphor');
S(w(8), 'footage', {media: A('receipts/R1_claudecode.mp4', {trim: 2.6}), camera: {steps: [{at: 0, scale: 1.0}, {at: 0.17, scale: 1.6}]},
  logic: 'RECEIPT: a real coding agent, step-zoom into its diff'}, 'receipt');
S(w(9), 'footage', {media: A('stock/D5_tape_drives.mp4', {trim: 0.1}), look: BW(), logic: 'METAPHOR: the machine learns'}, 'metaphor');
S(w(10), 'footage', {media: A('receipts/R1_claudecode.mp4', {trim: 3.4}), camera: {steps: [{at: 0, scale: 2.1, x: 6, y: 4}]}, logic: 'RECEIPT: the agent writing'}, 'receipt');
S(w(11), 'footage', {media: A('receipts/R5_robotyper.mp4', {trim: 0.3}), look: BW(0.25), camera: {steps: [{at: 0, scale: 1.0}, step(w(11), w(13), 1.35, 10.9, 10)]},
  logic: 'METAPHOR: a typewriter writing by itself, step-zoom on "code."'}, 'metaphor');
S(w(14), 'footage', {media: A('receipts/R3_mint.mp4', {trim: 1.0}), camera: {scale: [1.0, 1.04]}, logic: 'RECEIPT: Indian news on the IT index'}, 'receipt');
S(w(16), 'still', {media: A('img/R4_still.png'), transition: 'glitch', look: BW(0.3), camera: {steps: [{at: 0, scale: 1.06}, step(w(16), w(17), 1.5, 16.5, -16.5)]},
  logic: 'CALLBACK: the opening receipt, frozen'}, 'question');
S(w(18), 'footage', {media: A('stock/D8_aperture.mp4', {trim: 1.3}), look: BW(0.25), camera: {scale: [1.0, 1.12]}, logic: 'WORLD: the lens (the question, the breather)'}, 'question');
S(w(20), 'footage', {media: A('artlist/V7.c.mp4', {trim: 8.0}), transition: 'flash', camera: {scale: [1.0, 1.08]}, logic: 'WORLD: chapter title on the lens'}, 'chapterTitle');
S(w(23), 'footage', {media: A('img/glyph_chip_v3.mp4'), logic: 'MECHANISM: code tries to become a chip, breaks on "vibe-code."'}, 'metaphor');
S(w(26), 'footage', {media: A('img/stamp_chip.mp4'), transition: 'flash', logic: 'PAYOFF: MADE IN INDIA stamps a gold chip, which multiplies into a market'}, 'payoff');

// Captions: 1–3 words at the centre, S by default, one big word per beat. Under the page, the chip and the stamped
// chips they drop below the object; ink on paper.
const C = {mode: 'center', y: 0.5};
const LOW = {mode: 'center', y: 0.86};
const ink = (...ix) => Object.fromEntries(ix.map((i) => [i, {color: 'charcoal'}]));
ph(0, 0, C, {}, {scrim: 0.3});
ph(1, 2, LOW, ink(1, 2));
ph(3, 3, C, {3: {size: 'L'}}, {scrim: 0.3});
ph(4, 6, C, {6: {size: 'L'}}, {scrim: 0.5});
ph(7, 8, C, {8: {size: 'L'}}, {scrim: 0.4});
ph(9, 11, C, {}, {scrim: 0.45});
ph(12, 13, C, {13: {size: 'L'}}, {scrim: 0.45});
ph(14, 16, C, {}, {scrim: 0.4});
ph(17, 17, C, {17: {size: 'M'}}, {scrim: 0.35});
ph(18, 19, {mode: 'center', y: 0.8}, {19: {size: 'L', font: 'serif'}}, {scrim: 0.35}); // the question, in the silence; the lens's light stays clear
ph(20, 22, C, {21: {size: 'XL', font: 'serif'}, 22: {size: 'XL', font: 'serif'}}, {scrim: 0.25}); // title
ph(23, 25, LOW, {25: {size: 'L', fill: 'rgb-split'}}, {scrim: 0.3}); // under the chip
ph(26, 27, LOW, {...ink(26), 27: {size: 'M', color: 'charcoal'}});
ph(28, 30, LOW, {...ink(28, 30), 29: {size: 'L', color: 'red'}}); // the stamp's red

const duration = 8.8;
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

// SFX (measured peaks, each one frame after its moment): a shutter on the page's step-zoom, a whoosh as the code ships, keys
// under the code wall, glitches into the machines and the freeze, the typewriter and its bell, the tape stop winding
// India's trade down, riser → shutter + impact + sub on the title (the film's signature), a glitch as the chip breaks,
// a thud as the stamp lands, and a hit on each multiplication (the biggest on "own").
const stamp = w(26);
const sfx = [
  {src: KIT + 'sfx/AS_shutter.wav', at: at(w(1) + 0.16, 0.11), db: -16},
  {src: KIT + 'sfx/whoosh_2.wav', at: at(w(3) + 0.15, 0.44), db: -17},
  {src: KIT + 'sfx/AS_typing.wav', at: w(4), dur: +(w(7) - w(4)).toFixed(3), db: -18},
  {src: KIT + 'sfx/AS_glitch.wav', at: at(w(7), 0.06), db: -15},
  {src: KIT + 'sfx/AS_typewriter.wav', at: w(11), trim: 3.0, dur: +(w(14) - w(11) - 0.05).toFixed(3), db: -17},
  {src: KIT + 'sfx/AS_bell.wav', at: at(w(14) - 0.1, 0.64), db: -19},
  {src: KIT + 'sfx/AS_tapestop.wav', at: w(14), trim: 2.4, dur: +(w(18) + 0.3 - w(14)).toFixed(3), db: -16},
  {src: KIT + 'sfx/AS_glitch.wav', at: at(w(16), 0.06), db: -16},
  {src: KIT + 'sfx/riser_1.wav', at: at(slam, 1.84), db: -16},
  {src: KIT + 'sfx/AS_shutter.wav', at: at(slam, 0.11), db: -9},
  {src: KIT + 'sfx/impact_1.wav', at: at(slam, 0.01), db: -12},
  {src: KIT + 'sfx/subdrop_1.wav', at: at(slam, 0.01), db: -14},
  {src: KIT + 'sfx/AS_glitch.wav', at: at(w(23) + 0.42 * 1.15, 0.06), db: -14},
  {src: KIT + 'sfx/impact_2.wav', at: at(stamp + 0.04 + 0.12, 0.01), db: -12}, //   the stamp presses (3 frames into its slam)
  {src: KIT + 'sfx/AS_shutter.wav', at: at(stamp + 0.61, 0.11), db: -17},
  {src: KIT + 'sfx/impact_1.wav', at: at(stamp + 0.85, 0.01), db: -15}, //   "own"
  {src: KIT + 'sfx/impact_2.wav', at: at(stamp + 1.03, 0.01), db: -19},
];

const sb = {title: 'The One Thing AI Can’t Vibe-Code — 01 hook', fps: 25, width: 1920, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots,
  music, sfx, inserts: [], style: 'metromedia', finish: {grain: 0.14, grainPages: 0.08, vignette: 0.36, saturation: 0.75, lift: 22}};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`${shots.length} shots, ${phrases.length} phrases, ${duration} s · music trim ${trim}, intro ${introDb} dB, slam ${fullDb} dB`);
console.log(shots.map((s) => `${s.start.toFixed(2)}–${s.end.toFixed(2)} ${s.kind}`).join(' | '));
lint(sb);
