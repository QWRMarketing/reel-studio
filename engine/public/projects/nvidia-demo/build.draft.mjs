// Draft written by tools/concept.mjs — one template macro per beat (BEATS.md). Edit into build.mjs: confirm the
// templates, fill the TODOs, replace asset descriptions in plan.draft.json with sourced files.
import fs from 'node:fs';
import {templateKit} from '../../../tools/templates.mjs';
import {autoDips, clampZoom, lint} from '../../../tools/plan-kit.mjs';

const dir = new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const P = 'projects/nvidia-demo/';
const words = JSON.parse(fs.readFileSync(dir + 'words.json', 'utf8'));
const plan = JSON.parse(fs.readFileSync(dir + 'plan.draft.json', 'utf8')).assets;
const K = templateKit({words, dir, P, plan, style: 'xr'});
const {T, beat: b} = K;

T.ironyOpen(b(0, 9), {media: 'B01', then: ['B01b']}); // b01 T01_superlative_irony_open · The most valuable company on Earth started in a Denny's.
T.nameReveal(b(10, 14), {name: [13, 14], cutout: 'B02'}); // b02 T08_name_reveal · His name is Jensen Huang.
T.timeline(b(15, 20), {items: [{year: 1993, label: '' /* TODO tag, e.g. "he and two friends" */}]}); // b03 T15_year_stamp · In 1993, he and two friends sketched a chip company in a booth by the coffee.
T.literal(b(21, 30), {media: ['L15', 'L15b', 'L15c', 'L15d', 'L15e'], at: [21, 24, 25, 26, 29]}); //   …rest of the beat
T.literal(b(31, 34), {media: ['B04'], at: [31]}); // b04 LITERAL · Their bet was simple.
T.versus(b(35, 48), {left: {"label":"CPU","value":"does one thing at a time"}, right: {"label":"GPU","value":"does thousands at once"}, winner: 'right', winWord: 48}); // b05 T14_contrast_pair · A CPU does one thing at a time.
T.literal(b(49, 56), {media: ['B07', 'B07b', 'B07c'], at: [49, 52, 55]}); // b07 LITERAL · For years, that only mattered for video games.
T.turn(b(57, 62), {media: 'B08'}); // b08 T11_the_turn · But in 2012, three researchers trained an AI on two Nvidia gaming cards,
T.literal(b(63, 69), {media: ['L57', 'L57b', 'L57c', 'L57d'], at: [63, 66, 67, 68]}); //   …rest of the beat
T.literal(b(70, 74), {media: ['B09', 'B09b', 'B09c'], at: [70, 71, 72]}); // b09 LITERAL · and it crushed every rival.
T.literal(b(75, 84), {media: ['B10', 'B10b', 'B10c', 'B10d', 'B10e'], at: [75, 76, 80, 82, 83]}); // b10 LITERAL · Suddenly every lab on the planet needed the same chip.
T.versus(b(85, 96), {left: {"label":"Intel","value":"had the money"}, right: {"label":"Nvidia","value":"had the software, CUDA, built since 2006"}, winner: 'right', winWord: 96}); // b11 T14_contrast_pair · Intel had the money.
T.literal(b(97, 99), {media: ['B13', 'B13b'], at: [97, 98]}); // b13 LITERAL · And the chips?
T.mapFly(b(100, 105), {focus: {lon: 120.97, lat: 23.74, zoom: 6}, highlight: ["Taiwan"], label: "Taiwan"}); // b14 T21_place_stamp · Almost all of them are made in one place. Taiwan.
T.literal(b(106, 109), {media: ['L100'], at: [106]}); //   …rest of the beat
T.numberReveal(b(110, 120), {value: 5, prefix: '$', suffix: 'T', label: "Nvidia became the first company worth five trillion dollars", word: 119}); // b15 T20_number_reveal · In 2025, Nvidia became the first company worth five trillion dollars.
T.mirrorClose(b(121, 125), b(126, 131), {media1: 'B16', media2: 'B17'}); // b17 T27_mirrored_close · The booth now has a plaque.
T.cta(b(132, 136), {keyword: 133}); // b18 T30_brand_moment · Comment CHIP for part two.

const duration = +(words[words.length - 1].end + 2.2).toFixed(2);
T.endCard(duration - 1.4, {bg: 'white'});
const {shots, phrases} = K.finish(duration);
clampZoom(shots);
autoDips(shots);
const sb = {title: 'nvidia-demo', fps: 25, width: 1920, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots, inserts: [], style: 'xr',
  finish: {grain: 0.1, vignette: 0.38, saturation: 0.62, lift: 22}};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`${shots.length} shots, ${phrases.length} phrases, ${duration} s`);
lint(sb);
