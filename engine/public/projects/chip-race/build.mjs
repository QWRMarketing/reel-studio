// "The chip race India started first" — first half (174 words, the user's original lines; FACTS.md logs the disputed
// claims). Cinematic Metromedia cut: real archive for every claim (1987 CTS news of TSMC's founding, ITRI's own RCA
// documents and photos, Indira Gandhi 1976, SCL Mohali, a 1983 Bell Labs fab film), Artlist metaphor plates with room
// for type (a match, a clock at midnight, empty starting blocks, burning notes), an Artlist AI reconstruction of the
// fire (labelled), and motionmaxxing beats for "two years behind", "Two countries. Same start. Same decade." and
// "Sixty crore" (placeholders here until those renders land: MM1–MM3).
// Voice: Artlist "Gravity" (American, Pro Studio). node tools/voice-from-file.mjs chip-race public/projects/chip-race/voice_raw.mp3 --wps 3.0 --hold 12:0.6,39:0.5,44:0.7,61:0.4,154:0.9,158:0.6,167:0.4
// Run: node public/projects/chip-race/build.mjs
import fs from 'node:fs';
import {templateKit} from '../../../tools/templates.mjs';
import {bedDb, lint, loudness} from '../../../tools/plan-kit.mjs';

const dir = new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const P = 'projects/chip-race/';
const SEMI = 'projects/semiconductors/artlist/';
const KIT = 'projects/vibe-code/';
const words = JSON.parse(fs.readFileSync(dir + 'words.json', 'utf8'));
const K = templateKit({words, dir, P});
const {S, A, ph, w} = K;
const F = 1 / 25;
// SFX start so its peak lands one frame after `cut`
const at = (cut, peak) => +Math.max(0, cut + F - peak).toFixed(3);
const rel = (i, t) => +(t - w(i)).toFixed(3);
const on = (i) => words[i].start;
const end = (i) => words[i].end;
const R = (name, trim, extra = {}) => A('receipts/' + name + '.mp4', {trim, ...extra});
const ST = (n, trim, extra = {}) => A('artlist/S' + n + '.c.mp4', {trim, ...extra});
const MM = (name) => A('mm/' + name + '.mp4', {trim: 0});
const M = (src, trim, extra = {}) => ({src, trim, ...extra});
const push = (s0, s1, x = [0, 0], y = [0, 0], ease = 'inOut', over) => ({scale: [s0, s1], x, y, ease, ...(over ? {over} : {})});
const OLD = {grain: 0.25};
const label = (text, at0 = 0.2, y = 0.1, extra = {}) => ({style: 'label', text, x: 0.055, y, at: at0, align: 'left', size: 32, ...extra});
// Placeholder for a motionmaxxing beat until its render exists (then the clip itself is used).
const beat = (name, fallback) => (fs.existsSync(dir + 'mm/' + name + '.mp4') ? MM(name) : fallback);

// 0 The 1 country 2 the 3 whole 4 world 5 can't 6 do 7 without 8 could 9 have 10 been 11 India. | 12 In 13 1987, 14 we
// 15 were 16 two 17 years 18 behind 19 the 20 best 21 chipmakers 22 on 23 earth. 24 TSMC 25 had 26 just 27 been 28 founded.
// 29 Then, 30 one 31 night 32 in 33 1989, 34 India's 35 chip 36 factory 37 burned 38 down. | 39 Nobody 40 knows 41 how
// 42 it 43 started. | 44 Everyone 45 says 46 Taiwan 47 won 48 the 49 chip 50 race. 51 Here's 52 what 53 they 54 skip.
// 55 India 56 and 57 Taiwan 58 started 59 it 60 together. | 61 In 62 1976, 63 Taiwan 64 signed … 70 company 71 for 72 chip
// 73 technology. 74 That 75 same 76 year, 77 India's 78 cabinet 79 approved 80 its 81 own 82 chip 83 factory. 84 Taiwan
// 85 sent 86 19 87 young 88 engineers 89 to 90 America 91 to 92 learn. 93 They 94 came 95 back 96 and 97 built 98 a
// 99 factory. 100 India 101 built 102 one 103 too. 104 Semiconductor 105 Complex 106 Limited, 107 in 108 Mohali. 109 SCL.
// 110 By 111 1984, 112 SCL … 119 partner. 120 By 121 1987, 122 India … 129 edge. 130 That 131 year, 132 two 133 of
// 134 Taiwan's 135 19 136 engineers … 142 company. 143 And 144 TSMC 145 opened 146 its 147 doors. 148 Two 149 countries.
// 150 Same 151 start. 152 Same 153 decade. | 154 Then, 155 February 156 7, 157 1989. | 158 Late … 166 SCL. | 167 Sixty
// 168 crore 169 rupees 170 of 171 imported 172 machines, 173 destroyed.

// — Hook: the country the world can't do without … could have been India. A match strikes: the fire is coming.
S(0, 'footage', {media: ST(18, 1.0), camera: push(1.06, 1.18, [0, 0], [0, 0], 'out'), look: OLD, logic: 'WORLD: TAIWAN on the map — the country the world needs'}, 'ironyOpen');
S(w(3), 'footage', {media: ST(20, 4.0), camera: push(1.05, 1.15), logic: 'PLACE: Taipei at night'}, 'place');
S(w(5), 'footage', {media: R('R1c_cts_tsmc1987', 22.5), camera: push(1.25, 1.35, [0, 0], [0, 0]), look: OLD, logic: 'RECEIPT: TSMC fab, 1987 (CTS news)'}, 'receipt');
S(w(8), 'footage', {media: ST(2, 3.6), camera: push(1.12, 1.2), logic: 'METAPHOR: a match about to strike — "could have been India"'}, 'metaphor');
S(w(11), 'footage', {media: ST(2, 4.7), camera: {steps: [{at: 0, scale: 1.25, x: 4, y: 2}]}, logic: 'METAPHOR: it ignites on "India."'}, 'punchWord');
S(w(12), 'footage', {media: R('R1c_cts_tsmc1987', 0.6), look: OLD, camera: push(1.2, 1.3), tags: [label('Chinese Television System · Feb 1987', 0.15)], logic: 'RECEIPT: TSMC founding ceremony, 1987'}, 'receipt');
S(w(14), 'footage', {media: R('R6b_belllabs_chip', 6.0), look: OLD, camera: push(1.42, 1.55, [0, 0], [0, 0], 'out'), logic: 'ERA: a chip on a fingertip (Bell Labs film, 1983)'}, 'receipt');
S(w(20), 'footage', {media: R('R6c_belllabs_furnace', 6.0), look: OLD, camera: push(1.42, 1.5), logic: 'ERA: diffusion furnace, the best chipmakers on earth'}, 'receipt');
S(w(24), 'footage', {media: R('R1c_cts_tsmc1987', 40.0), look: OLD, camera: push(1.25, 1.4, [0, 0], [0, 0], 'out'), logic: 'RECEIPT: TSMC 1987 — die bonding'}, 'receipt');
S(w(25), 'footage', {media: R('R7_itri_b', 139.0), look: OLD, camera: push(1.15, 1.25, [0, 0], [3, 3]), tags: [label('TSMC under construction · 1987 · ITRI archive', 0.1)], logic: 'RECEIPT: TSMC being built, 1987'}, 'receipt');
// — The night.
S(w(29), 'footage', {media: ST(17, 1.0), transition: 'dip', camera: push(1.0, 1.15, [0, 0], [0, 0], 'in'), logic: 'METAPHOR: a clock at midnight — "one night"'}, 'metaphor');
S(w(33), 'footage', {media: ST(1, 1.0), camera: push(1.0, 1.08), logic: 'METAPHOR: one match in the dark — 1989'}, 'metaphor');
S(w(34), 'footage', {media: A('ai/AI1_fire_ext.mp4', {trim: 0.2}), transition: 'flash', camera: {...push(1.05, 1.18, [0, 0], [0, 0], 'in'), shake: [{at: rel(34, on(37)), amp: 9, dur: 0.4}]},
  look: {grain: 0.3}, tags: [label('AI reconstruction · SCL Mohali, 7 Feb 1989', 0.15)], logic: 'AI RECONSTRUCTION: the fire (labelled)'}, 'payoff');
S(w(37), 'footage', {media: A('ai/AI2_fire_int.mp4', {trim: 2.0}), camera: push(1.2, 1.3, [0, 0], [0, 0], 'in'), look: {grain: 0.3}, logic: 'AI RECONSTRUCTION: inside, burning'}, 'payoff');
S(w(39), 'footage', {media: ST(2, 4.4), camera: push(1.3, 1.42, [6, 6], [2, 2]), logic: 'METAPHOR: who struck the match?'}, 'question');
S(w(43), 'footage', {media: ST(19, 1.0), camera: push(1.05, 1.15), logic: 'METAPHOR: the red-thread board — never proved'}, 'question');
// — The twist: they started together.
S(w(44), 'footage', {media: ST(18, 5.0), camera: push(1.2, 1.35, [4, 4], [0, 0], 'in'), look: OLD, logic: 'LITERAL: Taiwan'}, 'literal');
S(w(47), 'footage', {media: M(SEMI + 'A1.c.mp4', 2.0), camera: push(1.05, 1.15), logic: 'LITERAL: the modern fab — won'}, 'literal');
S(w(51), 'footage', {media: ST(15, 6.0), transition: 'glitch', look: {texture: 'vhs'}, camera: push(1.0, 1.06), logic: 'METAPHOR: rewind the tape'}, 'turn');
S(w(55), 'split', {layout: '1x2', panes: [R('R4_indira1976', 8.0), R('R3_taiwan1970', 2.0)], logic: 'RECEIPT: India 1976 | Taiwan 1970'}, 'contrastPair');
S(w(58), 'footage', {media: ST(6, 0.6), camera: push(1.0, 1.08), logic: 'METAPHOR: two runners in the blocks — together'}, 'metaphor');
// — 1976.
S(w(61), 'footage', {media: ST(11, 3.0), transition: 'light-leak', camera: push(1.05, 1.15), logic: 'WORLD: the archive — 1976'}, 'chapterTitle');
S(w(63), 'footage', {media: ST(7, 0.2), camera: push(1.0, 1.1), logic: 'METAPHOR: the seal on a deal'}, 'metaphor');
S(w(68), 'footage', {media: R('R7_itri_a', 167.0), look: OLD, camera: push(1.3, 1.4, [0, 0], [6, 6]), tags: [label('RCA · ITRI archive', 0.1)], logic: 'RECEIPT: RCA'}, 'receipt');
S(w(71), 'footage', {media: R('R7_itri_a', 122.0), look: OLD, camera: push(1.25, 1.4, [0, 0], [6, 6]), tags: [label('ITRI–RCA technology transfer agreement · 1976', 0.1, 0.1, {ink: true})], logic: 'RECEIPT: the RCA contract pages'}, 'receipt');
S(w(74), 'footage', {media: R('R4_indira1976', 14.0), look: OLD, camera: push(1.2, 1.3, [0, 0], [6, 6]), tags: [label('Indira Gandhi · Prime Minister · 1976', 0.1)], logic: 'RECEIPT: Indira Gandhi, 1976'}, 'receipt');
S(w(78), 'footage', {media: R('R8_print_indira', 7.0), look: OLD, camera: push(1.25, 1.35, [4, 4], [0, 0]), logic: 'RECEIPT: Indira Gandhi (archive still)'}, 'receipt');
S(w(79), 'footage', {media: ST(8, 1.6), camera: push(1.0, 1.08), logic: 'METAPHOR: APPROVED'}, 'stamp');
// — The 19 and the factories.
S(w(81), 'footage', {media: R('R5_scl_mohali', 3.0), camera: push(1.2, 1.3, [0, 0], [4, 4]), logic: 'RECEIPT: its own chip factory (SCL)'}, 'receipt');
S(w(84), 'footage', {media: R('R2c_rca_bw', 2.0), look: OLD, camera: {steps: [{at: 0, scale: 1.12, y: 4}, {at: rel(84, on(86)), scale: 1.35, x: -6, y: 6}]}, tags: [{style: 'count', text: '', from: 0, to: 19, dur: 0.5, label: 'engineers sent to RCA', x: 0.82, y: 0.2, at: rel(84, on(86)) - 0.05, size: 150}],
  logic: 'RECEIPT: the RCA trainees'}, 'receipt');
S(w(88), 'footage', {media: ST(10, 1.2), camera: push(1.0, 1.08), logic: 'METAPHOR: the flight to America'}, 'metaphor');
S(w(90), 'footage', {media: R('R7_itri_a', 182.0), look: OLD, camera: push(1.2, 1.3, [0, 0], [5, 5]), logic: 'RECEIPT: Ohio, Somerville — where they trained (ITRI)'}, 'receipt');
S(w(93), 'footage', {media: R('R7_itri_a', 232.0), look: OLD, camera: push(1.2, 1.35, [0, 0], [5, 5], 'out'), tags: [label('Taiwan’s first IC demonstration fab · 1977 · ITRI', 0.1)], logic: 'RECEIPT: the 1977 demo fab'}, 'receipt');
S(w(97), 'footage', {media: R('R2d_watch', 10.0), look: OLD, camera: push(1.1, 1.2), logic: 'RECEIPT: the first chips went into watches'}, 'receipt');
S(w(100), 'footage', {media: R('R5_scl_mohali', 12.0), camera: push(1.2, 1.3, [0, 0], [4, 4]), logic: 'RECEIPT: SCL Mohali'}, 'receipt');
S(w(104), 'footage', {media: R('R8_print_scl', 11.5, {rate: 0.25}), camera: {steps: [{at: 0, scale: 1.15, x: -4, y: 4}, {at: rel(104, on(106)), scale: 1.35, x: -8, y: 6}, {at: rel(104, on(108)), scale: 1.6, x: -10, y: 8}]}, tags: [label('Semiconductor Complex Ltd · Mohali, Punjab', 0.15)], logic: 'RECEIPT: the SCL building'}, 'receipt');
S(w(109), 'footage', {media: R('R5_scl_mohali', 13.0), transition: 'flash', camera: {steps: [{at: 0, scale: 1.45, x: 0, y: 4}]}, look: {bright: 0.5}, logic: 'PUNCH: SCL.'}, 'punchWord');
S(w(110), 'footage', {media: R('R6a_belllabs', 12.0), look: OLD, camera: push(1.42, 1.5), logic: 'ERA: a 1980s cleanroom'}, 'receipt');
S(w(112), 'footage', {media: R('R6c_belllabs_furnace', 20.0), look: OLD, camera: push(1.42, 1.5), logic: 'ERA: furnace'}, 'receipt');
S(w(114), 'footage', {media: R('R6b_belllabs_chip', 14.0), look: OLD, camera: push(1.45, 1.6, [0, 0], [0, 0], 'out'), logic: 'ERA: chips'}, 'receipt');
S(w(118), 'footage', {media: R('R6d_belllabs_die', 13.5), look: OLD, camera: push(1.42, 1.5), logic: 'ERA: the American process'}, 'receipt');
S(w(120), 'footage', {media: beat('MM1_gap', ST(5, 2.0)), camera: push(1.0, 1.0), logic: 'BUILT (motionmaxxing): two years behind'}, 'mechanism');
S(w(130), 'footage', {media: R('R2a_rca_photo', 4.0), look: OLD, camera: push(1.15, 1.3), logic: 'RECEIPT: the RCA trainees, later the founders'}, 'receipt');
S(w(135), 'footage', {media: R('R2b_rca_photo', 8.0), look: OLD, camera: {steps: [{at: 0, scale: 1.3, x: 6, y: 4}, {at: 0.5, scale: 1.6, x: 10, y: 6}]}, logic: 'RECEIPT: two of the 19'}, 'receipt');
S(w(137), 'footage', {media: R('R7_itri_b', 81.0), look: OLD, camera: push(1.1, 1.2), tags: [label('Robert Tsao · RCA trainee, UMC president', 0.1)], logic: 'RECEIPT: Robert Tsao'}, 'receipt');
S(w(140), 'footage', {media: R('R7_itri_b', 63.0), look: OLD, camera: push(1.15, 1.25, [0, 0], [3, 3]), tags: [label('UMC · Taiwan’s first chip company', 0.1)], logic: 'RECEIPT: UMC'}, 'receipt');
S(w(143), 'footage', {media: R('R1c_cts_tsmc1987', 12.0), look: OLD, camera: push(1.2, 1.3), logic: 'RECEIPT: TSMC opens, 1987'}, 'receipt');
S(w(145), 'footage', {media: ST(12, 1.0), camera: push(1.0, 1.12, [0, 0], [0, 0], 'in'), logic: 'METAPHOR: the doors open'}, 'metaphor');
S(w(148), 'footage', {media: beat('MM2_same', ST(5, 6.0)), camera: push(1.0, 1.0), logic: 'BUILT (motionmaxxing): two countries, same start, same decade'}, 'mechanism');
// — The fire.
S(w(154), 'footage', {media: ST(17, 1.2), transition: 'dip', camera: {steps: [{at: 0, scale: 1.05}, {at: rel(154, on(156)), scale: 1.3, y: -4}]}, logic: 'METAPHOR: midnight'}, 'turn');
S(w(157), 'footage', {media: ST(1, 6.2), camera: push(1.0, 1.1), logic: 'METAPHOR: the flame flares — 1989'}, 'punchWord');
S(w(158), 'footage', {media: A('ai/AI1_fire_ext.mp4', {trim: 1.4}), camera: {...push(1.08, 1.22), shake: [{at: rel(158, on(162)), amp: 8, dur: 0.5}]}, look: {grain: 0.3},
  tags: [label('AI reconstruction', 0.1)], logic: 'AI RECONSTRUCTION: the fire'}, 'payoff');
S(w(163), 'footage', {media: A('ai/AI2_fire_int.mp4', {trim: 0.3}), camera: push(1.2, 1.32, [0, 0], [0, 0], 'in'), look: {grain: 0.3}, tags: [label('AI reconstruction', 0.05)], logic: 'AI RECONSTRUCTION: inside the fab'}, 'payoff');
S(w(166), 'footage', {media: R('R5_scl_mohali', 2.4, {rate: 0.6}), look: {bw: true, grain: 0.3, bright: 0.7}, camera: push(1.2, 1.3), overlays: [{media: ST(14, 9.0), x: 0.5, y: 0.5, w: 1, at: 0, anim: 'none', blend: 'screen'}], logic: 'COMPOSITE: SCL with fire over it'}, 'payoff');
S(w(167), 'footage', {media: beat('MM3_crore', ST(3, 1.0)), camera: push(1.0, 1.0), logic: 'BUILT (motionmaxxing): sixty crore'}, 'mechanism');
S(w(173), 'footage', {media: ST(4, 4.0), transition: 'flash', camera: push(1.05, 1.2, [0, 0], [0, 0], 'in'), logic: 'METAPHOR: destroyed'}, 'payoff');
const TAIL = +(end(173) + 2.2).toFixed(2);
S(end(173) + 0.9, 'footage', {media: ST(13, 1.0), transition: 'dissolve', overlap: 10, camera: push(1.0, 1.08), logic: 'END: embers'}, 'close');

// Captions — white on dark, black ink on bright, yellow highlighter on busy archive, slams on the punch words.
const FR = (x, y, align = 'left') => ({mode: 'free', x, y, align});
const STK = (x, y, align = 'left') => ({mode: 'stack', x, y, align});
const CE = (y = 0.5) => ({mode: 'center', y});
const RW = (y = 0.5) => ({mode: 'row', y});
const FL = (split, gap, y = 0.5) => ({mode: 'flank', split, gap, y});
const HL = {color: 'black', mark: 'yellow'};
const INK = {color: 'black'};
const BAR = {mark: 'black'};
const RED = {mark: 'red'};
const m = (x = {}) => ({base: {size: 'M', ...x}});
ph(0, 4, FR(0.06, 0.2), {4: {size: 'L'}}, m(BAR));
ph(5, 7, FR(0.94, 0.8, 'right'), {7: {size: 'L'}}, m(BAR));
ph(8, 10, FR(0.06, 0.3), {}, m());
ph(11, 11, CE(0.5), {11: {size: 'XXL', slam: true}});
ph(12, 13, FR(0.06, 0.75), {13: {size: 'XL', ...BAR}}, m(BAR));
ph(14, 18, STK(0.05, 0.5), {16: {size: 'L', ...HL}, 17: {size: 'L', ...HL}, 18: {size: 'L', ...HL}}, m(HL));
ph(19, 23, FR(0.5, 0.82, 'center'), {21: {size: 'L'}}, m(BAR));
ph(24, 28, FR(0.06, 0.78), {24: {size: 'XL', ...BAR}}, m(BAR));
ph(29, 31, FL(2, 0.42, 0.5), {31: {size: 'L'}}, m());
ph(32, 33, CE(0.5), {33: {size: 'XXL', slam: true}}, m());
ph(34, 38, FR(0.06, 0.82), {37: {size: 'XL', ...RED}, 38: {size: 'XL', ...RED}}, m(BAR));
ph(39, 41, FR(0.06, 0.25), {39: {size: 'XL'}}, m());
ph(42, 43, FR(0.94, 0.8, 'right'), {43: {size: 'L', ...HL}}, m(HL));
ph(44, 46, FR(0.5, 0.82, 'center'), {46: {size: 'L', ...INK}}, m(INK));
ph(47, 50, FR(0.06, 0.2), {50: {size: 'L'}}, m(BAR));
ph(51, 54, CE(0.5), {54: {size: 'XL', font: 'serif', ...INK}}, m(INK));
ph(55, 57, FL(1, 0.12, 0.85), {55: {size: 'L', ...BAR}, 57: {size: 'L', ...BAR}}, m(BAR));
ph(58, 60, FR(0.5, 0.18, 'center'), {60: {size: 'XL', ...INK}}, m(INK));
ph(61, 62, CE(0.5), {62: {size: 'XXL', slam: true}}, m());
ph(63, 66, FR(0.94, 0.2, 'right'), {66: {size: 'L', ...BAR}}, m(BAR));
ph(67, 70, FR(0.06, 0.8), {69: {size: 'L', ...BAR}}, m(BAR));
ph(71, 73, FR(0.5, 0.82, 'center'), {73: {size: 'L', ...HL}}, m(HL));
ph(74, 76, FR(0.94, 0.75, 'right'), {76: {size: 'L'}}, m());
ph(77, 79, FR(0.06, 0.78), {78: {size: 'L', ...BAR}, 79: {size: 'XL', ...RED}}, m(BAR));
ph(80, 83, FR(0.94, 0.15, 'right'), {83: {size: 'L', ...BAR}}, m(BAR));
ph(84, 87, FR(0.06, 0.82), {84: {size: 'L', ...BAR}}, m(BAR));
ph(88, 92, STK(0.05, 0.3), {90: {size: 'XL', ...BAR}}, m(BAR));
ph(93, 96, FR(0.06, 0.15), {}, m(BAR));
ph(97, 99, FR(0.94, 0.82, 'right'), {99: {size: 'L', ...BAR}}, m(BAR));
ph(100, 103, FR(0.06, 0.78), {100: {size: 'L', ...BAR}, 103: {size: 'L', ...BAR}}, m(BAR));
ph(104, 108, FR(0.06, 0.8), {104: {size: 'L', ...BAR}, 108: {size: 'L', ...BAR}}, m(BAR));
ph(109, 109, CE(0.5), {109: {size: 'XXL', slam: true}});
ph(110, 113, FR(0.06, 0.78), {111: {size: 'XL', ...BAR}}, m(BAR));
ph(114, 119, FR(0.5, 0.82, 'center'), {115: {size: 'L', ...BAR}, 119: {size: 'L', ...BAR}}, {...m(BAR), until: w(120)});
if (!fs.existsSync(dir + 'mm/MM1_gap.mp4')) {
  ph(120, 123, FR(0.06, 0.2), {121: {size: 'L'}}, m());
  ph(124, 129, CE(0.5), {124: {size: 'XL', ...RED}, 125: {size: 'XL', ...RED}, 129: {size: 'L'}}, m());
}
ph(130, 136, FR(0.06, 0.82), {132: {size: 'L', ...BAR}, 135: {size: 'L', ...BAR}}, m(BAR));
ph(137, 142, FR(0.94, 0.8, 'right'), {140: {size: 'L', ...BAR}, 142: {size: 'L', ...BAR}}, m(BAR));
ph(143, 144, FR(0.06, 0.78), {144: {size: 'XL', ...BAR}}, m(BAR));
ph(145, 147, CE(0.82), {147: {size: 'L', ...BAR}}, {...m(BAR), until: w(148)});
if (!fs.existsSync(dir + 'mm/MM2_same.mp4')) ph(148, 153, CE(0.5), {149: {size: 'L'}, 151: {size: 'L'}, 153: {size: 'XL', font: 'serif'}}, m());
ph(154, 157, CE(0.5), {155: {size: 'L'}, 156: {size: 'L'}, 157: {size: 'XXL', slam: true}}, m());
ph(158, 161, FR(0.06, 0.2), {160: {size: 'L'}}, m(BAR));
ph(162, 166, FR(0.06, 0.8), {162: {size: 'XL', ...RED}, 166: {size: 'L', ...BAR}}, {...m(BAR), until: w(167)});
if (!fs.existsSync(dir + 'mm/MM3_crore.mp4')) ph(167, 172, CE(0.5), {167: {size: 'XL'}, 168: {size: 'XL'}, 172: {size: 'L'}}, m());
ph(173, 173, CE(0.5), {173: {size: 'XXL', slam: true}}, {until: +(end(173) + 0.85).toFixed(2)});

const duration = TAIL;
const {shots, phrases} = K.finish(duration);

// Music: Gal Lev — "Left Behind" (True Crime, 85 bpm). Its break (~81 s) sits under "Two countries. Same start. Same
// decade." and its hit (84 s) lands on "Then, February 7, 1989."
const HIT = 84.1;
const trim = +(HIT - w(154)).toFixed(3);
const track = dir + 'music/left_behind.wav';
const vL = loudness(dir + 'voice.mp3');
const bed = bedDb({voiceLufs: vL, musicLufs: loudness(track, trim, duration), under: 15, duckDb: -5});
const music = {src: P + 'music/left_behind.wav', db: bed, trim, voiceDuck: {db: -5, attack: 0.05, release: 0.4},
  ducks: [{from: w(148), to: w(154) - 0.05, db: -6}, {from: w(154), to: duration, db: 2}], fadeOut: {from: duration - 1.6, to: duration}};

const X = (f) => KIT + 'sfx/' + f;
const L = (f) => P + 'sfx/' + f;
const sfx = [
  {src: X('impact_1.wav'), at: 0, db: -20},
  {src: X('AL_zoomwhoosh.wav'), at: at(w(5), 0.364), db: -20},
  {src: X('impact_2.wav'), at: at(w(11), 0.01), db: -15},
  {src: X('subdrop_1.wav'), at: at(w(11), 0.01), db: -15},
  {src: X('AS_shutter.wav'), at: at(w(12), 0.11), db: -16},
  {src: X('AL_metalhit.wav'), at: at(w(24), 0.139), db: -19},
  {src: X('AS_tapestop.wav'), at: +(w(29) - 0.35).toFixed(3), trim: 2.4, dur: 0.8, db: -19},
  {src: X('impact_1.wav'), at: at(w(33), 0.01), db: -16},
  {src: L('AL_housefire.wav'), at: +(w(34) - 0.05).toFixed(3), dur: +(w(39) - w(34) + 0.3).toFixed(2), db: -20},
  {src: X('impact_2.wav'), at: at(on(37), 0.01), db: -16},
  {src: L('AL_vhs_rewind.wav'), at: +(w(51) - 0.05).toFixed(3), dur: +(w(55) - w(51)).toFixed(2), db: -18},
  {src: X('AS_glitch.wav'), at: at(w(51), 0.061), db: -18},
  {src: X('whoosh_2.wav'), at: at(w(58), 0.43), db: -19},
  {src: X('AL_polaroid.wav'), at: at(w(61), 0.06), dur: 0.7, db: -17},
  {src: X('impact_2.wav'), at: at(on(62), 0.01), db: -17},
  {src: X('AL_inkstamp.wav'), at: at(w(79) + 0.4, 0.289), db: -14},
  {src: X('AL_zoomwhoosh.wav'), at: at(w(88), 0.364), db: -19},
  {src: X('AS_shutter.wav'), at: at(w(109), 0.11), db: -14},
  {src: X('impact_1.wav'), at: at(w(109), 0.01), db: -17},
  {src: X('AL_metalhit.wav'), at: at(w(120), 0.139), db: -18},
  {src: X('whoosh_1.wav'), at: at(w(145), 0.304), db: -19},
  {src: X('riser_1.wav'), at: at(w(154), 1.84), db: -17},
  {src: X('impact_1.wav'), at: at(on(157), 0.01), db: -14},
  {src: X('subdrop_1.wav'), at: at(on(157), 0.01), db: -14},
  {src: L('AL_firerumble.wav'), at: +(w(158) - 0.1).toFixed(3), trim: 3.0, dur: +(duration - w(158)).toFixed(2), db: -19},
  {src: L('AL_housefire.wav'), at: +(w(163) - 0.05).toFixed(3), dur: 3.5, db: -19},
  {src: X('impact_2.wav'), at: at(on(173), 0.01), db: -15},
  {src: X('subdrop_1.wav'), at: at(on(173), 0.01), db: -15},
];

const sb = {title: 'The chip race India started first — part 1', fps: 25, width: 1920, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots,
  music, sfx, inserts: [], style: 'metromedia', captionEase: {enter: 2, exit: 3, drift: 0, blur: false, shadow: false, reflow: false},
  finish: {grain: 0.12, grainPages: 0.06, vignette: 0.38, saturation: 0.92, lift: 8, gain: 0.92}};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`${shots.length} shots, ${phrases.length} phrases, ${duration} s · music trim ${trim}`);
lint(sb);
