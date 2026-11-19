// Measure a render against the house numbers and make a 1-fps contact sheet to look at.
// Usage: node tools/qa.mjs <video.mp4> [words.json] [--style edo]
// Targets come from the Metromedia study (STYLE.md §Pacing/§Finish), or the edo study with --style edo.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';

const argv = process.argv.slice(2);
const si = argv.indexOf('--style');
const style = si >= 0 ? argv.splice(si, 2)[1] : 'metromedia';
const [video, wordsFile] = argv;
// ffmpeg prints analysis to stderr; return both streams.
const runErr = (args) => {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...args], {encoding: 'utf8', maxBuffer: 1 << 26});
  return (r.stdout ?? '') + (r.stderr ?? '');
};
const run = runErr;

const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video], {encoding: 'utf8'}).trim());
const sceneLog = runErr(['-i', video, '-map', '0:v:0', '-vf', "select='gt(scene,0.25)',showinfo", '-f', 'null', '-']);
const cuts = [...sceneLog.matchAll(/pts_time:([\d.]+)/g)].map((m) => Number(m[1]));
const pts = [0, ...cuts, dur];
const shots = pts.slice(1).map((p, i) => p - pts[i]).sort((a, b) => a - b);
const median = shots[Math.floor(shots.length / 2)];
const under1 = shots.filter((s) => s < 1).length / shots.length;
const maxHold = shots[shots.length - 1];
// Rhythm: Metromedia swings between flash bursts and long holds (shot-length CV 0.89–1.07 across 8 reels); an even
// cadence (CV ≈ 0.6) reads as machine-cut even when the median is right.
const meanShot = shots.reduce((a, b) => a + b, 0) / shots.length;
const cv = Math.sqrt(shots.reduce((a, b) => a + (b - meanShot) ** 2, 0) / shots.length) / meanShot;

const loud = runErr(['-i', video, '-map', '0:a:0', '-af', 'ebur128=peak=true', '-f', 'null', '-']);
const I = Number(loud.match(/I:\s+(-?[\d.]+) LUFS/g)?.pop()?.match(/-?[\d.]+/)?.[0]);
const LRA = Number(loud.match(/LRA:\s+([\d.]+) LU/g)?.pop()?.match(/[\d.]+/)?.[0]);
const TP = Number(loud.match(/Peak:\s+(-?[\d.]+) dBFS/g)?.pop()?.match(/-?[\d.]+/)?.[0]);
// Dropouts: black (> 0.1 s), frozen picture (> 1.5 s), silence (> 0.6 s under −40 dB).
const blacks = [...runErr(['-i', video, '-map', '0:v:0', '-vf', 'blackdetect=d=0.1:pix_th=0.10', '-f', 'null', '-']).matchAll(/black_start:([\d.]+)/g)].map((m) => Number(m[1]));
const freezes = [...runErr(['-i', video, '-map', '0:v:0', '-vf', 'freezedetect=n=-60dB:d=1.5', '-f', 'null', '-']).matchAll(/freeze_start: ([\d.]+)/g)].map((m) => Number(m[1]));
const silences = [...runErr(['-i', video, '-map', '0:a:0', '-af', 'silencedetect=n=-40dB:d=0.6', '-f', 'null', '-']).matchAll(/silence_start: ([\d.]+)/g)].map((m) => Number(m[1]));

const stats = runErr(['-i', video, '-map', '0:v:0', '-vf', 'fps=2,scale=320:-2,signalstats,metadata=print:file=-', '-f', 'null', '-']);
const avg = (k) => {
  const v = [...stats.matchAll(new RegExp(`lavfi.signalstats.${k}=([\\d.]+)`, 'g'))].map((m) => Number(m[1]));
  return v.reduce((a, b) => a + b, 0) / Math.max(1, v.length);
};

let wps = NaN;
let maxGap = NaN;
if (wordsFile && fs.existsSync(wordsFile)) {
  const w = JSON.parse(fs.readFileSync(wordsFile, 'utf8'));
  wps = w.length / (w[w.length - 1].end - w[0].start);
  maxGap = Math.max(...w.slice(1).map((x, i) => x.start - w[i].end));
}

// Targets: the 8 measured Metromedia reels (p10–p90, see study/critic/BASELINE.md) unless noted; edo: the 5 case-file
// reels (study/edo/critic/BASELINE.md) — faster, darker, real breathers in the VO, black pivot slates.
const EDO = {
  'median shot (s)': [0.45, 0.9], 'shots < 1 s (%)': [60, 92], 'shot-length variation (CV)': [0.55, 1.05], 'longest hold (s)': [2.8, 6.5],
  'words / s': [2.7, 3.3], 'longest VO gap (s)': [0, 3], 'brightness avg (Y)': [30, 80], 'black floor (Y 10th pct)': [4, 30],
  'black dropouts > 0.1 s': [0, 4], 'frozen picture > 1.5 s': [0, 2], 'silences > 0.6 s': [0, 3],
};
const rows = [
  ['median shot (s)', median, 0.4, 1.3],
  ['shots < 1 s (%)', under1 * 100, 45, 90],
  ['shot-length variation (CV)', cv, 0.8, 1.2],
  ['longest hold (s)', maxHold, 4, 7.5],
  ['words / s', wps, 3.0, 3.7],
  ['longest VO gap (s)', maxGap, 0, 0.45],
  ['loudness (LUFS)', I, -15, -13],
  ['true peak (dBTP)', TP, -9, -1],
  ['loudness range (LU)', LRA, 0, 6],
  ['saturation avg', avg('SATAVG'), 3, 13],
  ['brightness avg (Y)', avg('YAVG'), 55, 100],
  ['black floor (Y 10th pct)', avg('YLOW'), 30, 75],
  ['black dropouts > 0.1 s', blacks.length, 0, 0],
  ['frozen picture > 1.5 s', freezes.length, 0, 1],
  ['silences > 0.6 s', silences.length, 0, 0],
];
if (style === 'edo') for (const r of rows) if (EDO[r[0]]) [r[2], r[3]] = EDO[r[0]];
console.log(`QA ${path.basename(video)} · ${dur.toFixed(1)} s · ${shots.length} shots · ${style} targets`);
for (const [k, v, lo, hi] of rows) {
  const ok = Number.isNaN(v) ? 'n/a ' : v >= lo && v <= hi ? 'PASS' : 'WARN';
  console.log(`${ok}  ${k.padEnd(28)} ${Number.isNaN(v) ? '-' : v.toFixed(2).padStart(7)}   target ${lo}–${hi}`);
}
const at = (xs) => xs.map((t) => t.toFixed(2)).join(', ');
if (blacks.length) console.log(`      black at ${at(blacks)}`);
if (freezes.length) console.log(`      frozen at ${at(freezes)}`);
if (silences.length) console.log(`      silent at ${at(silences)}`);
console.log('Next: the machine critic (tools/critic/) ranks abrupt cuts against the references — see SKILL.md step 9.');
const sheet = video.replace(/\.mp4$/, '_sheet.jpg');
run(['-y', '-i', video, '-vf', "fps=1,scale=480:-2,drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='%{pts\\:hms}':x=6:y=6:fontsize=18:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=6x6:padding=3", '-frames:v', '1', sheet]);
console.log(`contact sheet → ${sheet}`);
