// Self-check for tools/concept.mjs: runs it on a copy of the Nvidia demo script and asserts the template picks and the
// parameters the draft build pulls from the words. Run after changing concept.mjs or templates/library.json:
//   node tools/concept.check.mjs
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const src = path.join('public', 'projects', 'nvidia-demo');
const slug = '_concept-check';
const dir = path.join('public', 'projects', slug);
fs.rmSync(dir, {recursive: true, force: true});
fs.mkdirSync(dir, {recursive: true});
for (const f of ['script.txt', 'words.json']) fs.copyFileSync(path.join(src, f), path.join(dir, f));
try {
  execFileSync(process.execPath, ['tools/concept.mjs', slug, '--style', 'xr'], {stdio: 'pipe'});
  const {beats} = JSON.parse(fs.readFileSync(path.join(dir, 'beats.json'), 'utf8'));
  const pick = (start) => beats.find((b) => b.text.startsWith(start))?.template;
  const expect = {
    'The most valuable company': 'T01_superlative_irony_open', // hook position + superlative trigger
    'His name is': 'T08_name_reveal',
    'In 1993,': 'T15_year_stamp',
    'A CPU does': 'T14_contrast_pair', // parallel sentence pair
    'A GPU does': 'T14_contrast_pair',
    'But in 2012,': 'T11_the_turn', // sentence-initial "But" outranks the year
    'Intel had': 'T14_contrast_pair',
    'Almost all of them': 'T21_place_stamp', // named place outranks the bare "all" trigger
    'In 2025,': 'T20_number_reveal', // spelled-out money outranks the year
    "The Denny's is": 'T12_bookend_callback', // hook word unused in the middle
    'Comment CHIP': 'T30_brand_moment',
  };
  for (const [start, id] of Object.entries(expect)) assert.equal(pick(start), id, `"${start}…" → ${pick(start)}, expected ${id}`);
  // Beats never end on an article / preposition ("in a | booth").
  for (const b of beats) assert.ok(!/\b(a|an|the|in|of|by|to)$/i.test(b.text), `beat ends mid-phrase: "${b.text}"`);

  const draft = fs.readFileSync(path.join(dir, 'build.draft.mjs'), 'utf8');
  assert.match(draft, /T\.numberReveal\([^;]*value: 5, prefix: '\$', suffix: 'T'/, 'five trillion dollars → $5T');
  assert.match(draft, /T\.mapFly\([^;]*lon: 120\.\d+, lat: 23\.\d+/, 'Taiwan centroid from world-atlas');
  assert.match(draft, /left: \{"label":"CPU"[^}]*\}, right: \{"label":"GPU"/, 'CPU vs GPU sides');
  assert.match(draft, /left: \{"label":"Intel"[^}]*\}, right: \{"label":"Nvidia"/, 'Intel vs Nvidia sides');
  assert.match(draft, /T\.cta\(b\(\d+, \d+\), \{keyword: 133\}\)/, 'CTA keyword is the all-caps word');
  assert.match(draft, /T\.mirrorClose\(/, 'callback + mirrored close merge into one mirrorClose');
  assert.match(draft, /templateKit\(\{[^}]*style: 'xr'/, '--style reaches the kit');
  // The draft must run as-is (the animatic stage).
  execFileSync(process.execPath, [path.join(dir, 'build.draft.mjs')], {stdio: 'pipe'});
  const sb = JSON.parse(fs.readFileSync(path.join(dir, 'storyboard.json'), 'utf8'));
  assert.equal(sb.style, 'xr');
  assert.ok(sb.shots.length >= 30, `draft has ${sb.shots.length} shots`);
  console.log(`concept.check: ok (${Object.keys(expect).length} template picks, 7 draft parameters, draft runs: ${sb.shots.length} shots)`);
} finally {
  fs.rmSync(dir, {recursive: true, force: true});
}
