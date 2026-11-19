// "Receipts": real interview / news / film clips found with yt-dlp. Nothing is downloaded until the user approves it.
//
// Find:     node tools/receipts.mjs <slug> find "<query>" [--n 8] [--cc]   (--cc = YouTube Creative Commons filter)
//           → appends numbered candidates to public/projects/<slug>/RECEIPTS.md (status: PROPOSED)
// Download: node tools/receipts.mjs <slug> get <url> <from>-<to> <name> [--audio] [--format edo] [--fps 30]
//           → only for clips the user approved; trims to the window, conforms to 1920x1080 @25 fps
//             (--format edo: 1440x1080 @30 fps; --fps overrides the rate), keeps audio when --audio (source-audio
//             inserts), logs status: APPROVED+DOWNLOADED. Portrait sources conform to 1080x1920 instead (at the
//             format's fps).
// These clips are unlicensed third-party footage: the user decides on each one.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {conformFormat, conformVf} from './sourcing-lib.mjs';

const [slug, cmd, ...rest] = process.argv.slice(2);
const dir = path.join('public', 'projects', slug ?? '');
const ledger = path.join(dir, 'RECEIPTS.md');
const opt = (k, d) => {
  const i = rest.indexOf(`--${k}`);
  return i >= 0 ? rest[i + 1] : d;
};
if (!fs.existsSync(ledger)) fs.writeFileSync(ledger, `# Receipts ledger — ${slug}\n\nUnlicensed third-party clips. Each needs the user's OK before download.\n\n`);

if (cmd === 'find') {
  const q = rest[0];
  const n = opt('n', '8');
  // --cc: YouTube's own Creative Commons filter (CC BY uploads: reusable with credit). Everything else stays a
  // receipt that needs the user's per-clip OK.
  const cc = rest.includes('--cc');
  const target = cc ? `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}&sp=EgIwAQ%253D%253D` : `ytsearch${n}:${q}`;
  const out = execFileSync('yt-dlp', [target, '--flat-playlist', '--no-warnings', ...(cc ? ['--playlist-end', n] : []), '--print', '%(webpage_url)s\t%(title)s\t%(channel)s\t%(duration_string)s'], {encoding: 'utf8'});
  const rows = out.trim().split('\n').filter(Boolean).map((l) => l.split('\t'));
  let md = `## "${q}"${cc ? ' (Creative Commons filter: CC BY, credit the channel)' : ''}\n\n| # | title | channel | length | url | status |\n|---|---|---|---|---|---|\n`;
  rows.forEach(([url, title, ch, dur], i) => (md += `| ${i} | ${title} | ${ch} | ${dur} | ${url} | ${cc ? 'PROPOSED (CC BY)' : 'PROPOSED'} |\n`));
  fs.appendFileSync(ledger, md + '\n');
  console.log(md);
} else if (cmd === 'get') {
  const [url, win, name] = rest;
  const fmt = conformFormat(rest);
  if (opt('fps')) fmt.fps = Number(opt('fps'));
  const keepAudio = rest.includes('--audio');
  const [from, to] = win.split('-');
  fs.mkdirSync(path.join(dir, 'receipts'), {recursive: true});
  const raw = path.join(dir, 'receipts', `${name}.raw.mp4`);
  execFileSync('yt-dlp', ['--no-warnings', '-f', 'bv*[height<=1080]+ba/b[height<=1080]/b', '--download-sections', `*${from}-${to}`, '--force-keyframes-at-cuts', '--merge-output-format', 'mp4', '-o', raw, url], {stdio: 'inherit'});
  const outFile = path.join(dir, 'receipts', `${name}.mp4`);
  // Trailers often have letterbox bars burned in (2.22:1, 2.39:1): crop to the picture before filling 16:9.
  const probe = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', raw, '-t', '2', '-vf', 'cropdetect=limit=24:round=2:reset=0', '-f', 'null', '-'], {encoding: 'utf8'});
  const det = [...String(probe.stderr).matchAll(/crop=(\d+):(\d+):(\d+):(\d+)/g)].pop();
  const [srcW, srcH] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', raw], {encoding: 'utf8'}).trim().split(',').map(Number);
  // Only real letterbox bars (a full-width box shorter than the frame): on a dark-background video (a product demo on
  // black) cropdetect returns the small bright region, and cropping to it zooms the whole clip in.
  const bars = det && Number(det[2]) < srcH * 0.96 && Number(det[1]) >= srcW * 0.94 ? `crop=${det[1]}:${det[2]}:${det[3]}:${det[4]},` : '';
  if (bars) console.log(`letterbox detected (${det[1]}x${det[2]} of ${srcW}x${srcH}), cropping`);
  // Portrait sources (a vertical interview, a phone screen recording) stay portrait: 1080x1920, never cropped to the
  // landscape frame.
  const [ow, oh] = srcH > srcW * 1.2 ? [1080, 1920] : [fmt.w, fmt.h];
  execFileSync(
    'ffmpeg',
    ['-hide_banner', '-loglevel', 'error', '-y', '-i', raw, '-vf', conformVf(fmt, bars, [ow, oh]),
      '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', ...(keepAudio ? ['-c:a', 'aac', '-b:a', '192k', '-ar', '48000'] : ['-an']), outFile],
    {stdio: 'inherit'},
  );
  fs.rmSync(raw, {force: true});
  fs.appendFileSync(ledger, `- ${name}: ${url} [${from}–${to}] — APPROVED+DOWNLOADED ${new Date().toISOString().slice(0, 10)}${keepAudio ? ' (audio kept for insert)' : ''}\n`);
  console.log(`saved ${outFile} (${ow}x${oh} @${fmt.fps} fps)`);
} else {
  console.log('usage: receipts.mjs <slug> find "<query>" | get <url> <from>-<to> <name> [--audio] [--format edo] [--fps 30]');
}
