// Artlist bridge. Artlist's licence forbids automated downloads, so the user downloads by hand; this tool
// (1) writes the shot list with search links, and (2) indexes whatever the user dropped into the folder.
//
// Shot list: node tools/artlist.mjs <slug> shotlist      (reads public/projects/<slug>/needs.json)
// Index:     node tools/artlist.mjs <slug> index [--from "%USERPROFILE%/Downloads/Artlist"]
//
// needs.json: [{"shot": "s07", "query": "chip fab cleanroom wafer", "secs": 3, "note": "macro, cold light"}]
// index conforms each clip to 1920x1080 @25 fps into public/projects/<slug>/artlist/, writes artlist/index.json
// (name, duration, size) and a 1-frame-per-clip contact sheet artlist/index.jpg to look at before planning.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const [slug, cmd, ...rest] = process.argv.slice(2);
const opt = (k, d) => {
  const i = rest.indexOf(`--${k}`);
  return i >= 0 ? rest[i + 1] : d;
};
const dir = path.join('public', 'projects', slug ?? '');
const adir = path.join(dir, 'artlist');
fs.mkdirSync(adir, {recursive: true});

if (cmd === 'shotlist') {
  const needs = JSON.parse(fs.readFileSync(path.join(dir, 'needs.json'), 'utf8'));
  let md = `# Artlist shot list — ${slug}\n\nDownload each (1080p or 4K), rename to the shot id, and drop into \`${adir.replace(/\\/g, '/')}\` (or your Artlist downloads folder).\n\n| shot | search | length | note |\n|---|---|---|---|\n`;
  for (const n of needs) {
    const url = `https://artlist.io/stock-footage/search?terms=${encodeURIComponent(n.query)}`;
    md += `| ${n.shot} | [${n.query}](${url}) | ≥${n.secs ?? 3}s | ${n.note ?? ''} |\n`;
  }
  fs.writeFileSync(path.join(dir, 'ARTLIST_SHOTLIST.md'), md);
  console.log(md);
} else if (cmd === 'index') {
  const from = opt('from', adir);
  const files = fs.readdirSync(from).filter((f) => /\.(mp4|mov|m4v|webm)$/i.test(f) && !f.endsWith('.c.mp4'));
  const index = [];
  for (const f of files) {
    const name = f.replace(/\.[^.]+$/, '').replace(/[^\w-]+/g, '_').slice(0, 60);
    const out = path.join(adir, `${name}.c.mp4`);
    if (!fs.existsSync(out)) {
      execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', path.join(from, f), '-vf', 'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=25,setsar=1', '-an', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', out], {stdio: 'inherit'});
    }
    const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], {encoding: 'utf8'}).trim());
    index.push({name, file: `projects/${slug}/artlist/${name}.c.mp4`, source: f, duration: +dur.toFixed(2)});
  }
  fs.writeFileSync(path.join(adir, 'index.json'), JSON.stringify(index, null, 1));
  if (index.length) {
    const inputs = index.flatMap((c) => ['-ss', String(Math.min(1, c.duration / 2)), '-i', path.join(adir, `${c.name}.c.mp4`)]);
    const n = index.length;
    const cols = Math.min(4, n);
    const rows = Math.ceil(n / cols);
    const labels = index.map((c, i) => `[${i}:v]scale=480:270,drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='${c.name}':x=6:y=6:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.7[v${i}]`).join(';');
    const pads = Array.from({length: cols * rows - n}, (_, i) => `color=c=gray:s=480x270:d=1[p${i}]`).join(';');
    const all = [...index.map((_, i) => `[v${i}]`), ...Array.from({length: cols * rows - n}, (_, i) => `[p${i}]`)].join('');
    const layout = Array.from({length: cols * rows}, (_, i) => `${(i % cols) * 480}_${Math.floor(i / cols) * 270}`).join('|');
    execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...inputs, '-filter_complex', `${labels}${pads ? ';' + pads : ''};${all}xstack=inputs=${cols * rows}:layout=${layout}`, '-frames:v', '1', path.join(adir, 'index.jpg')], {stdio: 'inherit'});
  }
  console.log(`${index.length} clips indexed → ${path.join(adir, 'index.json')}`);
} else {
  console.log('usage: artlist.mjs <slug> shotlist | index [--from <folder>]');
}
