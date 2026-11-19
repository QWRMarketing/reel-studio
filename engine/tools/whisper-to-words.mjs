// Convert whisper.cpp `-ml 1 -sow -oj` output into words.json: [{text, start, end}] in seconds.
// Usage: node whisper-to-words.mjs in.words.json out.json [fromSec] [toSec] [offsetSec]
import fs from 'node:fs';
const [, , inp, out, from = '0', to = '1e9', offset = '0'] = process.argv;
const d = JSON.parse(fs.readFileSync(inp, 'utf8'));
const words = [];
for (const s of d.transcription) {
  const text = s.text.trim();
  if (!text || /^\[.*\]$/.test(text)) continue;
  const start = s.offsets.from / 1000, end = s.offsets.to / 1000;
  if (start < +from || start >= +to) continue;
  // glue punctuation-only tokens onto the previous word
  if (/^[.,!?;:'"%)-]+$/.test(text) && words.length) { words[words.length - 1].text += text; words[words.length - 1].end = end - +offset; continue; }
  words.push({text, start: +(start - +offset).toFixed(3), end: +(end - +offset).toFixed(3)});
}
fs.writeFileSync(out, JSON.stringify(words, null, 1));
console.log(`${words.length} words → ${out}`);
