// "The One Thing AI Can't Vibe-Code" — the first 30 s (segments 01–03, 84 words). v2 after the user's 2/10 on v1:
// hook not visual enough, the two people in glasses boring, stock 5/10, text "glitching", colours off. Their asks: Modi
// and famous people, the India map animation (~3 s), Metromedia text effects instead of shadows, the best possible hook.
//   • Hook: Modi → the India map pulling back as code ships to the world (+ the export figure) → Jensen → Dario → the
//     typewriter (the user's favourite) → ET Now on TCS → Modi listening (the question) → title on the sensor → Karpathy
//     → Modi receives the Vikram 3201 → Tata's fab.
//   • Rest on the script's rhythm: the first photograph ever (1826) → Jobs → phones → Kodak → Sony → camera roll →
//     Claude Code → 13:27 → Jensen holding Hopper and Blackwell → Thiel, Andreessen → Skyroot lifts off.
//   • Captions: crisp (no blur-in, no drop shadow, no blink between phrases, no drift); readability from size and the
//     Metromedia effects — chrome on the big word, RGB split, a yellow highlighter with black type on bright shots.
// v1 is kept in v1/. Sources: RECEIPTS.md / CREDITS.md / ARTLIST_CREDITS.md (vibe-30 + vibe-01).
// Voice: node tools/voice-from-file.mjs vibe-30 public/projects/vibe-30/voice_raw.mp3 --wps 3.0 --hold 20:0.5,31:0.55
// Run: node public/projects/vibe-30/build.mjs
import fs from 'node:fs';
import {templateKit} from '../../../tools/templates.mjs';
import {bedDb, lint, loudness} from '../../../tools/plan-kit.mjs';

const dir = new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const P = 'projects/vibe-30/';
const V1 = 'projects/vibe-01/';
const KIT = 'projects/vibe-code/';
const words = JSON.parse(fs.readFileSync(dir + 'words.json', 'utf8'));
const K = templateKit({words, dir, P});
const {S, A, ph, w} = K;
const F = 1 / 25;
const at = (cut, peak) => +Math.max(0, cut + F - peak).toFixed(3); // SFX start so its peak lands one frame after `cut`
const rel = (i, t) => +(t - w(i)).toFixed(3); // seconds into the shot that starts at word i
const M = (src, trim, extra = {}) => ({src, trim, ...extra});
const push = (s0, s1, x = [0, 0], y = [0, 0], ease = 'inOut', over) => ({scale: [s0, s1], x, y, ease, ...(over ? {over} : {})});
const BW = {bw: true, grain: 0.2};
const label = (text, at0 = 0.25) => ({style: 'label', text, x: 0.055, y: 0.11, at: at0, align: 'left', size: 34});

// The trade map (the user asked for it back): Bengaluru → the clients of Indian IT, pulling back from India to the world.
const BLR = [77.59, 12.97];
const CITIES = [['SAN FRANCISCO', -122.42, 37.77, 'ne'], ['NEW YORK', -74.0, 40.71, 'se'], ['TORONTO', -79.38, 43.65, 'nw'], ['LONDON', -0.13, 51.51, 'nw'],
  ['FRANKFURT', 8.68, 50.11, 'ne'], ['SYDNEY', 151.21, -33.87, 'nw']];
const ROUTES = CITIES.map(([name, lon, lat, label]) => ({to: [lon, lat], name, label}));

// 0 India's 1 biggest 2 tech 3 export 4 is 5 writing 6 code. 7 And 8 AI 9 just 10 learned 11 to 12 write 13 code.
// 14 So 15 what 16 does 17 India 18 sell 19 next? | 20 There's 21 one 22 thing 23 AI 24 can't 25 vibe-code. 26 And
// 27 India 28 could 29 own 30 it. | 31 Think 32 about 33 photos. 34 Once 35 every 36 phone 37 had 38 a 39 camera, 40 a
// 41 photo 42 became 43 worth 44 almost 45 nothing. 46 The 47 money 48 went 49 to 50 the 51 companies 52 making 53 the
// 54 camera 55 sensors. 56 Software 57 is 58 becoming 59 the 60 photo. 61 Anyone 62 can 63 vibe-code 64 an 65 app 66 in
// 67 an 68 afternoon. 69 Hardware 70 is 71 the 72 sensor. 73 That's 74 why 75 investors 76 keep 77 saying 78 it.
// 79 Capital 80 is 81 returning 82 to 83 atoms.
// — Beat 1 (hook): India ships code to the world; AI now writes it; so what next?
S(0, 'footage', {media: A('receipts/R30_dholera.mp4', {trim: 35.3}), camera: push(1.12, 1.2, [0, 0], [4, 5]), logic: 'RECEIPT: Modi, the face of India'}, 'ironyOpen');
S(w(1), 'card', {bg: 'black', card: {type: 'flows', from: {lon: 79, lat: 21, zoom: 2.6}, focus: {lon: 22, lat: 24, zoom: 1.06}, origin: BLR, routes: ROUTES,
  highlight: ['India'], payload: 'code', tempo: 1.8},
  tags: [{style: 'count', text: '', prefix: '$', suffix: 'B', from: 0, to: 246, dur: 0.5, label: 'India’s tech exports · FY26 · Nasscom', x: 0.5, y: 0.8, at: rel(1, w(3)) + 0.12, size: 120}],
  logic: 'BUILT: the India map — code ships out to the world, the export figure stamps in'}, 'mechanism');
S(w(7), 'footage', {media: M(V1 + 'receipts/R6_jensen.mp4', 1.2), camera: push(1.1, 1.22, [0, 0], [6, 8]), tags: [label('Jensen Huang · Nvidia', 0.1)], logic: 'RECEIPT: Jensen'}, 'receipt');
S(w(9), 'footage', {media: M(V1 + 'receipts/R7_dario.mp4', 6.0), camera: push(1.15, 1.25, [0, 0], [6, 8]), tags: [label('Dario Amodei · Anthropic', 0.1)], logic: 'RECEIPT: Dario'}, 'receipt');
S(w(12), 'footage', {media: M(V1 + 'receipts/R5_robotyper.mp4', 0.3), look: {...BW, grain: 0.25}, camera: push(1.0, 1.1), logic: 'METAPHOR (the user\'s favourite): a typewriter writing by itself'}, 'metaphor');
S(w(14), 'footage', {media: M(V1 + 'receipts/R10_tcs.mp4', 23.4), camera: push(1.15, 1.4, [1, 1], [8, 14.3], 'out', 0.35),
  annotations: [{type: 'box', rect: [0.38, 0.03, 0.2, 0.15], at: 0.22}], logic: 'RECEIPT: ET Now — TCS to lay off 12,000'}, 'receipt');
S(w(17), 'footage', {media: A('receipts/R30_dholera.mp4', {trim: 44.4}), camera: push(1.2, 1.26, [-8, -8], [0, 0]), logic: 'RECEIPT: Modi, listening — the question'}, 'question');
// — Beat 2: the one thing; India could own it.
S(w(20), 'footage', {media: A('ai/AI1_sensor_dark.mp4', {trim: 0.0}), transition: 'flash', look: {grain: 0.15}, camera: push(1.0, 1.1), logic: 'WORLD: the title on the sensor (AI plate)'}, 'chapterTitle');
S(w(23), 'footage', {media: M(V1 + 'receipts/R13_karpathy.mp4', 3.4), camera: push(1.12, 1.22, [0, 0], [9, 10]), tags: [label('Andrej Karpathy · coined “vibe coding”')],
  logic: 'RECEIPT: the man who coined "vibe coding"'}, 'receipt');
S(w(26), 'footage', {media: M(V1 + 'receipts/R11_modi_chip.mp4', 1.4), camera: push(1.2, 1.4, [2.5, 2.5], [-8, -13.9], 'out', 0.6),
  annotations: [{type: 'ellipse', rect: [0.41, 0.14, 0.18, 0.36], at: 0.3}], tags: [label('Vikram 3201 · ISRO', 0.15)], logic: 'RECEIPT: Modi receives the Vikram 3201'}, 'payoff');
S(w(28), 'footage', {media: A('receipts/R30_dholera.mp4', {trim: 22.0}), camera: push(1.05, 1.15), tags: [label('Tata Electronics · India’s first commercial fab', 0.15)],
  logic: "RECEIPT: inside Tata's Dholera fab"}, 'payoff');
// — Beat 3: the photo analogy.
S(w(31), 'still', {media: A('img/le_gras.jpg'), transition: 'dissolve', overlap: 8, camera: push(1.0, 1.1), tags: [label('The first photograph · Niépce, 1826', 0.25)],
  logic: 'RECEIPT: the first photograph ever taken'}, 'receipt');
S(w(34), 'footage', {media: A('receipts/R21_jobs.mp4', {trim: 11.4}), camera: push(1.0, 1.05), tags: [label('Steve Jobs · iPhone, 2007', 0.15)], logic: 'RECEIPT: the phone that put a camera in every pocket'}, 'receipt');
S(w(37), 'footage', {media: A('artlist/S1.c.mp4', {trim: 1.0}), camera: push(1.0, 1.06), logic: 'LITERAL: every phone a camera'}, 'literal');
S(w(40), 'footage', {media: A('receipts/R22_kodak.mp4', {trim: 38.4}), camera: push(1.32, 1.38, [8, 8], [8, 8]), tags: [label('Kodak · bankrupt, 2012', 0.2)],
  logic: 'RECEIPT: the photo company that fell (watermark cropped)'}, 'receipt');
S(w(46), 'footage', {media: A('receipts/R27_sony_news.mp4', {trim: 5.0}), camera: push(1.12, 1.18, [0, 0], [-8, -9]), tags: [label('Sony · No.1 in image sensors', 0.2)], logic: 'RECEIPT: the sensor maker'}, 'receipt');
// — Beat 4: software is the photo, hardware is the sensor; capital goes to atoms.
S(w(56), 'footage', {media: A('artlist/S3.c.mp4', {trim: 3.0}), camera: push(1.0, 1.1), logic: 'METAPHOR: software as an endless camera roll'}, 'metaphor');
S(w(61), 'footage', {media: M(V1 + 'receipts/R1_claudecode.mp4', 2.6), camera: push(1.05, 1.22), logic: 'RECEIPT: a real coding agent at work'}, 'receipt');
S(w(65), 'footage', {media: A('artlist/S4.c.mp4', {trim: 1.0}), camera: push(1.0, 1.08), logic: 'METAPHOR: an afternoon (13:27)'}, 'metaphor');
S(w(69), 'footage', {media: A('receipts/R31_jensen_chip.mp4', {trim: 12.4}), camera: push(1.0, 1.1), tags: [label('Jensen Huang · Hopper and Blackwell, GTC 2024', 0.2)],
  logic: 'RECEIPT: hardware, held up'}, 'receipt');
S(w(73), 'footage', {media: A('receipts/R26_thiel.mp4', {trim: 7.6}), camera: push(1.14, 1.22, [0, 0], [6, 7]), tags: [label('Peter Thiel · Founders Fund', 0.15)], logic: 'RECEIPT: investor 1'}, 'receipt');
S(w(76), 'footage', {media: A('receipts/R32_andreessen.mp4', {trim: 6.0}), camera: push(1.4, 1.46, [0, 0], [14, 14]), tags: [label('Marc Andreessen · a16z', 0.1)],
  logic: 'RECEIPT: investor 2 (burned-in subtitles cropped)'}, 'receipt');
S(w(79), 'footage', {media: A('receipts/R25_skyroot.mp4', {trim: 2.6}), camera: {...push(1.0, 1.12), shake: [{at: 1.7, amp: 7, dur: 0.9}]},
  tags: [label('Skyroot Vikram-1 · India’s first private orbital rocket', 0.35)], logic: 'RECEIPT: atoms — an Indian rocket lifts off'}, 'payoff');
S(29.35, 'slate', {bg: 'black', transition: 'dissolve', overlap: 14, logic: 'END: fade to black'});

// Captions: one place (centre), S by default, one big word per line, Metromedia effects for readability (no shadows):
// chrome on the big word over dark shots, RGB split on "vibe-code.", black type on a yellow highlighter over bright shots.
const C = {mode: 'center', y: 0.5};
const P2 = (from, to, style = {}) => ph(from, to, C, style);
const HL = {color: 'black', mark: 'yellow'};
P2(0, 0); P2(1, 2); P2(3, 3, {3: {size: 'L', fill: 'chrome'}}); P2(4, 6, {6: {size: 'M'}});
P2(7, 8, {8: {size: 'L'}}); P2(9, 11); P2(12, 13, {12: HL, 13: {...HL, size: 'L'}});
P2(14, 16); P2(17, 17, {17: {size: 'M'}}); P2(18, 19, {19: {size: 'L', font: 'serif'}});
P2(20, 22, {21: {size: 'XL', font: 'serif'}, 22: {size: 'XL', font: 'serif'}}); P2(23, 25, {25: {size: 'L', fill: 'rgb-split'}});
P2(26, 27, {27: {size: 'M'}}); P2(28, 30, {28: HL, 29: {...HL, size: 'L'}, 30: HL});
// the first photograph is grainy grey: highlighter
P2(31, 33, {31: HL, 32: HL, 33: {...HL, size: 'L', font: 'serif'}}); P2(34, 36); P2(37, 39, {39: {size: 'M'}});
P2(40, 42); P2(43, 45, {45: {size: 'L'}}); P2(46, 48); P2(49, 51); P2(52, 55, {55: {size: 'L', fill: 'chrome'}});
P2(56, 56, {56: {size: 'L'}}); P2(57, 60, {60: {size: 'M'}}); P2(61, 63, {63: {size: 'M', fill: 'rgb-split'}}); P2(64, 68, {68: {size: 'L'}});
P2(69, 69, {69: {size: 'L'}}); P2(70, 72, {72: {size: 'L', fill: 'chrome'}}); P2(73, 75, {75: {size: 'M'}}); P2(76, 78);
P2(79, 81); P2(82, 83, {83: {size: 'XL', fill: 'chrome'}});

const duration = 30.0;
const {shots, phrases} = K.finish(duration);

// Music: "Signal to Noise" — its slam (41.77 s) on "There's one thing"; a drop into the "photos" chapter, a lift on
// "Software", a fade at the end.
const MUSIC_ENTRY = 41.77;
const slam = w(20);
const trim = +(MUSIC_ENTRY - slam).toFixed(3);
const track = dir + '../vibe-code/music/signal_to_noise.wav';
const vL = loudness(dir + 'voice.mp3');
const introDb = bedDb({voiceLufs: vL, musicLufs: loudness(track, trim, slam), under: 15, duckDb: -5});
const fullDb = bedDb({voiceLufs: vL, musicLufs: loudness(track, MUSIC_ENTRY, duration - slam), under: 15, duckDb: -5});
const d = +(fullDb - introDb).toFixed(1);
const turn = w(31);
const music = {src: KIT + 'music/signal_to_noise.wav', db: introDb, trim, voiceDuck: {db: -5, attack: 0.05, release: 0.4},
  ducks: [{from: slam, to: turn - 0.6, db: d}, {from: turn - 0.6, to: turn - 0.1, db: d - 10}, {from: turn - 0.1, to: turn + 0.15, db: d - 7}, {from: turn + 0.15, to: turn + 0.4, db: d - 4.5}, {from: turn + 0.4, to: w(56), db: d - 2.5}, {from: w(56), to: duration, db: d}],
  fadeOut: {from: duration - 1.2, to: duration}};

// SFX (measured peaks, one frame after their moment): a hit on frame one, a low whoosh as the map pulls back, the ink
// stamp on the figure, a zip into the famous faces, the typewriter and its bell, a hit on the chyron, the tape stop in the
// silence, riser → shutter + impact + sub on the title, a metal hit on the chip, the shutter on "own", the shutter on
// "Think", a low hit on Kodak, a whoosh on "Software", a hit on the chips, the rocket's roar and boom on ignition.
const X = (f) => KIT + 'sfx/' + f;
const ignite = w(79) + (4.3 - 2.6);
const sfx = [
  {src: X('impact_1.wav'), at: 0, db: -19},
  {src: X('AL_zoomwhoosh.wav'), at: at(w(1) + 0.15, 0.364), db: -16},
  {src: X('AL_inkstamp.wav'), at: at(w(3) + 0.12, 0.289), db: -16},
  {src: X('AL_zip.wav'), at: at(w(7), 0.748), db: -19},
  {src: X('AS_typewriter.wav'), at: w(12), trim: 3.0, dur: +(w(14) - w(12) - 0.05).toFixed(3), db: -16},
  {src: X('AS_bell.wav'), at: at(w(14) - 0.1, 0.64), db: -19},
  {src: X('impact_2.wav'), at: at(w(14), 0.01), db: -18},
  {src: X('AS_tapestop.wav'), at: +(w(18) - 0.1).toFixed(3), trim: 2.4, dur: 1.1, db: -18},
  {src: X('riser_1.wav'), at: at(slam, 1.84), db: -16},
  {src: X('AS_shutter.wav'), at: at(slam, 0.11), db: -10},
  {src: X('impact_1.wav'), at: at(slam, 0.01), db: -14},
  {src: X('subdrop_1.wav'), at: at(slam, 0.01), db: -14},
  {src: X('AL_metalhit.wav'), at: at(w(26) + 0.3, 0.139), db: -19},
  {src: X('AS_shutter.wav'), at: at(words[29].start, 0.11), db: -15},
  {src: X('AL_polaroid.wav'), at: at(turn, 0.06), dur: 0.7, db: -16},
  {src: X('impact_2.wav'), at: at(w(40), 0.01), db: -19},
  {src: X('AL_zoomwhoosh.wav'), at: at(w(56), 0.364), db: -17},
  {src: X('AL_metalhit.wav'), at: at(w(69), 0.139), db: -17},
  {src: X('AL_roar.wav'), at: +(ignite - 0.1).toFixed(3), db: -15},
  {src: X('AL_boom.wav'), at: at(ignite, 0.75), db: -16},
];

const sb = {title: 'The One Thing AI Can’t Vibe-Code — first 30 s', fps: 25, width: 1920, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots,
  music, sfx, inserts: [], style: 'metromedia', captionEase: {enter: 2, exit: 3, drift: 0, blur: false, shadow: false},
  finish: {grain: 0.08, grainPages: 0.04, vignette: 0.3, saturation: 1.05, lift: 12, screen: 0.6}};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`${shots.length} shots, ${phrases.length} phrases, ${duration} s · music trim ${trim}`);
console.log(shots.map((s) => `${s.start.toFixed(2)}–${s.end.toFixed(2)} ${s.kind}`).join(' | '));
lint(sb);
