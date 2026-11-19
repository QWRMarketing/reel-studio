// "The One Thing AI Can't Vibe-Code" — the first 30 s of script (segments 01–03, 84 words), v3 ("last try").
// The user on v2 ("a great one"): text unreadable or glitchy in places, place it differently per shot (like the GTA
// film), better colour on stock, smarter motion, faster visual cuts with the breathers kept (the VO is great; 35–38 s is
// fine), replace the ET Now news shot with plain Artlist stock, a groundbreaking animation on "Capital is returning to
// atoms" (+2 s), and a hook ~10 % better.
//   • Text: words land in their final spot (captionEase.reflow false: no line re-centring), M is the smallest size,
//     colour by plate: white on dark, black ink on bright, a yellow highlighter on busy, solid black / red bars for
//     the label lines, one green money word. Placement per shot: beside faces, on the typewriter's paper, rows, stacks,
//     flanks, top corners, bottom bars.
//   • Cuts: step-zooms on the beat words, a new picture every ~0.7 s while she talks; purposeful transitions only
//     (glitch on "AI", whip to the city, flash on the title and on "Hardware", light-leak into photos, zoom-blur into
//     the sensor and into the atom).
//   • Breathers (voice-from-file --hold) each get a visual beat: Modi step-zoom + tape stop, the fab push, Kodak
//     BANKRUPT stamp, the dive into the sensor, the clock running, the push on Andreessen into the atom.
//   • Atoms: money glyphs spiral into a nucleus, three orbits, hard-tech electrons from segment 04 (chips, reactors,
//     rockets, defence, humanoids), shockwave on "atoms.", labels + Physical AI $26B → $47B, then a dive through the
//     rocket electron into Skyroot's real launch.
// v2 is kept in v2/, v1 in v1/. Sources: RECEIPTS.md / CREDITS.md / ARTLIST_CREDITS.md (vibe-30 + vibe-01).
// Voice: node tools/voice-from-file.mjs vibe-30 public/projects/vibe-30/voice_raw.mp3 --wps 3.0 --hold 20:0.75,31:0.75,46:0.5,56:0.5,69:0.4,79:0.45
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
// SFX start so its peak lands one frame after `cut`
const at = (cut, peak) => +Math.max(0, cut + F - peak).toFixed(3);
// seconds into the shot that starts at word i
const rel = (i, t) => +(t - w(i)).toFixed(3);
const on = (i) => words[i].start;
const end = (i) => words[i].end;
const M = (src, trim, extra = {}) => ({src, trim, ...extra});
const push = (s0, s1, x = [0, 0], y = [0, 0], ease = 'inOut', over) => ({scale: [s0, s1], x, y, ease, ...(over ? {over} : {})});
const BW = {bw: true, grain: 0.2};
const label = (text, at0 = 0.25, y = 0.11) => ({style: 'label', text, x: 0.055, y, at: at0, align: 'left', size: 34});

// The trade map: Bengaluru → the clients of Indian IT, pulling back from India to the world.
const BLR = [77.59, 12.97];
const CITIES = [['SAN FRANCISCO', -122.42, 37.77, 'ne'], ['NEW YORK', -74.0, 40.71, 'se'], ['TORONTO', -79.38, 43.65, 'nw'], ['LONDON', -0.13, 51.51, 'nw'],
  ['FRANKFURT', 8.68, 50.11, 'ne'], ['SYDNEY', 151.21, -33.87, 'nw']];
const ROUTES = CITIES.map(([name, lon, lat, lab]) => ({to: [lon, lat], name, label: lab}));

// 0 India's 1 biggest 2 tech 3 export 4 is 5 writing 6 code. 7 And 8 AI 9 just 10 learned 11 to 12 write 13 code.
// 14 So 15 what 16 does 17 India 18 sell 19 next? | 20 There's 21 one 22 thing 23 AI 24 can't 25 vibe-code. 26 And
// 27 India 28 could 29 own 30 it. | 31 Think 32 about 33 photos. 34 Once 35 every 36 phone 37 had 38 a 39 camera, 40 a
// 41 photo 42 became 43 worth 44 almost 45 nothing. | 46 The 47 money 48 went 49 to 50 the 51 companies 52 making
// 53 the 54 camera 55 sensors. | 56 Software 57 is 58 becoming 59 the 60 photo. 61 Anyone 62 can 63 vibe-code 64 an
// 65 app 66 in 67 an 68 afternoon. | 69 Hardware 70 is 71 the 72 sensor. 73 That's 74 why 75 investors 76 keep
// 77 saying 78 it. | 79 Capital 80 is 81 returning 82 to 83 atoms.   (| = a held breather)

// — Beat 1 (hook): India ships code to the world; AI now writes it; so what next?
S(0, 'footage', {media: A('receipts/R30_dholera.mp4', {trim: 35.3}), camera: push(1.34, 1.16, [0, 0], [5, 4], 'snap', 0.32), logic: 'RECEIPT: Modi — crash pull-back on frame one'}, 'ironyOpen');
const countAt = rel(1, w(3)) + 0.12;
S(w(1), 'card', {bg: 'black', card: {type: 'flows', from: {lon: 79, lat: 21, zoom: 2.6}, focus: {lon: 22, lat: 24, zoom: 1.06}, origin: BLR, routes: ROUTES,
  highlight: ['India'], payload: 'code', tempo: 2.1},
  camera: {shake: [{at: countAt + 0.5, amp: 9, dur: 0.22}]},
  tags: [{style: 'count', text: '', prefix: '$', suffix: 'B', from: 0, to: 246, dur: 0.5, label: 'India’s tech exports · FY26 · Nasscom', x: 0.5, y: 0.8, at: countAt, size: 120}],
  logic: 'BUILT: the India map — code ships out to the world, the export figure stamps in'}, 'mechanism');
S(w(7), 'footage', {media: M(V1 + 'receipts/R6_jensen.mp4', 1.2), transition: 'glitch', camera: push(1.1, 1.24, [0, 0], [6, 8], 'out'), tags: [label('Jensen Huang · Nvidia', 0.1)], logic: 'RECEIPT: Jensen'}, 'receipt');
S(w(9), 'footage', {media: M(V1 + 'receipts/R7_dario.mp4', 6.0), camera: {steps: [{at: 0, scale: 1.12, y: 6}, {at: rel(9, w(10)), scale: 1.3, x: -6, y: 11}]},
  tags: [label('Dario Amodei · Anthropic', 0.1)], logic: 'RECEIPT: Dario — step-in on "learned"'}, 'receipt');
S(w(12), 'footage', {media: M(V1 + 'receipts/R5_robotyper.mp4', 0.3), look: {...BW, grain: 0.25}, camera: push(1.0, 1.12, [0, 0], [0, 0], 'out'), logic: 'METAPHOR (the user\'s favourite): a typewriter writing by itself'}, 'metaphor');
S(w(14), 'footage', {media: A('artlist/S10.c.mp4', {trim: 1.0}), transition: 'whip', camera: push(1.0, 1.1, [0, 0], [0, -2]), logic: 'PLACE: Mumbai at night (Artlist, replaces the ET Now chyron)'}, 'place');
S(w(17), 'footage', {media: A('receipts/R30_dholera.mp4', {trim: 44.4}), camera: {steps: [{at: 0, scale: 1.18, x: -6}, {at: rel(17, w(19)), scale: 1.42, x: 2.8, y: 13}, {at: rel(17, end(19) + 0.22), scale: 1.7, x: 2.4, y: 11.5}]},
  logic: 'RECEIPT: Modi, listening — the question; two step-ins on "next?" and in the silence'}, 'question');
// — Beat 2: the one thing; India could own it.
S(w(20), 'footage', {media: A('ai/AI1_sensor_dark.mp4', {trim: 0.0}), transition: 'flash', look: {grain: 0.15, bright: 0.55}, camera: push(1.0, 1.12), logic: 'WORLD: the title on the sensor (AI plate)'}, 'chapterTitle');
S(w(23), 'footage', {media: M(V1 + 'receipts/R13_karpathy.mp4', 3.4), camera: {steps: [{at: 0, scale: 1.12, y: 9}, {at: rel(23, w(25)), scale: 1.32, y: 12}]},
  tags: [label('Andrej Karpathy · coined “vibe coding”')], logic: 'RECEIPT: the man who coined "vibe coding" — step-in on "vibe-code."'}, 'receipt');
S(w(26), 'footage', {media: M(V1 + 'receipts/R11_modi_chip.mp4', 1.4), camera: push(1.2, 1.4, [2.5, 2.5], [-8, -13.9], 'out', 0.6),
  annotations: [{type: 'ellipse', rect: [0.41, 0.14, 0.18, 0.36], at: 0.3}], tags: [label('Vikram 3201 · ISRO', 0.15, 0.9)], logic: 'RECEIPT: Modi receives the Vikram 3201'}, 'payoff');
S(w(28), 'footage', {media: A('receipts/R30_dholera.mp4', {trim: 22.0}), camera: push(1.04, 1.24, [0, 0], [0, 0], 'inOut'), tags: [{...label('Tata Electronics · India’s first commercial fab', 0.15), ink: true}],
  logic: "RECEIPT: inside Tata's Dholera fab — a slow push through the breather"}, 'payoff');
// — Beat 3: the photo analogy.
S(w(31), 'still', {media: A('img/le_gras.jpg'), transition: 'light-leak', camera: push(1.0, 1.12), tags: [label('The first photograph · Niépce, 1826', 0.25)],
  logic: 'RECEIPT: the first photograph ever taken'}, 'receipt');
S(w(34), 'footage', {media: A('receipts/R21_jobs.mp4', {trim: 11.4}), camera: push(1.0, 1.08), tags: [label('Steve Jobs · iPhone, 2007', 0.15)], logic: 'RECEIPT: the phone that put a camera in every pocket'}, 'receipt');
// a flash run on "camera,": the shutter fires, two more phones
S(w(37), 'footage', {media: A('artlist/S1.c.mp4', {trim: 1.0}), camera: push(1.04, 1.1), logic: 'LITERAL: every phone a camera'}, 'literal');
S(w(39), 'footage', {media: A('artlist/S1.c.mp4', {trim: 3.6}), transition: 'flash', camera: push(1.3, 1.36, [12, 12], [11, 11]), logic: 'LITERAL: a phone screen, close (flash on the shutter)'}, 'literal');
S(on(39) + 0.24, 'footage', {media: A('artlist/S1.c.mp4', {trim: 6.2}), camera: push(1.12, 1.2), logic: 'LITERAL: another phone up'}, 'literal');
S(w(40), 'footage', {media: A('receipts/R22_kodak.mp4', {trim: 38.4}), camera: push(1.32, 1.4, [8, 8], [8, 8]), tags: [{...label('Kodak HQ · Rochester', 0.15), ink: true}],
  logic: 'RECEIPT: the photo company (watermark cropped)'}, 'receipt');
const stampAt = rel(43, end(45) + 0.06);
S(w(43), 'footage', {media: A('receipts/R22_kodak.mp4', {trim: 43.0}), camera: {...push(1.3, 1.42, [5, 5], [4, 4]), shake: [{at: stampAt + 0.1, amp: 10, dur: 0.25}]},
  tags: [{style: 'stamp', text: 'Bankrupt · 2012', x: 0.62, y: 0.66, at: stampAt, size: 100, rot: -8}],
  logic: 'RECEIPT: a Kodak camera — BANKRUPT stamp in the breather'}, 'receipt');
S(w(46), 'footage', {media: A('receipts/R27_sony_news.mp4', {trim: 5.0}), camera: {steps: [{at: 0, scale: 1.12, y: -6}, {at: rel(46, w(51)), scale: 1.38, y: -3}]},
  tags: [{...label('Sony · No.1 in image sensors', 0.2), ink: true}], logic: 'RECEIPT: the sensor maker — step onto the logo on "companies"'}, 'receipt');
S(w(52), 'footage', {media: A('ai/AI1_sensor.mp4', {trim: 0.5}), transition: 'zoom-blur', look: {bright: 0.6}, camera: push(1.04, 1.5, [0, 0], [0, 0], 'in'),
  logic: 'WORLD: an image sensor (AI plate) — accelerating dive through the breather'}, 'metaphor');
// — Beat 4: software is the photo, hardware is the sensor; capital goes to atoms.
S(w(56), 'footage', {media: M(V1 + 'receipts/R1_claudecode.mp4', 3.0), transition: 'glitch', camera: push(1.12, 1.24), logic: 'RECEIPT: software — a coding agent at work'}, 'receipt');
S(w(57), 'footage', {media: A('artlist/S3.c.mp4', {trim: 3.0}), look: {bright: 0.8}, camera: {steps: [{at: 0, scale: 1.04}, {at: rel(57, w(60)), scale: 1.35, x: -6, y: 3.7}]},
  logic: 'METAPHOR: software as an endless camera roll — step onto the screen on "photo."'}, 'metaphor');
S(w(61), 'footage', {media: M(V1 + 'receipts/R2_codex.mp4', 2.6), camera: push(1.0, 1.16, [0, 0], [0, 0], 'out'), tags: [{...label('OpenAI Codex', 0.1), ink: true}], logic: 'RECEIPT: an agent finishing an app\'s tasks'}, 'receipt');
S(w(64), 'footage', {media: A('artlist/S4.c.mp4', {trim: 1.0, rate: 3}), look: {bright: 0.85}, camera: push(1.0, 1.12), logic: 'METAPHOR: an afternoon (13:25 → 13:29 at 3×)'}, 'metaphor');
S(w(69), 'footage', {media: A('receipts/R31_jensen_chip.mp4', {trim: 12.4}), transition: 'flash', camera: push(1.0, 1.06), tags: [label('Jensen Huang · Hopper and Blackwell, GTC 2024', 0.2)],
  logic: 'RECEIPT: hardware, held up'}, 'receipt');
S(w(70), 'footage', {media: A('receipts/R31_jensen_chip.mp4', {trim: 15.0}), camera: push(1.15, 1.3, [-10, -11.5], [10, 11.5], 'out'), logic: 'RECEIPT: the chip, close'}, 'receipt');
S(w(73), 'footage', {media: A('receipts/R26_thiel.mp4', {trim: 7.6}), camera: push(1.14, 1.22, [0, 0], [6, 7]), tags: [label('Peter Thiel · Founders Fund', 0.15)], logic: 'RECEIPT: investor 1'}, 'receipt');
S(w(76), 'footage', {media: A('receipts/R32_andreessen.mp4', {trim: 6.0}), camera: {steps: [{at: 0, scale: 1.4, y: 14}, {at: rel(76, end(78) + 0.08), scale: 1.62, y: 15}]},
  tags: [label('Marc Andreessen · a16z', 0.1)], logic: 'RECEIPT: investor 2 (burned-in subtitles cropped) — step-in in the breather'}, 'receipt');

// The atom (times from its own start). Electrons pop on the beats of "is returning to", the hit is "atoms.", then
// labels, the funding figure, and a dive through the rocket into the launch (the rocket disc plays R25 from 0.2 s, the
// next shot continues it from 0.2 + atomDur so the cut is invisible).
const S0 = w(79);
const r = (t) => +(t - S0).toFixed(3);
const hitAt = r(on(83));
const diveAt = hitAt + 2.1;
const diveDur = 0.55;
const atomDur = +(diveAt + diveDur + 0.08).toFixed(3);
const ROCKET_TRIM = 0;
S(S0, 'card', {bg: 'black', card: {type: 'atom', coreAt: r(on(80)) - 0.06, hitAt,
  electrons: [
    {media: A('img/chip_hopper.png'), label: 'Chips', at: r(on(80)), orbit: 0, phase: 0.1, zoom: 0.3, look: [0.79, 0.38]},
    {media: A('img/atr_reactor.jpg', {focus: [50, 62]}), label: 'Reactors', at: r(on(81)), orbit: 1, phase: 0.42, zoom: 0.34},
    {media: A('receipts/R25_skyroot.mp4', {trim: ROCKET_TRIM}), label: 'Rockets', at: r(on(81)) + 0.24, orbit: 2, phase: 0.78, zoom: 0.4, look: [0.5, 0.36]},
    {media: A('img/tejas.jpg'), label: 'Defence', at: r(on(82)), orbit: 0, phase: 0.6, zoom: 0.24, look: [0.5, 0.45]},
    {media: A('img/optimus.jpg', {focus: [50, 0]}), label: 'Humanoids', at: r(on(82)) + 0.12, orbit: 1, phase: 0.92, zoom: 0.19, look: [0.5, 0.5]},
  ],
  labelsAt: hitAt + 0.62,
  counter: {at: hitAt + 0.78, from: 26, to: 47, prefix: '$', suffix: 'B', label: 'Physical AI · funding raised', notes: ['H1 2025', 'H1 2026'], delta: '+81%', dur: 0.6},
  dive: {index: 2, at: diveAt, dur: diveDur}},
  logic: 'BUILT: capital spirals into an atom whose electrons are hard tech (segment 04), dive through the rocket'}, 'mechanism');
const SKY = +(S0 + atomDur).toFixed(3);
const skyTrim = +(ROCKET_TRIM + atomDur).toFixed(3);
const ignite = +(S0 + 3.47 - ROCKET_TRIM).toFixed(3);
S(SKY, 'footage', {media: A('receipts/R25_skyroot.mp4', {trim: skyTrim}), camera: {...push(1.0, 1.12, [0, 0], [0, 0], 'in'), shake: [{at: 0, amp: 7, dur: 0.9}]},
  tags: [label('Skyroot Vikram-1 · India’s first private orbital rocket', 0.35)], logic: 'RECEIPT: atoms — an Indian rocket lifts off'}, 'payoff');
const END = +(SKY + 2.7).toFixed(3);
S(END, 'slate', {bg: 'black', transition: 'dissolve', overlap: 14, logic: 'END: fade to black'});

// Captions. Layout helpers and colour roles: white on dark, black ink on bright, HL on busy, bars for label lines.
const FR = (x, y, align = 'left') => ({mode: 'free', x, y, align});
const ST = (x, y, align = 'left') => ({mode: 'stack', x, y, align});
const CE = (y = 0.5) => ({mode: 'center', y});
const RW = (y = 0.5) => ({mode: 'row', y});
const FL = (split, gap, y = 0.5) => ({mode: 'flank', split, gap, y});
const HL = {color: 'black', mark: 'yellow'};
const INK = {color: 'black'};
const BAR = {mark: 'black'};
const m = (x = {}) => ({base: {size: 'M', ...x}});
ph(0, 0, FR(0.06, 0.5), {0: {size: 'L'}});
ph(1, 3, ST(0.06, 0.42), {3: {size: 'XL', color: 'yellow'}}, m());
ph(4, 6, FR(0.06, 0.64), {6: {size: 'XL'}}, m());
ph(7, 8, FR(0.74, 0.5, 'center'), {8: {size: 'XL', ...BAR}}, m(BAR));
ph(9, 11, ST(0.05, 0.66), {10: {size: 'L', ...HL}}, m(HL));
// on the typewriter's paper
ph(12, 13, FR(0.5, 0.2, 'center'), {13: {size: 'L', ...HL}}, m(HL));
ph(14, 16, RW(0.5), {}, m());
ph(17, 19, FR(0.5, 0.8, 'center'), {19: {size: 'XL', mark: 'red'}}, m());
ph(20, 22, CE(0.5), {20: {size: 'M'}, 21: {size: 'XL', font: 'serif'}, 22: {size: 'XL', font: 'serif'}});
// beside Karpathy, black ink on the teal wall
ph(23, 25, FR(0.66, 0.42), {25: {size: 'L', ...INK}}, m(INK));
ph(26, 27, FR(0.94, 0.12, 'right'), {27: {size: 'L'}}, m());
ph(28, 30, FR(0.5, 0.3, 'center'), {29: {size: 'XL', mark: 'red'}}, m(INK));
ph(31, 33, ST(0.05, 0.5), {33: {size: 'L', font: 'serif', ...HL}}, m(HL));
ph(34, 36, FR(0.6, 0.45), {36: {size: 'L'}}, m());
ph(37, 39, FR(0.5, 0.14, 'center'), {39: {size: 'L'}}, m());
ph(40, 42, FR(0.5, 0.8, 'center'), {}, m(BAR));
// clears as the source cuts to the dark pile of cameras (the stamp lands on that)
ph(43, 45, FR(0.5, 0.2, 'center'), {45: {size: 'XL', ...INK}}, {...m(INK), until: +(w(43) + 1.38).toFixed(3)});
// on the black face of the Sony sign
ph(46, 48, CE(0.63), {47: {size: 'L', color: 'green'}}, m());
ph(49, 51, CE(0.63), {51: {size: 'L'}}, m());
ph(52, 55, CE(0.5), {55: {size: 'XL'}}, m());
ph(56, 56, CE(0.5), {56: {size: 'XL'}});
ph(57, 60, FR(0.06, 0.5), {60: {size: 'L'}}, m());
// the Codex window is white: black ink
ph(61, 63, FR(0.5, 0.82, 'center'), {63: {size: 'L', ...INK}}, m(INK));
ph(64, 68, FR(0.05, 0.25), {68: {size: 'L'}}, m());
ph(69, 69, CE(0.5), {69: {size: 'XL'}});
ph(70, 72, FR(0.5, 0.84, 'center'), {72: {size: 'L'}}, m());
ph(73, 75, FR(0.05, 0.8), {75: {size: 'L', ...BAR}}, m(BAR));
ph(76, 78, FR(0.5, 0.86, 'center'), {}, m(BAR));
ph(79, 82, ST(0.045, 0.22), {79: {size: 'L'}}, m());
ph(83, 83, CE(0.5), {83: {size: 'XXL', slam: true}}, {until: +(S0 + hitAt + 0.62).toFixed(3)});

const duration = +(END + 0.7).toFixed(2);
const {shots, phrases} = K.finish(duration);

// Music: "Signal to Noise" — its slam (41.77 s) on "There's one thing"; a drop into the "photos" chapter, a lift on
// "Software", up for the atom, a fade at the end. The breathers are where the bed comes up (voice duck releases).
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
  ducks: [{from: slam, to: turn - 0.6, db: d}, {from: turn - 0.6, to: turn - 0.1, db: d - 10}, {from: turn - 0.1, to: turn + 0.15, db: d - 7}, {from: turn + 0.15, to: turn + 0.4, db: d - 4.5},
    {from: turn + 0.4, to: w(56), db: d - 2.5}, {from: w(56), to: S0, db: d}, {from: S0, to: duration, db: d + 1.5}],
  fadeOut: {from: duration - 1.3, to: duration}};

// SFX (measured peaks, one frame after their moment).
const X = (f) => KIT + 'sfx/' + f;
const sfx = [
  {src: X('impact_1.wav'), at: 0, db: -19},
  {src: X('AL_zoomwhoosh.wav'), at: at(w(1) + 0.15, 0.364), db: -16},
  {src: X('AL_inkstamp.wav'), at: at(w(1) + countAt, 0.289), db: -16},
  {src: X('AS_glitch.wav'), at: at(w(7), 0.061), db: -17},
  {src: X('whoosh_1.wav'), at: at(w(10), 0.304), db: -23},
  {src: X('AS_typewriter.wav'), at: w(12), trim: 3.0, dur: +(w(14) - w(12) - 0.05).toFixed(3), db: -16},
  {src: X('AS_bell.wav'), at: at(w(14) - 0.1, 0.64), db: -19},
  {src: X('whoosh_2.wav'), at: at(w(14), 0.43), db: -17},
  {src: X('impact_2.wav'), at: at(w(19), 0.01), db: -18},
  {src: X('AS_tapestop.wav'), at: +(end(19) + 0.05).toFixed(3), trim: 2.4, dur: 1.1, db: -18},
  {src: X('riser_1.wav'), at: at(slam, 1.84), db: -16},
  {src: X('AS_shutter.wav'), at: at(slam, 0.11), db: -10},
  {src: X('impact_1.wav'), at: at(slam, 0.01), db: -14},
  {src: X('subdrop_1.wav'), at: at(slam, 0.01), db: -14},
  {src: X('whoosh_1.wav'), at: at(w(25), 0.304), db: -23},
  {src: X('AL_metalhit.wav'), at: at(w(26) + 0.3, 0.139), db: -19},
  {src: X('AS_shutter.wav'), at: at(on(29), 0.11), db: -15},
  {src: X('AL_polaroid.wav'), at: at(turn, 0.06), dur: 0.7, db: -16},
  {src: X('AS_shutter.wav'), at: at(w(39), 0.11), db: -15},
  {src: X('AL_stamp.wav'), at: at(w(43) + stampAt, 0.138), db: -13},
  {src: X('impact_2.wav'), at: at(w(43) + stampAt, 0.01), db: -18},
  {src: X('whoosh_2.wav'), at: at(w(52), 0.43), db: -17},
  {src: X('AL_metalhit.wav'), at: at(on(55), 0.139), db: -20},
  {src: X('AS_glitch.wav'), at: at(w(56), 0.061), db: -16},
  {src: X('AS_typing.wav'), at: w(61), trim: 2.0, dur: +(w(64) - w(61)).toFixed(3), db: -24},
  {src: X('AL_metalhit.wav'), at: at(w(69), 0.139), db: -17},
  {src: X('impact_1.wav'), at: at(w(69), 0.01), db: -19},
  {src: X('riser_3.wav'), at: at(S0, 2.439), db: -17},
  // the atom: suction as capital pours in, a hit when the core forms, a slap per electron, the big hit on "atoms.",
  // the labels typing, a riser into the dive, then the launch
  {src: X('whoosh_2.wav'), at: at(S0 + 0.1, 0.43), db: -16},
  {src: X('impact_2.wav'), at: at(on(80) - 0.06, 0.01), db: -17},
  ...[on(80), on(81), on(81) + 0.24, on(82), on(82) + 0.12].map((t) => ({src: X('AL_cardslap.wav'), at: at(t, 0.188), db: -20})),
  {src: X('impact_1.wav'), at: at(on(83), 0.01), db: -14},
  {src: X('subdrop_1.wav'), at: at(on(83), 0.01), db: -13},
  {src: X('AL_glitchboom.wav'), at: at(on(83), 0.101), dur: 1.6, db: -19},
  {src: X('AS_typewriter.wav'), at: +(S0 + hitAt + 0.62).toFixed(3), trim: 3.0, dur: 0.6, db: -21},
  {src: X('riser_1.wav'), at: at(ignite, 1.84), db: -17},
  {src: X('impact_1.wav'), at: at(SKY, 0.01), db: -17},
  {src: X('AL_roar.wav'), at: +(ignite - 0.1).toFixed(3), db: -15},
  {src: X('AL_boom.wav'), at: at(ignite, 0.75), db: -16},
];

const sb = {title: 'The One Thing AI Can’t Vibe-Code — first 30 s (v3)', fps: 25, width: 1920, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots,
  music, sfx, inserts: [], style: 'metromedia', captionEase: {enter: 2, exit: 3, drift: 0, blur: false, shadow: false, reflow: false},
  finish: {grain: 0.08, grainPages: 0.04, vignette: 0.3, saturation: 1.05, lift: 12, screen: 0.7}};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`${shots.length} shots, ${phrases.length} phrases, ${duration} s · music trim ${trim} · atom ${S0.toFixed(2)}+${atomDur} · sky ${SKY} ignite ${ignite}`);
console.log(shots.map((s) => `${s.start.toFixed(2)}–${s.end.toFixed(2)} ${s.kind}`).join(' | '));
lint(sb);
