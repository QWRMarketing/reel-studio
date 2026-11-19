// flam — "Shourya Agarwal / Flam vs the 3D map race", edo style pack in 9:16 (1080×1920, 30 fps).
// Beats come from tools/concept.mjs --style edo (BEATS.md); pictures are the receipts in receipts/ (RECEIPTS.md) and the
// user's Artlist picks in artlist/ (A1–A8). Word indices refer to words.json (scratch voice: Kokoro bm_george).
// node public/projects/flam/build.mjs → storyboard.json
import fs from 'node:fs';
import {edoKit} from '../../../tools/templates-edo.mjs';
import {autoDips, bedDb, clampZoom, lint, loudness, sfxTakes} from '../../../tools/plan-kit.mjs';

const dir = new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const P = 'projects/flam/';
const words = JSON.parse(fs.readFileSync(dir + 'words.json', 'utf8'));
const K = edoKit({words, dir, P, plan: {}, vertical: true, keys: 'names'});
const {E, beat: b, ph, S, on} = K;

// Media: receipts (R##), Artlist (A#). trim = seconds into the file; fx = object-position % (which part of a 16:9
// picture survives the 9:16 crop).
const R = (name, trim = 0, fx = 50, fy = 50) => ({src: `${P}receipts/${name}.mp4`, trim, focus: [fx, fy]});
const A = (id, trim = 0, fx = 50, fy = 50) => ({src: `${P}artlist/${id}.c.mp4`, trim, focus: [fx, fy]});
// Turbostart interview: punch in on the face, above its burned-in captions (they sit at ~70 % height).
const TS = (name, trim) => ({...R(name, trim), cam: {scale: [1.55, 1.6], y: [17, 17]}});
// 16:9 pages on black (Airboards demo, a news chyron): contain-fit and pull in, instead of a 9:16 crop of the middle.
const FIT = (name, trim, z = 1.45) => ({src: `${P}receipts/${name}.mp4`, trim, fit: 'contain', cam: {scale: [z, z * 1.03]}});

// ---- Hook: the race to map the world -------------------------------------------------------------------------
E.line(b(0, 13), {media: [R('R08_geospatial', 4), R('R06_niantic_a', 0.4), R('R02_pogo_ar', 2, 55), R('R06_niantic_a', 11.5), R('R07_niantic_b', 1), R('R06_niantic_a', 20), A('A2', 3)], at: [0, 2, 4, 6, 9, 11, 13]});
E.line(b(14, 24), {media: [R('R13_shourya_meetup', 18, 70), R('R13_shourya_meetup', 12, 60), A('A8', 4, 62), R('R07_niantic_b', 4), R('R06_niantic_a', 13)], at: [14, 16, 18, 21, 23]});
E.name(b(25, 27), {name: [26, 27], media: [TS('R10_shourya_a', 3.2)]});
E.line(b(28, 33), {media: [R('R12_flamcard_a', 0.2, 50), R('R14_flamcard_b', 6, 45), R('R14_flamcard_b', 14, 50)], at: [28, 30, 32]});

// ---- Pokémon GO, Niantic, 8th Wall -------------------------------------------------------------------------------
E.year(b(34, 44), {value: 2016, word: 35, media: [R('R01_pogo_map', 0.5, 60), R('R02_pogo_ar', 1, 55), A('A1', 2), R('R03_stampede_a', 1, 45), R('R04_stampede_b', 2, 50)]});
// Flash run: phones full of creatures, streets empty of them.
E.line(b(45, 49), {media: [R('R02_pogo_ar', 7, 60), R('R03_stampede_a', 3), R('R02_pogo_ar', 9, 60), R('R04_stampede_b', 6), A('A1', 9)], at: [45, 46, 47, 48, 49]});
E.line(b(50, 54), {media: [R('R06_niantic_a', 0.2), R('R06_niantic_a', 4.5, 55)], at: [50, 52]});
E.line(b(55, 57), {media: [R('R05_8thwall', 3)]});
E.line(b(58, 63), {media: [R('R05_8thwall', 13), R('R05_8thwall', 17), R('R05_8thwall', 21)], at: [58, 60, 62]});
E.stat(b(64, 70), {value: '$3.85', unit: 'billion', word: 69, media: [R('R02_pogo_ar', 4, 50), R('R03_stampede_a', 5, 50), R('R01_pogo_map', 3, 60)]});
E.line(b(71, 73), {media: [R('R06_niantic_a', 14.5)]});
E.receipt(b(74, 82), {
  card: {type: 'headline', outlet: 'Niantic Spatial · The next chapter for 8th Wall', title: 'February 28, 2026: End of platform access.',
    dek: 'Developers will no longer be able to create an account, log in, edit or create projects, or export projects or assets.', highlight: 'End of platform access.', read: 6},
  read: 6,
});

// ---- Google's half ---------------------------------------------------------------------------------------------
E.line(b(83, 85), {media: [R('R08_geospatial', 0.5)]});
E.line(b(86, 94), {media: [R('R08_geospatial', 5), R('R08_geospatial', 9), R('R08_geospatial', 12), R('R08_geospatial', 16)], at: [86, 88, 91, 93]});
E.line(b(95, 98), {media: [R('R09_relocalise', 1.5)]});
E.line(b(99, 104), {media: [R('R09_relocalise', 5.5), R('R07_niantic_b', 12, 50, 60)], at: [99, 102]});

// ---- Pivot + Flam's half -----------------------------------------------------------------------------------------
E.pivot(b(105, 110));
E.line(b(111, 118), {media: [R('R07_niantic_b', 13, 50, 60), R('R07_niantic_b', 15, 50, 60), A('A1', 5), A('A1', 12)], at: [111, 113, 115, 117]});
E.line(b(119, 123), {media: [A('A7', 0.5, 40)]});
E.line(b(124, 130), {media: [TS('R11_shourya_b', 6), R('R13_shourya_meetup', 24, 74)], at: [124, 127]});
E.line(b(131, 136), {media: [R('R15_airboards', 41.2), R('R15_airboards', 42.2), R('R15_airboards', 43.2), R('R15_airboards', 45.5)], at: [131, 132, 134, 135]});
E.stat(b(137, 139), {value: '300', from: '0', unit: 'milliseconds', word: 138, media: [R('R15_airboards', 38.2)]});
E.line(b(140, 145), {media: [FIT('R15_airboards', 47.2, 1.2), FIT('R15_airboards', 48.2, 1.45)], at: [140, 143], y: 0.76});
E.line(b(146, 152), {media: [R('R15_airboards', 49.2), R('R15_airboards', 50.3), A('A3', 2, 62), A('A4', 1), A('A4', 5)], at: [146, 147, 148, 150, 151]});
E.stat(b(153, 161), {value: '380', unit: 'million people', word: 157, media: [R('R16_flicks', 8, 50), A('A6', 1), R('R04_stampede_b', 4, 50), R('R03_stampede_a', 6, 50)]});
E.line(b(162, 167), {media: [A('A8', 3, 60), A('A8', 10, 55), A('A5', 2)], at: [162, 164, 166]});
E.line(b(168, 173), {media: [R('R17_google_director', 0.5)]});
E.stat(b(174, 177), {value: '$40', unit: 'million', word: 176, media: [R('R16_flicks', 0.5, 50), A('A2', 20)]});
E.line(b(178, 184), {media: [FIT('R18_srk_news', 3, 1.2)], y: 0.76});

// ---- Close: the map vs what stands on it (held to the end over the 3D figure in a real room) -------------------
E.line(b(185, 191), {media: [R('R06_niantic_a', 16), R('R07_niantic_b', 2), A('A2', 12), R('R06_niantic_a', 21)], at: [185, 187, 189, 190]});
E.line(b(192, 198), {media: [TS('R10_shourya_a', 7.5), A('A3', 8, 62)], at: [192, 195]});

const duration = +(words[words.length - 1].end + 3).toFixed(2);
const {shots, phrases} = K.finish(duration);
clampZoom(shots);
autoDips(shots); // the white receipt page → dark footage

// ---- Sound: Artlist bed (Out of Flux — ARTIFICIALFUTURE) + SFX ------------------------------------------------
const vL = loudness(dir + 'voice.mp3');
const mL = loudness(dir + 'music/artificialfuture.mp3', 12, 50);
const DUCK = -5;
const music = {src: P + 'music/artificialfuture.mp3', db: bedDb({voiceLufs: vL, musicLufs: mL, under: 14.5, duckDb: DUCK}) /* edo bed ≈ 5.6 dB under the voice (critic) */, trim: 0, fadeIn: 0.3,
  // The pivot: bed cut to silence under "Here's what both of them skipped.", slammed back on "A map".
  drops: [{from: on(105) - 0.05, to: on(111) - 0.03}],
  voiceDuck: {db: DUCK, attack: 0.04, release: 0.35}, fadeOut: {from: duration - 2, to: duration}};
const hit = sfxTakes([P + 'sfx/sub_impact.wav', P + 'sfx/dark_impact.wav']);
const whoosh = sfxTakes([P + 'sfx/whoosh_fast.wav', P + 'sfx/whoosh_zip.wav']);
const sfx = [
  {src: whoosh(), at: 0, db: -14},
  {src: P + 'sfx/click.wav', at: on(26) - 0.02, db: -12}, // name lands
  {src: hit(), at: on(35) - 0.05, db: -12}, // 2016
  {src: hit(), at: on(69) - 0.05, db: -11}, // $3.85 billion
  {src: P + 'sfx/digital_lock.wav', at: on(77) - 0.05, db: -10}, // "locked"
  {src: P + 'sfx/dark_impact.wav', at: on(111) - 0.08, db: -9}, // slam back after the pivot
  {src: whoosh(), at: on(131) - 0.25, db: -15}, // link opens
  {src: hit(), at: on(138) - 0.05, db: -13}, // 300 ms
  {src: P + 'sfx/click.wav', at: on(140) + 0.05, db: -12}, // scan a code
  {src: hit(), at: on(157) - 0.05, db: -11}, // 380 million
  {src: hit(), at: on(176) - 0.05, db: -11}, // $40 million
];

const sb = {title: 'flam', fps: 30, width: 1080, height: 1920, duration, voice: P + 'voice.mp3', words, phrases, shots, inserts: [], music, sfx, style: 'edo'};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`${shots.length} shots, ${phrases.length} phrases, ${duration} s · voice ${vL} LUFS, music ${mL} LUFS → bed ${music.db} dB`);
lint(sb);
