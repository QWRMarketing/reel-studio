// Master a Kino export to the house loudness, exactly like tools/finish.mjs does for Remotion renders:
// two-pass loudnorm to −14 LUFS, TP −1.5 dBTP, LRA 5 (linear mode keeps the mix shape); the picture is copied untouched.
// Usage (from the engine folder): node public/projects/gta-full/kino/master.mjs out/gta-full_kino_v2.mp4 out/gta-full.mp4
import {execFileSync, spawnSync} from 'node:child_process';

const [raw, out] = process.argv.slice(2);
if (!raw || !out) throw new Error('usage: node master.mjs <kino export.mp4> <master.mp4>');
const LN = 'loudnorm=I=-14:TP=-1.5:LRA=5';
const measure = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', raw, '-af', `${LN}:print_format=json`, '-f', 'null', '-'], {encoding: 'utf8'});
const m = JSON.parse(String(measure.stderr).match(/\{\s*"input_i"[\s\S]*?\}/)[0]);
console.log(`measured ${m.input_i} LUFS, LRA ${m.input_lra}, TP ${m.input_tp}`);
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', raw, '-c:v', 'copy',
  '-af', `${LN}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`,
  '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-movflags', '+faststart', out], {stdio: 'inherit'});
console.log(`master → ${out}`);
