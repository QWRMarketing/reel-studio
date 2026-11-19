// Render a @founded-kit Kino project locally with the engine's Remotion (Kino's own export runs ~2 s/frame).
// Nothing is re-authored: the Kino source is mirrored, every Shot's source window is cut to a 24 fps CFR clip,
// kino: references become staticFile() paths, and two Kino-only APIs are shimmed (font loader, useMediaDimensions).
// Usage (from the engine folder):
//   node tools/kino-founded-render.mjs <kino mount dir> <media_files.json> <name> <total frames> [--no-render] [--frames=a-b] [--scale=0.5]
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const [KINO, MAPF, NAME, TOTALS, ...rest] = process.argv.slice(2);
const TOTAL = Number(TOTALS);
const SIZE = (rest.find((a) => a.startsWith('--size=')) || '--size=1080x1920').slice(7).split('x').map(Number);
const FPS = 24;
const MAP = JSON.parse(fs.readFileSync(MAPF, 'utf8'));
const SRC = `kino-founded/${NAME}/src`;
const PUB = path.resolve(process.env.FOUNDED_PUBLIC || 'out/founded-public', NAME);
const M = path.join(PUB, 'm');
fs.rmSync(SRC, {recursive: true, force: true});
fs.mkdirSync(SRC, {recursive: true});
fs.mkdirSync(M, {recursive: true});

const OVERRIDE = {}; // id -> better local file (e.g. a cleanly re-encoded copy)
for (const a of rest.filter((x) => x.startsWith('--use='))) { const [id, f] = a.slice(6).split('='); OVERRIDE[id] = f; }
const fileFor = (id) => {
  if (OVERRIDE[id]) return OVERRIDE[id];
  const e = MAP[id];
  if (!e) throw new Error(`no media_files entry for ${id}`);
  if (e.localPath && fs.existsSync(e.localPath)) return e.localPath;
  if (e.proxyDownloadUrl) return e.proxyDownloadUrl;
  throw new Error(`no local file or proxy for ${id} (${e.filename})`);
};
const extOf = (id) => {
  const e = MAP[id] || {};
  const n = (e.filename || e.localPath || '').toLowerCase();
  const x = path.extname(n.split('?')[0]);
  return x || '.mp4';
};
const ff = (args) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], {stdio: 'inherit'});
const probe = (f) => {
  const o = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f], {encoding: 'utf8'}).trim().split(',');
  return {width: Number(o[0]), height: Number(o[1])};
};

// 1. App.tsx: cut one clip per Shot (its own window), rewrite src/trimBefore.
let app = fs.readFileSync(path.join(KINO, 'App.tsx'), 'utf8');
const dims = {};
let n = 0;
app = app.replace(/(<Sequence name="([^"]*)" from=\{(\d+)\} durationInFrames=\{(\d+)\} layout="none">\s*\n\s*)<Shot ([^\n]*?)\/>/g, (all, head, name, from, dur, props) => {
  const id = (props.match(/src="kino:([0-9a-f-]{36})"/) || [])[1];
  if (!id) return all;
  const tb = Number((props.match(/trimBefore=\{(\d+)\}/) || [0, 0])[1]);
  const pr = Number((props.match(/playbackRate=\{([\d.]+)\}/) || [0, 1])[1]);
  n += 1;
  const out = `clip_${String(n).padStart(3, '0')}.mp4`;
  const dst = path.join(M, out);
  const start = tb / FPS, len = (Number(dur) * pr) / FPS + 0.5;
  const key = `${id}@${tb}@${len.toFixed(3)}`;
  const cache = path.join(M, `.${out}.key`);
  if (!(fs.existsSync(dst) && fs.existsSync(cache) && fs.readFileSync(cache, 'utf8') === key)) {
    ff(['-ss', start.toFixed(3), '-i', fileFor(id), '-t', len.toFixed(3), '-an', '-vf', "fps=24,scale=-2:'min(ih,1920)'", '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '15', '-g', '12', '-pix_fmt', 'yuv420p', dst]);
    fs.writeFileSync(cache, key);
  }
  dims[`m/${out}`] = probe(dst);
  const p2 = props.replace(/src="kino:[0-9a-f-]{36}"/, `src={staticFile("m/${out}")}`).replace(/trimBefore=\{\d+\}/, 'trimBefore={0}');
  return `${head}<Shot ${p2}/>`;
});
// 1b. Footage plates inside motion-graphic components: plate="kino:ID" trim={N} -> their own short clip, trim 0.
let pn = 0;
app = app.replace(/(<Sequence name="([^"]*)" from=\{(\d+)\} durationInFrames=\{(\d+)\} layout="none">\s*\n\s*<[A-Z][A-Za-z]* [^\n]*?)plate="kino:([0-9a-f-]{36})" trim=\{(\d+)\}/g, (all, head, name, from, dur, id, tb) => {
  pn += 1;
  const out = `plate_${String(pn).padStart(3, '0')}.mp4`;
  const dst = path.join(M, out);
  const start = Number(tb) / FPS, len = Number(dur) / FPS + 1.0;
  const key = `${id}@${tb}@${len.toFixed(3)}`;
  const cache = path.join(M, `.${out}.key`);
  if (!(fs.existsSync(dst) && fs.existsSync(cache) && fs.readFileSync(cache, 'utf8') === key)) {
    ff(['-ss', start.toFixed(3), '-i', fileFor(id), '-t', len.toFixed(3), '-an', '-vf', "fps=24,scale=-2:'min(ih,1080)'", '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-g', '12', '-pix_fmt', 'yuv420p', dst]);
    fs.writeFileSync(cache, key);
  }
  return `${head}plate={staticFile("m/${out}")} trim={0}`;
});
// 2. Every other kino: reference (audio, cards, paper, fonts) -> a copied file.
const linkFile = (id) => {
  const dst = path.join(M, id + extOf(id));
  if (!fs.existsSync(dst)) {
    const f = fileFor(id);
    if (/^https?:/.test(f)) ff(['-i', f, '-c', 'copy', dst]); else fs.copyFileSync(f, dst);
  }
  return `m/${id}${extOf(id)}`;
};
const rewrite = (code) => code
  .replace(/=("kino:([0-9a-f-]{36})")/g, (_, __, id) => `={staticFile("${linkFile(id)}")}`)
  .replace(/"kino:([0-9a-f-]{36})"/g, (_, id) => `staticFile("${linkFile(id)}")`);
app = rewrite(app).replace('import { Sequence, interpolate } from "remotion";', 'import { Sequence, interpolate, staticFile } from "remotion";');
if (/kino:/.test(app)) throw new Error('a kino: reference survived in App.tsx');
fs.writeFileSync(path.join(SRC, 'App.tsx'), app);

// 3. The kit: shim the Kino font loader and useMediaDimensions.
let kit = fs.readFileSync(path.join(KINO, 'founded.tsx'), 'utf8');
kit = kit.replace('import { loadFont } from "@remotion/fonts";', 'import { staticFile, delayRender, continueRender } from "remotion";')
  // @remotion/media draws video to a canvas, which ignores object-fit: cover outside Kino; OffthreadVideo is an <img>.
  .replace('import { Video } from "@remotion/media";', 'import { OffthreadVideo as Video } from "remotion";')
  .replace('import { useMediaDimensions } from "kino";', 'import DIMS from "./dims.json";\nconst useMediaDimensions = (src: string) => { const k = Object.keys(DIMS).find((k) => src.endsWith(k)); return k ? (DIMS as Record<string, {width: number; height: number}>)[k] : null; };');
kit = kit.replace(/await Promise\.all\(\[\s*loadFont\(\{ family: "FHeros", url: "kino:([0-9a-f-]{36})", weight: "700" \}\),\s*loadFont\(\{ family: "FSerif", url: "kino:([0-9a-f-]{36})", weight: "400", style: "italic" \}\),\s*\]\);/,
  (_, a, b) => `const __fonts = delayRender("fonts");\nPromise.all([\n  new FontFace("FHeros", \`url(\${staticFile("${linkFile(a)}")})\`, { weight: "700" }).load(),\n  new FontFace("FSerif", \`url(\${staticFile("${linkFile(b)}")})\`, { weight: "400", style: "italic" }).load(),\n]).then((fs) => { fs.forEach((f) => (document as any).fonts.add(f)); continueRender(__fonts); });`);
kit = rewrite(kit);
if (/kino:|await /.test(kit)) throw new Error('kit still has a kino: reference or top-level await');
fs.writeFileSync(path.join(SRC, 'founded.tsx'), kit);
// any other component files (e.g. mg.tsx): kino: references only
for (const f of fs.readdirSync(KINO).filter((f) => /\.tsx?$/.test(f) && !['App.tsx', 'founded.tsx'].includes(f))) {
  let code = rewrite(fs.readFileSync(path.join(KINO, f), 'utf8')).replace('import { Video } from "@remotion/media";', 'import { OffthreadVideo as Video } from "remotion";');
  if (/staticFile\(/.test(code) && !/\bstaticFile\b[^;]*from "remotion"/.test(code)) code = 'import { staticFile } from "remotion";\n' + code;
  fs.writeFileSync(path.join(SRC, f), code);
}
fs.writeFileSync(path.join(SRC, 'dims.json'), JSON.stringify(dims, null, 1));
fs.writeFileSync(path.join(SRC, 'index.ts'), 'import { registerRoot } from "remotion";\nimport { Root } from "./Root";\nregisterRoot(Root);\n');
fs.writeFileSync(path.join(SRC, 'Root.tsx'), `import React from "react";\nimport { Composition } from "remotion";\nimport App from "./App";\n\nexport const Root = () => <Composition id="Reel" component={App} width={${SIZE[0]}} height={${SIZE[1]}} fps={${FPS}} durationInFrames={${TOTAL}} />;\n`);
console.log(`mirrored ${KINO} -> ${SRC}; ${n} shot clips cut into ${M}`);

if (rest.includes('--no-render')) process.exit(0);
const frames = rest.find((a) => a.startsWith('--frames='));
const scale = rest.find((a) => a.startsWith('--scale='));
execFileSync('npx', ['remotion', 'render', `${SRC}/index.ts`, 'Reel', `out/${NAME}_raw.mp4`, `--public-dir=${PUB}`, '--concurrency=6', '--codec=h264', '--crf=16',
  ...(frames ? [frames] : []), ...(scale ? [scale] : [])], {stdio: 'inherit', shell: true});
