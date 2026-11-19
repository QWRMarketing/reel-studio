// Draft written by tools/concept.mjs — one template macro per beat (BEATS.md). Edit into build.mjs: confirm the
// templates, fill the TODOs, replace asset descriptions in plan.draft.json with sourced files.
import fs from 'node:fs';
import {edoKit} from '../../../tools/templates-edo.mjs';
import {autoDips, clampZoom, lint} from '../../../tools/plan-kit.mjs';

const dir = new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const P = 'projects/edo-concept-test/';
const words = JSON.parse(fs.readFileSync(dir + 'words.json', 'utf8'));
const plan = JSON.parse(fs.readFileSync(dir + 'plan.draft.json', 'utf8')).assets;
const K = edoKit({words, dir, P, plan});
const {E, beat: b} = K;

E.name(b(0, 10), {name: [0, 1], media: ['B01', 'B01b', 'B01c']}); // b01 E02 · Elon Musk went on his honeymoon as the CEO of PayPal.
E.line(b(11, 21), {media: ['B02', 'B02b', 'B02c', 'B02d', 'B02e', 'B02f'], at: [11, 13, 14, 17, 19, 20]}); // b02 E01 · And while he was gone, his own team pushed him out.
E.line(b(22, 26), {media: ['B03', 'B03b'], at: [22, 23]}); // b03 E01 · They went to the board
E.line(b(27, 32), {media: ['B04', 'B04b'], at: [27, 30]}); // b04 E01 · and Peter Thiel took his job.
E.stat(b(33, 41), {value: '$1.5', unit: 'billion', word: 40, media: ['B05', 'B05b', 'B05c']}); // b05 E03 · Two years later, eBay bought PayPal for $1.5 billion
E.line(b(42, 49), {media: ['B06', 'B06b', 'B06c', 'B06d', 'B06e'], at: [42, 43, 45, 46, 48]}); // b06 E01 · and suddenly a lot of them were rich.
E.pivot(b(50, 56)); // b07 E05 · And this is where it gets crazy.
E.line(b(57, 64), {media: ['B08', 'B08b', 'B08c', 'B08d'], at: [57, 58, 60, 61]}); // b08 E01 · Musk put his money into SpaceX and Tesla.
E.line(b(65, 71), {media: ['B09', 'B09b', 'B09c'], at: [65, 67, 68]}); // b09 E01 · Teal wrote Facebook its first outside check,
E.stat(b(72, 79), {value: '$500,000', word: 72, media: ['B10', 'B10b', 'B10c']}); // b10 E03 · $500,000, and made over a billion from it.
E.stat(b(80, 89), {value: '$26', unit: 'billion', word: 88, media: ['B11', 'B11b', 'B11c']}); // b11 E03 · Reid Hoffman started LinkedIn, which Microsoft bought for $26 billion.
E.logo(b(90, 94), {logo: 'img/TODO_logo.png', word: 91, media: 'B12'}); // b12 E07 · Three PayPal guys started YouTube
E.stat(b(95, 102), {value: '$1.65', unit: 'billion', word: 101, media: ['B13', 'B13b', 'B13c']}); // b13 E03 · and sold it to Google for $1.65 billion.
E.logo(b(103, 109), {logo: 'img/TODO_logo.png', word: 105, media: 'B14'}); // b14 E07 · Then came Yelp, Palantir, Yammer, and Affirm.
E.year(b(110, 120), {value: 2007, word: 111, media: ['B15', 'B15b']}); // b15 E04 · In 2007, Fortune put them in a bar in San Francisco,
E.title(b(121, 129), {from: 127, media: 'B16'}); // b16 E08 · dressed like gangsters, and called them the PayPal Mafia.
E.line(b(130, 136), {media: ['B17', 'B17b', 'B17c'], at: [130, 131, 134]}); // b17 E01 · And Musk wasn't even in the photo.
E.line(b(137, 143), {media: ['B18', 'B18b']}) /* time jump without a year: TODO E.year({value, from}) */; // b18 E04 · A year later, Musk was almost broke,
E.stat(b(144, 151), {value: '$20', unit: 'million', word: 148, media: ['B19', 'B19b', 'B19c']}); // b19 E03 · and Teal's fund put $20 million into SpaceX,
E.line(b(152, 159), {media: ['B20', 'B20b', 'B20c', 'B20d', 'B20e'], at: [152, 153, 155, 156, 158]}); // b20 E01 · the company of the guy they pushed out.
E.line(b(160, 164), {media: ['B21', 'B21b', 'B21c'], at: [160, 162, 163]}); // b21 E01 · They kept adding to it,
E.cta(b(165, 171), {media: 'B22'}); // b22 E11 · and when SpaceX went public this June,
E.stat(b(172, 178), {value: '$50', unit: 'billion', word: 177, media: ['B23', 'B23b', 'B23c']}); // b23 E03 · that stake was worth over $50 billion.
E.cta(b(179, 189), {media: 'B24'}); // b24 E11 · Send this to the people you'd start your own mafia with.

// edo ends on the CTA held to the last frame: no end card, ~3 s after the last word.
const duration = +(words[words.length - 1].end + 3).toFixed(2);
const {shots, phrases} = K.finish(duration);
clampZoom(shots);
// 4:3 1440×1080 at 30 fps; grade, grain and caption timing come from the edo pack (src/style/packs.ts).
const sb = {title: 'edo-concept-test', fps: 30, width: 1440, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots, inserts: [], style: 'edo'};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`${shots.length} shots, ${phrases.length} phrases, ${duration} s`);
lint(sb);
