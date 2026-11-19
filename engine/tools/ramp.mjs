// Speed ramp: re-time a clip in segments (fast-forward that slams into real time, or real time into slow-mo).
// Usage: node tools/ramp.mjs <in.mp4> <out.mp4> --seg <srcStart>:<speed>[,<srcStart>:<speed>…] [--to <srcEnd>]
//   e.g. --seg 0:4,2.4:1 --to 3.4 → source 0–2.4 s plays at 4× (0.6 s), 2.4–3.4 s at 1× (1.0 s): a 1.6 s shot.
// Hard speed steps, like the reference (no interpolated curve): the change itself is the hit. No audio. 25 fps out.
import {execFileSync} from 'node:child_process';

const [input, output, ...rest] = process.argv.slice(2);
const opt = (k) => {
  const i = rest.indexOf(`--${k}`);
  return i >= 0 ? rest[i + 1] : undefined;
};
if (!input || !output || !opt('seg')) throw new Error('usage: node tools/ramp.mjs <in> <out> --seg 0:4,2.4:1 [--to 3.4]');
const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', input], {encoding: 'utf8'}).trim());
const segs = opt('seg').split(',').map((s) => s.split(':').map(Number));
const end = Number(opt('to') ?? dur);
const parts = segs.map(([start, speed], i) => {
  const stop = i < segs.length - 1 ? segs[i + 1][0] : end;
  return `[0:v]trim=start=${start}:end=${stop},setpts=(PTS-STARTPTS)/${speed}[v${i}]`;
});
const graph = `${parts.join(';')};${segs.map((_, i) => `[v${i}]`).join('')}concat=n=${segs.length}:v=1:a=0,fps=25,setsar=1[out]`;
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', input, '-filter_complex', graph, '-map', '[out]',
  '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-an', output], {stdio: 'inherit'});
const out = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', output], {encoding: 'utf8'}).trim());
console.log(`${output}: ${out.toFixed(2)} s (${segs.map(([s, v]) => `${s}s→${v}×`).join(', ')}, to ${end}s)`);
