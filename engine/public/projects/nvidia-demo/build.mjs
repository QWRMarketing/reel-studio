// Demo build composed from templates (tools/templates.mjs) — the short, declarative shape every new build.mjs takes.
// Beats and their templates come from `node tools/concept.mjs nvidia-demo` (BEATS.md), confirmed here by hand.
// Run: node public/projects/nvidia-demo/build.mjs   (assets are placeholders until sourced: the animatic stage)
import fs from 'node:fs';
import {templateKit} from '../../../tools/templates.mjs';
import {autoDips, clampZoom, lint} from '../../../tools/plan-kit.mjs';

const dir = new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const P = 'projects/nvidia-demo/';
const words = JSON.parse(fs.readFileSync(dir + 'words.json', 'utf8'));
const plan = JSON.parse(fs.readFileSync(dir + 'plan.json', 'utf8')).assets;
const K = templateKit({words, dir, P, plan});
const {T, beat: b} = K;

T.ironyOpen(b(0, 9), {media: 'N0', then: ['N1']}); //                        hook: most valuable company … a Denny's
T.nameReveal(b(10, 14), {name: [13, 14], cutout: 'N2'}); //                   His name is Jensen Huang.
T.timeline(b(15, 20), {items: [{year: 1993, label: 'Founded in a Denny’s booth'}]}); // In 1993, he and two friends
T.literal(b(21, 30), {media: ['N3', 'N3b', 'N4', 'N4b'], at: [21, 23, 26, 28]}); //                  sketched a chip company in a booth by the coffee
T.punchWord(b(31, 34), {word: 34, bg: 'white'}); //                            Their bet was simple.
T.versus(b(35, 48), {left: {label: 'CPU', value: 'one thing at a time'}, right: {label: 'GPU', value: 'thousands at once', media: 'N13'}, winner: 'right', winWord: 46});
T.literal(b(49, 56), {media: ['N5', 'N5b', 'N6'], at: [49, 52, 54]}); //                  For years, that only mattered for video games.
T.turn(b(57, 59)); //                                                          But in 2012,
T.literal(b(60, 69), {media: ['N7', 'N7b', 'N8', 'N8b'], at: [60, 62, 65, 67]}); //                  three researchers trained an AI on two Nvidia gaming cards,
T.metaphor(b(70, 74), {media: 'N9', word: 72}); //                             and it crushed every rival.
T.montage(b(75, 84), {items: ['N10', 'N11', 'N12', 'N13', 'N14', 'N10b', 'N12b', 'N13b']}); //         Suddenly every lab on the planet needed the same chip.
T.literal(b(85, 88), {media: ['N15', 'N15b'], at: [85, 87]}); //                                       Intel had the money.
T.timeline(b(89, 96), {items: [{year: 1993}, {year: 2006, label: 'CUDA: software for every Nvidia GPU'}]}); // Nvidia had the software, CUDA, since 2006
T.mapFly(b(97, 109), {focus: {lon: 121, lat: 23.7, zoom: 9}, highlight: ['Taiwan'], pins: [{lon: 120.97, lat: 24.8, label: 'TSMC, Hsinchu'}], label: 'Taiwan'});
T.numberReveal(b(110, 120), {value: 5, prefix: '$', suffix: 'T', label: 'first company worth five trillion (Oct 2025)', word: 118});
T.mirrorClose(b(121, 125), b(126, 131), {media1: 'N1', media2: 'N16'}); //   The Denny's is still open. The booth now has a plaque.
T.cta(b(132, 136), {keyword: 133}); //                                         Comment CHIP for part two.

const duration = +(words[words.length - 1].end + 2.2).toFixed(2);
T.endCard(duration - 1.4, {bg: 'white'});
const {shots, phrases} = K.finish(duration);
const nZoom = clampZoom(shots);
const nDip = autoDips(shots);
const sb = {title: 'Nvidia: from a Denny’s booth to $5 trillion (demo)', fps: 25, width: 1920, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots,
  inserts: [], fontPreset: 'helvetica', finish: {grain: 0.1, vignette: 0.38, saturation: 0.62, lift: 22}};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`${shots.length} shots from ${new Set(shots.map((s) => s.template)).size} templates, ${phrases.length} phrases, ${duration} s · auto-fixes: ${nZoom} zooms, ${nDip} dips`);
lint(sb);
