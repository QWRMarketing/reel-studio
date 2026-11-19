// "The One Thing AI Can't Vibe-Code" — the first 30 s (segments 01–03, 84 words), built from scratch after the user's
// verdict on vibe-01 v4: motion on top too much, too fast with no pacing between shots, crazy edits and transitions,
// abrupt text. Rules for this cut:
//   • ~1.3 s per shot, quick runs only on lists, 2 s holds on the hero images (the self-typing typewriter the user likes,
//     the title, the sensor, the launch).
//   • Hard cuts on the words; one flash on the music slam; one soft crossfade into the "photos" chapter.
//   • Every shot drifts on a slow eased push; marks only where they explain (3), quiet labels on the famous (5).
//   • Captions: one place (centre), small, words ease in over 5 frames, phrases fade out over 3.
//   • Voice: Artlist Gloom (Eleven v3), natural pace (3.09 w/s), breathers after "next?" and "own it.".
// Sources: RECEIPTS.md / CREDITS.md / ARTLIST_CREDITS.md (vibe-30 + vibe-01). AI1_sensor is AI-generated (Artlist,
// Veo 3.1 Lite): a metaphor plate, not a real product.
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

// 0 India's 1 biggest 2 tech 3 export 4 is 5 writing 6 code. 7 And 8 AI 9 just 10 learned 11 to 12 write 13 code.
// 14 So 15 what 16 does 17 India 18 sell 19 next? | 20 There's 21 one 22 thing 23 AI 24 can't 25 vibe-code. 26 And
// 27 India 28 could 29 own 30 it. | 31 Think 32 about 33 photos. 34 Once 35 every 36 phone 37 had 38 a 39 camera, 40 a
// 41 photo 42 became 43 worth 44 almost 45 nothing. 46 The 47 money 48 went 49 to 50 the 51 companies 52 making 53 the
// 54 camera 55 sensors. 56 Software 57 is 58 becoming 59 the 60 photo. 61 Anyone 62 can 63 vibe-code 64 an 65 app 66 in
// 67 an 68 afternoon. 69 Hardware 70 is 71 the 72 sensor. 73 That's 74 why 75 investors 76 keep 77 saying 78 it.
// 79 Capital 80 is 81 returning 82 to 83 atoms.
// — Beat 1 (the hook, rebuilt: nothing from vibe-01 v4 but the typewriter). A Metromedia editorial page built from real
// photos: each word slaps a photo onto the paper, the export figure stamps in; then code in a developer's glasses; then
// the typewriter (held, the calm beat); the same photos flash back on black and drain to grey; the aperture closes.
const slapAt = [0, rel(0, w(1)) + 0.04, rel(0, w(2)) + 0.04];
S(0, 'paper', {tone: 'white', items: [
  {media: A('img/murthy_cut.png'), frame: 'sticker', x: 0.24, y: 0.5, w: 0.38, rot: -3, at: slapAt[0], enter: 'slam'},
  {media: A('img/infosys.jpg'), frame: 'polaroid', x: 0.78, y: 0.3, w: 0.3, rot: 6, at: slapAt[1], enter: 'slam'},
  {media: A('img/blr_street.jpg'), frame: 'polaroid', x: 0.77, y: 0.71, w: 0.29, rot: -5, at: slapAt[2], enter: 'slam'},
], camera: {...push(1.0, 1.08), shake: [...slapAt.map((t) => ({at: t, amp: 5, dur: 0.12})), {at: rel(0, w(3)) + 0.04, amp: 10, dur: 0.18}]},
  tags: [{style: 'label', text: 'N. R. Narayana Murthy · Infosys founder', x: 0.055, y: 0.1, at: 0.1, align: 'left', size: 30, ink: true},
    {style: 'count', text: '', prefix: '$', suffix: 'B', from: 0, to: 246, dur: 0.45, label: 'tech exports · FY26 · Nasscom', x: 0.5, y: 0.8, at: rel(0, w(3)) + 0.04, size: 150, ink: true}],
  logic: 'BUILT PAGE from real photos: Murthy, the Infosys campus, Bengaluru, the export figure'}, 'number');
S(w(4), 'footage', {media: A('artlist/S5.c.mp4', {trim: 2.0}), camera: push(1.0, 1.1), logic: 'LITERAL: code in a developer’s glasses'}, 'literal');
S(w(7), 'footage', {media: M(V1 + 'receipts/R5_robotyper.mp4', 0.3), look: {...BW, grain: 0.25}, camera: push(1.0, 1.1), logic: 'METAPHOR (the user\'s favourite): a typewriter writing by itself'}, 'metaphor');
S(w(14), 'paper', {tone: 'black', items: [
  {media: A('img/infosys.jpg'), frame: 'polaroid', x: 0.27, y: 0.47, w: 0.32, rot: -6, at: 0, enter: 'slam', grey: [0.22, 0.6]},
  {media: A('img/blr_street.jpg'), frame: 'polaroid', x: 0.52, y: 0.56, w: 0.32, rot: 4, at: 0.1, enter: 'slam', grey: [0.26, 0.64]},
  {media: A('img/it_floor.jpg'), frame: 'polaroid', x: 0.76, y: 0.43, w: 0.32, rot: 7, at: 0.2, enter: 'slam', grey: [0.3, 0.68]},
], camera: {...push(1.0, 1.05), shake: [{at: 0, amp: 5, dur: 0.1}, {at: 0.1, amp: 5, dur: 0.1}, {at: 0.2, amp: 6, dur: 0.12}]},
  logic: 'CALLBACK: the export story flashes back and drains to grey'}, 'question');
S(w(18), 'footage', {media: A('artlist/S8.c.mp4', {trim: 0.4}), camera: push(1.0, 1.1), logic: 'WORLD: the aperture closes (the question, the breather)'}, 'question');
// — Beat 2: the one thing; India could own it.
S(w(20), 'footage', {media: A('artlist/S9.c.mp4', {trim: 1.0}), transition: 'flash', camera: push(1.0, 1.06), logic: 'WORLD: chapter title on a lens, ink on white'}, 'chapterTitle');
S(w(23), 'footage', {media: A('artlist/S7.c.mp4', {trim: 9.6}), camera: push(1.0, 1.08), logic: 'LITERAL: a robot arm handling a silicon wafer — atoms'}, 'metaphor');
S(w(26), 'footage', {media: A('receipts/R30_dholera.mp4', {trim: 22.0}), camera: push(1.05, 1.15), tags: [label('Tata Electronics · India’s first commercial fab', 0.2)],
  logic: "RECEIPT: inside Tata's Dholera fab"}, 'payoff');
// — Beat 3: the photo analogy.
S(w(31), 'footage', {media: A('artlist/S2f.c.mp4', {trim: 5.0}), transition: 'dissolve', overlap: 8, camera: push(1.0, 1.06), logic: 'WORLD: a photo, held (stock mirrored so the eye lands where Jobs stands next)'}, 'metaphor');
S(w(34), 'footage', {media: A('receipts/R21_jobs.mp4', {trim: 11.4}), camera: push(1.0, 1.05), tags: [label('Steve Jobs · iPhone, 2007', 0.15)], logic: 'RECEIPT: the phone that put a camera in every pocket'}, 'receipt');
S(w(37), 'footage', {media: A('artlist/S1.c.mp4', {trim: 1.0}), camera: push(1.0, 1.06), logic: 'LITERAL: every phone a camera'}, 'literal');
S(w(40), 'footage', {media: A('receipts/R22_kodak.mp4', {trim: 38.4}), camera: push(1.32, 1.38, [8, 8], [8, 8]), tags: [label('Kodak · bankrupt, 2012', 0.2)],
  logic: 'RECEIPT: the photo company that fell (watermark cropped)'}, 'receipt');
S(w(46), 'footage', {media: A('receipts/R27_sony_news.mp4', {trim: 5.0}), camera: push(1.05, 1.14), tags: [label('Sony · No.1 in image sensors', 0.2)], logic: 'RECEIPT: the sensor maker'}, 'receipt');
// — Beat 4: software is the photo, hardware is the sensor; capital goes to atoms.
S(w(56), 'footage', {media: A('artlist/S3.c.mp4', {trim: 3.0}), camera: push(1.0, 1.1), logic: 'METAPHOR: software as an endless camera roll'}, 'metaphor');
S(w(61), 'footage', {media: M(V1 + 'receipts/R1_claudecode.mp4', 2.6), camera: push(1.05, 1.22), logic: 'RECEIPT: a real coding agent at work'}, 'receipt');
S(w(65), 'footage', {media: A('artlist/S4.c.mp4', {trim: 1.0}), camera: push(1.0, 1.08), logic: 'METAPHOR: an afternoon (13:27)'}, 'metaphor');
S(w(69), 'footage', {media: A('ai/AI1_sensor.mp4', {trim: 0.0}), camera: push(1.0, 1.12), logic: 'WORLD (AI plate): the sensor'}, 'metaphor');
S(w(73), 'footage', {media: A('receipts/R26_thiel.mp4', {trim: 7.6}), camera: push(1.14, 1.22, [0, 0], [6, 7]), tags: [label('Peter Thiel · Founders Fund', 0.2)], logic: 'RECEIPT: the investor'}, 'receipt');
S(w(79), 'footage', {media: A('receipts/R25_skyroot.mp4', {trim: 2.6}), camera: {...push(1.0, 1.12), shake: [{at: 1.7, amp: 7, dur: 0.9}]},
  tags: [label('Skyroot Vikram-1 · India’s first private orbital rocket', 0.35)], logic: 'RECEIPT: atoms — an Indian rocket lifts off'}, 'payoff');
S(29.35, 'slate', {bg: 'black', transition: 'dissolve', overlap: 14, logic: 'END: fade to black'});

// Captions: one place (centre), S by default, one big word per line; words ease in, phrases fade out.
const C = {mode: 'center', y: 0.5};
const P2 = (from, to, style = {}) => ph(from, to, C, style, {scrim: 0.3});
// ink on the paper page
ph(0, 1, C, {0: {color: 'charcoal'}, 1: {color: 'charcoal'}}); ph(2, 3, C, {2: {color: 'charcoal'}, 3: {size: 'M', color: 'charcoal'}}); P2(4, 6, {6: {size: 'M'}});
P2(7, 8, {8: {size: 'L'}}); P2(9, 11); P2(12, 13, {13: {size: 'L'}});
P2(14, 16); P2(17, 17, {17: {size: 'M'}}); P2(18, 19, {19: {size: 'L', font: 'serif'}});
// ink on the white lens page
ph(20, 22, C, {20: {color: 'charcoal'}, 21: {size: 'XL', font: 'serif', color: 'charcoal'}, 22: {size: 'XL', font: 'serif', color: 'charcoal'}}); P2(23, 25, {25: {size: 'L'}});
P2(26, 27, {27: {size: 'M'}}); P2(28, 30, {29: {size: 'L', color: 'yellow'}});
P2(31, 33, {33: {size: 'L', font: 'serif'}}); P2(34, 36); P2(37, 39, {39: {size: 'M'}});
P2(40, 42); P2(43, 45, {45: {size: 'L'}}); P2(46, 48); P2(49, 51); P2(52, 55, {55: {size: 'L'}});
P2(56, 56, {56: {size: 'L'}}); P2(57, 60, {60: {size: 'M'}}); P2(61, 63, {63: {size: 'M'}}); P2(64, 68, {68: {size: 'L'}});
P2(69, 69, {69: {size: 'L'}}); P2(70, 72, {72: {size: 'L'}}); P2(73, 75, {75: {size: 'M'}}); P2(76, 78);
P2(79, 81); P2(82, 83, {83: {size: 'XL'}});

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

// SFX (measured peaks, one frame after their moment): the typewriter and its bell, a zip into the chyron, the tape stop
// in the silence, riser → shutter + impact + sub on the title, the Polaroid's shutter on "Think", a low hit on Kodak,
// a whoosh on "Software", the shutter on the sensor, the rocket's roar and boom on ignition.
const X = (f) => KIT + 'sfx/' + f;
const ignite = w(79) + (4.3 - 2.6);
const sfx = [
  ...slapAt.map((t) => ({src: X('AL_cardslap.wav'), at: +Math.max(0, t + F - 0.185).toFixed(3), db: -11})),
  {src: X('AL_inkstamp.wav'), at: at(w(3) + 0.04, 0.289), db: -12},
  {src: X('impact_2.wav'), at: at(w(3) + 0.04, 0.01), db: -17},
  {src: X('AS_typing.wav'), at: w(4), dur: +(w(7) - w(4)).toFixed(3), db: -20},
  ...[0, 0.1, 0.2].map((t) => ({src: X('AL_cardslap.wav'), at: at(w(14) + t, 0.185), db: -13})),
  {src: X('AS_shutter.wav'), at: at(w(18) + 0.5, 0.11), db: -18},
  {src: X('AS_typewriter.wav'), at: w(7), trim: 3.0, dur: +(w(14) - w(7) - 0.05).toFixed(3), db: -17},
  {src: X('AS_bell.wav'), at: at(w(14) - 0.1, 0.64), db: -19},
  {src: X('AS_tapestop.wav'), at: +(w(18) - 0.1).toFixed(3), trim: 2.4, dur: 1.1, db: -18},
  {src: X('riser_1.wav'), at: at(slam, 1.84), db: -16},
  {src: X('AS_shutter.wav'), at: at(slam, 0.11), db: -10},
  {src: X('impact_1.wav'), at: at(slam, 0.01), db: -12},
  {src: X('subdrop_1.wav'), at: at(slam, 0.01), db: -14},
  {src: X('AL_polaroid.wav'), at: at(turn, 0.06), dur: 0.7, db: -16},
  {src: X('impact_2.wav'), at: at(w(40), 0.01), db: -19},
  {src: X('AL_zoomwhoosh.wav'), at: at(w(56), 0.364), db: -17},
  {src: X('AS_shutter.wav'), at: at(w(69), 0.11), db: -15},
  {src: X('AL_roar.wav'), at: +(ignite - 0.1).toFixed(3), db: -15},
  {src: X('AL_boom.wav'), at: at(ignite, 0.75), db: -13},
];

const sb = {title: 'The One Thing AI Can’t Vibe-Code — first 30 s', fps: 25, width: 1920, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots,
  music, sfx, inserts: [], style: 'metromedia', captionEase: {enter: 5, exit: 3}, finish: {grain: 0.12, grainPages: 0.06, vignette: 0.32, saturation: 0.9, lift: 18}};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`${shots.length} shots, ${phrases.length} phrases, ${duration} s · music trim ${trim}`);
console.log(shots.map((s) => `${s.start.toFixed(2)}–${s.end.toFixed(2)} ${s.kind}`).join(' | '));
lint(sb);
