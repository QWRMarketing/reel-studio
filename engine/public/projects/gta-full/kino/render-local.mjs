// Render the Kino project "GTA" locally with the docu-reel engine's Remotion, from the same source Kino plays.
// Why: Kino's own export ran at ~2 s a frame and hung at 85 % (2026-10-31). Nothing is re-authored here:
// 1. mirror the Kino project (App.tsx, components/, lib/, captions/, imports/) into engine/kino-render/src,
//    turning every "kino:<id>" into staticFile("m/<id>.<ext>") and the esm.sh pin "d3-geo@3.1.1" into "d3-geo";
// 2. hard-link each id's original file into a public dir outside engine/public (Remotion copies its public dir);
// 3. npx remotion render → out/gta-full_local_raw.mp4. Then master with kino/master.mjs.
// Run from the engine folder: node public/projects/gta-full/kino/render-local.mjs [--frames=a-b]
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const KINO = 'C:/Users/Asus/Documents/KinoProjects/ty-7MsuTvS';
const SRC = 'kino-render/src';
const PUB = './work/gta-kino-public';
const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
const ID = JSON.parse(fs.readFileSync(path.join(here, 'ids.json'), 'utf8'));
const P = './engine/public/projects/';
const LIB = '<shared media drive>/stock-library/artlist/';
// YouTube receipts conformed to 25 fps with a 1 s GOP (full length, same timestamps): the raw 29.97 fps downloads
// timed out on seek during the render (Euphoria at 55.7 s).
const YT = './work/gta-kino-conform/';

// Kino media key → original file on disk.
const file = {
  HOOK: './engine/out/gta-hook_LOCKED_2026-10-22.mp4',
  MAP: './engine/out/gta-sides_map.mp4',
  VO: P + 'gta-full/voice_kino.wav',
  PULSE: P + 'gta-world-model/artlist/AM.wav',
  A3: LIB + 'footage/55459_Little boy magnified through a looking glass_By_P.P.H._Artlist_HD.mp4',
  A13: LIB + 'footage/6626485_Immersive Experience Digital Interface Futuristic Tech Ai_By_KAI_TAKEDA_Artlist_HD.mp4',
  A27: LIB + 'footage/6236323_Hours Seconds Flip Clock Time_By_Dubassy_Artlist_HD.mp4',
  A28: LIB + 'footage/6625688_Motion Blur Data Visualization Futuristic City Traffic Flow_By_Dubassy_Artlist_HD.mp4',
  A33: LIB + 'footage/6633329_Factory Precision Work Engineering Drone_By_Frame_Stock_Footage_Artlist_HD.mp4',
  WELD: LIB + 'footage/6396839_Factory Welding Sparks Machinery Manufacturing_By_Pressmaster_Artlist_HD.mp4',
  STAMP: LIB + 'footage/6523021_Hands Contract Approved Stamp_By_Stockbusters_Artlist_HD.mp4',
  sfx_airwhoosh: LIB + 'sfx/Artlist Studios - Balanced Transitions - Air Slice Whoosh.wav',
  sfx_deepimpact: LIB + 'sfx/344 Audio - Intense Trailer Elements - Deep Cinematic Impact Boom Flutter Reverb.wav',
  sfx_glitch: LIB + 'sfx/Unrealsfx - Sci Tech Transitions - Low End Digital Glitch.wav',
  sfx_thud: LIB + 'sfx/Alberto Sueri - Sonic Transitions - Punchy Thud.wav',
  IIHS: YT + 'IIHS.c.mp4',
  FR24: YT + 'FR24.c.mp4',
  EUPH: YT + 'EUPH.c.mp4',
  C2ui: P + 'gta-hook/artlist/C2ui.mp4',
  amd: P + 'gta-world-model/img/amd_worldlabs.png',
  R15f: P + 'gta-full/img/R15_freeze.png',
  R16a: P + 'gta-full/img/R16_0.1.jpg', R16b: P + 'gta-full/img/R16_0.4.jpg', R16c: P + 'gta-full/img/R16_0.7.jpg',
  R16d: P + 'gta-full/img/R16_1.0.jpg', R16e: P + 'gta-full/img/R16_1.3.jpg',
};
for (const k of Object.keys(ID)) {
  if (file[k]) continue;
  if (/^R\d+$/.test(k)) file[k] = `${P}gta-world-model/receipts/${k}.mp4`;
  else if (/^A\d+$/.test(k)) file[k] = `${P}gta-world-model/artlist/${k}.c.mp4`;
  else if (['lecun', 'feifei', 'sutskever', 'altman', 'zuckerberg'].includes(k)) file[k] = `${P}gta-world-model/stock/${k}.jpg`;
  else if (k.startsWith('sfx_')) file[k] = `${P}gta-hook/sfx/${{glass: 'AS_glass', punch: 'AS_punch', tapestop: 'AS_tapestop', riser: 'riser_3', subdrop: 'subdrop_1', impact1: 'impact_1', impact2: 'impact_2', whoosh1: 'whoosh_1', whoosh2: 'whoosh_2'}[k.slice(4)]}.wav`;
}
const byId = {};
for (const [k, id] of Object.entries(ID)) if (file[k]) byId[id] = file[k];

// 1. Mirror the Kino source.
fs.rmSync(SRC, {recursive: true, force: true});
const used = new Set();
const ext = (id) => path.extname(byId[id]).toLowerCase();
const fix = (code) =>
  code
    .replace(/=("kino:([0-9a-f-]{36})")/g, (_, __, id) => (used.add(id), `={staticFile("m/${id}${ext(id)}")}`))
    .replace(/"kino:([0-9a-f-]{36})"/g, (_, id) => (used.add(id), `staticFile("m/${id}${ext(id)}")`))
    .replace(/from "d3-geo@3\.1\.1"/g, 'from "d3-geo"')
    // Remotion's bundler targets chrome85 (no top-level await); its loadFont already holds frames via delayRender.
    .replace(/^await font\.waitUntilDone\(\);\s*$/m, '// local render: loadFont holds the frame via delayRender');
const copyTree = (from, to) => {
  for (const e of fs.readdirSync(from, {withFileTypes: true})) {
    if (e.name.startsWith('.')) continue;
    const a = path.join(from, e.name);
    const b = path.join(to, e.name);
    if (e.isDirectory()) copyTree(a, b);
    else if (/\.(tsx?|json)$/.test(e.name)) {
      fs.mkdirSync(to, {recursive: true});
      fs.writeFileSync(b, /\.tsx?$/.test(e.name) ? fix(fs.readFileSync(a, 'utf8')) : fs.readFileSync(a));
    }
  }
};
copyTree(KINO, SRC);
let app = fs.readFileSync(path.join(SRC, 'App.tsx'), 'utf8');
if (!/\bstaticFile\b.*from "remotion"/.test(app)) app = app.replace('import { Img, interpolate, Sequence, useCurrentFrame } from "remotion";', 'import { Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";');
fs.writeFileSync(path.join(SRC, 'App.tsx'), app);
const missing = [...used].filter((id) => !byId[id] || !fs.existsSync(byId[id]));
if (missing.length) throw new Error(`no local file for ${missing.join(', ')}`);
if (/kino:/.test(app)) throw new Error('a kino: reference survived the rewrite');
fs.writeFileSync(path.join(SRC, 'index.ts'), `import { registerRoot } from "remotion";\nimport { Root } from "./Root";\nregisterRoot(Root);\n`);
fs.writeFileSync(path.join(SRC, 'Root.tsx'), `import React from "react";\nimport { Composition } from "remotion";\nimport App from "./App";\n\nexport const Root = () => <Composition id="GTA" component={App} width={1920} height={1080} fps={25} durationInFrames={${Math.max(...JSON.parse(fs.readFileSync(path.join(here, 'shots.json'), 'utf8')).map((x) => x.to))}} />;\n`);

// 2. Public dir of hard links (same volume, no copies). Remotion's frame extractor stalls on video that isn't 25 fps
// (seen on 24/29.97/30 fps sources), so those get a cached 25 fps copy with a 1 s GOP: full length, same timestamps.
const CONFORM = './work/gta-kino-conform';
const fps = (f) => execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', f], {encoding: 'utf8'}).trim().split(/\s+/)[0].replace(/,$/, '');
fs.mkdirSync(path.join(PUB, 'm'), {recursive: true});
fs.mkdirSync(CONFORM, {recursive: true});
for (const id of used) {
  let src = byId[id];
  if (/\.(mp4|mov|webm)$/i.test(src) && fps(src) !== '25/1') {
    const c = path.join(CONFORM, `${id}.mp4`);
    if (!fs.existsSync(c)) {
      console.log(`conforming ${path.basename(src)} (${fps(src)}) to 25 fps`);
      execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', src, '-r', '25', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-g', '25', '-keyint_min', '25', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', c]);
    }
    src = c;
  }
  const dst = path.join(PUB, 'm', id + ext(id));
  fs.rmSync(dst, {force: true});
  fs.linkSync(src, dst);
}
console.log(`mirrored Kino source → ${SRC}; ${used.size} media linked in ${PUB}`);

// 3. Render.
const frames = process.argv.find((a) => a.startsWith('--frames='));
if (process.argv.includes('--no-render')) process.exit(0);
execFileSync('npx', ['remotion', 'render', `${SRC}/index.ts`, 'GTA', 'out/gta-full_local_raw.mp4', `--public-dir=${PUB}`, '--concurrency=4', ...(frames ? [frames] : [])], {stdio: 'inherit', shell: true});
