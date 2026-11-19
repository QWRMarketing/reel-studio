// Animatic timing before a voice exists: estimate word timings from script.txt at the house rate.
// Usage: node tools/estimate-words.mjs <slug> [--wps 3.1]
// Writes words.json, inserts.json and a silent voice.mp3 of the right length (replaced later by tools/tts.mjs).
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const [slug, ...rest] = process.argv.slice(2);
const i = rest.indexOf('--wps');
const WPS = i >= 0 ? Number(rest[i + 1]) : 3.1;
const GAP = 0.12;
const dir = path.join('public', 'projects', slug);
const lines = fs.readFileSync(path.join(dir, 'script.txt'), 'utf8').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

const words = [];
const inserts = [];
let t = 0;
for (const l of lines) {
  const m = l.match(/^\[INSERT\s+(\S+)\s+([\d.]+)-([\d.]+)\]$/i);
  if (m) {
    const duration = +m[3] - +m[2];
    inserts.push({src: m[1], at: +t.toFixed(3), trim: +m[2], duration: +duration.toFixed(3), db: 0});
    t += duration + GAP;
    continue;
  }
  const ws = l.split(/\s+/);
  // Spread the line's duration over its words by character count (longer words take longer).
  const lineDur = ws.length / WPS;
  const chars = ws.reduce((a, w) => a + w.replace(/[^\w$%.]/g, '').length + 1.5, 0);
  for (const w of ws) {
    const d = (lineDur * (w.replace(/[^\w$%.]/g, '').length + 1.5)) / chars;
    words.push({text: w, start: +t.toFixed(3), end: +(t + d * 0.9).toFixed(3)});
    t += d;
  }
  t += GAP;
}
fs.writeFileSync(path.join(dir, 'words.json'), JSON.stringify(words, null, 1));
fs.writeFileSync(path.join(dir, 'inserts.json'), JSON.stringify(inserts, null, 1));
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', String(t + 3.5), '-b:a', '128k', path.join(dir, 'voice.mp3')]);
console.log(`${words.length} words, ${inserts.length} inserts, VO ends at ${t.toFixed(1)} s (estimated, ${WPS} w/s)`);
