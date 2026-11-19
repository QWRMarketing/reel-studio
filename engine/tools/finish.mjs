// Render the storyboard at full quality and master the audio to the house loudness (−14 LUFS, tight range).
// Usage: node tools/finish.mjs <slug> [--draft | --master]
//   --draft  = half resolution, no mastering;  --master = skip the render, re-master out/<slug>_raw.mp4
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';

const [slug, ...rest] = process.argv.slice(2);
const draft = rest.includes('--draft');
fs.mkdirSync('out', {recursive: true});
const raw = path.join('out', `${slug}${draft ? '_draft' : '_raw'}.mp4`);
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
if (!rest.includes('--master')) {
  // Under parallel load the compositor intermittently fails to decode a frame ("No frame found at position …"):
  // retry once at half the concurrency before giving up. Props go in a file: the Windows shell strips JSON quotes.
  const props = path.join('out', `${slug}.props.json`);
  fs.writeFileSync(props, JSON.stringify({slug}));
  const render = (conc) =>
    execFileSync(
      npx,
      ['remotion', 'render', 'src/index.ts', 'Reel', raw, `--props=${props}`, '--crf', draft ? '23' : '16', ...(draft ? ['--scale=0.5'] : []), ...(conc ? [`--concurrency=${conc}`] : [])],
      {stdio: 'inherit', shell: process.platform === 'win32'},
    );
  try {
    render();
  } catch {
    console.log('render failed; retrying at --concurrency=2');
    render(2);
  }
}
if (draft) {
  console.log(`draft → ${raw}`);
  process.exit(0);
}
// Two-pass loudnorm: measure, then apply with the measured values (linear mode keeps the mix shape).
// loudnorm prints its JSON on stderr; ffmpeg ≥ 9 adds a summary line after it, so match the object itself.
const measure = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=5:print_format=json', '-f', 'null', '-'], {encoding: 'utf8'});
const m = JSON.parse(String(measure.stderr).match(/\{\s*"input_i"[\s\S]*?\}/)[0]);
console.log(`measured ${m.input_i} LUFS, LRA ${m.input_lra}, TP ${m.input_tp}`);
const out = path.join('out', `${slug}.mp4`);
execFileSync(
  'ffmpeg',
  ['-hide_banner', '-loglevel', 'error', '-y', '-i', raw, '-c:v', 'copy',
    '-af', `loudnorm=I=-14:TP=-1.5:LRA=5:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`,
    '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', out],
  {stdio: 'inherit'},
);
console.log(`final → ${out}`);
