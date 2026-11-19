// Stage 1 — concept: script → beats → template suggestions, before any footage or voice exists.
// Usage: node tools/concept.mjs <slug> [--library templates/library.json] [--style metromedia|xr]
//
// Reads public/projects/<slug>/script.txt (VO lines + [INSERT …] lines). Timing comes from words.json when the voice
// exists, else it is estimated at 3.1 words/s. The script is split into beats on clause boundaries (4–12 words,
// ~1.2–3.5 s), and every beat gets its top-3 templates from the library (templates/library.json) scored by trigger
// phrases, position in the reel, and cues in the words (numbers, money, years, names, "but", quotes, comparisons).
// Writes beats.json (machine) + BEATS.md (review table). Claude then confirms or overrides each `template` in plan.md
// — the scores are suggestions, the story decides. Next: build.mjs composes the confirmed templates with
// tools/templates.mjs macros, and an animatic render + tools/storyboard_sheet.py give the first approval checkpoint.
import fs from 'node:fs';
import path from 'node:path';

const [slug, ...rest] = process.argv.slice(2);
if (!slug) throw new Error('usage: node tools/concept.mjs <slug> [--library templates/library.json]');
const opt = (k, d) => {
  const i = rest.indexOf(`--${k}`);
  return i >= 0 ? rest[i + 1] : d;
};
const dir = path.join('public', 'projects', slug);
const style = opt('style', 'metromedia');
// Each style pack has its own measured template library: Metromedia T01–T69, edo E01–E11 (templates/edo.json).
const edo = style === 'edo';
const lib = JSON.parse(fs.readFileSync(opt('library', edo ? 'templates/edo.json' : 'templates/library.json'), 'utf8'));
const lines = fs.readFileSync(path.join(dir, 'script.txt'), 'utf8').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

// Script words (insert lines become markers between VO words).
const words = [];
const inserts = [];
for (const l of lines) {
  const m = l.match(/^\[INSERT\s+(\S+)\s+([\d.]+)-([\d.]+)\]$/i);
  if (m) inserts.push({after: words.length, src: m[1], duration: +m[3] - +m[2]});
  else for (const w of l.split(/\s+/)) words.push({text: w, line: lines.indexOf(l)});
}
// Timing: real (words.json) or estimated.
const wj = path.join(dir, 'words.json');
const real = fs.existsSync(wj) ? JSON.parse(fs.readFileSync(wj, 'utf8')) : null;
if (real && real.length >= words.length) words.forEach((w, i) => Object.assign(w, {start: real[i].start, end: real[i].end}));
else {
  let t = 0.2;
  words.forEach((w, i) => {
    for (const x of inserts) if (x.after === i) t += x.duration + 0.15;
    const d = Math.max(0.18, 0.12 + w.text.replace(/[^\w$%]/g, '').length * 0.045);
    Object.assign(w, {start: +t.toFixed(2), end: +(t + d).toFixed(2)});
    t += 1 / 3.1;
  });
}
const total = words[words.length - 1].end + 2.5;

// Beats: split at sentence ends, then at clause words / commas when a sentence runs long — never right after an
// article or preposition ("in a | booth" reads broken).
const CLAUSE = /^(but|and|so|because|then|instead|while|which|who|until|now|yet)$/i;
const DANGLING = /^(a|an|the|in|on|of|by|to|for|at|with|from|and|or|his|her|their|its|my|our)$/i;
const beats = [];
let cur = [];
const flush = () => {
  if (cur.length) beats.push(cur);
  cur = [];
};
words.forEach((w, i) => {
  const clean = w.text.replace(/[^\w']/g, '');
  if (cur.length >= 5 && CLAUSE.test(clean)) flush();
  cur.push(i);
  const endSentence = /[.!?]["')\]]*$/.test(w.text);
  const comma = /[,;:—]$/.test(w.text);
  const soon = words.slice(i + 1, i + 5).some((x) => /[.!?,;:—]["')\]]*$/.test(x.text)); // wait for the phrase to end
  const tooLong = cur.length >= 12 && !DANGLING.test(clean) && !soon;
  if (endSentence || (comma && cur.length >= 6) || tooLong || cur.length >= 16 || inserts.some((x) => x.after === i + 1)) flush();
});
flush();
// Merge stubs (< 3 words) into their neighbour.
for (let i = beats.length - 1; i > 0; i--) if (beats[i].length < 3) beats.splice(i - 1, 2, [...beats[i - 1], ...beats[i]]);

// Library triggers are patterns with placeholders ("$[N] billion", "in [place]", "[A] built X. [B] built Y.",
// "X, Y, and Z", "every / each / all"). Compile each into a regex.
const NUMW = '(?:\\$?\\d[\\d,.]*%?|one|two|three|four|five|six|seven|eight|nine|ten|twelve|twenty|hundred|thousand|million|billion|trillion|half|dozen)';
const PHRASE = "[\\w'$%.,-]+(?:\\s[\\w'$%.,-]+){0,3}";
let PLACES = [];
try {
  const atlas = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-110m.json', 'utf8'));
  PLACES = atlas.objects.countries.geometries.map((g) => g.properties?.name).filter(Boolean);
} catch {}
PLACES.push('Silicon Valley', 'Wall Street', 'Taiwan', 'Hong Kong', 'Bengaluru', 'Bangalore', 'Mumbai', 'Delhi', 'Shenzhen', 'Beijing', 'Tokyo', 'London', 'Paris', 'New York', 'San Francisco', 'California', 'Texas', 'Europe', 'Asia', 'Africa');
const placeRe = new RegExp(`\\b(?:${PLACES.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`);
const compile = (tr) => {
  let s = tr.replace(/[.*+?^${}()\\]/g, (m) => (m === '.' ? '\\.' : `\\${m}`));
  s = s.replace(/\\\.\\\.\\\./g, '.{0,60}?') // "..." gap
    .replace(/\\\((\w+)\\\)/g, '(?:$1\\s)?') // "(he)" optional
    .replace(/\\\$\[N\]|\[N\]/g, '__NUM__') // tokens first, expanded last: NUMW's own [..] must not be re-matched
    .replace(/\[year\]/g, '__YEAR__')
    .replace(/\[(?:place|city)\]/g, '__PLACE__')
    .replace(/\[[^\]]+\]/g, '__PHRASE__')
    .replace(/\b[XYZ]\b/g, '__PHRASE__');
  s = s.replace(/__NUM__/g, NUMW).replace(/__YEAR__/g, '(?:1[89]\\d\\d|20\\d\\d)').replace(/__PHRASE__/g, PHRASE).replace(/__PLACE__/g, `(?:${placeRe.source.slice(3, -3)})`);
  try {
    return new RegExp(`(?<![\\w])(?:${s})(?![\\w])`, 'i');
  } catch {
    return null;
  }
};
// "every / each / all" is three triggers. A trigger's weight follows its literal specificity: "a company called" (3)
// beats a bare "all" or "so" (1.5).
const specific = (tr) => tr.replace(/\[[^\]]+\]|\b[XYZ]\b|\.\.\./g, '').replace(/[^a-z#$%]/gi, '').length;
const TRIG = Object.fromEntries(lib.map((t) => [t.id, (t.triggers ?? []).flatMap((tr) => tr.split(/\s\/\s/)).map((tr) => [tr.trim(), compile(tr.trim()), specific(tr) >= 6 ? 3 : 1.5]).filter(([, r]) => r)]));
const STOP = new Set('the a an and of in on to for is was are were it its that this with by at from as be his her their they he she we you our your has had have not but or so then just now'.split(' '));
const salient = (txt) => [...new Set(txt.toLowerCase().replace(/[^\w\s']/g, ' ').split(/\s+/).filter((x) => x.length >= 4 && !STOP.has(x)))];

// Cues in the words.
const cuesOf = (txt) => {
  const c = [];
  if (/\$\s?\d|\d+(\.\d+)?\s?(billion|million|trillion|bn|m|k)\b|\d+(\.\d+)?\s?%|percent|\b(hundred|thousand|million|billion|trillion)\b.{0,12}(dollars|users|people|views|times)?|\bdollars\b/i.test(txt)) c.push('money');
  if (placeRe.test(txt)) c.push('place');
  if (/\b(1[89]\d\d|20\d\d)\b/.test(txt)) c.push('year');
  if (/\b\d[\d,.]*\b/.test(txt)) c.push('number');
  if (/^(but|however|then|yet|instead|until|so)\b/i.test(txt)) c.push('turn');
  if (/\b(vs|versus|instead of|while|compared|than)\b/i.test(txt)) c.push('compare');
  if (/\b(first|only|never|nobody|everyone|every|all)\b/i.test(txt)) c.push('absolute');
  if (/\?$/.test(txt.trim())) c.push('question');
  if (/\b(his name|her name|meet|founder|ceo|the man|the woman|the guy)\b/i.test(txt)) c.push('person');
  if (/\b(how|works|step|process|system)\b/i.test(txt)) c.push('mechanism');
  if (/\b(comment|follow|link in bio|part two|subscribe)\b/i.test(txt)) c.push('cta');
  const names = (txt.match(/\b[A-Z][a-z]+(?:\s[A-Z][a-z]+)+\b/g) ?? []).length;
  if (names) c.push('name');
  return c;
};
const CUE_TEMPLATES = {money: /number|stat|money|valuation|raise/i, year: /timeline|year|origin|history/i, turn: /turn|reversal|but|twist/i, compare: /versus|compar|contrast|split|before/i,
  question: /question|why/i, person: /name|founder|meet|person|roll/i, mechanism: /how|mechanism|explain|diagram|works/i, place: /place|map|geograph/i, cta: /\bcta\b|brand/i, name: /name|roll|meet/i,
  absolute: /first|only|claim|contrarian|superlative/i, callback: /callback|bookend|mirror/i, list: /list/i};
// Payload cues (what the beat is about) outweigh context cues: "In 2025 … worth five trillion dollars" is a number
// reveal, not a year stamp; "Intel had … / Nvidia had …" is a contrast pair.
const CUE_W = {money: 2.5, place: 2.5, compare: 3, callback: 2.5, turn: 3, cta: 3, person: 2};
const beatText = beats.map((b) => b.map((i) => words[i].text).join(' '));
// Callback words: distinctive hook words ("Denny's", "booth") that the middle of the script never repeats — a word
// the story keeps using ("company", "chip") is a topic, not a callback.
const inHook = (k) => words[beats[k][0]].start / total < 0.15;
const middle = new Set(salient(beatText.filter((_, k) => !inHook(k) && words[beats[k][0]].start / total < 0.65).join(' ')));
const hookWords = salient(beatText.filter((_, k) => inHook(k)).join(' ')).filter((x) => !middle.has(x));
// Parallel sentences ("A CPU does … / A GPU does …", "Intel had … / Nvidia had …") are contrast pairs.
const parallel = (a, b) => {
  const x = (a ?? '').toLowerCase().split(/\s+/);
  const y = (b ?? '').toLowerCase().split(/\s+/);
  if (x.length < 3 || y.length < 3) return false;
  let same = 0;
  for (let i = 0; i < 3; i++) if (x[i] === y[i] && !['a', 'the'].includes(x[i])) same++;
  return same >= 1 && x[0] !== y[0] ? true : x[0] === y[0] && x[2] === y[2] && x[1] !== y[1];
};

const scored = beats.map((b, k) => {
  const txt = beatText[k];
  const pair = `${txt} ${beatText[k + 1] ?? ''}`; // multi-sentence templates match across this beat and the next
  const start = words[b[0]].start;
  const end = words[b[b.length - 1]].end;
  const pos = start / total;
  const cues = cuesOf(txt);
  if (parallel(txt, beatText[k + 1]) || parallel(beatText[k - 1], txt)) cues.push('compare');
  if (k > 0 && pos > 0.65 && salient(txt).some((x) => hookWords.includes(x))) cues.push('callback');
  if (/,[^,]+,[^,]*\band\b/i.test(txt)) cues.push('list');
  const beforeInsert = inserts.some((x) => x.after === b[b.length - 1] + 1);
  const cands = lib.map((t) => {
    let s = 0;
    const why = [];
    const hit = TRIG[t.id].filter(([tr, re]) => re.test(tr.includes('.') && /[A-Z]\]?\s/.test(tr) ? pair : txt)).sort((a, b) => b[2] - a[2])[0];
    if (hit) { s += hit[2]; why.push(`"${hit[0]}"`); }
    const p = t.position ?? 'any';
    if (p === 'hook') s += k === 0 ? 3 : pos < 0.08 ? 1 : -4;
    else if (p === 'close') s += pos > 0.85 ? 2 : -3;
    else if (p === 'early') s += pos < 0.35 ? 0.5 : -0.5;
    else if (p === 'late') s += pos > 0.55 ? 0.5 : -0.5;
    for (const c of new Set(cues)) if (CUE_TEMPLATES[c]?.test(`${t.id} ${t.name} ${t.family}`)) { s += CUE_W[c] ?? 1.5; why.push(c); }
    if (beforeInsert && /quote|insert|source|drop/i.test(`${t.id} ${t.name}`)) { s += 4; why.push('insert follows'); }
    s += Math.min(1, (t.frequency?.reels ?? 0) / 8); // prefer templates the house style actually uses
    return {id: t.id, score: +s.toFixed(1), why};
  }).sort((a, b) => b.score - a.score).slice(0, 3);
  // Nothing fits well → a plain illustrated line (literal footage on the words), the glue between templates.
  if ((cands[0]?.score ?? 0) < 2.5) cands.unshift({id: 'LITERAL', score: 0, why: ['no strong template cue']});
  return {id: `b${String(k + 1).padStart(2, '0')}`, words: [b[0], b[b.length - 1]], text: txt, start, end, dur: +(end - start).toFixed(2), pos: +pos.toFixed(2), cues, beforeInsert,
    template: cands[0]?.id, suggestions: cands};
});

// Library template → the tools/templates.mjs macro that builds it.
const MACRO = {T01: 'ironyOpen', T02: 'ironyOpen', T03: 'metaphor', T04: 'punchWord', T05: 'numberReveal', T06: 'rollCall', T07: 'receipt', T08: 'nameReveal',
  T09: 'timeline', T10: 'nameReveal', T11: 'turn', T12: 'literal', T13: 'escalation', T14: 'versus', T15: 'timeline', T16: 'literal', T17: 'turn',
  T18: 'metaphor', T19: 'receipt', T20: 'numberReveal', T21: 'mapFly', T22: 'montage', T23: 'diagram', T24: 'metaphor', T25: 'versus', T26: 'literal',
  T27: 'mirrorClose', T28: 'montage', T29: 'colorSlam', T30: 'cta', T31: 'colorSlam', T32: 'receipt', LITERAL: 'literal'};
const LIB_MACRO = Object.fromEntries(lib.filter((t) => t.macro).map((t) => [t.id, t.macro]));
for (const b of scored) if (edo && b.template === 'LITERAL') b.template = 'E01';
for (const b of scored) b.macro = LIB_MACRO[b.template] ?? MACRO[b.template?.slice(0, 3)] ?? MACRO[b.template] ?? (edo ? 'line' : 'literal');

fs.writeFileSync(path.join(dir, 'beats.json'), JSON.stringify({total: +total.toFixed(2), timing: real ? 'voice' : 'estimated', beats: scored}, null, 1));
const name = Object.fromEntries(lib.map((t) => [t.id, t.name]));
let md = `# Beats — ${slug}\n\nTiming: ${real ? 'real voice (words.json)' : 'estimated at 3.1 words/s'} · ${scored.length} beats · ~${total.toFixed(1)} s. Confirm or override each template in build.draft.mjs.\n\n| beat | time | words | template (suggested) | macro | also | cues |\n|---|---|---|---|---|---|---|\n`;
for (const b of scored) md += `| ${b.id} | ${b.start.toFixed(1)}–${b.end.toFixed(1)} | ${b.text.replace(/\|/g, '/')} | **${b.template ?? '—'}** ${name[b.template] ?? ''} (${b.suggestions[0]?.score ?? 0}) | ${b.macro} | ${b.suggestions.slice(1).map((s) => s.id).join(', ')} | ${b.cues.join(' ')}${b.beforeInsert ? ' · insert next' : ''} |\n`;
fs.writeFileSync(path.join(dir, 'BEATS.md'), md);
console.log(md);

// Draft build: one macro call per beat with the parameters the words already give (names, numbers, places, the
// contrast sides, the CTA keyword), one placeholder asset per picture. Claude edits it into build.mjs; rendering it
// as-is gives the animatic.
const W = (i) => words[i].text.replace(/[^\w$%'.-]/g, '').replace(/\.$/, '');
const lastSalient = (b) => [...b].reverse().find((i) => W(i).length >= 4 && !STOP.has(W(i).toLowerCase())) ?? b[b.length - 1];
const NUMS = {one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, twenty: 20, hundred: 100};
const money = (b) => {
  const found = [];
  for (let j = 0; j < b.length; j++) {
    const t = W(b[j]).toLowerCase();
    const scale = (W(b[j + 1] ?? b[j]) || '').toLowerCase();
    const n = /^\$?\d/.test(t) ? parseFloat(t.replace(/[$,]/g, '')) : NUMS[t];
    if (n == null || (/^(1[89]|20)\d\d$/.test(t))) continue; // a bare year is context, not the number
    const suf = {million: 'M', billion: 'B', trillion: 'T'}[scale] ?? (t.endsWith('%') ? '%' : '');
    const dollars = /\$/.test(t) || b.slice(j, j + 4).some((i) => /dollar/i.test(W(i)));
    found.push({value: n, prefix: dollars ? '$' : '', suffix: suf, word: b[Math.min(b.length - 1, j + (suf && suf !== '%' ? 1 : 0))], rank: (suf ? 2 : 0) + (dollars ? 1 : 0)});
  }
  return found.sort((x, y) => y.rank - x.rank)[0] ?? null;
};
let geo = null;
try {
  const {feature} = await import('topojson-client');
  const {geoCentroid} = await import('d3-geo');
  const atlas = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-110m.json', 'utf8'));
  const fc = feature(atlas, atlas.objects.countries);
  geo = (place) => {
    const f = fc.features.find((x) => x.properties.name === place);
    return f ? geoCentroid(f).map((v) => +v.toFixed(2)) : null;
  };
} catch {}
const assets = {};
const asset = (id, what) => ((assets[id] = {what}), id);
const out = [];
const r = (b) => `b(${b.words[0]}, ${b.words[1]})`;
const comment = (b) => ` // ${b.id} ${b.template} · ${b.text}`;
const used = new Set();
// edo draft calls (tools/templates-edo.mjs): what the words give — the number and its unit, the year, the name run,
// the title words — and one placeholder per picture, cut every 1–3 words.
const edoCall = (b, k, idx, id) => {
  const pics = (n) => Array.from({length: n}, (_, j) => `'${asset(id + (j ? String.fromCharCode(97 + j) : ''), `${b.text} (${j + 1}/${n})`)}'`);
  const caps = (from) => {
    const i = idx.findIndex((x) => x >= from && /^[A-Z][a-z]/.test(W(x)) && !STOP.has(W(x).toLowerCase()));
    if (i < 0) return null;
    let j = i;
    while (idx[j + 1] !== undefined && /^[A-Z]/.test(W(idx[j + 1]))) j++;
    return [idx[i], idx[j]];
  };
  switch (b.macro) {
    case 'name': {
      const after = idx.find((i) => /^(is|name's|meet|Meet)$/.test(W(i)));
      const nm = caps(after !== undefined ? after + 1 : idx[0]);
      return `E.name(${r(b)}, {name: ${nm ? `[${nm.join(', ')}]` : 'undefined /* TODO */'}, media: [${pics(3).join(', ')}]})`;
    }
    case 'stat': {
      const m = money(idx);
      if (!m) return `E.line(${r(b)}, {media: [${pics(Math.max(1, Math.round(idx.length / 2)))}]}) /* no number found */`;
      const unit = {B: 'billion', M: 'million', T: 'trillion'}[m.suffix] ?? '';
      const v = `${m.prefix}${m.value >= 1000 ? m.value.toLocaleString('en-US') : m.value}${m.suffix === '%' ? '%' : ''}`;
      // The count starts on the money token itself: "$1.5", or the number word right before million/billion.
      const scaleAt = (i) => /^(thousand|million|billion|trillion|percent)$/i.test(words[i + 1] ? W(i + 1) : '');
      const first = idx.find((i) => /^\$\d/.test(W(i))) ?? idx.find((i) => /^\d/.test(W(i)) && scaleAt(i)) ?? idx.find((i) => scaleAt(i)) ?? m.word;
      return `E.stat(${r(b)}, {value: '${v}', ${unit ? `unit: '${unit}', ` : ''}word: ${first}, media: [${pics(3).join(', ')}]})`;
    }
    case 'year': {
      const y = idx.find((i) => /^(1[89]|20)\d\d$/.test(W(i)));
      return y === undefined
        ? `E.line(${r(b)}, {media: [${pics(2).join(', ')}]}) /* time jump without a year: TODO E.year({value, from}) */`
        : `E.year(${r(b)}, {value: ${W(y)}, word: ${y}, media: [${pics(2).join(', ')}]})`;
    }
    case 'pivot': return `E.pivot(${r(b)})`;
    case 'receipt': {
      const m = money(idx);
      const hl = m ? W(m.word) : (caps(idx[0] + 1) ?? []).map(W).join(' ');
      return `E.receipt(${r(b)}, {card: {type: 'headline', outlet: 'TODO', title: ${JSON.stringify(b.text)}, highlight: ${JSON.stringify(hl || 'TODO')}}})`;
    }
    case 'logo': {
      const nm = caps(idx[0] + 1);
      return `E.logo(${r(b)}, {logo: 'img/TODO_logo.png', word: ${nm ? nm[0] : idx[idx.length - 1]}, media: ${pics(1)[0]}})`;
    }
    case 'title': {
      const t = idx.findIndex((i) => /^(the|The)$/.test(W(i)) && i > idx[0]);
      return `E.title(${r(b)}, {from: ${t >= 0 ? idx[t] : idx[Math.max(0, idx.length - 3)]}, media: ${pics(1)[0]}})`;
    }
    case 'strike': {
      const neg = idx.findIndex((i) => /^(didn't|never|no|not|wasn't)$/i.test(W(i)));
      const word = idx.slice(neg + 1).find((i) => W(i).length >= 4 && !STOP.has(W(i).toLowerCase())) ?? lastSalient(idx);
      return `E.strike(${r(b)}, {word: ${word}, media: ${pics(1)[0]}})`;
    }
    case 'board': return `E.board(${r(b)}, {photos: [${pics(3).join(', ')}]})`;
    case 'cta': return `E.cta(${r(b)}, {media: '${asset(id, 'the anchor picture again (the hook\'s photo / the founder)')}'})`;
    default: {
      // Uneven cuts every 1–3 words (edo median shot 0.57 s ≈ 1.8 words at 3.1 words/s, CV ≈ 0.7–1.0).
      const gaps = [1, 2, 1, 3, 2, 1, 2];
      const at = [];
      for (let j = 0, g = k % gaps.length; j < idx.length - 1; j += gaps[g++ % gaps.length]) at.push(idx[j]);
      return `E.line(${r(b)}, {media: [${pics(at.length).join(', ')}], at: [${at.join(', ')}]})`;
    }
  }
};
scored.forEach((b, k) => {
  if (used.has(k)) return;
  const idx = Array.from({length: b.words[1] - b.words[0] + 1}, (_, j) => b.words[0] + j);
  const id = b.id.toUpperCase();
  const next = scored[k + 1];
  if (edo) {
    out.push(`${edoCall(b, k, idx, id)};${comment(b)}`);
    return;
  }
  let call;
  switch (b.macro) {
    case 'ironyOpen': call = `T.ironyOpen(${r(b)}, {media: '${asset(id, `hero: ${b.text}`)}', then: ['${asset(id + 'b', 'the ironic picture')}']})`; break;
    case 'nameReveal': {
      const nm = idx.filter((i) => /^[A-Z][a-z]/.test(W(i)) && i !== idx[0]).slice(-2);
      call = `T.nameReveal(${r(b)}, {name: [${nm.join(', ')}], cutout: '${asset(id, `${nm.map(W).join(' ')} portrait (cut-out)`)}'})`; break;
    }
    case 'rollCall': call = `T.rollCall(${r(b)}, {faces: ['${asset(id, 'face 1')}', '${asset(id + 'b', 'face 2')}', '${asset(id + 'c', 'face 3')}']})`; break;
    case 'numberReveal': {
      const m = money(idx) ?? {value: 0, prefix: '', suffix: '', word: idx[idx.length - 1]};
      const label = b.text.replace(/[.!]$/, '').replace(/^(in|by|since)\s+\d{4},?\s*/i, '');
      call = `T.numberReveal(${r(b)}, {value: ${m.value}, prefix: '${m.prefix}', suffix: '${m.suffix}', label: ${JSON.stringify(label)}, word: ${m.word}})`; break;
    }
    case 'receipt': call = `T.receipt(${r(b)}, {media: '${asset(id, `receipt (screenshot / headline): ${b.text}`)}'})`; break;
    case 'turn': call = `T.turn(${r(b)}, {media: '${asset(id, b.text)}'})`; break;
    case 'montage': case 'escalation': {
      const n = Math.max(3, Math.round(b.dur / 0.45));
      const items = Array.from({length: n}, (_, j) => `'${asset(id + String.fromCharCode(97 + j), `${b.text} (${j + 1}/${n})`)}'`);
      call = b.macro === 'montage' ? `T.montage(${r(b)}, {items: [${items.join(', ')}]})` : `T.escalation(${r(b)}, {media: [${items.join(', ')}]})`; break;
    }
    case 'metaphor': call = `T.metaphor(${r(b)}, {media: '${asset(id, `visual metaphor: ${b.text}`)}', word: ${lastSalient(idx)}})`; break;
    case 'versus': {
      // Two adjacent contrast beats become one versus card: side labels from the differing word, values from the rest.
      const pairB = next?.macro === 'versus' ? next : null;
      if (pairB) used.add(k + 1);
      const side = (bb) => {
        const t = bb.text.replace(/[.!?]$/, '').split(/\s+/);
        const i = t.findIndex((x) => /^[A-Z]{2,}|^[A-Z][a-z]+/.test(x) && !/^(A|The|An)$/.test(x));
        return {label: (t[i] ?? t[0]).replace(/[^\w]/g, ''), value: t.slice(i + 1).join(' ')};
      };
      const L = side(b);
      const R = pairB ? side(pairB) : {label: 'TODO', value: ''};
      call = `T.versus(${pairB ? `b(${b.words[0]}, ${pairB.words[1]})` : r(b)}, {left: ${JSON.stringify(L)}, right: ${JSON.stringify(R)}, winner: 'right', winWord: ${(pairB ?? b).words[1]}})`;
      break;
    }
    case 'diagram': call = `T.diagram(${r(b)}, {title: ${JSON.stringify(b.text)}, nodes: [/* TODO {id, label, x, y, at} */], edges: []})`; break;
    case 'timeline': {
      const yrs = [...b.text.matchAll(/\b(1[89]\d\d|20\d\d)\b/g)].map((m) => +m[1]);
      // The captions already carry the words: the card's label is a 2–5 word tag (TODO when the line is longer).
      const rest = b.text.replace(/^.*?\d{4},?\s*/, '').replace(/[.!]$/, '');
      const tag = rest.split(/\s+/).length <= 5 ? JSON.stringify(rest) : `'' /* TODO tag, e.g. ${JSON.stringify(rest.split(/\s+/).slice(0, 4).join(' '))} */`;
      call = `T.timeline(${r(b)}, {items: [${(yrs.length ? yrs : [0]).map((y) => `{year: ${y}, label: ${tag}}`).join(', ')}]})`; break;
    }
    case 'mapFly': {
      const place = b.text.match(placeRe)?.[0];
      const c = place && geo ? geo(place) : null;
      call = `T.mapFly(${r(b)}, {focus: {lon: ${c?.[0] ?? 0}, lat: ${c?.[1] ?? 0}, zoom: 6}, highlight: [${JSON.stringify(place ?? 'TODO')}], label: ${JSON.stringify(place ?? '')}})`; break;
    }
    case 'colorSlam': call = `T.colorSlam(${r(b)}, {word: ${lastSalient(idx)}})`; break;
    case 'punchWord': call = `T.punchWord(${r(b)}, {word: ${lastSalient(idx)}})`; break;
    case 'mirrorClose': {
      const prev = out.length && scored[k - 1] && !used.has(k - 1) ? scored[k - 1] : null;
      if (prev && /T12|T27/.test(prev.template)) out.pop();
      call = prev && /T12|T27/.test(prev.template)
        ? `T.mirrorClose(${r(prev)}, ${r(b)}, {media1: '${asset(prev.id.toUpperCase(), `hook picture again: ${prev.text}`)}', media2: '${asset(id, b.text)}'})`
        : `T.literal(${r(b)}, {media: ['${asset(id, b.text)}']})`;
      break;
    }
    case 'cta': {
      const kw = idx.find((i) => /^[A-Z]{3,}$/.test(W(i))) ?? lastSalient(idx);
      call = `T.cta(${r(b)}, {keyword: ${kw}})`; break;
    }
    default: {
      // Literal: uneven picture changes (hold, flash, flash, long, mid …) so the reel's shot-length CV lands in the
      // house band instead of a metronome; the pattern phase shifts per beat.
      const gaps = [3, 1, 1, 4, 2, 1, 3];
      const at = [];
      for (let j = 0, g = k % gaps.length; j < idx.length - 1; j += gaps[g++ % gaps.length]) at.push(idx[j]);
      const media = at.map((_, j) => `'${asset(id + (j ? String.fromCharCode(97 + j) : ''), `${b.text} (${j + 1}/${at.length})`)}'`);
      call = `T.literal(${r(b)}, {media: [${media.join(', ')}], at: [${at.join(', ')}]})`;
    }
  }
  out.push(`${call};${comment(b)}`);
});

// Long beats: a graphic template carries the first clause, literal pictures carry the rest ("In 1993," → timeline,
// "he and two friends sketched a chip company …" → footage). Rewrites the calls above in place.
for (let n = 0; n < out.length; n++) {
  const m = out[n].match(/^T\.(timeline|mapFly|numberReveal|turn|nameReveal)\(b\((\d+), (\d+)\)/);
  if (!m || +m[3] - +m[2] < 9) continue;
  const [from, to] = [+m[2], +m[3]];
  let cut = from + 3;
  while (cut < to - 3 && !/[,;:—]$/.test(words[cut - 1].text)) cut++;
  if (cut >= to - 3) cut = from + 5;
  while (cut < to - 3 && words[cut].start - words[from].start < 1.7) cut++; // graphics hold ≥ 1.5 s (craft-rules)
  if (m[1] === 'numberReveal' || m[1] === 'nameReveal') continue; // their payoff word sits late: keep whole
  const rest = Array.from({length: to - cut + 1}, (_, j) => cut + j);
  const at = rest.filter((_, j) => [0, 3, 4, 5, 8, 9].includes(j) && rest.length - j >= 2);
  const id = `L${from}`;
  const media = at.map((_, j) => `'${asset(id + (j ? String.fromCharCode(97 + j) : ''), `${rest.map((i) => words[i].text).join(' ')} (${j + 1}/${at.length})`)}'`);
  out.splice(n, 1, out[n].replace(`b(${from}, ${to})`, `b(${from}, ${cut - 1})`), `T.literal(b(${cut}, ${to}), {media: [${media.join(', ')}], at: [${at.join(', ')}]}); //   …rest of the beat`);
  n++;
}
if (!fs.existsSync(wj)) fs.writeFileSync(wj, JSON.stringify(words.map(({text, start, end}) => ({text, start, end}))));
const planPath = path.join(dir, fs.existsSync(path.join(dir, 'plan.json')) ? 'plan.draft.json' : 'plan.json');
fs.writeFileSync(planPath, JSON.stringify({assets}, null, 1));
const draft = `// Draft written by tools/concept.mjs — one template macro per beat (BEATS.md). Edit into build.mjs: confirm the
// templates, fill the TODOs, replace asset descriptions in ${path.basename(planPath)} with sourced files.
import fs from 'node:fs';
${edo ? "import {edoKit} from '../../../tools/templates-edo.mjs';" : "import {templateKit} from '../../../tools/templates.mjs';"}
import {autoDips, clampZoom, lint} from '../../../tools/plan-kit.mjs';

const dir = new URL('.', import.meta.url).pathname.replace(/^\\/([A-Z]:)/, '$1');
const P = 'projects/${slug}/';
const words = JSON.parse(fs.readFileSync(dir + 'words.json', 'utf8'));
const plan = JSON.parse(fs.readFileSync(dir + '${path.basename(planPath)}', 'utf8')).assets;
${edo ? 'const K = edoKit({words, dir, P, plan});\nconst {E, beat: b} = K;' : `const K = templateKit({words, dir, P, plan, style: '${style}'});\nconst {T, beat: b} = K;`}

${out.join('\n')}

${edo
  ? `// edo ends on the CTA held to the last frame: no end card, ~3 s after the last word.
const duration = +(words[words.length - 1].end + 3).toFixed(2);
const {shots, phrases} = K.finish(duration);
clampZoom(shots);
// 4:3 1440×1080 at 30 fps; grade, grain and caption timing come from the edo pack (src/style/packs.ts).
const sb = {title: '${slug}', fps: 30, width: 1440, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots, inserts: [], style: 'edo'};`
  : `const duration = +(words[words.length - 1].end + 2.2).toFixed(2);
T.endCard(duration - 1.4, {bg: 'white'});
const {shots, phrases} = K.finish(duration);
clampZoom(shots);
autoDips(shots);
const sb = {title: '${slug}', fps: 25, width: 1920, height: 1080, duration, voice: P + 'voice.mp3', words, phrases, shots, inserts: [], style: '${style}',
  finish: {grain: 0.1, vignette: 0.38, saturation: 0.62, lift: 22}};`}
fs.writeFileSync(dir + 'storyboard.json', JSON.stringify(sb, null, 1));
console.log(\`\${shots.length} shots, \${phrases.length} phrases, \${duration} s\`);
lint(sb);
`;
fs.writeFileSync(path.join(dir, 'build.draft.mjs'), draft);
console.log(`wrote build.draft.mjs (${out.length} macro calls) + ${path.basename(planPath)} (${Object.keys(assets).length} assets)`);
