// Destockd (destockd.com): free visual search over ~41,000 shots cut from FedFlix — U.S. government films on the
// Internet Archive, public domain or unrestricted (destockd FAQ; no account, no attribution required). Archival B&W
// and colour film: machines, factories, labs, offices, crowds, 1940s–1990s. Check each film's source record
// (archive_url / national_archives_url) before commercial use: old films can carry third-party material.
//
// Find: node tools/destockd.mjs <slug> find "<what is on screen>" [--n 12] [--color bw|color]
//       → public/projects/<slug>/stock/destockd/<query>/ (keyframes + sheet.jpg, row-major from 0) and results.json
// Get:  node tools/destockd.mjs <slug> get "<film>" <shot> <name> [--from s] [--to s] [--format edo]
//       → public/projects/<slug>/stock/<name>.mp4 (1920x1080 @25 fps, or 1440x1080 @30 fps with --format edo; no audio)
//         + a line in CREDITS.md
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {conformFormat, conformVf} from './sourcing-lib.mjs';

const API = 'https://www.destockd.com/api';
const [slug, cmd, ...rest] = process.argv.slice(2);
const dir = path.join('public', 'projects', slug ?? '');
const opt = (k, d) => {
  const i = rest.indexOf(`--${k}`);
  return i >= 0 ? rest[i + 1] : d;
};
const json = async (url) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
};
const save = async (url, file) => fs.writeFileSync(file, Buffer.from(await (await fetch(url)).arrayBuffer()));

if (cmd === 'find') {
  const q = rest[0];
  const n = Number(opt('n', 12));
  const color = opt('color');
  const {results} = await json(`${API}/search?${new URLSearchParams({q, count: String(n * 2)})}`);
  const hits = results.filter((r) => !color || r.color_type === color).slice(0, n);
  const out = path.join(dir, 'stock', 'destockd', q.replace(/[^a-z0-9]+/gi, '_').toLowerCase());
  fs.mkdirSync(out, {recursive: true});
  // Keyframes differ in size (4:3, 16:9, odd scans): fit each to one cell first, or the tile filter resets mid-sheet.
  for (const [i, h] of hits.entries()) {
    const kf = path.join(out, `${String(i).padStart(2, '0')}.jpg`);
    await save(new URL(h.keyframe, 'https://www.destockd.com').href, kf);
    execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', kf, '-vf', 'scale=360:240:force_original_aspect_ratio=decrease,pad=360:240:-1:-1,setsar=1', path.join(out, `t${String(i).padStart(2, '0')}.png`)]);
  }
  fs.writeFileSync(path.join(out, 'results.json'), JSON.stringify(hits, null, 1));
  const cols = Math.min(6, hits.length);
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-start_number', '0', '-i', path.join(out, 't%02d.png'),
    '-vf', `tile=${cols}x${Math.ceil(hits.length / cols)}:padding=4`, '-frames:v', '1', path.join(out, 'sheet.jpg')]);
  for (const i of hits.keys()) fs.rmSync(path.join(out, `t${String(i).padStart(2, '0')}.png`));
  hits.forEach((h, i) => console.log(`${i}\t${h.score}\t${h.color_type}\t${h.film}\t${h.shot}`));
  console.log(`sheet: ${path.join(out, 'sheet.jpg')}`);
} else if (cmd === 'get') {
  const [film, shot, name] = rest;
  const fmt = conformFormat(rest);
  const info =await json(`${API}/shot/${encodeURIComponent(film)}/${encodeURIComponent(shot)}`);
  fs.mkdirSync(path.join(dir, 'stock'), {recursive: true});
  const raw = path.join(dir, 'stock', `${name}.raw.mp4`);
  const outFile = path.join(dir, 'stock', `${name}.mp4`);
  await save(info.clip, raw);
  const win = [...(opt('from') ? ['-ss', opt('from')] : []), ...(opt('to') ? ['-to', opt('to')] : [])];
  // Archive film is mostly 4:3 inside burned-in pillarbox bars, and low-res: crop to the picture, fill the target frame
  // (16:9, or 4:3 with --format edo) by cropping, keep its softness (the reference leaves low-res low-res).
  const probe = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', raw, '-t', '2', '-vf', 'cropdetect=limit=24:round=2:reset=0', '-f', 'null', '-'], {encoding: 'utf8'});
  const det = [...String(probe.stderr).matchAll(/crop=(\d+):(\d+):(\d+):(\d+)/g)].pop();
  const [srcW, srcH] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', raw], {encoding: 'utf8'}).trim().split(/\r?\n/)[0].split(',').map(Number);
  const bars = det && (Number(det[1]) < srcW * 0.96 || Number(det[2]) < srcH * 0.96) ? `crop=${det[1]}:${det[2]}:${det[3]}:${det[4]},` : '';
  if (bars) console.log(`bars detected (${det[1]}x${det[2]} of ${srcW}x${srcH}), cropping`);
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...win, '-i', raw,
    '-vf', conformVf(fmt, bars),
    '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-an', outFile], {stdio: 'inherit'});
  fs.rmSync(raw, {force: true});
  const credits = path.join(dir, 'CREDITS.md');
  if (!fs.existsSync(credits)) fs.writeFileSync(credits, `# Credits — ${slug}\n\n`);
  fs.appendFileSync(credits, `- ${name}: Destockd / FedFlix "${film}" ${shot} (${info.color_type}) — ${info.archive_url}` +
    `${info.national_archives_url ? ` · NARA ${info.national_archives_url}` : ''} — public domain / unrestricted per Destockd; ${new Date().toISOString().slice(0, 10)}\n`);
  console.log(`saved ${outFile} (${fmt.label})`);
} else {
  console.log('usage: destockd.mjs <slug> find "<query>" [--n 12] [--color bw|color] | get "<film>" <shot> <name> [--from s] [--to s] [--format edo]');
}
