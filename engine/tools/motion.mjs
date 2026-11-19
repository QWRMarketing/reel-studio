// Motion styles: turn a template's motion pick into a ready-to-build prompt, or plan a whole project.
//   node tools/motion.mjs list                                   templates with their two picks
//   node tools/motion.mjs show T20                               both picks: why, what it looks like, repo source
//   node tools/motion.mjs prompt T20 --pick A --tone tense [--pack metromedia|xr] [--data '{"VALUE":"$1.4B"}']
//   node tools/motion.mjs plan <slug> [--tone rapid] [--pack xr] [--window 15]
//
// A prompt = the pick's adapted repo prompt (slots filled from --data) + the house rules + the motion timing learned from
// the Metromedia reels for this template (templates/motion_learned.json, tools/motion-learn.py; new templates borrow
// the fingerprint of `motion.learn_from`) at the chosen tone + the kit assets the style uses (kit/kit.json) + the
// command that scores the render against the learned band. `plan` reads public/projects/<slug>/beats.json (from
// tools/concept.mjs), picks A unless its style was already used within the last --window seconds (house: never repeat
// a device within a segment), then B, and writes motion_plan.json + MOTION_PLAN.md beside it.
import fs from 'node:fs';
import path from 'node:path';

const [cmd, arg, ...rest] = process.argv.slice(2);
const opt = (k, d) => {
  const i = rest.indexOf(`--${k}`);
  return i >= 0 ? rest[i + 1] : d;
};
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const lib = read('templates/library.json');
const cat = read('templates/motion_styles.json');
const learned = fs.existsSync('templates/motion_learned.json') ? read('templates/motion_learned.json') : null;
const kit = fs.existsSync('kit/kit.json') ? read('kit/kit.json') : null;

const PACKS = {
  metromedia: 'Metromedia pack: Helvetica Neue Bold (TeX Gyre Heros) for captions, titles, years, numbers and labels; serif italic (Instrument Serif) only for reflective words; condensed caps only for a film-title callout. Paper #ece8de, ink #151515, one red #d8141c (pack.hot); motion.enter 6 f, stagger 4 f.',
  xr: 'XR pack: Akira Expanded caps for every role (contrast from size and colour, never a serif). Cobalt canvas #0056b6, primary-colour emphasis words, money counting red → green, mostly hard cuts.',
};
const find = (id) => lib.find((t) => t.id === id || t.id.slice(0, 3) === id.slice(0, 3).toUpperCase());
const fill = (s, data) => s.replace(/\{([A-Z_]+)\}/g, (m, k) => (data[k] ?? data[k.toLowerCase()] ?? m));
const r2 = (x) => Math.round(x * 100) / 100;
const at = (b, pos) => (!b ? null : pos <= 0.5 ? b[0] + (b[1] - b[0]) * pos * 2 : b[1] + (b[2] - b[1]) * (pos - 0.5) * 2);

function fingerprint(t) {
  if (!learned) return null;
  for (const id of t.motion.learn_from) if (learned.templates[id.slice(0, 3)]) return {id: id.slice(0, 3), fp: learned.templates[id.slice(0, 3)]};
  return null;
}

function timing(t, tone) {
  const f = fingerprint(t);
  if (!f) return 'Timing: no learned fingerprint yet (run tools/motion-learn.py learn).';
  const pos = learned.tones[tone]?.position ?? 0.5;
  const {fp, id} = f;
  const ev = at(fp.event, pos);
  const own = id === t.id.slice(0, 3);
  return [
    `Timing learned from the Metromedia reels (${own ? id : `borrowed from ${id}`}: ${fp.segments} segments in ${fp.reels.length} reels), tone "${tone}" = band position ${pos}:`,
    `- beat ≈ ${r2(at(fp.dur, pos))} s (house band ${fp.dur[0]}–${fp.dur[2]} s); shots ≈ ${r2(at(fp.shot, pos))} s (band ${fp.shot[0]}–${fp.shot[2]}); cuts/s ${r2(at(fp.cuts_per_s, 1 - pos))}.`,
    `- first visible move within ${r2(at(fp.first_move, pos))} s of the beat starting; main moves ≈ ${r2(ev)} s visible → build them ≈ ${r2(ev * 1.5)} s so the ease-out tail lands (${fp.ease}); ${fp.stepping}.`,
    `- picture: brightness ≈ ${fp.luma[1]}/255, saturation ≈ ${fp.sat[1]} %, designed-canvas share ≈ ${fp.designed[1]}${fp.accents?.length ? `; accents seen in the refs ${fp.accents.map((a) => a.hex).join(' ')} (reference only — colours come from the pack)` : ''}.`,
  ].join('\n');
}

function assets(styleId) {
  const list = cat.styles[styleId]?.assets ?? [];
  if (!list.length) return '';
  const rows = list.map((id) => kit?.assets?.[id]).filter(Boolean).map((a) => `- ${a.file} — ${a.what} (${a.licence})`);
  return rows.length ? `Kit assets (copy into the project with: node tools/motion-kit.mjs use <slug> --style ${styleId}):\n${rows.join('\n')}` : '';
}

function prompt(t, pickLetter, tone, pack, data) {
  const p = t.motion.picks.find((x) => x.pick === pickLetter.toUpperCase()) ?? t.motion.picks[0];
  const s = cat.styles[p.style];
  const body = fill(p.prompt, data);
  const open = [...body.matchAll(/\{([A-Z_]+)\}/g)].map((m) => m[1]);
  const house = cat.house_rules.filter((r, i) => i !== 1 || t.family === 'hook');
  const toneLine = tone === 'house' ? 'Tone: house default (median of the learned band).' : `Tone "${tone}": ${p.tone[tone] ?? ''}`;
  return [
    `# ${t.id} · pick ${p.pick} (${p.register}) · ${s.name}`,
    `Source: ${p.repo.entry} — ${p.repo.prompt_file} (post ${p.repo.post_url})`,
    `Looks like: ${p.looks_like}`,
    '',
    body,
    '',
    `Signature moves to keep (from the repo prompt): ${s.signature_moves}.`,
    `House adaptation: ${s.house_adaptation}`,
    `Start from: ${s.engine_start}.`,
    '',
    `Type and colour: ${PACKS[pack] ?? PACKS.metromedia}`,
    `House rules:\n${house.map((r) => `- ${r}`).join('\n')}`,
    '',
    timing(t, tone),
    toneLine,
    assets(p.style),
    '',
    `Check: render the beat, then  ../.venv/Scripts/python.exe -I tools/motion-learn.py score out/<beat>.mp4 --template ${t.id.slice(0, 3)} --tone ${tone}${fingerprint(t) && fingerprint(t).id !== t.id.slice(0, 3) ? `  (no own Metromedia segments: scores against ${fingerprint(t).id})` : ''}  → aim for ≥ 80 % of metrics inside the house band; fix the flagged ones, then run the critic report on the full cut.`,
    open.length ? `\nFill before use: ${[...new Set(open)].join(', ')}` : '',
  ].filter((x) => x !== '').join('\n');
}

if (cmd === 'list') {
  for (const t of lib) console.log(`${t.id.padEnd(30)} A ${t.motion.picks[0].style.padEnd(26)} B ${t.motion.picks[1].style}`);
} else if (cmd === 'show') {
  const t = find(arg);
  if (!t) throw new Error(`no template ${arg}`);
  console.log(`${t.id} — ${t.name}\n${t.function}\nlearns timing from: ${t.motion.learn_from.join(', ')}\n`);
  for (const p of t.motion.picks) console.log(`${p.pick} (${p.register}) ${p.style_name} — ${p.repo.entry}\n  why: ${p.why}\n  looks: ${p.looks_like}\n  source: ${p.repo.prompt_file}\n`);
} else if (cmd === 'prompt') {
  const t = find(arg);
  if (!t) throw new Error(`no template ${arg}`);
  console.log(prompt(t, opt('pick', 'A'), opt('tone', 'house'), opt('pack', 'metromedia'), JSON.parse(opt('data', '{}'))));
} else if (cmd === 'plan') {
  const dir = path.join('public', 'projects', arg);
  const {beats} = read(path.join(dir, 'beats.json'));
  const tone = opt('tone', 'house');
  const pack = opt('pack', 'metromedia');
  const win = +opt('window', 15);
  const used = []; // {style, t}
  const plan = [];
  for (const b of beats) {
    const t = b.template && b.template !== 'LITERAL' ? find(b.template) : null;
    if (!t) { plan.push({beat: b.id, start: b.start, text: b.text, template: b.template ?? 'LITERAL', style: null, note: 'literal footage on the words'}); continue; }
    const recent = new Set(used.filter((u) => b.start - u.t < win).map((u) => u.style));
    const [A, B] = t.motion.picks;
    const choice = !recent.has(A.style) ? A : !recent.has(B.style) ? B : null;
    const note = choice === A ? '' : choice === B ? `A (${A.style}) already used within ${win} s → B` : `both styles used within ${win} s — pick another template or a literal shot`;
    if (choice) used.push({style: choice.style, t: b.start});
    plan.push({beat: b.id, start: b.start, end: b.end, text: b.text, template: t.id, pick: choice?.pick ?? null, style: choice?.style ?? null, note,
      prompt: choice ? prompt(t, choice.pick, tone, pack, {LINE: b.text}) : null});
  }
  fs.writeFileSync(path.join(dir, 'motion_plan.json'), JSON.stringify({tone, pack, window_s: win, beats: plan}, null, 1));
  let md = `# Motion plan — ${arg}\n\nTone ${tone} · pack ${pack} · no style repeats within ${win} s. Prompts in motion_plan.json.\n\n| beat | time | words | template | pick | style | note |\n|---|---|---|---|---|---|---|\n`;
  for (const x of plan) md += `| ${x.beat} | ${x.start?.toFixed?.(1) ?? ''} | ${x.text.replace(/\|/g, '/').slice(0, 60)} | ${x.template} | ${x.pick ?? ''} | ${x.style ?? ''} | ${x.note} |\n`;
  fs.writeFileSync(path.join(dir, 'MOTION_PLAN.md'), md);
  console.log(md);
} else if (cmd === 'doc') {
  // Refresh the generated tables in templates/MOTION_STYLES.md (between the <!-- generated --> markers).
  const docPath = 'templates/MOTION_STYLES.md';
  const link = (p) => `[${p.style_name}](${p.repo.prompt_file}) · ${p.repo.entry}`;
  const fam = ['hook', 'people', 'story', 'proof', 'explain', 'close', 'sound'];
  let table = '';
  for (const f of fam) {
    const ts = lib.filter((t) => t.family === f);
    if (!ts.length) continue;
    table += `\n### ${f[0].toUpperCase() + f.slice(1)}\n\n| template | A — restrained | B — bold | timing from |\n|---|---|---|---|\n`;
    const tag = {ABSENT: 'not in Metromedia', FACELESS: 'new · kit starter', EXPLAINER: 'new · explainer'};
    for (const t of ts) table += `| **${t.id.slice(0, 3)}** ${t.name}${tag[t.status] ? ` *(${tag[t.status]})*` : ''} | ${link(t.motion.picks[0])} | ${link(t.motion.picks[1])} | ${t.motion.learn_from.join(', ')} |\n`;
  }
  const uses = Object.entries(cat.styles).sort((a, b) => b[1].used_by.length - a[1].used_by.length);
  let styleTable = '\n| style | repo entry | used by | looks like |\n|---|---|---|---|\n';
  for (const [id, s] of uses) styleTable += `| \`${id}\` ${s.name} | [${s.repo.author}${s.repo.sub_prompt ? ` #${s.repo.sub_prompt}` : ''}](${s.repo.prompt_file}) | ${s.used_by.join(' ')} | ${s.looks_like.split(/(?<=\.)\s/)[0]} |\n`;
  const doc = fs.readFileSync(docPath, 'utf8');
  const put = (txt, name, body) => txt.replace(new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?(<!-- ${name}:end -->)`), `$1\n${body}\n$2`);
  fs.writeFileSync(docPath, put(put(doc, 'templates', table), 'styles', styleTable));
  console.log(`refreshed ${docPath}: ${lib.length} templates, ${uses.length} styles`);
} else {
  console.log('usage: node tools/motion.mjs list | show <T##> | prompt <T##> --pick A|B --tone house|tense|rapid|calm [--pack metromedia|xr] [--data JSON] | plan <slug> [--tone] [--pack] [--window s] | doc');
}
