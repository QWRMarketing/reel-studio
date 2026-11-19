// Motion kit: the human-made / code-made assets the motion styles use (kit/kit.json), copied into a project on demand.
//   node tools/motion-kit.mjs list [texture|overlay|sfx|icon-set]
//   node tools/motion-kit.mjs icon <word> [more words]            search the 2,133 Lucide icons by name and tag
//   node tools/motion-kit.mjs use <slug> --style <id>[,<id>] [--icons coins,factory] [--text "SEAL TEXT"]
//   node tools/motion-kit.mjs plan <slug>                         kit every style chosen in public/projects/<slug>/motion_plan.json
//   node tools/motion-kit.mjs logo <slug> <simple-icons-slug>     e.g. nvidia, openai → kit/logos/<slug>.svg (CC0 data, trademark)
//   node tools/motion-kit.mjs flag <slug> <iso2>                  e.g. in, tw, us → kit/flags/<iso2>.svg (MIT)
//
// The kit lives in engine/kit/ outside public/ because Remotion copies all of public/ into every render; a project gets
// only what its styles use, in public/projects/<slug>/kit/, plus kit/CREDITS.md listing each copied asset's licence.
// SVG overlays use currentColor (set color to the pack token in the shot); {TEXT} in seal/tape/REC templates is
// replaced with --text. Icons: <Img src={staticFile(`projects/<slug>/kit/icons/<name>.svg`)}/> or inline the SVG.
import fs from 'node:fs';
import path from 'node:path';

const [cmd, a1, ...rest] = process.argv.slice(2);
const opt = (k, d) => {
  const i = rest.indexOf(`--${k}`);
  return i >= 0 ? rest[i + 1] : d;
};
const KIT = 'kit';
const kit = JSON.parse(fs.readFileSync(path.join(KIT, 'kit.json'), 'utf8'));
const projectKit = (slug) => {
  const dir = path.join('public', 'projects', slug);
  if (!fs.existsSync(dir)) throw new Error(`no project ${dir}`);
  return path.join(dir, 'kit');
};
const credits = (dest, lines) => {
  const p = path.join(dest, 'CREDITS.md');
  const have = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '# Kit assets used in this project\n\n';
  const add = lines.filter((l) => !have.includes(l));
  fs.writeFileSync(p, have + add.map((l) => l + '\n').join(''));
};

function copyAsset(id, dest, text) {
  const a = kit.assets[id];
  if (!a) throw new Error(`unknown asset ${id}`);
  if (a.kind === 'icon-set') return null; // icons are copied by name (--icons)
  const files = id === 'film-grain' ? [0, 1, 2, 3].map((i) => `textures/film-grain-${i}.png`) : [a.file];
  for (const f of files) {
    const to = path.join(dest, f);
    fs.mkdirSync(path.dirname(to), {recursive: true});
    if (f.endsWith('.svg') && text) fs.writeFileSync(to, fs.readFileSync(path.join(KIT, f), 'utf8').replaceAll('{TEXT}', text));
    else fs.copyFileSync(path.join(KIT, f), to);
  }
  return `- ${files.join(', ')} — ${a.what.split(' — ')[0]} · ${a.licence}${a.source ? ` · ${a.source}` : ''}`;
}

function copyIcons(names, dest) {
  const lines = [];
  for (const n of names.filter(Boolean)) {
    const src = path.join(KIT, 'icons', `${n}.svg`);
    if (!fs.existsSync(src)) { console.warn(`no icon "${n}" (try: node tools/motion-kit.mjs icon ${n})`); continue; }
    fs.mkdirSync(path.join(dest, 'icons'), {recursive: true});
    fs.copyFileSync(src, path.join(dest, 'icons', `${n}.svg`));
    lines.push(`- icons/${n}.svg — Lucide 1.53.0 · ISC`);
  }
  if (lines.length) fs.copyFileSync(path.join(KIT, 'icons', 'LICENSE-lucide.txt'), path.join(dest, 'icons', 'LICENSE-lucide.txt'));
  return lines;
}

function useStyles(slug, styleIds, icons, text) {
  const dest = projectKit(slug);
  const lines = [];
  for (const s of styleIds) {
    const ids = kit.styles[s];
    if (!ids) throw new Error(`no style ${s} in kit/kit.json`);
    for (const id of ids) {
      const l = copyAsset(id, dest, text);
      if (l) lines.push(l);
    }
  }
  lines.push(...copyIcons(icons, dest));
  credits(dest, [...new Set(lines)]);
  console.log(`kit → ${dest}\n${[...new Set(lines)].join('\n')}`);
}

async function fetchTo(url, to) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  fs.mkdirSync(path.dirname(to), {recursive: true});
  fs.writeFileSync(to, Buffer.from(await r.arrayBuffer()));
}

if (cmd === 'list') {
  for (const [id, x] of Object.entries(kit.assets)) if (!a1 || x.kind === a1) console.log(`${id.padEnd(22)} ${x.kind.padEnd(9)} ${x.what}`);
} else if (cmd === 'icon') {
  const tags = JSON.parse(fs.readFileSync(path.join(KIT, 'icons', 'tags.json'), 'utf8'));
  const q = [a1, ...rest].filter(Boolean).map((w) => w.toLowerCase());
  const hits = Object.entries(tags).map(([name, t]) => [name, q.reduce((s, w) => s + (name.includes(w) ? 2 : 0) + (t.some((x) => x.includes(w)) ? 1 : 0), 0), t]).filter((h) => h[1] > 0).sort((x, y) => y[1] - x[1]).slice(0, 25);
  for (const [name, , t] of hits) console.log(`${name.padEnd(28)} ${t.slice(0, 6).join(', ')}`);
} else if (cmd === 'use') {
  useStyles(a1, (opt('style', '') || '').split(',').filter(Boolean), (opt('icons', '') || '').split(','), opt('text'));
} else if (cmd === 'plan') {
  const plan = JSON.parse(fs.readFileSync(path.join('public', 'projects', a1, 'motion_plan.json'), 'utf8'));
  useStyles(a1, [...new Set(plan.beats.map((b) => b.style).filter(Boolean))], [], undefined);
} else if (cmd === 'logo') {
  const name = rest[0];
  await fetchTo(`https://cdn.jsdelivr.net/npm/simple-icons@16.34.0/icons/${name}.svg`, path.join(projectKit(a1), 'logos', `${name}.svg`));
  credits(projectKit(a1), [`- logos/${name}.svg — Simple Icons 16.34.0 (CC0 SVG data); the logo is a trademark of its owner — editorial use only`]);
  console.log(`logo → public/projects/${a1}/kit/logos/${name}.svg`);
} else if (cmd === 'flag') {
  const cc = (rest[0] || '').toLowerCase();
  await fetchTo(`https://cdn.jsdelivr.net/npm/flag-icons@7.5.0/flags/4x3/${cc}.svg`, path.join(projectKit(a1), 'flags', `${cc}.svg`));
  credits(projectKit(a1), [`- flags/${cc}.svg — flag-icons 7.5.0 · MIT`]);
  console.log(`flag → public/projects/${a1}/kit/flags/${cc}.svg`);
} else {
  console.log('usage: node tools/motion-kit.mjs list [kind] | icon <word> | use <slug> --style <id>[,<id>] [--icons a,b] [--text T] | plan <slug> | logo <slug> <brand> | flag <slug> <iso2>');
}
