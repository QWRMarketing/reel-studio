// edo pack test bench: one beat per device (boxed key word, count-up stat moving at a cut, black slate, receipt page
// with a pill caption, caps title, strike, year tick). Synthetic word timings; footage borrowed from gta-world-model.
// node public/projects/edo-test/build.mjs → storyboard.json; stills: npx remotion still src/index.ts Reel out/e.png --props='{"slug":"edo-test"}' --frame=N
import fs from 'node:fs';

const dir = 'public/projects/edo-test/';
const A = (n) => ({src: `projects/gta-world-model/artlist/A${n}.c.mp4`});
const lines = [
  'This guy says out loud his software is used to kill people.', // 0
  'eBay bought it for one point five billion.', // 1 → stat
  'And this is where it gets crazy.', // 2 → black slate
  'bought PayPal for', // 3 → receipt + pill
  'They called them the PayPal Mafia.', // 4 → title
  'It never made a profit.', // 5 → strike
  'From two thousand four to two thousand eight.', // 6 → year tick
  'Then came Yelp and Palantir.', // 7 → logo on footage
  'Three of them started YouTube.', // 8 → photo board
  'Altman wrote it on his own blog.', // 9 → screenshot receipt, inverted highlight
];
const words = [];
const spans = [];
let t = 0.2;
for (const line of lines) {
  const from = words.length;
  for (const w of line.split(' ')) {
    words.push({text: w, start: +t.toFixed(3), end: +(t + 0.26).toFixed(3)});
    t += 0.32;
  }
  spans.push({from, to: words.length - 1, start: words[from].start});
  t += 0.5;
}
const at = (i) => spans[i].start;
const next = (i) => (spans[i + 1] ? spans[i + 1].start : t + 0.6);
const idx = (i, w) => spans[i].from + lines[i].split(' ').indexOf(w);
const sub = {mode: 'center', y: 0.5, wrap: 0.46};

const phrases = [
  {from: spans[0].from, to: spans[0].to, layout: sub, style: {[idx(0, 'out')]: {box: 'white'}, [idx(0, 'loud')]: {box: 'white'}}},
  {from: spans[1].from, to: idx(1, 'for'), layout: sub, style: {[idx(1, 'bought')]: {box: 'white'}}},
  {from: idx(1, 'one'), to: spans[1].to, dim: 0.4, stat: {value: '$1.5', unit: 'billion', at: [{x: 0.74, y: 0.47}, {t: at(1) + 2.3, x: 0.32, y: 0.55}]}},
  {from: spans[2].from, to: spans[2].to, layout: sub},
  {from: spans[3].from, to: spans[3].to, layout: {mode: 'center', y: 0.66, wrap: 0.46}, pill: 0.72},
  {from: spans[4].from, to: idx(4, 'the'), layout: sub},
  {from: idx(4, 'PayPal'), to: spans[4].to, layout: {mode: 'center', y: 0.5, wrap: 0.9}, base: {size: 'XL', upper: true}, dim: 0.45},
  {from: spans[5].from, to: idx(5, 'a'), layout: sub},
  {from: idx(5, 'profit.'), to: idx(5, 'profit.'), layout: {mode: 'center', y: 0.5}, base: {size: 'XL', strike: 0.35}, dim: 0.35},
  {from: spans[6].from, to: spans[6].to, dim: 0.35, stat: {value: '2008', from: '2004', count: 1.2}},
  {from: spans[7].from, to: idx(7, 'and'), layout: sub},
  {from: idx(7, 'Palantir.'), to: idx(7, 'Palantir.'), layout: {mode: 'center', y: 0.5}, style: {[idx(7, 'Palantir.')]: {logo: 'projects/edo-test/img/logo_white.svg', size: 'L'}}, dim: 0.5},
  {from: spans[8].from, to: spans[8].to, layout: {mode: 'center', y: 0.86, wrap: 0.42}, pill: 0.72, style: {[idx(8, 'YouTube.')]: {box: 'white'}}},
  {from: spans[9].from, to: spans[9].to, layout: {mode: 'center', y: 0.7, wrap: 0.42}, pill: 0.72},
];

const shots = [
  {start: 0, end: at(1), kind: 'footage', media: A(1)},
  {start: at(1), end: at(1) + 2.3, kind: 'footage', media: A(2)},
  {start: at(1) + 2.3, end: at(2), kind: 'footage', media: A(3)},
  {start: at(2), end: at(3), kind: 'slate', bg: 'black'},
  {start: at(3), end: at(4), kind: 'card', card: {type: 'headline', outlet: 'Reuters', title: 'eBay acquires PayPal in $1.5 billion deal', highlight: '$1.5 billion'}},
  {start: at(4), end: at(5), kind: 'footage', media: A(4)},
  {start: at(5), end: at(6), kind: 'footage', media: A(5)},
  {start: at(6), end: at(7), kind: 'footage', media: A(6)},
  {start: at(7), end: at(8), kind: 'footage', media: A(7)},
  {start: at(8), end: at(9), kind: 'paper', tone: 'grey', items: [
    {media: {src: 'projects/gta-world-model/img/zuckerberg_cut.png'}, x: 0.34, y: 0.42, w: 0.26, rot: -3, frame: 'thin'},
    {media: {src: 'projects/gta-world-model/img/amd_worldlabs.png'}, x: 0.6, y: 0.38, w: 0.26, rot: 2, frame: 'thin', at: 0.3},
    {media: {src: 'projects/gta-world-model/img/altman_blog.png'}, x: 0.47, y: 0.62, w: 0.26, rot: -1, frame: 'thin', at: 0.6}]},
  {start: at(9), end: next(9), kind: 'card', card: {type: 'screenshot', image: 'projects/gta-world-model/img/altman_blog.png', highlight: [8, 30, 60, 8]}},
];

const sb = {title: 'edo-test', fps: 30, width: 1440, height: 1080, duration: +(t + 0.6).toFixed(2), voice: 'projects/gta-world-model/voice.mp3', words, phrases, shots, style: 'edo'};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`edo-test: ${words.length} words, ${shots.length} shots, ${sb.duration}s`);
for (const [i, s] of spans.entries()) console.log(`  beat ${i} @ ${s.start.toFixed(2)}s  frame ${Math.round(s.start * 30)}`);
