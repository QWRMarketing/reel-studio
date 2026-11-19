// Internet Archive films (archive.org, no key): Prelinger Archives (ephemeral/industrial/home films), FedFlix,
// newsreels and more. Licence comes from each item's own metadata (licenseurl, then rights). It is called public domain
// only when the item says so (CC PD dedication / CC0 / PDM, or a "public domain" rights field): many Prelinger films are
// NOT public domain. Quality is often ~480p: leave it soft (the Metromedia reference leaves archive low-res).
//
// Find: node tools/archive.mjs <slug> find "<query>" [--collection prelinger] [--n 12]
//       → numbered items (id, year, title, licence) + public/projects/<slug>/stock/archive/<query>/sheet.jpg (thumbnails)
// Get:  node tools/archive.mjs <slug> get <identifier> <from>-<to> <name> [--format edo]   (seconds or mm:ss)
//       → public/projects/<slug>/stock/<name>.mp4 (1920x1080 @25 fps, or 1440x1080 @30 fps with --format edo; no audio,
//         bars cropped) + a CREDITS.md line with the item's real licence
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {conformFormat, conformVf, iaLicence} from './sourcing-lib.mjs';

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
const secs = (s) => s.split(':').reduce((a, v) => a * 60 + Number(v), 0);

if (cmd === 'find') {
  const q = rest[0];
  const n = Number(opt('n', 12));
  const coll = opt('collection');
  const query = `(${q}) AND mediatype:movies${coll ? ` AND collection:${coll}` : ''}`;
  const url = `https://archive.org/advancedsearch.php?${new URLSearchParams({q: query, rows: String(n), output: 'json'})}&fl[]=identifier&fl[]=title&fl[]=year&fl[]=licenseurl&fl[]=rights&fl[]=collection`;
  const docs = (await json(url)).response.docs;
  const out = path.join(dir, 'stock', 'archive', q.replace(/[^a-z0-9]+/gi, '_').toLowerCase());
  fs.mkdirSync(out, {recursive: true});
  for (const [i, d] of docs.entries()) {
    const f = path.join(out, `t${String(i).padStart(2, '0')}.jpg`);
    try {
      fs.writeFileSync(f, Buffer.from(await (await fetch(`https://archive.org/services/img/${d.identifier}`)).arrayBuffer()));
      execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', f, '-vf', 'scale=360:240:force_original_aspect_ratio=decrease,pad=360:240:-1:-1,setsar=1', f.replace('.jpg', '.png')]);
    } catch {
      execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=0x222222:s=360x240', '-frames:v', '1', f.replace('.jpg', '.png')]);
    }
    console.log(`${i}\t${d.identifier}\t${d.year ?? ''}\t${(d.title ?? '').slice(0, 70)}\t${iaLicence(d).label}`);
  }
  if (docs.length) {
    const cols = Math.min(6, docs.length);
    execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-start_number', '0', '-i', path.join(out, 't%02d.png'),
      '-vf', `tile=${cols}x${Math.ceil(docs.length / cols)}:padding=4`, '-frames:v', '1', path.join(out, 'sheet.jpg')]);
    console.log(`sheet: ${path.join(out, 'sheet.jpg')}`);
  }
} else if (cmd === 'get') {
  const [id, win, name] = rest;
  const fmt = conformFormat(rest);
  const [from, to] = win.split('-').map(secs);
  const meta = await json(`https://archive.org/metadata/${id}`);
  // Prefer an h.264 derivative (seekable over HTTP); fall back to any MPEG4 / ogv.
  const files = meta.files.filter((f) => /\.(mp4|mpeg4|ogv|mov)$/i.test(f.name));
  const pick = files.find((f) => /h\.264/i.test(f.format ?? '')) ?? files.find((f) => /mpeg4/i.test(f.format ?? '')) ?? files[0];
  if (!pick) throw new Error(`no video file in ${id}`);
  const src = `https://archive.org/download/${id}/${encodeURIComponent(pick.name)}`;
  fs.mkdirSync(path.join(dir, 'stock'), {recursive: true});
  const raw = path.join(dir, 'stock', `${name}.raw.mp4`);
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(from), '-to', String(to), '-i', src, '-c:v', 'libx264', '-crf', '16', '-an', raw], {stdio: 'inherit'});
  const probe = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', raw, '-t', '2', '-vf', 'cropdetect=limit=24:round=2:reset=0', '-f', 'null', '-'], {encoding: 'utf8'});
  const det = [...String(probe.stderr).matchAll(/crop=(\d+):(\d+):(\d+):(\d+)/g)].pop();
  const [w, h] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', raw], {encoding: 'utf8'}).trim().split(/\r?\n/)[0].split(',').map(Number);
  const bars = det && (Number(det[1]) < w * 0.96 || Number(det[2]) < h * 0.96) ? `crop=${det[1]}:${det[2]}:${det[3]}:${det[4]},` : '';
  const outFile = path.join(dir, 'stock', `${name}.mp4`);
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', raw, '-vf', conformVf(fmt, bars),
    '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-an', outFile], {stdio: 'inherit'});
  fs.rmSync(raw, {force: true});
  // Was `licenseurl ?? rights ?? isPrelinger ? 'public domain…' : …`: `?:` binds looser than `??`, so any item with a
  // licence field was logged as public domain. Now the label is the item's own licence/rights.
  const {label: lic, publicDomain} = iaLicence(meta.metadata);
  const credits = path.join(dir, 'CREDITS.md');
  if (!fs.existsSync(credits)) fs.writeFileSync(credits, `# Credits — ${slug}\n\n`);
  fs.appendFileSync(credits, `- ${name}: Internet Archive "${meta.metadata.title}" (${meta.metadata.year ?? meta.metadata.date ?? 'n.d.'}) [${win}] — https://archive.org/details/${id} — ${lic}; ${new Date().toISOString().slice(0, 10)}\n`);
  console.log(`saved ${outFile} (${fmt.label}, from ${pick.name})\nlicence: ${lic}`);
  if (!publicDomain) console.warn('WARNING: not confirmed public domain. Check the licence above before using this clip.');
} else {
  console.log('usage: archive.mjs <slug> find "<query>" [--collection prelinger] [--n 12] | get <identifier> <from>-<to> <name> [--format edo]');
}
