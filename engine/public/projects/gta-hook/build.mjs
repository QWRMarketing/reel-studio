// 7-second hook: "GTA VI reacts to you. ChatGPT doesn't. That gap is AI's biggest fight." — Metromedia text system,
// slow and visual: seven strong shots (0.7–2 s each) instead of flashes, 1–3 word phrases held until the next one.
// Type logic: Helvetica Bold (Metromedia pack) word by word; size carries meaning — the subject (GTA VI) and the
// charged words (reacts, doesn't.) go L, function words stay S and tuck under; "That | gap" flanks the split's divider
// so the words sit on either side of the gap they name; "fight." is the one giant word and slams.
// Breathers come from the voice (`--hold 5:0.3,7:0.8`): a beat after "you.", and the music drop — dead silence on the
// frozen ChatGPT screen — after "doesn't.". Glass bursts across the split on "gap" (screen-blended overlay).
// Receipts R* = user-approved GTA VI trailer windows (gta-world-model/RECEIPTS.md). A22, C1–C6 = Artlist stock;
// AS_* = Artlist SFX. C1 is a green-screen phone: make_ui.py draws the ChatGPT home screen and tools/screen_replace.py
// composites it in (artlist/C1ui.mp4). Trims: trims.json.
// Voice: node tools/voice-from-file.mjs gta-hook public/projects/gta-hook/voice_raw.mp3 --wps 2.6 --hold 5:0.3,7:0.8
// Run:   node public/projects/gta-hook/build.mjs
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {templateKit} from '../../../tools/templates.mjs';
import {autoDips, bedDb, clampZoom, lint, loudness} from '../../../tools/plan-kit.mjs';

const dir = new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const P = 'projects/gta-hook/';
const words = JSON.parse(fs.readFileSync(dir + 'words.json', 'utf8'));
const TRIM = JSON.parse(fs.readFileSync(dir + 'trims.json', 'utf8'));
const K = templateKit({words, dir, P});
const {S, A, ph, w} = K;
const F = 1 / 25;
const phone = (extra = {}) => A('artlist/C1ui.mp4', {trim: TRIM.C1, ...extra}); // ChatGPT on the phone

// "doesn't." freezes the phone on the frame that was on screen.
const freezeAt = TRIM.C1 + (w(6) - w(5));
execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', freezeAt.toFixed(3), '-i', dir + 'artlist/C1ui.mp4', '-frames:v', '1', dir + 'img/C1_freeze.png']);

// 0 GTA · 1 VI · 2 reacts · 3 to · 4 you. · 5 ChatGPT · 6 doesn't. · 7 That · 8 gap · 9 is · 10 AI's · 11 biggest · 12 fight.
S(0, 'footage', {media: A('R17', {trim: 1.4}), camera: {scale: [1.0, 1.08]}}, 'ironyOpen'); //       "GTA VI": grenade blast
S(w(2), 'footage', {media: A('R2', {trim: 0.9}), camera: {scale: [1.02, 1.1]}}, 'ironyOpen'); //       "reacts to you.": the city burns back
S(w(5), 'footage', {media: phone()}, 'turn'); //                                                        "ChatGPT": music drops
S(w(6), 'still', {media: A('img/C1_freeze.png'), look: {bw: true}, camera: {scale: [1.0, 1.12]}}, 'turn'); // "doesn't." + the silence
const split = S(w(7), 'split', {layout: '1x2', panes: [A('R14', {trim: 0.5}), phone({focus: [42, 50]})]}, 'contrastPair'); // "That gap is"
const glassAt = +(w(8) - w(7)).toFixed(3); // glass bursts across both halves on "gap"
split.overlays = [{media: A('C5', {trim: TRIM.C5 - glassAt}), x: 0.5, y: 0.5, w: 1, at: glassAt, anim: 'none', blend: 'screen'}];
S(w(10), 'footage', {media: A('A22', {trim: 3.0}), camera: {scale: [1.0, 1.08]}}, 'montage'); //       "AI's biggest": the machines
S(w(12), 'footage', {media: A('C4', {trim: TRIM.C4}), transition: 'flash', camera: {scale: [1.0, 1.06]}}, 'punchWord'); // "fight."

ph(0, 1, {mode: 'center', y: 0.5}, {0: {size: 'L'}, 1: {size: 'L'}}, {scrim: 0.35});
ph(2, 4, {mode: 'center', y: 0.5}, {2: {size: 'L'}, 4: {size: 'M'}}, {scrim: 0.35});
// Beside the phone, never on its screen (the phone sits at x ≈ 0.28–0.55): flank the object, don't cover it.
ph(5, 6, {mode: 'free', x: 0.75, y: 0.5, align: 'center'}, {6: {size: 'L'}}, {scrim: 0.3});
ph(7, 8, {mode: 'flank', y: 0.5, split: 1, gap: 0.05}, {7: {size: 'M'}, 8: {size: 'L'}}, {scrim: 0.35});
ph(9, 11, {mode: 'center', y: 0.5}, {10: {size: 'M'}, 11: {size: 'L'}}, {scrim: 0.35});
ph(12, 12, {mode: 'center', y: 0.5}, {12: {size: 'XXL', slam: true}}, {scrim: 0.3});

const duration = 7.0;
const {shots, phrases} = K.finish(duration);
clampZoom(shots);
autoDips(shots);

// Music: "Pulse" — full beat enters at 70.365 s, offset to land on "fight."; dropped to silence from "ChatGPT" through
// the breather (the room goes as dead as the screen), back at intro level on "That", full on the punch.
const MUSIC_ENTRY = 70.365;
const slam = w(12);
const trim = +(MUSIC_ENTRY - slam).toFixed(3);
const vL = loudness(dir + 'voice.mp3');
const introDb = bedDb({voiceLufs: vL, musicLufs: loudness(dir + 'artlist/AM.wav', trim, slam), under: 17, duckDb: -5});
const fullDb = bedDb({voiceLufs: vL, musicLufs: loudness(dir + 'artlist/AM.wav', MUSIC_ENTRY, duration - slam), under: 9, duckDb: -5});
const music = {src: P + 'artlist/AM.wav', db: introDb, trim, drops: [{from: w(5), to: w(7)}], voiceDuck: {db: -5, attack: 0.04, release: 0.35},
  ducks: [{from: slam, to: duration, db: +(fullDb - introDb).toFixed(1)}], fadeOut: {from: duration - 0.5, to: duration}};

// SFX, peaks one frame after their moment (measured): impact on the blast, a tape stop winding down onto the ChatGPT
// cut, glass on "gap", a long riser born in the silence and peaking on the punch, punch + impact + sub-drop on "fight.".
const at = (cut, peak) => +Math.max(0, cut + F - peak).toFixed(3);
const sfx = [
  {src: P + 'sfx/impact_2.wav', at: at(0.12, 0.02), db: -13},
  {src: P + 'sfx/AS_tapestop.wav', at: at(w(5), 1.25), db: -15},
  {src: P + 'sfx/AS_glass.wav', at: at(w(8), 0.41), db: -11},
  {src: P + 'sfx/riser_3.wav', at: at(slam, 2.43), db: -14}, // starts near-silent inside the breather: tension, not dead air
  {src: P + 'sfx/AS_punch.wav', at: at(slam, 0.02), db: -7},
  {src: P + 'sfx/impact_1.wav', at: at(slam, 0.01), db: -12},
  {src: P + 'sfx/subdrop_1.wav', at: at(slam, 0.01), db: -12},
];

const sb = {title: 'GTA VI reacts to you (hook)', fps: 25, width: 1920, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots, music, sfx,
  inserts: [], style: 'metromedia', finish: {grain: 0.1, vignette: 0.38, saturation: 0.62, lift: 22}};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`${shots.length} shots, ${phrases.length} phrases, ${duration} s · music trim ${trim}, intro ${introDb} dB, slam ${fullDb} dB`);
console.log(shots.map((s) => `${s.start.toFixed(2)}–${s.end.toFixed(2)} ${s.kind}`).join(' | '));
lint(sb);
