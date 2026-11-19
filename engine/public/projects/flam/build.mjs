// flam v3 — "Shourya Agarwal / Flam vs the 3D map race", Metromedia type in 9:16 (1080×1920, 30 fps).
// Helvetica Bold kinetic captions in front; Artlist metaphor stock (B1–B9, A4–A6) graded with the Artlist "Inferno"
// LUT (artlist/*.g.mp4) and receipts (receipts/R##) behind; logo and founder motion graphics (kind 'mograph') on every
// Google / Pokémon GO / Flam / Shourya mention. Word indices refer to words.json (Artlist voice "Gloom").
// The edo version of this build is v1/build_edo.mjs.   node public/projects/flam/build.mjs → storyboard.json
import fs from 'node:fs';
import {templateKit} from '../../../tools/templates.mjs';
import {bedDb, clampZoom, lint, loudness, sfxTakes} from '../../../tools/plan-kit.mjs';

const dir = new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const P = 'projects/flam/';
const FPS = 30;
const words = JSON.parse(fs.readFileSync(dir + 'words.json', 'utf8'));
const K = templateKit({words, dir, P, fps: FPS});
const {S, ph, w, on} = K;

// ---- Media -------------------------------------------------------------------------------------------------------
const G = (id, trim = 0) => ({src: `${P}artlist/${id}.g.mp4`, trim}); // Artlist clip, LUT-graded
const R = (name, trim = 0) => ({src: `${P}receipts/${name}.mp4`, trim});
const LOGO = {google: P + 'kit/logos/google_wordmark.svg', pogo: P + 'kit/logos/pokemon_go.svg', flam: P + 'kit/logos/flam_wordmark.svg'};
const CUT = P + 'img/shourya_cut.png';
// Cameras: a slow push, a pan across a 16:9 picture (the 9:16 window slides instead of a centre crop), a step-zoom.
const push = (a = 1, b = 1.08) => ({scale: [a, b]});
const pan = (a, b, z = 1.03) => ({pan: [a, b], scale: [1, z], ease: 'inOut'});
const step = (...ats) => ({steps: [{at: 0, scale: 1}, ...ats.map((at, k) => ({at, scale: 1 + 0.12 * (k + 1)}))]});

// ---- Shot helpers (i = word index the cut lands on; picture leads the word by 1–3 frames) -------------------------
const F = (i, media, camera = push(), extra = {}) => S(w(i), 'footage', {media, camera, ...extra});
/** Motion graphic; layer `at` given as a word index (`atW`) is converted to seconds after the shot starts. */
const MO = (i, {layers, ...rest}) => {
  const t0 = w(i);
  const rel = (l) => {
    const {atW, untilW, ...x} = l;
    return {...x, ...(atW !== undefined ? {at: +Math.max(0, on(atW) - t0 - 0.03).toFixed(3)} : {}), ...(untilW !== undefined ? {until: +(on(untilW) - t0).toFixed(3)} : {})};
  };
  return S(t0, 'mograph', {layers: layers.map(rel), ...rest});
};
const rel = (i, wi) => +(on(wi) - w(i)).toFixed(3); // seconds from shot (cut at word i) to word wi

// ---- Caption helpers: Metromedia Heros Bold, M floor, keywords L/XL, centred and wrapped to the 9:16 width --------
const C = (from, to, y = 0.5, style = {}, extra = {}) => ph(from, to, {mode: 'center', y, wrap: 0.84}, style, {base: {size: 'M'}, ...extra});
const L = {size: 'L'};
const XL = {size: 'XL'};
const red = (s = L) => ({...s, color: 'red'});
const green = (s = L) => ({...s, color: 'green'});
const slam = (s = XL) => ({...s, slam: true});
const stat = (from, to, spec, y = 0.5) => ph(from, to, undefined, {}, {stat: {slam: true, count: 0.45, size: 210, ...spec, at: [{x: 0.5, y}]}});

// Logo layer presets: slam with a ghost stack stepping out from it (the kinetic echo). Copies step by the logo's own
// height (+12 %) so the stack reads as a repeat poster, not a smear; dir = 1 down, -1 up, 0 both ways.
const ASPECT = {[LOGO.google]: 92 / 272, [LOGO.pogo]: 60 / 100, [LOGO.flam]: 112.283 / 272};
const logoH = (src, lw) => (lw * 1080 * ASPECT[src]) / 1920;
const logoSlam = (src, {x = 0.5, y = 0.45, w: lw = 0.66, atW, at, n = 2, dir = 0, tint = 'white', ...more} = {}) => ({
  type: 'img', src, x, y, w: lw, atW, at, enter: 'slam', push: [1, 1.06],
  ...(n ? {echo: {n, dy: +(logoH(src, lw) * 1.12 * (dir || 1)).toFixed(4), both: !dir, tint, opacity: 0.3, stagger: 2}} : {}), ...more,
});
const DIM = (b = 0.6) => ({look: {bright: b}}); // white plates (maps, 3D cities, app UI) darkened so white type reads
const founder = ({atW, at = 0, y = 1.0, w: cw = 1.06, ...more} = {}) => ({type: 'img', src: CUT, x: 0.5, y, w: cw, anchor: 'bottom', atW, at, enter: 'rise', outline: 'sticker', push: [1, 1.04], ...more});

// =====================================================================================================================
// HOOK: "Google and Pokémon GO's makers are racing to map the entire world in 3D."  The two logos ARE words 0–3.
MO(0, {
  bg: G('B1', 2), bgLook: {bright: 0.75}, bgCamera: push(1.0, 1.1),
  layers: [logoSlam(LOGO.google, {y: 0.38, w: 0.62, at: 0, dir: -1}), logoSlam(LOGO.pogo, {y: 0.63, w: 0.42, atW: 2, dir: 1})],
  camera: {shake: [{at: rel(0, 2), amp: 14}]},
});
F(4, R('R06_niantic_a', 10.5), pan(30, 55)); // the makers' city, seen from above
F(6, G('B5', 0), push(1.02, 1.14), {transition: 'whip'}); // racing
F(8, R('R06_niantic_a', 14.5), pan(35, 60), DIM(0.62)); // map
F(10, G('B1', 6), step(rel(10, 11))); // the entire world
F(13, R('R06_niantic_a', 20.5), pan(40, 60, 1.08), {transition: 'flash', ...DIM(0.5)}); // in 3D
C(4, 6, 0.5, {6: red()});
C(7, 8, 0.5, {8: L});
C(9, 11, 0.5, {11: XL});
C(12, 13, 0.5, {13: slam({size: 'XXL'})});

// "A founder from Bengaluru bet they are building the wrong half."
MO(14, {
  bg: G('B9', 2), bgLook: {bright: 1.1}, bgCamera: push(1.06, 1.0),
  // Unnamed founder = a silhouette with a white rim (the colour comes in on "Meet").
  layers: [{type: 'ring', x: 0.5, y: 0.66, w: 0.92, color: 'hot', thick: 0.02, atW: 17, enter: 'scale'}, founder({tint: 'black', outline: 'sticker'})],
});
F(18, R('R07_niantic_b', 10.6), pan(35, 60)); // the 3D city they are building
MO(23, {
  bg: G('B1', 9), bgCamera: push(1.0, 1.06),
  // "the wrong half": half the world blacked out, a red seam down the middle.
  layers: [
    {type: 'bar', x: 0.25, y: 0.5, w: 0.5, h: 1, color: 'black', atW: 24, enter: 'wipe', opacity: 0.92},
    {type: 'bar', x: 0.5, y: 0.5, w: 0.012, h: 1, color: 'hot', atW: 24, enter: 'drop'},
  ],
});
C(14, 15, 0.2, {15: L});
C(16, 17, 0.2, {17: L});
C(18, 21, 0.5, {21: L});
C(22, 24, 0.76, {23: red(XL), 24: XL});

// "Meet Shourya Agarwal."  Founder reveal: hot disc, the name stacked behind him, the cut-out rises in colour.
MO(25, {
  bg: G('B9', 5), bgLook: {bright: 0.5, halftone: true},
  layers: [
    {type: 'disc', x: 0.5, y: 0.7, w: 0.9, color: 'hot', at: 0, enter: 'scale'},
    {type: 'text', text: 'SHOURYA', x: 0.5, y: 0.25, w: 0.205, atW: 26, enter: 'slam', echo: {n: 2, dy: -0.07, stagger: 2, opacity: 0.6}},
    {type: 'text', text: 'AGARWAL', x: 0.5, y: 0.365, w: 0.205, atW: 27, enter: 'slam', color: 'hot'},
    founder({at: 0}),
  ],
  camera: {shake: [{at: rel(25, 26), amp: 10}, {at: rel(25, 27), amp: 10}]},
});
C(25, 25, 0.04);

// "His first startup made picture postcards."
F(28, R('R12_flamcard_a', 0.2), pan(30, 55), DIM(0.62));
F(31, R('R14_flamcard_b', 6), {...pan(42, 55), steps: [{at: 0, scale: 1}, {at: rel(31, 33), scale: 1.14}]});
C(28, 30, 0.3, {30: L});
C(31, 33, 0.5, {33: L});

// "In 2016, Pokémon GO had millions chasing creatures down real streets.  None of them were there."
F(34, R('R01_pogo_map', 0.5), pan(50, 68), {transition: 'whip'});
MO(36, {
  bg: R('R02_pogo_ar', 1), bgCamera: pan(48, 62, 1.06), bgLook: {bright: 0.5},
  layers: [logoSlam(LOGO.pogo, {y: 0.46, w: 0.74, at: 0, n: 1})],
  camera: {shake: [{at: 0.03, amp: 12}]},
});
F(39, G('B2', 14), step(0.3)); // millions of phones up
F(40, R('R03_stampede_a', 1), pan(38, 55));
F(41, R('R02_pogo_ar', 7), pan(55, 62));
F(42, R('R04_stampede_b', 2), pan(45, 62));
F(45, G('B8', 4), push(1.12, 1.0)); // the empty street
C(34, 35, 0.5, {35: slam()}, {until: w(36)});
C(38, 39, 0.5, {39: green(XL)});
C(40, 41, 0.5, {41: L});
C(42, 44, 0.5, {44: L});
C(45, 49, 0.5, {45: red(XL)});

// "Niantic tried to own that. Bought 8th Wall. AR in the browser. No app."
F(50, R('R06_niantic_a', 0.2), pan(45, 55));
F(53, R('R06_niantic_a', 4.5), pan(50, 60));
F(55, R('R05_8thwall', 3), push());
F(58, R('R20_dragon8w', 4), push(1.0, 1.1));
F(61, R('R05_8thwall', 13), push());
F(62, R('R19_duckhunt', 5), push(1.04, 1.12), {transition: 'glitch'});
C(50, 54, 0.74, {50: L, 53: L});
C(55, 57, 0.7, {56: L, 57: L});
C(58, 61, 0.5, {58: XL});
C(62, 63, 0.5, {62: red(slam()), 63: XL});

// "Then sold Pokémon GO for $3.85 billion. Kept the map."  The logo over the cash, the number slams under it.
F(64, R('R02_pogo_ar', 4), pan(50, 58));
MO(66, {
  transition: 'flash',
  bg: G('B7', 6), bgLook: {bright: 1.15}, bgCamera: push(1.0, 1.1),
  layers: [logoSlam(LOGO.pogo, {y: 0.27, w: 0.5, at: 0, n: 1, dir: -1})],
});
F(70, G('B7', 14), step(0.5));
S(+(on(69) + 0.45).toFixed(3), 'footage', {media: G('B7', 2), camera: push(1.14, 1.2)}); // flash run under the count
F(71, R('R06_niantic_a', 13), pan(35, 65), DIM(0.55));
C(64, 65, 0.5, {65: red()});
stat(69, 70, {value: '$3.85', from: '$0.00', unit: 'billion', color: 'green'}, 0.56);
C(71, 73, 0.5, {73: XL});

// "This February, it locked 8th Wall's logins for good."  The receipt: Niantic's own shutdown notice.
// Set as a page (the notice's own words, big enough to read on a phone); the highlighter wipes on "locked".
MO(74, {
  color: '#efede8', transition: 'push-through', rect: {x: 0.5, y: 0.5, w: 0.3},
  layers: [
    {type: 'text', text: 'NIANTIC SPATIAL  ·  8TH WALL', x: 0.5, y: 0.3, w: 0.036, color: '#8a8a86', at: 0, enter: 'fade'},
    {type: 'text', text: 'February 28, 2026', x: 0.5, y: 0.36, w: 0.07, color: 'black', atW: 75, enter: 'wipe', push: [1, 1.04]},
    {type: 'bar', x: 0.5, y: 0.505, w: 0.84, h: 0.2, color: '#f7e55a', atW: 77, enter: 'wipe', push: [1, 1.04]},
    {type: 'text', text: 'End of\nplatform\naccess.', x: 0.5, y: 0.51, w: 0.15, color: 'black', at: 0.1, enter: 'pop', push: [1, 1.06]},
    {type: 'text', text: 'No new accounts. No log-ins.\nNo exporting projects.', x: 0.5, y: 0.655, w: 0.045, color: '#555555', atW: 80, enter: 'fade'},
  ],
  camera: {steps: [{at: 0, scale: 1}, {at: rel(74, 77), scale: 1.08}], shake: [{at: rel(74, 77), amp: 10}]},
});
C(74, 75, 0.14, {}, {color: 'charcoal'});
C(76, 82, 0.79, {77: red(slam())}, {color: 'charcoal', until: w(83)});

// "Google went further. Point a phone at any street it has photographed. It knows the building. And which way you are facing."
MO(83, {
  transition: 'dip',
  bg: G('B5', 0.3), bgLook: {bright: 0.6}, bgCamera: push(1.0, 1.12),
  layers: [logoSlam(LOGO.google, {y: 0.42, w: 0.72, at: 0})],
  camera: {shake: [{at: 0.03, amp: 12}]},
});
F(86, R('R08_geospatial', 11.0), push(), DIM(0.78)); // a phone camera on a real street
F(91, R('R08_geospatial', 12.6), push(1.06, 1.14), DIM(0.7));
F(94, R('R09_relocalise', 1.5), pan(40, 60), {transition: 'flash', ...DIM(0.7)}); // rebuilt from photographs
F(95, R('R08_geospatial', 11.4), step(rel(95, 98))); // the building, recognised
F(99, G('B3', 3), step(rel(99, 104)));
C(84, 85, 0.64, {85: L});
C(86, 88, 0.5, {88: L});
C(89, 94, 0.5, {91: L, 94: L});
C(95, 98, 0.5, {98: L});
C(99, 104, 0.5, {104: XL});

// "Here's what both of them skipped."  Both logos side by side, a red strike through them; the music cuts out.
MO(105, {
  color: '#08080a',
  layers: [
    {type: 'img', src: LOGO.google, x: 0.5, y: 0.41, w: 0.56, at: 0, enter: 'pop', push: [1, 1.08], moves: [{at: rel(105, 110), opacity: 0.35}]},
    {type: 'img', src: LOGO.pogo, x: 0.5, y: 0.56, w: 0.36, atW: 107, enter: 'pop', push: [1, 1.08], moves: [{at: rel(105, 110), opacity: 0.35}]},
    {type: 'bar', x: 0.5, y: 0.485, w: 1.15, h: 0.022, color: 'hot', rot: -12, atW: 110, enter: 'wipe'},
  ],
});
C(105, 109, 0.16);
C(110, 110, 0.76, {110: red(slam())});

// "A map tells the phone where it is. It cannot put anything there."
F(111, R('R07_niantic_b', 12), pan(40, 60), {transition: 'flash'});
F(113, G('B5', 1.0), push(1.0, 1.1)); // the phone, pointed
F(116, R('R09_relocalise', 5.5), pan(45, 62));
F(119, G('B8', 20), step(rel(119, 122)));
C(111, 112, 0.5, {112: XL});
C(113, 115, 0.5, {115: L});
C(116, 118, 0.5);
C(119, 120, 0.5, {120: red(XL)});
C(121, 123, 0.5, {122: L});

// "Shourya spent three years on that problem."  The founder over the pocket watch, a red ring of time around him.
MO(124, {
  bg: G('B4', 6.2), bgCamera: push(1.0, 1.12),
  layers: [{type: 'ring', x: 0.5, y: 0.7, w: 0.96, color: 'hot', thick: 0.018, atW: 126, enter: 'scale'}, founder({at: 0})],
});
C(124, 125, 0.13);
C(126, 127, 0.24, {126: green(XL), 127: green(XL)});
C(128, 130, 0.13);

// "3D that opens from a link. Under 300 milliseconds."
F(131, R('R15_airboards', 41.2), pan(35, 60), {transition: 'zoom-blur'});
F(133, R('R15_airboards', 42.2), pan(45, 55));
F(136, R('R15_airboards', 43.2), pan(40, 60));
MO(137, {
  bg: R('R15_airboards', 38.2), bgCamera: pan(45, 55, 1.06), bgLook: {bright: 0.4},
  layers: [{type: 'ring', x: 0.5, y: 0.5, w: 0.74, color: 'hot', thick: 0.025, atW: 138, enter: 'scale'}],
});
C(131, 136, 0.27, {131: XL, 136: L});
C(137, 137, 0.29, {137: L});
stat(138, 139, {value: '300', from: '0', unit: 'milliseconds'}, 0.5);

// "Scan a code on a billboard. The product lands in front of you."
F(140, R('R15_airboards', 47.2), pan(40, 60));
F(145, R('R15_airboards', 48.2), pan(45, 58));
F(146, G('A4', 1), push(1.0, 1.1));
F(149, G('A6', 2), step(rel(149, 152)));
C(140, 145, 0.5, {142: L, 145: L});
C(146, 148, 0.5, {148: XL});
C(149, 152, 0.5, {150: L});

// "Flam's campaigns have reached three hundred eighty million people."  Brand slam on red, then the crowd + number.
MO(153, {
  color: 'hot',
  layers: [logoSlam(LOGO.flam, {y: 0.4, w: 0.7, at: 0, n: 1, tint: 'black'})],
  camera: {shake: [{at: 0.03, amp: 14}]},
});
F(157, G('B2', 17), push(1.0, 1.06));
F(158, G('B2', 5), push(1.1, 1.16)); // flash run: hundred · eighty
F(159, G('B2', 9), push(1.04, 1.1));
F(160, G('B2', 20), push(1.06, 1.12));
C(154, 156, 0.77, {154: L});
stat(157, 161, {value: '380', from: '0', unit: 'million people', color: 'green'}, 0.5);

// "Officially, Flam was still in stealth."  The logo flickers out over the hooded figure.
MO(162, {
  bg: G('B6', 2.5), bgCamera: push(1.0, 1.1),
  layers: [{type: 'img', src: LOGO.flam, x: 0.5, y: 0.2, w: 0.46, atW: 163, enter: 'fade', flicker: [rel(162, 167) - 0.15, rel(162, 167) + 0.4], until: rel(162, 167) + 0.4}],
});
C(162, 162, 0.74, {162: L});
C(164, 167, 0.74, {167: XL});

// "One of its customers was Google."
F(168, R('R17_google_director', 0.5), push(1.0, 1.06));
MO(173, {
  bg: R('R17_google_director', 1.9), bgLook: {bright: 0.35, blur: 6},
  layers: [logoSlam(LOGO.google, {y: 0.47, w: 0.76, at: 0, n: 1})],
  camera: {shake: [{at: 0.03, amp: 14}]},
});
C(168, 172, 0.74, {171: L}, {until: w(173)});

// "This September, $40 million. Shah Rukh Khan's family office came in."
F(174, G('B7', 9), step(rel(174, 176)));
S(+(on(176) + 0.4).toFixed(3), 'footage', {media: G('B7', 4), camera: push(1.12, 1.18)});
F(177, G('B7', 18), push(1.06, 1.14));
F(178, {...R('R18_srk_news', 3), fit: 'contain'}, {scale: [1.25, 1.3]}, {transition: 'whip'});
C(174, 175, 0.3, {175: L});
stat(176, 177, {value: '$40', from: '$0', unit: 'million', color: 'green'}, 0.55);
C(178, 180, 0.2, {178: L, 179: L, 180: L});
C(181, 184, 0.8, {182: L});

// Close: "Everyone is racing to own the map. Shourya is selling what stands on it."
F(185, G('B1', 11), push(1.1, 1.0), {transition: 'zoom-blur'});
F(187, R('R06_niantic_a', 21), pan(35, 60), DIM(0.55));
F(189, R('R06_niantic_a', 16.5), pan(40, 60), DIM(0.6));
F(191, G('B9', 6), push(1.0, 1.1));
MO(192, {
  bg: R('R07_niantic_b', 10.6), bgCamera: pan(40, 55, 1.06), bgLook: {bright: 0.7},
  // The founder standing on the map, the Flam mark slamming in above him on "what stands on it" — held as the end frame.
  layers: [{type: 'disc', x: 0.5, y: 0.72, w: 0.9, color: 'hot', at: 0, enter: 'scale'}, founder({at: 0}), logoSlam(LOGO.flam, {y: 0.1, w: 0.46, atW: 195, n: 0})],
});
C(185, 187, 0.5, {187: red()});
C(188, 191, 0.5, {191: XL});
C(192, 194, 0.31, {194: L});
C(195, 198, 0.31, {196: XL});

// =====================================================================================================================
const duration = +(words[words.length - 1].end + 3.4).toFixed(2); // the founder + Flam end frame holds ~5.5 s
const {shots, phrases} = K.finish(duration);
clampZoom(shots);
clampZoom(shots.filter((s) => s.bgCamera).map((s) => ({camera: s.bgCamera, start: s.start, end: s.end}))); // plates under motion graphics too
const calmPan = (cam, d) => {
  if (!cam?.pan) return;
  const [a, b] = cam.pan;
  const span = Math.max(4, 22 * d);
  if (Math.abs(b - a) <= span) return;
  const mid = (a + b) / 2;
  const half = (Math.sign(b - a) * span) / 2;
  cam.pan = [+(mid - half).toFixed(1), +(mid + half).toFixed(1)];
};
shots.forEach((s) => (calmPan(s.camera, s.end - s.start), calmPan(s.bgCamera, s.end - s.start)));
shots.forEach((s) => (s.template = undefined));

// ---- Sound: Artlist bed (Out of Flux — ARTIFICIALFUTURE) + Artlist SFX ---------------------------------------
const vL = loudness(dir + 'voice.mp3');
const mL = loudness(dir + 'music/artificialfuture.mp3', 12, 50);
const DUCK = -5;
const music = {src: P + 'music/artificialfuture.mp3', db: bedDb({voiceLufs: vL, musicLufs: mL, under: 15, duckDb: DUCK}), trim: 0, fadeIn: 0.2,
  // "Here's what both of them skipped." in silence; the bed slams back on "A map".
  drops: [{from: on(105) - 0.05, to: w(111)}],
  voiceDuck: {db: DUCK, attack: 0.04, release: 0.3}, fadeOut: {from: duration - 1.8, to: duration}};
const hit = sfxTakes(['sub_impact', 'punch_thud', 'dark_impact', 'hollow_impact'].map((n) => P + `sfx/${n}.wav`));
const whoosh = sfxTakes([P + 'sfx/whoosh_fast.wav', P + 'sfx/whoosh_zip.wav']);
const sfx = [];
// Impacts on every slam (logos, numbers, punch words); whooshes ahead of moving transitions; clicks on the name.
for (const t of [on(0), on(2), on(13), on(36), on(62), on(66), on(69), on(77), on(83), on(110), on(138), on(153), on(157), on(173), on(176), on(195)]) sfx.push({src: hit(), at: +(t - 0.04).toFixed(3), db: -16});
for (const s of shots) if (['whip', 'zoom-blur', 'push-through'].includes(s.transition)) sfx.push({src: whoosh(), at: +(s.start - 0.2).toFixed(3), db: -18});
sfx.push({src: P + 'sfx/click.wav', at: on(26) - 0.02, db: -11}, {src: P + 'sfx/click.wav', at: on(27) - 0.02, db: -11});
sfx.push({src: P + 'sfx/digital_lock.wav', at: on(77) - 0.05, db: -10});
sfx.push({src: P + 'sfx/dark_impact.wav', at: w(111) - 0.05, db: -9}); // slam back after the silence

const sb = {
  title: 'flam', fps: FPS, width: 1080, height: 1920, duration, voice: P + 'voice.mp3', words, phrases, shots, inserts: [], music, sfx,
  style: 'metromedia', fontPreset: 'helvetica',
  // The stock already carries the LUT: the finish only adds grain/vignette and a touch of lift, no second crush.
  finish: {grain: 0.08, vignette: 0.28, saturation: 0.96, lift: 4, gain: 1.05, grainPages: 0.05},
  captionEase: {enter: 3, exit: 0, drift: 0, blur: true, shadow: false, reflow: false},
};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
const lens = shots.map((s) => s.end - s.start).sort((a, b) => a - b);
console.log(`${shots.length} shots (median ${lens[lens.length >> 1].toFixed(2)} s, ${shots.filter((s) => s.kind === 'mograph').length} motion graphics), ${phrases.length} phrases, ${duration} s · voice ${vL} LUFS, music ${mL} LUFS → bed ${music.db} dB`);
lint(sb);
