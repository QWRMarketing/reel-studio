// Segment 01 / 12 of "The One Thing AI Can't Vibe-Code" (vibe-code/SEGMENTS.md) — the hook. v2 at the reference's
// tempo (study/ref2/STYLE.md: 18 shots in the first 10 s, runs of 0.2–0.5 s with ~1 s holds, animations done in
// 0.1–0.5 s) after the user's verdict on v1 ("very slow", "the animation is too basic and slow"). v1 is kept in v1/.
// Treatment "code as cargo": India ships code to the world (Infosys → Nasscom's export figure → code firing out of
// India to its client cities); AI writes it now (three archive machines writing by themselves); India's trade goes dark
// on twos ("sell next?" on a lens, the film's metaphor world); the one thing (title on the lens); code tries to
// become a chip and breaks on "vibe-code."; India lights up gold and ships chips instead.
// Style: captions 1–3 words at the centre, S by default, one big word per beat; under a page or an object they drop
// below it. Fine grain on everything, pages included.
// Sources: R4 Infosys (receipt, RECEIPTS.md) · Nasscom FY26 exports "$246 billion" (Nasscom post of 24 Feb 2026, quoted
// by ETV Bharat) · D4/D5/D8 Destockd (FedFlix, public domain; CREDITS.md) · R5 RoboTyper (rights note in RECEIPTS.md) ·
// V7 Artlist (ARTLIST_CREDITS.md).
// Voice: node tools/voice-from-file.mjs vibe-01 public/projects/vibe-01/voice_raw.mp3 --wps 3.9 --max-tempo 1.3 --hold 20:0.45
// Chip: …/python.exe -I tools/glyph_assemble.py public/projects/vibe-01/img/glyph_chip_fast.mp4 --dur 0.92 --assemble 0.26 --break 0.36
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

// Trade map: Bengaluru → the clients of Indian IT. tempo 3 = every arc fires and lands inside ~0.5 s.
const BLR = [77.59, 12.97];
const CITIES = [['SAN FRANCISCO', -122.42, 37.77, 'ne'], ['NEW YORK', -74.0, 40.71, 'se'], ['TORONTO', -79.38, 43.65, 'nw'], ['LONDON', -0.13, 51.51, 'nw'],
  ['FRANKFURT', 8.68, 50.11, 'ne'], ['SYDNEY', 151.21, -33.87, 'nw']];
const ROUTES = CITIES.map(([name, lon, lat, label]) => ({to: [lon, lat], name, label}));
const WORLD = {lon: 10, lat: 26, zoom: 1.0};
const INDIA = {lon: 79, lat: 21, zoom: 2.3};
const flows = (extra) => ({type: 'flows', from: WORLD, focus: {lon: 22, lat: 24, zoom: 1.06}, origin: BLR, routes: ROUTES, highlight: ['India'], tempo: 3, ...extra});

// 0 India's 1 biggest 2 tech 3 export 4 is 5 writing 6 code. 7 And 8 AI 9 just 10 learned 11 to 12 write 13 code.
// 14 So 15 what 16 does 17 India 18 sell 19 next? 20 There's 21 one 22 thing 23 AI 24 can't 25 vibe-code. 26 And 27 India
// 28 could 29 own 30 it.
S(0, 'footage', {media: A('receipts/R4_infosys.mp4', {trim: 0.4}), camera: {scale: [1.0, 1.08]}, logic: 'RECEIPT: Indian IT'}, 'ironyOpen');
S(w(1), 'card', {bg: 'paper', card: {type: 'headline', outlet: 'NASSCOM  ·  24 FEB 2026', title: 'Exports are expected to rise 5.6% to $246 billion in FY26.',
  highlight: '$246 billion', read: '$246 billion'}, camera: {steps: [{at: 0, scale: 1}, {at: +(w(3) - w(1) + PRE).toFixed(3), scale: 1.45, x: 17.6, y: -6.7}]},
  logic: 'RECEIPT: the export figure, step-zoom on "export"'}, 'number');
S(w(4), 'card', {bg: 'black', card: flows({payload: 'code'}), logic: 'MECHANISM: code ships out of India'}, 'mechanism');
S(w(7), 'footage', {media: A('stock/D4_computer_room.mp4', {trim: 0.6}), look: {bw: true, grain: 0.2}, camera: {scale: [1.0, 1.06]},
  logic: 'METAPHOR: the machine (archive)'}, 'metaphor');
S(w(9), 'footage', {media: A('stock/D5_tape_drives.mp4', {trim: 0.1}), look: {bw: true, grain: 0.2}, camera: {scale: [1.04, 1.0]}, logic: 'METAPHOR: the machine learns'}, 'metaphor');
S(w(12), 'footage', {media: A('receipts/R5_robotyper.mp4', {trim: 0.3}), look: {bw: true, grain: 0.25},
  camera: {steps: [{at: 0, scale: 1.0}, {at: +(w(13) - w(12)).toFixed(3), scale: 1.35, x: 10.9, y: 10}]}, logic: 'METAPHOR: a typewriter writing by itself, step-zoom on "code."'}, 'metaphor');
S(w(14), 'card', {bg: 'black', card: flows({payload: 'code', mode: 'dim', dimAt: 0.12, stepped: 1}), logic: 'TURN: the trade goes dark on twos'}, 'question');
S(w(17), 'still', {media: A('img/R4_still.png'), look: {bw: true, grain: 0.3}, camera: {scale: [1.06, 1.06]}, logic: 'CALLBACK: the opening receipt, frozen'}, 'question');
S(w(18), 'footage', {media: A('stock/D8_aperture.mp4', {trim: 1.3}), look: {bw: true, grain: 0.25}, camera: {scale: [1.0, 1.12]}, logic: 'WORLD: the lens (the question)'}, 'question');
S(w(20), 'footage', {media: A('artlist/V7.c.mp4', {trim: 8.0}), transition: 'flash', camera: {scale: [1.0, 1.08]}, logic: 'WORLD: chapter title on the lens'}, 'chapterTitle');
S(w(24), 'footage', {media: A('img/glyph_chip_fast.mp4'), logic: 'MECHANISM: code tries to become a chip, breaks on "vibe-code."'}, 'metaphor');
S(w(26), 'card', {bg: 'black', card: flows({payload: 'chip', from: INDIA, focus: {lon: 22, lat: 24, zoom: 1.06},
  routes: ROUTES.map((r, i) => ({...r, at: +((w(28) - w(26) + PRE + 0.05 * i) * 3).toFixed(3)}))}), logic: 'PAYOFF: India lights gold, chips ship out'}, 'payoff');

// Captions: 1–3 words at the centre, S by default, one big word per beat. Under the page, the chip and India they drop
// below the object (never on its face); charcoal ink on the paper page.
const C = {mode: 'center', y: 0.5};
const LOW = {mode: 'center', y: 0.85};
ph(0, 0, C, {}, {scrim: 0.3});
ph(1, 2, LOW, {1: {color: 'charcoal'}, 2: {color: 'charcoal'}});
ph(3, 3, LOW, {3: {size: 'L', color: 'charcoal'}});
ph(4, 6, C, {6: {size: 'M'}}, {scrim: 0.3});
ph(7, 8, C, {8: {size: 'L'}}, {scrim: 0.4});
ph(9, 11, C, {}, {scrim: 0.4});
ph(12, 13, C, {13: {size: 'L'}}, {scrim: 0.45});
ph(14, 16, C, {}, {scrim: 0.3});
ph(17, 17, C, {17: {size: 'M'}}, {scrim: 0.35});
ph(18, 19, {mode: 'center', y: 0.8}, {19: {size: 'L', font: 'serif'}}, {scrim: 0.35}); // the question, in the silence; the lens's light stays clear
ph(20, 22, C, {21: {size: 'XL', font: 'serif'}, 22: {size: 'XL', font: 'serif'}}, {scrim: 0.25}); // title
ph(23, 25, LOW, {25: {size: 'L', fill: 'rgb-split'}}, {scrim: 0.3}); // under the chip
ph(26, 27, LOW, {27: {size: 'M'}}, {scrim: 0.3});
ph(28, 30, LOW, {29: {size: 'L', color: 'yellow'}}, {scrim: 0.3}); // gold like the chips; India stays clear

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

// SFX (measured peaks, each one frame after its moment): a shutter on the step-zoom, a whoosh as the code ships, a hit
// into the machines, the typewriter under the RoboTyper and its bell, the tape stop's wind-down under the lights going
// out, riser → shutter + impact + sub on the title (the film's signature), a glitch as the chip breaks, a low hit as
// India lights up, a whoosh as the chips ship, the shutter again on "own".
const sfx = [
  {src: KIT + 'sfx/AS_shutter.wav', at: at(w(3), 0.11), db: -15},
  {src: KIT + 'sfx/whoosh_2.wav', at: at(w(4) + 0.2, 0.44), db: -17},
  {src: KIT + 'sfx/impact_2.wav', at: at(w(7), 0.01), db: -17},
  {src: KIT + 'sfx/AS_typewriter.wav', at: w(12), trim: 3.0, dur: +(w(14) - w(12) - 0.05).toFixed(3), db: -17},
  {src: KIT + 'sfx/AS_bell.wav', at: at(w(14) - 0.1, 0.64), db: -19},
  {src: KIT + 'sfx/AS_tapestop.wav', at: w(14), trim: 2.4, dur: +(w(18) + 0.3 - w(14)).toFixed(3), db: -16},
  {src: KIT + 'sfx/riser_1.wav', at: at(slam, 1.84), db: -16},
  {src: KIT + 'sfx/AS_shutter.wav', at: at(slam, 0.11), db: -9},
  {src: KIT + 'sfx/impact_1.wav', at: at(slam, 0.01), db: -12},
  {src: KIT + 'sfx/subdrop_1.wav', at: at(slam, 0.01), db: -14},
  {src: KIT + 'sfx/AS_glitch.wav', at: at(w(24) + 0.36 * 0.92, 0.06), db: -14},
  {src: KIT + 'sfx/impact_2.wav', at: at(w(26), 0.01), db: -18},
  {src: KIT + 'sfx/whoosh_1.wav', at: at(w(28) + 0.25, 0.44), db: -19},
  {src: KIT + 'sfx/AS_shutter.wav', at: at(words[29].start, 0.11), db: -13},
];

const sb = {title: 'The One Thing AI Can’t Vibe-Code — 01 hook', fps: 25, width: 1920, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots,
  music, sfx, inserts: [], style: 'metromedia', finish: {grain: 0.14, grainPages: 0.08, vignette: 0.36, saturation: 0.75, lift: 22}};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`${shots.length} shots, ${phrases.length} phrases, ${duration} s · music trim ${trim}, intro ${introDb} dB, slam ${fullDb} dB`);
console.log(shots.map((s) => `${s.start.toFixed(2)}–${s.end.toFixed(2)} ${s.kind}`).join(' | '));
lint(sb);
