import fs from 'node:fs';
const dir = new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const words = JSON.parse(fs.readFileSync(dir + '../demo/words.json', 'utf8')).slice(0, 49);
const D = 'projects/demo/';
const img = (n) => ({src: `${D}img/${n}.jpg`});
const sb = {
  title: 'P1 feature test', fps: 25, width: 1920, height: 1080, duration: 15.6, voice: `${D}voice.mp3`, words,
  phrases: [
    {from: 0, to: 2, layout: {mode: 'row', y: 0.5}},
    {from: 3, to: 8, behind: true, layout: {mode: 'center', y: 0.42}, style: {'3': {size: 'XXL', upper: true}}},
    {from: 9, to: 14, layout: {mode: 'center', y: 0.86}, style: {'14': {size: 'XL', fill: 'rgb-split'}}},
    {from: 15, to: 23, layout: {mode: 'free', x: 0.05, y: 0.12, align: 'left'}, style: {'19': {size: 'L', fill: 'chrome', build: 'chars'}}},
    {from: 24, to: 30, color: 'charcoal', layout: {mode: 'free', x: 0.5, y: 0.08}, style: {'30': {size: 'M', mark: 'yellow'}}},
    {from: 31, to: 41, flicker: true, layout: {mode: 'free', x: 0.5, y: 0.9}, style: {'33': {size: 'M', fill: 'outline'}, '41': {size: 'M', weight: 'regular', tracking: -0.05}}},
    {from: 42, to: 48, layout: {mode: 'stack', align: 'left', x: 0.05, y: 0.55}, style: {'46': {size: 'XL', color: 'cyan'}}},
  ],
  shots: [
    {kind: 'still', start: 0, end: 2.8, media: {src: `${D}img/stage.jpg`, matte: `${D}img/stage_cut.png`}, camera: {scale: [1.0, 1.06]},
     overlays: [{media: {src: `${D}img/stage_cut.png`}, x: 0.84, y: 0.22, w: 0.22, at: 1.2, anim: 'spring', outline: 'sticker'}],
     annotations: [{type: 'ellipse', rect: [0.62, 0.05, 0.34, 0.36], at: 1.6}, {type: 'arrow', rect: [0.45, 0.25, 0.15, 0.2], at: 2.0}]},
    {kind: 'card', start: 2.8, end: 4.08, bg: 'black', transition: 'pixelate',
     card: {type: 'code', title: 'npc_rules.js', lines: ['if (crash) then spawnPolice()', 'if (fire) then panicCrowd()', 'if (gunshot) then flee()'], strikeAt: 0.9}},
    {kind: 'card', start: 4.08, end: 6.83, bg: 'blue', transition: 'light-leak',
     card: {type: 'chart', label: 'AR glasses shipments', values: [100, 118, 136, 190, 238], labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Q1'], unit: '%', theme: 'dark'},
     cursor: {path: [{at: 0, x: 0.3, y: 0.8}, {at: 1.6, x: 0.78, y: 0.32}], clicks: [1.7]}},
    {kind: 'card', start: 6.83, end: 8.4, bg: 'paper', transition: 'dissolve', overlap: 8,
     card: {type: 'list', title: 'Follow requests', scroll: [0, 3], active: [{row: 2, at: 0.6}, {row: 4, at: 1.1}],
       rows: ['hands', 'person', 'worker', 'stage', 'glasses', 'crt', 'fab', 'grid', 'map', 'bsod'].map((n, i) => ({avatar: `${D}img/${n}.jpg`, title: `student_${n}_${2017 + i}`, subtitle: 'Roosevelt High', right: 'Confirm'}))}},
    {kind: 'inset', start: 8.4, end: 9.72, bg: 'charcoal', transition: 'scanline', media: {src: `${D}clips/hands.mp4`, trim: 1},
     steps: [{at: 0, x: 0.5, y: 0.5, w: 0.3}, {at: 0.4, x: 0.5, y: 0.5, w: 0.5}, {at: 0.8, x: 0.5, y: 0.5, w: 0.75}]},
    {kind: 'space', start: 9.72, end: 11.84, transition: 'push-through', rect: {x: 0.5, y: 0.5, w: 0.75}, bg: 'black',
     items: [
       {media: img('crt'), x: 0, y: 0, w: 700, label: 'The PC era'}, {media: img('worker'), x: 900, y: -120, w: 700, label: 'The smartphone era'},
       {media: img('fab'), x: 1800, y: 60, w: 700, label: 'The chip era'}, {text: 'SOFTWARE', x: 400, y: 520, w: 150},
     ],
     keys: [{at: 0, x: 0, y: 0, zoom: 1.1}, {at: 0.9, x: 0, y: 40, zoom: 1.0}, {at: 1.15, x: 900, y: -100, zoom: 1.0}, {at: 2.1, x: 1800, y: 60, zoom: 1.05, rotY: -6}]},
    {kind: 'footage', start: 11.84, end: 14.0, media: {src: `${D}clips/assembly.mp4`}, transition: 'shrink', rect: {x: 0.8, y: 0.24, w: 0.3, hold: true},
     look: {texture: 'vhs', blur: [14, 0]}},
    {kind: 'end-card', start: 14.0, end: 15.6, logo: `${D}img/logo.svg`, bg: 'black'},
  ],
  music: {src: 'projects/features/bed.mp3', db: -12, fadeIn: 0.5, ducks: [{from: 4.1, to: 6.8, db: -12}], drops: [{from: 9.72, to: 11.0}], fadeOut: {from: 14.2, to: 15.6}},
  finish: {grain: 0.1, vignette: 0.38, saturation: 0.62, lift: 22},
};
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log('features storyboard:', sb.shots.length, 'shots');
