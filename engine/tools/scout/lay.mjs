// Re-tile storyboard sheets into one labelled image: each tile stamped with its approximate time.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const [name, dur, cols = '3', rows = '3', perRow = '9'] = process.argv.slice(2);
const sheets = fs.readdirSync(name).filter((f) => f.endsWith('.jpg')).sort();
const tiles = sheets.length * +cols * +rows;
const step = +dur / tiles;
const out = [];
sheets.forEach((s, si) => {
  // stamp each tile on the sheet with its time
  const [W, H] = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', `${name}/${s}`], {encoding: 'utf8'}).trim().split(',').map(Number);
  const tw = W / +cols, th = H / +rows;
  const dt = [];
  for (let r = 0; r < +rows; r++) for (let c = 0; c < +cols; c++) {
    const t = (si * +cols * +rows + r * +cols + c) * step;
    dt.push(`drawtext=fontfile=arial.ttf:text='${t.toFixed(0)}s':x=${c * tw + 4}:y=${r * th + 4}:fontsize=${Math.round(th / 8)}:fontcolor=yellow:box=1:boxcolor=black@0.7`);
  }
  const o = `${name}/L${s}`;
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', `${name}/${s}`, '-vf', dt.join(','), o]);
  out.push(o);
});
const per = Math.min(+perRow, out.length);
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...out.flatMap((o) => ['-i', o]), '-filter_complex',
  `${out.map((_, i) => `[${i}]scale=640:-2[v${i}]`).join(';')};${out.map((_, i) => `[v${i}]`).join('')}xstack=inputs=${out.length}:layout=${out.map((_, i) => `${(i % 3) * 640}_${Math.floor(i / 3) * 360}`).join('|')}:fill=gray`,
  `${name}_all.jpg`]);
console.log(`${name}_all.jpg (${tiles} tiles, ${step.toFixed(2)} s/tile)`);
