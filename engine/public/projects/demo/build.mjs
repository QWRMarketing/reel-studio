import fs from 'node:fs';
const dir = new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const words = JSON.parse(fs.readFileSync(dir + 'words.json', 'utf8')).slice(0, 49);
const P = 'projects/demo/';
const img = (n) => ({src: `${P}img/${n}.jpg`});
const sb = {
  title: 'XR demo (engine smoke test)', fps: 25, width: 1920, height: 1080, duration: 15.6,
  voice: `${P}voice.mp3`, words, fontPreset: 'helvetica',
  phrases: [
    {from: 0, to: 2, layout: {mode: 'row', y: 0.5}},
    {from: 3, to: 8, color: 'charcoal', layout: {mode: 'flank', y: 0.5, split: 3, gap: 0.3}, style: {'3': {size: 'XL'}, '6': {size: 'XL'}}},
    {from: 9, to: 14, layout: {mode: 'center', y: 0.5}, style: {'14': {size: 'XL', font: 'serif'}}},
    {from: 15, to: 23, layout: {mode: 'free', x: 0.06, y: 0.5, align: 'left'}, style: {'17': {size: 'L'}, '18': {size: 'L'}, '19': {size: 'XL'}, '20': {size: 'XL'}}},
    {from: 24, to: 30, layout: {mode: 'row', y: 0.5}, style: {'30': {size: 'M'}}},
    {from: 31, to: 34, layout: {mode: 'flank', y: 0.5, split: 2, gap: 0.08}, style: {'32': {size: 'L'}, '33': {size: 'L'}, '34': {size: 'L'}}},
    {from: 35, to: 41, color: 'charcoal', layout: {mode: 'free', x: 0.5, y: 0.1}, style: {'36': {size: 'M'}}},
    {from: 42, to: 48, layout: {mode: 'stack', align: 'right', x: 0.94, y: 0.5}, style: {'46': {size: 'XL', color: 'red'}}},
  ],
  shots: [
    {kind: 'mosaic', start: 0, end: 0.92, transition: 'grid-blocks', center: {src: `${P}clips/hands.mp4`},
     tiles: ['machine','person','grid','bsod','crt','worker','assembly','fab','stage','glasses','chip','map'].map(img), logic: 'LITERAL'},
    {kind: 'paper', start: 0.92, end: 2.8, items: [
      {media: img('map'), x: 0.5, y: 0.5, w: 0.34, frame: 'pin', rot: -2},
      {media: img('hands'), x: 0.78, y: 0.62, w: 0.16, frame: 'polaroid', rot: 6, at: 0.6}], logic: 'LITERAL'},
    {kind: 'slate', start: 2.8, end: 4.08, bg: 'black', transition: 'glitch', logic: 'EMOTION'},
    {kind: 'footage', start: 4.08, end: 6.83, media: {src: `${P}clips/hands.mp4`}, camera: {scale: [1.0, 1.12]}, transition: 'zoom-blur', logic: 'LITERAL'},
    {kind: 'burst', start: 6.83, end: 8.4, items: ['person','grid','glasses','stage','worker'].map(img), logic: 'LITERAL'},
    {kind: 'split', start: 8.4, end: 9.72, layout: '2x2', panes: ['grid','person','glasses','stage'].map(img), transition: 'flash', logic: 'RECEIPT'},
    {kind: 'card', start: 9.72, end: 11.84, bg: 'paper', card: {type: 'headline', outlet: 'TECH DESK', title: 'How India came to write the world\u2019s software', dek: 'The outsourcing boom of the PC era', image: `${P}img/crt.jpg`, highlight: 'software'}, logic: 'RECEIPT'},
    {kind: 'tilt-wall', start: 11.84, end: 14.0, landOn: 9, transition: 'whip',
     tiles: ['machine','person','grid','bsod','crt','worker','fab','stage','glasses'].map(img).concat([{src: `${P}clips/assembly.mp4`}]), logic: 'METAPHOR'},
    {kind: 'end-card', start: 14.0, end: 15.6, logo: `${P}img/logo.svg`, bg: 'white'},
  ],
  finish: {grain: 0.1, vignette: 0.38, saturation: 0.62, lift: 22},
};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log('storyboard written', sb.shots.length, 'shots');
