// Scratch voiceover for the animatic: Kokoro TTS (local, free) → the same processing as a real take
// (tools/voice-from-file.mjs: forced alignment, pauses ≤ 0.12 s, pace toward 3.1 w/s, insert holes).
// Gives real word timings, so cuts and captions are judged against speech instead of tools/estimate-words.mjs.
// Writes voice.mp3, words.json, inserts.json plus a voice.scratch marker; re-run build.mjs after the real VO.
//
// Usage: node tools/scratch-voice.mjs <slug> [--voice bm_george] [--speed 1.0] [--force]
// Refuses to overwrite a voice.mp3 that isn't a scratch take unless --force.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const [slug, ...rest] = process.argv.slice(2);
if (!slug) throw new Error('usage: node tools/scratch-voice.mjs <slug> [--voice bm_george] [--speed 1.0] [--force]');
const opt = (k, d) => {
  const i = rest.indexOf(`--${k}`);
  return i >= 0 ? rest[i + 1] : d;
};
const voice = opt('voice', 'bm_george'); // the user's pick (2026-10-22)
const speed = opt('speed', '1.0');
const PY = process.env.PY || '../.venv/Scripts/python.exe';
const dir = path.join('public', 'projects', slug);
const marker = path.join(dir, 'voice.scratch');
if (fs.existsSync(path.join(dir, 'voice.mp3')) && !fs.existsSync(marker) && !rest.includes('--force')) {
  throw new Error(`${dir}/voice.mp3 is a real take (no voice.scratch marker); pass --force to replace it`);
}
const tmp = path.join(dir, '.voice');
fs.mkdirSync(tmp, {recursive: true});
// VO lines only: [INSERT …] lines become silent holes later.
const vo = fs.readFileSync(path.join(dir, 'script.txt'), 'utf8').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !/^\[INSERT/i.test(l));
fs.writeFileSync(path.join(tmp, 'scratch_vo.txt'), vo.join('\n'));
const raw = path.join(tmp, 'scratch_raw.wav');
execFileSync(PY, ['-I', 'tools/kokoro_say.py', path.join(tmp, 'scratch_vo.txt'), raw, voice, speed], {stdio: 'inherit'});
execFileSync(process.execPath, ['tools/voice-from-file.mjs', slug, raw], {stdio: 'inherit'});
fs.writeFileSync(marker, JSON.stringify({engine: 'kokoro-v1.0-int8', voice, speed: Number(speed), made: new Date().toISOString()}, null, 1));
console.log(`scratch voice (${voice}) → ${dir}/voice.mp3 · replace with the real VO before the final render`);
