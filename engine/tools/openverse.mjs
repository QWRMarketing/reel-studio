// Openverse audio (https://api.openverse.org, no key): 800k+ CC/public-domain sound effects and music, mostly from
// Freesound and Jamendo. A free complement to Artlist SFX when a specific sound is missing. Licences are filtered to
// commercial use + modification: CC0, Public Domain Mark and CC BY (BY needs a credit, written automatically).
// BY-SA (share-alike could bind the whole video), NC and ND are excluded.
//
// Search: node tools/openverse.mjs <slug> search "<query>" [--n 12] [--max 8] [--music]
//         → numbered candidates (title, creator, licence, seconds, source, preview URL); cached in .openverse/
// Get:    node tools/openverse.mjs <slug> get <# or id> <name>
//         → public/projects/<slug>/sfx/<name>.wav (48 kHz) + <name>.json sidecar + a credit line in CREDITS.md
// Anonymous rate limit: 20 requests/min, 200/day (printed after each call). Listen before using: titles lie.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const API = 'https://api.openverse.org/v1/audio/';
const UA = {'User-Agent': 'docu-reel/1.0 (personal documentary video project)'};
const LICENCES = 'cc0,pdm,by';
const [slug, cmd, ...rest] = process.argv.slice(2);
if (!slug || !cmd) throw new Error('usage: node tools/openverse.mjs <slug> search "<query>" [--n 12] [--max 8] [--music] | get <# or id> <name>');
const opt = (k, d) => {
  const i = rest.indexOf(`--${k}`);
  return i >= 0 ? rest[i + 1] : d;
};
const dir = path.join('public', 'projects', slug);
const cache = path.join(dir, '.openverse');
fs.mkdirSync(cache, {recursive: true});

async function getJson(url, tries = 3) {
  const r = await fetch(url, {headers: UA, signal: AbortSignal.timeout(60000)});
  if (r.status >= 500 && tries > 1) {
    await new Promise((ok) => setTimeout(ok, 3000)); // Openverse has transient 500s
    return getJson(url, tries - 1);
  }
  const left = r.headers.get('x-ratelimit-available-anon_sustained');
  const text = await r.text();
  let d;
  try {
    d = JSON.parse(text);
  } catch {
    throw new Error(`Openverse returned ${r.status} non-JSON (rate limit or outage?): ${text.slice(0, 120).replace(/\s+/g, ' ')}`);
  }
  if (!r.ok) throw new Error(`Openverse ${r.status}: ${JSON.stringify(d).slice(0, 200)}`);
  return {d, left};
}

if (cmd === 'search') {
  const q = rest[0];
  const n = Number(opt('n', 12));
  const max = Number(opt('max', rest.includes('--music') ? 600 : 8));
  // Over-fetch, then keep clips within the length limit (SFX are short; music is long).
  const url = `${API}?q=${encodeURIComponent(q)}&license=${LICENCES}&page_size=20&mature=false`; // anonymous max is 20
  const {d, left} = await getJson(url);
  const rows = (d.results ?? [])
    .filter((r) => r.url && (!r.duration || r.duration / 1000 <= max) && (rest.includes('--music') ? (r.duration ?? 0) / 1000 >= 30 : true))
    .slice(0, n)
    .map((r, i) => ({
      n: i + 1, id: r.id, title: r.title, creator: r.creator, license: r.license, license_version: r.license_version,
      seconds: r.duration ? +(r.duration / 1000).toFixed(1) : null, filetype: r.filetype, source: r.source, url: r.url,
      landing: r.foreign_landing_url, license_url: r.license_url, attribution: r.attribution,
    }));
  const key = q.replace(/[^\w]+/g, '_').slice(0, 40);
  fs.writeFileSync(path.join(cache, `${key}.json`), JSON.stringify(rows, null, 1));
  fs.writeFileSync(path.join(cache, 'last.json'), JSON.stringify(rows, null, 1));
  console.log(`"${q}": ${d.result_count} matches (${LICENCES}); showing ${rows.length} ≤ ${max}s · requests left today: ${left}`);
  for (const r of rows) console.log(`${String(r.n).padStart(2)}. ${r.title?.slice(0, 48).padEnd(48)} ${String(r.seconds ?? '?').padStart(5)}s  ${r.license.toUpperCase().padEnd(4)} ${r.creator?.slice(0, 18).padEnd(18)} ${r.source}  ${r.landing}`);
} else if (cmd === 'get') {
  const [which, name] = rest;
  if (!which || !name) throw new Error('get needs <# from the last search, or an Openverse id> and <name>');
  const last = fs.existsSync(path.join(cache, 'last.json')) ? JSON.parse(fs.readFileSync(path.join(cache, 'last.json'), 'utf8')) : [];
  let r = /^\d+$/.test(which) ? last.find((x) => x.n === Number(which)) : last.find((x) => x.id === which);
  if (!r) {
    const {d} = await getJson(`${API}${which}/`);
    r = {id: d.id, title: d.title, creator: d.creator, license: d.license, license_version: d.license_version, seconds: d.duration ? d.duration / 1000 : null,
      filetype: d.filetype, source: d.source, url: d.url, landing: d.foreign_landing_url, license_url: d.license_url, attribution: d.attribution};
  }
  if (!LICENCES.split(',').includes(r.license)) throw new Error(`${r.id} is ${r.license}: not allowed (only ${LICENCES})`);
  const sfx = path.join(dir, 'sfx');
  fs.mkdirSync(sfx, {recursive: true});
  const raw = path.join(cache, `${r.id}.${r.filetype || 'bin'}`);
  const res = await fetch(r.url, {headers: UA, signal: AbortSignal.timeout(120000)});
  if (!res.ok) throw new Error(`download failed ${res.status} ${r.url}`);
  fs.writeFileSync(raw, Buffer.from(await res.arrayBuffer()));
  const out = path.join(sfx, `${name}.wav`);
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', raw, '-ar', '48000', '-ac', '2', out]);
  fs.writeFileSync(path.join(sfx, `${name}.json`), JSON.stringify({...r, file: `sfx/${name}.wav`, fetched: new Date().toISOString()}, null, 1));
  const credit = r.license === 'by'
    ? `- sfx/${name}.wav: "${r.title}" by ${r.creator} (${r.source}), CC BY ${r.license_version}, ${r.landing}. Credit required.`
    : `- sfx/${name}.wav: "${r.title}" by ${r.creator} (${r.source}), ${r.license.toUpperCase()} ${r.license_version ?? ''}, ${r.landing}`;
  const cf = path.join(dir, 'CREDITS.md');
  const head = fs.existsSync(cf) ? '' : `# Credits — ${slug}\n\n`;
  const sec = fs.existsSync(cf) && fs.readFileSync(cf, 'utf8').includes('## Openverse audio') ? '' : '\n## Openverse audio\n\n';
  fs.appendFileSync(cf, head + sec + credit + '\n');
  const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], {encoding: 'utf8'}));
  console.log(`saved ${out} (${dur.toFixed(2)} s, ${r.license.toUpperCase()}) · credit added to CREDITS.md`);
} else {
  throw new Error(`unknown command ${cmd}`);
}
