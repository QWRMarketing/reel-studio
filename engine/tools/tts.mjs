// ElevenLabs voiceover with word timings, paced to the house rate (~3.1 words/s, no gaps > 0.4 s).
//
// Usage: node tools/tts.mjs <slug> [--voice <voice_id>] [--model eleven_multilingual_v2] [--wps 3.1]
// Reads  public/projects/<slug>/script.txt
// Writes public/projects/<slug>/voice.mp3, words.json, inserts.json
//
// script.txt: one beat per line. A source-audio insert (real line from a clip) goes on its own line:
//   [INSERT clips/avengers.mp4 5.90-8.00]
// The VO track leaves a silent hole of that length; the engine plays the clip's own audio there.
// Needs ELEVENLABS_API_KEY (and optionally ELEVENLABS_VOICE_ID) in the environment.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const args = process.argv.slice(2);
const slug = args[0];
const opt = (k, d) => {
  const i = args.indexOf(`--${k}`);
  return i >= 0 ? args[i + 1] : d;
};
if (!slug) throw new Error('usage: node tools/tts.mjs <slug> [--voice id]');
const KEY = process.env.ELEVENLABS_API_KEY;
if (!KEY) throw new Error('Set ELEVENLABS_API_KEY in your environment first.');
const VOICE = opt('voice', process.env.ELEVENLABS_VOICE_ID);
if (!VOICE) throw new Error('Pass --voice <voice_id> or set ELEVENLABS_VOICE_ID.');
const MODEL = opt('model', 'eleven_multilingual_v2');
const TARGET_WPS = Number(opt('wps', '3.1'));
const GAP = 0.12; // seconds between VO segments (house: never > 0.4)

const dir = path.join('public', 'projects', slug);
const tmp = path.join(dir, '.tts');
fs.mkdirSync(tmp, {recursive: true});
const lines = fs.readFileSync(path.join(dir, 'script.txt'), 'utf8').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

// Group lines into VO segments separated by inserts.
const parts = [];
let buf = [];
for (const l of lines) {
  const m = l.match(/^\[INSERT\s+(\S+)\s+([\d.]+)-([\d.]+)\]$/i);
  if (m) {
    if (buf.length) parts.push({type: 'vo', text: buf.join(' ')});
    buf = [];
    parts.push({type: 'insert', src: m[1], trim: +m[2], duration: +m[3] - +m[2]});
  } else buf.push(l);
}
if (buf.length) parts.push({type: 'vo', text: buf.join(' ')});

const ff = (a) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...a], {stdio: 'inherit'});

const toWords = (al) => {
  const words = [];
  let cur = null;
  al.characters.forEach((ch, i) => {
    if (/\s/.test(ch)) {
      if (cur) words.push(cur);
      cur = null;
      return;
    }
    if (!cur) cur = {text: '', start: al.character_start_times_seconds[i], end: 0};
    cur.text += ch;
    cur.end = al.character_end_times_seconds[i];
  });
  if (cur) words.push(cur);
  return words;
};

const voParts = parts.filter((p) => p.type === 'vo');
const allWords = [];
const inserts = [];
const pieces = []; // ffmpeg inputs in order
let t = 0;
for (let i = 0; i < parts.length; i++) {
  const p = parts[i];
  if (p.type === 'insert') {
    inserts.push({src: p.src, at: +t.toFixed(3), trim: p.trim, duration: +p.duration.toFixed(3), db: 0});
    const sil = path.join(tmp, `ins${i}.wav`);
    ff(['-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', String(p.duration + GAP), sil]);
    pieces.push(sil);
    t += p.duration + GAP;
    continue;
  }
  const vi = voParts.indexOf(p);
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE}/with-timestamps?output_format=mp3_44100_128`,
    {
      method: 'POST',
      headers: {'xi-api-key': KEY, 'Content-Type': 'application/json'},
      body: JSON.stringify({
        text: p.text,
        model_id: MODEL,
        previous_text: voParts[vi - 1]?.text,
        next_text: voParts[vi + 1]?.text,
        voice_settings: {stability: 0.42, similarity_boost: 0.8, style: 0.15, use_speaker_boost: true, speed: 1.1},
      }),
    },
  );
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`);
  const j = await res.json();
  const raw = path.join(tmp, `seg${i}.mp3`);
  fs.writeFileSync(raw, Buffer.from(j.audio_base64, 'base64'));
  const words = toWords(j.alignment);
  // Trim the model's lead-in/out silence, then speed up (pitch-preserving) if slower than the house rate.
  const s0 = Math.max(0, words[0].start - 0.04);
  const s1 = words[words.length - 1].end + 0.06;
  const wps = words.length / (s1 - s0);
  const tempo = Math.min(1.15, Math.max(1, TARGET_WPS / wps));
  const seg = path.join(tmp, `seg${i}.wav`);
  ff(['-i', raw, '-af', `atrim=${s0}:${s1},asetpts=PTS-STARTPTS,atempo=${tempo.toFixed(4)}`, '-ar', '44100', '-ac', '1', seg]);
  for (const w of words) allWords.push({text: w.text, start: +(t + (w.start - s0) / tempo).toFixed(3), end: +(t + (w.end - s0) / tempo).toFixed(3)});
  const segDur = (s1 - s0) / tempo;
  pieces.push(seg);
  console.log(`segment ${i}: ${words.length} words, ${wps.toFixed(2)} w/s → tempo ${tempo.toFixed(3)}`);
  t += segDur;
  if (i < parts.length - 1 && parts[i + 1].type === 'vo') {
    const sil = path.join(tmp, `gap${i}.wav`);
    ff(['-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', String(GAP), sil]);
    pieces.push(sil);
    t += GAP;
  }
}

const listFile = path.join(tmp, 'list.txt');
fs.writeFileSync(listFile, pieces.map((p) => `file '${path.resolve(p).replace(/\\/g, '/')}'`).join('\n'));
ff(['-f', 'concat', '-safe', '0', '-i', listFile, '-ar', '44100', '-ac', '2', '-b:a', '192k', path.join(dir, 'voice.mp3')]);
fs.writeFileSync(path.join(dir, 'words.json'), JSON.stringify(allWords, null, 1));
fs.writeFileSync(path.join(dir, 'inserts.json'), JSON.stringify(inserts, null, 1));
const total = allWords.length / t;
console.log(`voice.mp3 ${t.toFixed(2)} s · ${allWords.length} words · ${total.toFixed(2)} w/s overall · ${inserts.length} inserts`);
