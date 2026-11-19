// Draft written by tools/concept.mjs — one template macro per beat (BEATS.md). Edit into build.mjs: confirm the
// templates, fill the TODOs, replace asset descriptions in plan.json with sourced files.
import fs from 'node:fs';
import {edoKit} from '../../../tools/templates-edo.mjs';
import {autoDips, clampZoom, lint} from '../../../tools/plan-kit.mjs';

const dir = new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const P = 'projects/flam/';
const words = JSON.parse(fs.readFileSync(dir + 'words.json', 'utf8'));
const plan = JSON.parse(fs.readFileSync(dir + 'plan.json', 'utf8')).assets;
const K = edoKit({words, dir, P, plan});
const {E, beat: b} = K;

E.line(b(0, 13), {media: ['B01', 'B01b', 'B01c', 'B01d', 'B01e', 'B01f', 'B01g', 'B01h'], at: [0, 1, 3, 4, 7, 9, 10, 12]}); // b01 E01 · Google and Pokémon GO's makers are racing to map the entire world in 3D.
E.name(b(14, 24), {name: [17, 17], media: ['B02', 'B02b', 'B02c']}); // b02 E02 · A founder from Bengaluru bet they are building the wrong half.
E.name(b(25, 27), {name: [26, 27], media: ['B03', 'B03b', 'B03c']}); // b03 E02 · Meet Shourya Agarwal.
E.line(b(28, 33), {media: ['B04', 'B04b'], at: [28, 31]}); // b04 E01 · His first startup made picture postcards.
E.year(b(34, 44), {value: 2016, word: 35, media: ['B05', 'B05b']}); // b05 E04 · In 2016, Pokémon GO had millions chasing creatures down real streets.
E.line(b(45, 49), {media: ['B06', 'B06b', 'B06c'], at: [45, 46, 48]}); // b06 E01 · None of them were there.
E.line(b(50, 54), {media: ['B07', 'B07b', 'B07c'], at: [50, 52, 53]}); // b07 E01 · Niantic tried to own that.
E.logo(b(55, 57), {logo: 'img/TODO_logo.png', word: 57, media: 'B08'}); // b08 E07 · Bought 8th Wall.
E.line(b(58, 63), {media: ['B09', 'B09b', 'B09c'], at: [58, 60, 61]}); // b09 E01 · AR in the browser. No app.
E.stat(b(64, 70), {value: '$3.85', unit: 'billion', word: 69, media: ['B10', 'B10b', 'B10c']}); // b10 E03 · Then sold Pokémon GO for $3.85 billion.
E.line(b(71, 73), {media: ['B11'], at: [71]}); // b11 E01 · Kept the map.
E.line(b(74, 82), {media: ['B12', 'B12b', 'B12c', 'B12d', 'B12e'], at: [74, 76, 77, 79, 80]}); // b12 E01 · This February, it locked 8th Wall's logins for good.
E.line(b(83, 85), {media: ['B13', 'B13b'], at: [83, 84]}); // b13 E01 · Google went further.
E.line(b(86, 94), {media: ['B14', 'B14b', 'B14c', 'B14d', 'B14e'], at: [86, 88, 89, 91, 92]}); // b14 E01 · Point a phone at any street it has photographed.
E.line(b(95, 98), {media: ['B15', 'B15b'], at: [95, 96]}); // b15 E01 · It knows the building.
E.line(b(99, 104), {media: ['B16', 'B16b', 'B16c'], at: [99, 101, 102]}); // b16 E01 · And which way you are facing.
E.line(b(105, 110), {media: ['B17', 'B17b', 'B17c'], at: [105, 106, 109]}); // b17 E01 · Here's what both of them skipped.
E.line(b(111, 118), {media: ['B18', 'B18b', 'B18c', 'B18d'], at: [111, 114, 116, 117]}); // b18 E01 · A map tells the phone where it is.
E.line(b(119, 123), {media: ['B19', 'B19b', 'B19c'], at: [119, 121, 122]}); // b19 E01 · It cannot put anything there.
E.line(b(124, 130), {media: ['B20', 'B20b', 'B20c', 'B20d'], at: [124, 125, 127, 128]}); // b20 E01 · Shourya spent three years on that problem.
E.line(b(131, 136), {media: ['B21', 'B21b', 'B21c'], at: [131, 133, 134]}); // b21 E01 · 3D that opens from a link.
E.line(b(137, 139), {media: ['B22', 'B22b'], at: [137, 138]}); // b22 E01 · Under 300 milliseconds.
E.line(b(140, 145), {media: ['B23', 'B23b', 'B23c'], at: [140, 142, 143]}); // b23 E01 · Scan a code on a billboard.
E.line(b(146, 152), {media: ['B24', 'B24b', 'B24c'], at: [146, 147, 150]}); // b24 E01 · The product lands in front of you.
E.stat(b(153, 161), {value: '3', word: 159, media: ['B25', 'B25b', 'B25c']}); // b25 E03 · Flam's campaigns have reached three hundred eighty million people.
E.line(b(162, 167), {media: ['B26', 'B26b', 'B26c'], at: [162, 164, 165]}); // b26 E01 · Officially, Flam was still in stealth.
E.line(b(168, 173), {media: ['B27', 'B27b', 'B27c', 'B27d'], at: [168, 169, 171, 172]}); // b27 E01 · One of its customers was Google.
E.stat(b(174, 177), {value: '$40', unit: 'million', word: 176, media: ['B28', 'B28b', 'B28c']}); // b28 E03 · This September, $40 million.
E.cta(b(178, 184), {media: 'B29'}); // b29 E11 · Shah Rukh Khan's family office came in.
E.cta(b(185, 191), {media: 'B30'}); // b30 E11 · Everyone is racing to own the map.
E.cta(b(192, 198), {media: 'B31'}); // b31 E11 · Shourya is selling what stands on it.

// edo ends on the CTA held to the last frame: no end card, ~3 s after the last word.
const duration = +(words[words.length - 1].end + 3).toFixed(2);
const {shots, phrases} = K.finish(duration);
clampZoom(shots);
// 4:3 1440×1080 at 30 fps; grade, grain and caption timing come from the edo pack (src/style/packs.ts).
const sb = {title: 'flam', fps: 30, width: 1440, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots, inserts: [], style: 'edo'};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(`${shots.length} shots, ${phrases.length} phrases, ${duration} s`);
lint(sb);
