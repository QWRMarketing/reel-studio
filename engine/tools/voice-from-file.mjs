// Use a voice recorded or generated elsewhere (Artlist AI voice, your own mic, any TTS) instead of tools/tts.mjs.
// Usage: node tools/voice-from-file.mjs <slug> <voice file> [--wps 3.1] [--max-tempo 1.15] [--no-speed] [--hold n:s,…]
//
// 1. Tightens pauses to the house rate (no gap > 0.4 s: silences over 0.3 s are cut down to 0.12 s).
// 2. Nudges the pace toward ~3.1 words/s (pitch-preserving, at most 1.15×) unless --no-speed.
// 3. Forced-aligns the known script (tools/align_known.py), one entry per script word, so build.mjs indices hold.
// 4. Splices silent holes where [INSERT …] lines sit in script.txt.
// Writes public/projects/<slug>/voice.mp3, words.json, inserts.json (same outputs as tools/tts.mjs).
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const [slug, input, ...rest] = process.argv.slice(2);
if (!slug || !input) throw new Error('usage: node tools/voice-from-file.mjs <slug> <voice file> [--wps 3.1] [--no-speed]');
const wi = rest.indexOf('--wps');
const TARGET = wi >= 0 ? Number(rest[wi + 1]) : 3.1;
const GAP = 0.12;
const PY = process.env.PY || '../.venv/Scripts/python.exe';
const dir = path.join('public', 'projects', slug);
const tmp = path.join(dir, '.voice');
fs.mkdirSync(tmp, {recursive: true});
const ff = (a) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...a], {stdio: 'inherit'});
const dur = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], {encoding: 'utf8'}));

// Script: VO lines (with their word counts) and the inserts that follow them.
const lines = fs.readFileSync(path.join(dir, 'script.txt'), 'utf8').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
const vo = [];
const cuts = []; // {afterWord, src, trim, duration}
let count = 0;
for (const l of lines) {
  const m = l.match(/^\[INSERT\s+(\S+)\s+([\d.]+)-([\d.]+)\]$/i);
  if (m) cuts.push({afterWord: count, src: m[1], trim: +m[2], duration: +m[3] - +m[2]});
  else {
    vo.push(l);
    count += l.split(/\s+/).length;
  }
}
fs.writeFileSync(path.join(tmp, 'vo.txt'), vo.join(' '));

// 1. Trim true silences (leading, and any long dead air).
const tight = path.join(tmp, 'tight.wav');
ff(['-i', input, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.3:stop_threshold=-42dB:stop_silence=0.12', '-ar', '44100', '-ac', '1', tight]);

// 2. Align the known script, then cut every pause longer than MAXGAP down to GAP using the word boundaries
// (works even when room tone / a studio effect keeps pauses above any silence threshold).
const MAXGAP = 0.3;
// Splices crossfade over XF (a butt join with short fades gates the room tone and clicks); each one removes XF more.
const XF = 0.025;
const aligned = path.join(tmp, 'aligned.json');
execFileSync(PY, ['-I', 'tools/align_known.py', tight, path.join(tmp, 'vo.txt'), aligned], {stdio: ['ignore', 'inherit', 'pipe']});
const raw = JSON.parse(fs.readFileSync(aligned, 'utf8'));
const keep = []; // [from, to] spans of tight.wav to keep
let spanStart = 0;
const tw = []; // word times on the cut take
let removed = 0;
for (let i = 0; i < raw.length; i++) {
  const w = raw[i];
  const n = raw[i + 1];
  tw.push({text: w.text, start: w.start - removed, end: w.end - removed, est: w.est});
  if (!n) break;
  const gap = n.start - w.end;
  if (gap > MAXGAP && !w.est && !n.est) {
    const cutFrom = w.end + GAP / 2;
    const cutTo = n.start - GAP / 2;
    keep.push([spanStart, cutFrom]);
    spanStart = cutTo;
    removed += cutTo - cutFrom + XF;
  }
}
keep.push([spanStart, dur(tight)]);
const cut = path.join(tmp, 'cut.wav');
const parts = keep.map((k, i) => `[0:a]atrim=${k[0].toFixed(4)}:${k[1].toFixed(4)},asetpts=PTS-STARTPTS[a${i}]`);
const xfades = [];
let chain = '[a0]';
for (let i = 1; i < keep.length; i++) {
  const o = i === keep.length - 1 ? '[out]' : `[x${i}]`;
  xfades.push(`${chain}[a${i}]acrossfade=d=${XF}:c1=tri:c2=tri${o}`);
  chain = o;
}
const graph = keep.length > 1 ? `${parts.join(';')};${xfades.join(';')}` : parts[0].replace('[a0]', '[out]');
fs.writeFileSync(path.join(tmp, 'cut.graph'), graph);
// ffmpeg ≥ 7 reads an option's value from a file with the "-/" prefix (-filter_complex_script is gone in 9).
ff(['-i', tight, '-/filter_complex', path.join(tmp, 'cut.graph'), '-map', '[out]', '-ar', '44100', '-ac', '1', cut]);

// 3. Pace toward the house rate (pitch-preserving, ≤ 1.15×) and scale the word times with it.
const wps = count / dur(cut);
// --max-tempo lifts the 1.15× cap for fast hooks (the Metromedia reference runs 4.1 w/s in its first 10 s).
const mi = rest.indexOf('--max-tempo');
const tempo = rest.includes('--no-speed') ? 1 : Math.min(mi >= 0 ? Number(rest[mi + 1]) : 1.15, Math.max(1, TARGET / wps));
const paced = path.join(tmp, 'paced.wav');
ff(['-i', cut, '-af', `atempo=${tempo.toFixed(4)}`, '-ar', '44100', '-ac', '1', paced]);
const aw = tw.map((w) => ({text: w.text, start: w.start / tempo, end: w.end / tempo}));
console.log(`raw ${dur(input).toFixed(1)} s → silences ${dur(tight).toFixed(1)} s → ${keep.length - 1} pauses cut ${dur(cut).toFixed(1)} s (${wps.toFixed(2)} w/s) → tempo ×${tempo.toFixed(3)} → ${dur(paced).toFixed(1)} s, ${(count / dur(paced)).toFixed(2)} w/s`);

// 4. Splice insert holes at the word boundaries before each insert.
const pieces = [];
const words = [];
const inserts = [];
let t = 0; // output timeline
let srcFrom = 0; // position in paced.wav
let wordFrom = 0;
const total = dur(paced);
const groups = [];
// --hold n:s[,n:s] — a breather after the n-th word (the one place a pause survives the 0.4 s rule: the silent beat
// under a music drop, a hook's held frame). Spliced like an insert hole, without a clip.
const hi = rest.indexOf('--hold');
const holds = hi >= 0 ? rest[hi + 1].split(',').map((x) => x.split(':').map(Number)) : [];
for (const c of [...cuts, ...holds.map(([n, s]) => ({afterWord: n, hold: s}))]) {
  const g = groups.find((x) => x.afterWord === c.afterWord);
  if (g) g.items.push(c);
  else groups.push({afterWord: c.afterWord, items: [c]});
}
groups.sort((a, b) => a.afterWord - b.afterWord);
const emit = (toWord, srcTo) => {
  const f = path.join(tmp, `p${pieces.length}.wav`);
  ff(['-i', paced, '-af', `atrim=${srcFrom}:${srcTo},asetpts=PTS-STARTPTS`, '-ar', '44100', '-ac', '1', f]);
  pieces.push(f);
  for (let i = wordFrom; i < toWord; i++) words.push({text: aw[i].text, start: +(t + aw[i].start - srcFrom).toFixed(3), end: +(t + aw[i].end - srcFrom).toFixed(3)});
  t += srcTo - srcFrom;
  srcFrom = srcTo;
  wordFrom = toWord;
};
const silence = (s) => {
  const f = path.join(tmp, `s${pieces.length}.wav`);
  ff(['-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', String(s), f]);
  pieces.push(f);
  t += s;
};
for (const g of groups) {
  const last = aw[g.afterWord - 1];
  const next = aw[g.afterWord];
  const cut = Math.min(next ? next.start - 0.02 : total, last.end + 0.06);
  emit(g.afterWord, cut);
  for (const c of g.items) {
    if (c.hold) {
      silence(Math.max(0.01, c.hold - 0.1)); // the cut keeps ~0.1 s of the take's own boundary (0.06 + 0.04)
      continue;
    }
    inserts.push({src: c.src, at: +t.toFixed(3), trim: c.trim, duration: +c.duration.toFixed(3), db: 0});
    silence(c.duration + GAP);
  }
  // Drop the take's own pause at the cut so the VO resumes right after the hole.
  if (next) srcFrom = Math.max(srcFrom, next.start - 0.04);
}
emit(aw.length, total);

const list = path.join(tmp, 'list.txt');
fs.writeFileSync(list, pieces.map((p) => `file '${path.resolve(p).replace(/\\/g, '/')}'`).join('\n'));
// adeclick: TTS takes (Artlist / Eleven v3 "Pro Studio") carry mouth clicks; this removes ~40 % with no loudness change.
ff(['-f', 'concat', '-safe', '0', '-i', list, '-af', 'adeclick=w=55:o=75:t=2', '-ar', '44100', '-ac', '2', '-b:a', '192k', path.join(dir, 'voice.mp3')]);
fs.writeFileSync(path.join(dir, 'words.json'), JSON.stringify(words, null, 1));
fs.writeFileSync(path.join(dir, 'inserts.json'), JSON.stringify(inserts, null, 1));
const gaps = words.slice(1).map((w, i) => w.start - words[i].end);
console.log(`voice.mp3 ${t.toFixed(2)} s · ${words.length} words · ${inserts.length} inserts · longest VO gap ${Math.max(...gaps).toFixed(2)} s (incl. insert holes)`);
