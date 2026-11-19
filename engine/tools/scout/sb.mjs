// Extract storyboard sprite sheets (binary parts) from a yt-dlp .mhtml, plus the time range of each sheet.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const [file] = process.argv.slice(2);
const txt = fs.readFileSync(file, 'latin1');
const b = txt.match(/boundary="?([^"\r\n;]+)"?/)[1];
const parts = txt.split('--' + b);
const html = parts.find((p) => /text\/html/i.test(p)) ?? '';
const caps = [...html.matchAll(/<figcaption>([^<]+)<\/figcaption>/g)].map((m) => m[1]);
const name = file.replace(/\.mhtml$/, '');
fs.rmSync(name, {recursive: true, force: true});
fs.mkdirSync(name);
let n = 0;
for (const p of parts) {
  if (!/Content-Type: image/i.test(p)) continue;
  const i = p.indexOf('\r\n\r\n');
  const body = p.slice(i + 4).replace(/\r\n$/, '');
  fs.writeFileSync(`${name}/s${String(n).padStart(3, '0')}.jpg`, Buffer.from(body, 'latin1'));
  n++;
}
const size = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', `${name}/s000.jpg`], {encoding: 'utf8'}).trim();
console.log(`${name}: ${n} sheets (${size}) | ${caps.slice(0, 3).join(' ; ')} …`);
