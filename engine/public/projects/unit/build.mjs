import fs from 'node:fs';
const dir = new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const words = JSON.parse(fs.readFileSync(dir + '../demo/words.json', 'utf8')).slice(0, 15);
const D = 'projects/demo/img/';
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify({
  title: 'unit', fps: 25, width: 1920, height: 1080, duration: 4.1, voice: 'projects/demo/voice.mp3', words,
  phrases: [
    {from: 0, to: 2, layout: {mode: 'row', y: 0.5}},
    {from: 3, to: 8, layout: {mode: 'flank', y: 0.42, split: 3, gap: 0.42}, style: {'3': {size: 'XL'}, '6': {size: 'XL', color: 'red'}}},
    {from: 9, to: 14, layout: {mode: 'stack', align: 'left', x: 0.06, y: 0.5}, style: {'14': {size: 'XL', font: 'serif'}}},
  ],
  shots: [
    {kind: 'cutout-swap', start: 0, end: 2.8, cutout: D + 'stage_cut.png', outline: 'thin', transition: 'grid-blocks',
     backgrounds: [{src: D + 'machine.jpg', at: 0}, {src: D + 'map.jpg', at: 0.9}, {src: D + 'fab.jpg', at: 1.6}]},
    {kind: 'color-block', start: 2.8, end: 4.1, color: '#ee1c25', cutout: D + 'stage_cut.png', transition: 'invert'},
  ],
}, null, 1));
