// Segment 01 / 12 of "The One Thing AI Can't Vibe-Code" (vibe-code/SEGMENTS.md) — the hook. v4: real receipts with
// motion on top, after the user's verdict on v3 ("the stock footage … too bad … nothing is crazy and metro media
// worthy"; "make relevant animations and motion on top of [the footage]"; "zoom blur … slow smooth effects … impact").
// Every line is the real, famous thing: FT Film's "The AI factory" (Bengaluru, its own exports chart, India's IT
// floors, the Karur factory workers wearing head cameras to train robots), Jensen at WGS, Dario at CFR, ET Now on
// TCS cutting 12,000, Karpathy (who coined "vibe coding"), Modi receiving the Vikram 3201, Tata Electronics' cleanroom.
// Motion: crash zooms (camera ease 'snap'), zoom-blur / whip / glitch / flash seams, shakes on hits, a speed ramp, one
// slow dolly in the music's silence, freezes; marks and text on the footage (tags: pin, name, quote, stamp;
// annotations: hand-drawn circle / box); the title on the lens; "vibe-code." behind Karpathy's cut-out.
// Captions: 1–3 words, centre-steady; on a face they drop to the lower third. v1/ v2/ v3/ keep the earlier cuts.
// Sources (RECEIPTS.md, user-approved 2026-10-22): R6 WGS 8Pm2xEViNIo 19:02 · R7 CFR esCSpbDPJik 16:24 · R8/R9 FT Film
// UfyxN46tCz8 11:05 / 1:30 · R10 ET Now 0pQRteta3fs · R11 Narendra Modi ogu1Thnp7qg · R12 Tata Electronics Eal4YrI3QqI
// · R13 Y Combinator LCEmiRjPEtQ 1:00 · R5 RoboTyper · V7 Artlist. SFX: vibe-code/sfx (AL_* = Artlist, CREDITS.md).
// Prep (from the engine folder):
//   node tools/ramp.mjs public/projects/vibe-01/receipts/R5_robotyper.mp4 public/projects/vibe-01/img/robo_ramp.mp4 --seg 0.3:3,1.8:0.5 --to 2.3
//   ffmpeg -ss 3.87 -i public/projects/vibe-01/receipts/R13_karpathy.mp4 -frames:v 1 public/projects/vibe-01/img/karpathy_freeze.png
//   …/python.exe -I tools/cutout.py public/projects/vibe-01/img/karpathy_freeze.png public/projects/vibe-01/img/karpathy_matte.png --frame-size
//   ffmpeg -ss 23.4 -i public/projects/vibe-01/receipts/R8_ft_blr.mp4 -frames:v 1 public/projects/vibe-01/img/ft_street_still.png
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
const at = (cut, peak) => +Math.max(0, cut + F - peak).toFixed(3); // SFX start so its peak lands one frame after `cut`
const rel = (shot, t) => +(t - w(shot)).toFixed(3); // seconds into the shot that starts at word `shot`
const BW = (grain = 0.2) => ({bw: true, grain});
const crash = (scale, x = 0, y = 0, over = 0.16) => ({scale: [1.0, scale], x: [0, x], y: [0, y], ease: 'snap', over});

// 0 India's 1 biggest 2 tech 3 export 4 is 5 writing 6 code. 7 And 8 AI 9 just 10 learned 11 to 12 write 13 code.
// 14 So 15 what 16 does 17 India 18 sell 19 next? 20 There's 21 one 22 thing 23 AI 24 can't 25 vibe-code. 26 And 27 India
// 28 could 29 own 30 it.
S(0, 'footage', {media: A('receipts/R8_ft_blr.mp4', {trim: 23.0}), transition: 'zoom-blur', camera: {scale: [1.12, 1.0], ease: 'snap', over: 0.2},
  tags: [{style: 'pin', text: 'Bengaluru', x: 0.6, y: 0.2, at: 0.06, size: 34}], logic: 'RECEIPT: Bengaluru street (FT Film)'}, 'ironyOpen');
S(w(1), 'footage', {media: A('receipts/R8_ft_blr.mp4', {trim: 38.6}),
  camera: {steps: [{at: 0, scale: 1.0}, {at: rel(1, w(2)), scale: 1.25, x: -10, y: -8}, {at: rel(1, w(3)), scale: 1.6, x: -17, y: -8}], shake: [{at: rel(1, w(3)), amp: 14}]},
  annotations: [{type: 'ellipse', rect: [0.33, 0.3, 0.34, 0.42], at: rel(1, w(3)) + 0.04}], logic: "RECEIPT: FT's own exports chart, two step-ins onto Software (IT) services"}, 'number');
S(w(4), 'footage', {media: A('receipts/R8_ft_blr.mp4', {trim: 46.6}), transition: 'whip', camera: {scale: [1.0, 1.14], ease: 'out'}, logic: "RECEIPT: India's IT floor (FT Film)"}, 'literal');
S(w(6), 'footage', {media: A('receipts/R8_ft_blr.mp4', {trim: 84.0, rate: 2}), camera: crash(1.3, 0, 0, 0.12),
  overlays: [{media: A('img/code_wall.mp4'), x: 0.5, y: 0.5, w: 1, blend: 'screen', anim: 'none'}], logic: 'LITERAL: hands writing code, code glowing over them'}, 'literal');
S(w(7), 'footage', {media: A('receipts/R6_jensen.mp4', {trim: 1.2}), transition: 'zoom-blur', camera: {...crash(1.35, 1, 12), shake: [{at: 0.12, amp: 12}]},
  annotations: [{type: 'ellipse', rect: [0.34, 0.14, 0.32, 0.62], at: 0.14}], tags: [{style: 'name', text: 'Jensen Huang · Nvidia', x: 0.05, y: 0.1, at: 0.1, align: 'left', size: 38}],
  logic: 'RECEIPT: Jensen at WGS 2024 ("nobody has to program")'}, 'receipt');
S(w(9), 'footage', {media: A('receipts/R7_dario.mp4', {trim: 6.0}), transition: 'whip', camera: {scale: [1.25, 1.05], ease: 'snap', over: 0.2},
  tags: [{style: 'name', text: 'Dario Amodei · Anthropic', x: 0.05, y: 0.1, at: 0.06, align: 'left', size: 38},
    {style: 'quote', text: '“AI is writing 90% of the code”', x: 0.72, y: 0.6, at: 0.14, size: 44}], logic: 'RECEIPT: Dario at CFR, his own words'}, 'receipt');
S(w(13), 'footage', {media: A('img/robo_ramp.mp4', {trim: 0.4}), look: BW(0.25), camera: {scale: [1.15, 1.3], ease: 'out'}, logic: 'METAPHOR: the typewriter ramps into slow-mo on "code."'}, 'metaphor');
S(w(14), 'footage', {media: A('receipts/R10_tcs.mp4', {trim: 23.4}), transition: 'glitch', camera: {...crash(1.4, 1, 14.3, 0.12), shake: [{at: 0.12, amp: 16}]},
  annotations: [{type: 'box', rect: [0.38, 0.03, 0.2, 0.15], at: 0.14}], logic: 'RECEIPT: ET Now — TCS to lay off 12,000'}, 'receipt');
S(w(17), 'still', {media: A('img/ft_street_still.png'), transition: 'glitch', look: BW(0.3), camera: crash(1.25, 0, 0, 0.1), logic: 'CALLBACK: the opening street, frozen to B&W'}, 'question');
S(w(18), 'footage', {media: A('receipts/R9_ft_karur.mp4', {trim: 20.4}), look: BW(0.25), camera: {scale: [1.0, 1.25], x: [0, -6], y: [0, 6], ease: 'inOut'},
  annotations: [{type: 'ellipse', rect: [0.44, 0.1, 0.36, 0.42], at: 0.35, color: '#f4f3ef'}], logic: 'WORLD + RECEIPT: a worker wearing a camera to train robots (the slow dolly)'}, 'question');
S(w(20), 'footage', {media: A('artlist/V7.c.mp4', {trim: 8.0}), transition: 'flash', look: {blur: [16, 0]}, camera: {scale: [1.0, 1.08], shake: [{at: 0, amp: 20}]},
  logic: 'WORLD: chapter title on the lens, rack focus on the slam'}, 'chapterTitle');
S(w(23), 'footage', {media: A('receipts/R13_karpathy.mp4', {trim: 3.4}), transition: 'zoom-blur', camera: crash(1.4, 7.7, 14.3, 0.14), // he lands on the right third
  tags: [{style: 'name', text: 'Andrej Karpathy · coined “vibe coding”', x: 0.05, y: 0.1, at: 0.08, align: 'left', size: 36}], logic: 'RECEIPT: the man who coined "vibe coding"'}, 'receipt');
S(w(25), 'still', {media: A('img/karpathy_freeze.png', {matte: P + 'img/karpathy_matte.png'}), look: {grain: 0.3},
  camera: {scale: [1.4, 1.46], x: [7.7, 7.7], y: [14.3, 14.3], shake: [{at: 0, amp: 18}]}, logic: 'FREEZE: "vibe-code." behind him'}, 'metaphor');
S(w(26), 'footage', {media: A('receipts/R11_modi_chip.mp4', {trim: 1.4}), transition: 'glitch', // no exit warp: it would split the freeze from its cut-out camera: {...crash(2.0, 6, 5, 0.16), shake: [{at: rel(26, w(27)), amp: 22}]},
  annotations: [{type: 'ellipse', rect: [0.42, 0.33, 0.3, 0.56], at: 0.16}],
  tags: [{style: 'name', text: 'Vikram 3201 · ISRO', x: 0.05, y: 0.1, at: 0.1, align: 'left', size: 38},
    {style: 'stamp', text: 'Made in India', x: 0.34, y: 0.62, at: rel(26, w(27)), size: 66, rot: -9}], logic: 'RECEIPT: Modi receives the Vikram 3201; the stamp slams on "India"'}, 'payoff');
S(w(28), 'footage', {media: A('receipts/R12_tata_fab.mp4', {trim: 72.0}), transition: 'whip', camera: {scale: [1.3, 1.5], ease: 'out', shake: [{at: rel(28, w(29)), amp: 12}]},
  logic: "RECEIPT: Tata Electronics' cleanroom, pushing in (burned-in subtitles cropped)"}, 'payoff');

// Captions: 1–3 words, centre-steady, S by default, one big word per beat; LOW where a face or the chart sits centre.
const C = {mode: 'center', y: 0.5};
const LOW = {mode: 'center', y: 0.86};
ph(0, 0, C, {}, {scrim: 0.3});
ph(1, 2, LOW, {}, {scrim: 0.45});
ph(3, 3, LOW, {3: {size: 'L'}}, {scrim: 0.45});
ph(4, 6, C, {6: {size: 'L'}}, {scrim: 0.45});
ph(7, 8, LOW, {8: {size: 'L'}}, {scrim: 0.4});
ph(9, 11, LOW, {}, {scrim: 0.4});
ph(12, 13, C, {13: {size: 'L'}}, {scrim: 0.45});
ph(14, 16, C, {}, {scrim: 0.45});
ph(17, 17, C, {17: {size: 'M'}}, {scrim: 0.35});
ph(18, 19, {mode: 'center', y: 0.8}, {19: {size: 'L', font: 'serif'}}, {scrim: 0.35}); // the question, in the silence
ph(20, 22, C, {21: {size: 'XL', font: 'serif'}, 22: {size: 'XL', font: 'serif'}}, {scrim: 0.25}); // title
ph(23, 24, LOW, {}, {scrim: 0.35});
ph(25, 25, {mode: 'free', x: 0.4, y: 0.45, align: 'center'}, {25: {size: 'XL', fill: 'rgb-split'}}, {behind: true, until: w(26)}); // left of him, its end tucked behind his shoulder
ph(26, 27, LOW, {27: {size: 'M'}}, {scrim: 0.35});
ph(28, 30, LOW, {29: {size: 'L', color: 'yellow'}}, {scrim: 0.6}); // the cleanroom is near-white

const duration = 8.8;
const {shots, phrases} = K.finish(duration);
clampZoom(shots, 2.1, 6); // crash zooms are the point here; the 1.15× cap is for the slow documentary pushes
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

// SFX (measured peaks, each one frame after its moment): a metal hit on each crash zoom, whooshes on the zoom-blur and
// whip seams, keys under the code, the typewriter's bell, a glitch boom into the TCS chyron, the tape stop winding
// India's trade down, riser → shutter + impact + sub on the title, a glitch on the freeze, the stamp's thud on
// "India", the shutter on "own".
const X = (f) => KIT + 'sfx/' + f;
const sfx = [
  {src: X('AL_metalhit.wav'), at: at(w(3), 0.139), db: -15},
  {src: X('AL_zip.wav'), at: at(w(4), 0.748), db: -18},
  {src: X('AS_typing.wav'), at: w(4), dur: +(w(7) - w(4)).toFixed(3), db: -19},
  {src: X('AL_zoomwhoosh.wav'), at: at(w(7), 0.364), db: -14},
  {src: X('AL_metalhit.wav'), at: at(w(7) + 0.12, 0.139), db: -16},
  {src: X('AL_zip.wav'), at: at(w(9), 0.748), db: -19},
  {src: X('AS_shutter.wav'), at: at(w(9) + 0.14, 0.11), db: -17},
  {src: X('AS_typewriter.wav'), at: w(13), trim: 3.0, dur: +(w(14) - w(13) - 0.05).toFixed(3), db: -17},
  {src: X('AS_bell.wav'), at: at(w(14) - 0.08, 0.64), db: -19},
  {src: X('AL_glitchboom.wav'), at: at(w(14), 0.188), dur: 0.9, db: -15},
  {src: X('AS_tapestop.wav'), at: w(14), trim: 2.4, dur: +(w(18) + 0.3 - w(14)).toFixed(3), db: -17},
  {src: X('AS_glitch.wav'), at: at(w(17), 0.06), db: -16},
  {src: X('riser_1.wav'), at: at(slam, 1.84), db: -16},
  {src: X('AS_shutter.wav'), at: at(slam, 0.11), db: -9},
  {src: X('impact_1.wav'), at: at(slam, 0.01), db: -12},
  {src: X('subdrop_1.wav'), at: at(slam, 0.01), db: -14},
  {src: X('AL_zoomwhoosh.wav'), at: at(w(23), 0.364), db: -16},
  {src: X('AS_glitch.wav'), at: at(w(25), 0.06), db: -13},
  {src: X('AL_zip.wav'), at: at(w(26), 0.748), db: -16},
  {src: X('AL_metalhit.wav'), at: at(w(26) + 0.16, 0.139), db: -17},
  {src: X('AL_stamp.wav'), at: at(w(27) + 0.12, 0.135), db: -8}, //   the stamp lands 3 frames into its slam
  {src: X('AL_zip.wav'), at: at(w(28), 0.748), db: -19},
  {src: X('AS_shutter.wav'), at: at(w(29), 0.11), db: -13},
];

const sb = {title: 'The One Thing AI Can’t Vibe-Code — 01 hook', fps: 25, width: 1920, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots,
  music, sfx, inserts: [], style: 'metromedia', finish: {grain: 0.14, grainPages: 0.08, vignette: 0.36, saturation: 0.85, lift: 22}};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`${shots.length} shots, ${phrases.length} phrases, ${duration} s · music trim ${trim}, intro ${introDb} dB, slam ${fullDb} dB`);
console.log(shots.map((s) => `${s.start.toFixed(2)}–${s.end.toFixed(2)} ${s.kind}`).join(' | '));
lint(sb);
