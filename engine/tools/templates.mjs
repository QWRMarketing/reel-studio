// Template macros: one call per story beat → timed shots + captions, tagged with the template id.
// The library (templates/library.json, reverse-engineered from the measured Metromedia reels) says WHICH template a
// beat is; these macros say HOW it is built in the engine, with the craft rules baked in (cuts lead the word by
// 1–3 f, holds ≥ reading time, zoom ≤ ×1.15, graphics pre-rolled).
//
//   import {templateKit} from '../../../tools/templates.mjs';
//   const K = templateKit({words, dir, P, plan});           // plan = plan.json assets (id → {file, what})
//   const b = K.beat(0, 7);                                 // word indices (from beats.json)
//   K.T.ironyOpen(b, {media: 'R16', contrast: 'R1'});
//   K.T.nameReveal(K.beat(8, 12), {name: [9, 10], cutout: 'img/founder_cut.png'});
//   … then K.finish(duration) → {shots, phrases} for storyboard.json (ends filled, sorted).
// Every macro accepts `{style, layout}` overrides for its caption phrase and returns the shots it added.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {cutAt, holdFor} from './plan-kit.mjs';

export const templateKit = ({words, dir, P, plan = {}, fps = 25, style = 'metromedia'}) => {
  // Caption ink on the light page: charcoal on Metromedia paper; packs with their own (dark) canvas keep their ink.
  const inkPaper = style === 'metromedia' ? 'charcoal' : undefined;
  const shots = [];
  const phrases = [];
  const w = (i) => cutAt(words, Math.max(0, Math.min(words.length - 1, i)), {fps});
  const on = (i) => words[i].start; // exact onset (captions, in-shot timing)
  fs.mkdirSync(dir + 'ph', {recursive: true});

  // Asset id → media. Resolution order: plan.json file, receipts/<id>.mp4, artlist/<id>.c.mp4, stock/<id>.*, a path,
  // else a labelled placeholder card (so the animatic renders before any footage exists).
  const placeholder = (id) => {
    const file = `ph/${id.replace(/[^\w-]/g, '_')}.png`;
    if (!fs.existsSync(dir + file)) {
      const label = `${id}  ${(plan[id]?.what ?? plan[id]?.query ?? '').replace(/[^\w ,.\-]/g, '').slice(0, 70)}`;
      const hue = [...id].reduce((h, c) => h + c.charCodeAt(0) * 37, 0) % 360;
      const rgb = [0, 120, 240].map((o) => Math.round(45 + 25 * Math.cos(((hue + o) * Math.PI) / 180)));
      const color = '0x' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('');
      execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', `color=c=${color}:s=1920x1080`, '-frames:v', '1', '-vf',
        `drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='${label.replace(/'/g, '')}':x=(w-tw)/2:y=h/2:fontsize=40:fontcolor=white`, dir + file]);
    }
    return {src: P + file};
  };
  const A = (id, extra = {}) => {
    if (!id) return placeholder('missing');
    if (typeof id === 'object') return id; // already a Media
    if (/[\\/]|\.\w{2,4}$/.test(id)) return {src: id.startsWith(P) ? id : P + id, ...extra};
    const cands = [plan[id]?.file, `receipts/${id}.mp4`, `artlist/${id}.c.mp4`, ...['mp4', 'webm', 'jpg', 'png'].map((e) => `stock/${id}.${e}`)].filter(Boolean);
    const hit = cands.find((c) => fs.existsSync(dir + c));
    return hit ? {src: P + hit, ...extra} : placeholder(id);
  };
  const S = (start, kind, props, template) => {
    const s = {start: +start.toFixed(3), kind, ...props, ...(template ? {template} : {})};
    shots.push(s);
    return s;
  };
  const ph = (from, to, layout, style = {}, extra = {}) => {
    const p = {from, to, layout, style, ...extra};
    phrases.push(p);
    return p;
  };
  const beat = (from, to) => ({from, to, start: w(from), on: on(from), end: words[to].end});
  // Caption helper: one phrase per ≤ 7 words, splitting long beats at their middle.
  const say = (b, layout, style = {}, extra = {}) => {
    const n = b.to - b.from + 1;
    if (n <= 7) return [ph(b.from, b.to, layout, style, extra)];
    const mid = b.from + Math.ceil(n / 2) - 1;
    return [ph(b.from, mid, layout, style, extra), ph(mid + 1, b.to, layout, style, extra)];
  };
  const findWord = (b, re) => {
    for (let i = b.from; i <= b.to; i++) if (re.test(words[i].text)) return i;
    return -1;
  };
  const XL = {size: 'XL'};
  const L = {size: 'L'};
  const push = (a = 1, z = 1.08) => ({scale: [a, z]});

  const T = {
    /** Hook: irony / contrast open — the statement over footage that undercuts or dramatises it, grid boot-up. */
    ironyOpen(b, {media, then = [], at, style = {}, layout = {mode: 'row', y: 0.5}} = {}) {
      const out = [S(b.start, 'footage', {media: A(media), transition: 'grid-blocks', camera: push()}, 'ironyOpen')];
      // The contrast lands on the punchline: one `then` → the beat's last word; several → spread over its second half.
      const n = b.to - b.from;
      then.forEach((m, k) => {
        const i = at?.[k] ?? (then.length === 1 ? b.to : b.from + Math.round(n * (0.5 + (0.5 * k) / (then.length - 1))));
        out.push(S(w(i), 'footage', {media: A(m), camera: push(1.04, 1.12), ...(k === 0 ? {transition: 'flash'} : {})}, 'ironyOpen'));
      });
      say(b, layout, style, {base: {size: 'M'}});
      return out;
    },
    /** Name reveal: paper sticker cut-out + the name in condensed caps (A7/B8). `name` = [first, last] word idx. */
    nameReveal(b, {name, cutout, photo, style = {}} = {}) {
      const [n0, n1] = name ?? [b.from, b.to];
      const item = cutout ? {media: A(cutout), x: 0.5, y: 0.52, w: 0.34, frame: 'sticker', rot: -2} : {media: A(photo), x: 0.5, y: 0.5, w: 0.3, frame: 'polaroid', rot: 2};
      const out = [S(w(n0), 'paper', {items: [item], transition: 'flash'}, 'nameReveal')];
      const st = {...style};
      for (let i = n0; i <= n1; i++) st[i] = {size: 'XL', font: 'condensed', ...(style[i] ?? {})};
      if (n0 > b.from) ph(b.from, n0 - 1, {mode: 'free', x: 0.5, y: 0.14}, {}, {color: inkPaper});
      ph(n0, n1, {mode: 'flank', y: 0.5, split: 1, gap: 0.4}, st, {color: inkPaper});
      if (b.to > n1) ph(n1 + 1, b.to, {mode: 'free', x: 0.5, y: 0.86}, {}, {color: inkPaper});
      return out;
    },
    /** Roll call: one face per name, cut on each name's onset (D4). `faces` = [{word, media}] */
    rollCall(b, {faces = [], style = {}} = {}) {
      const out = faces.map((f, k) => S(w(f.word), 'still', {media: A(f.media), camera: {scale: [1.04, 1.1]}, ...(k === 0 ? {transition: 'flash'} : {})}, 'rollCall'));
      say(b, {mode: 'stack', align: 'left', x: 0.06, y: 0.5}, Object.fromEntries(faces.map((f) => [f.word, XL])), {...style});
      return out;
    },
    /** Number reveal: counter card on the money word, the number built char by char in green (D2 + B13). */
    numberReveal(b, {value, from = 0, prefix = '', suffix = '', label, bg = 'black', color = 'green', word} = {}) {
      const at = word ?? findWord(b, /\d/);
      // The card holds the whole beat (≥ 1.5 s to read); the counter climbs to the value as it is said.
      const out = [S(b.start, 'card', {bg, card: {type: 'stat', value, from, prefix, suffix, label, color}, transition: 'flash'}, 'numberReveal')];
      const st = at >= 0 ? {[at]: {size: 'XL', color, build: 'chars'}} : {};
      say(b, {mode: 'free', x: 0.5, y: 0.84}, st);
      return out;
    },
    /** Receipt: real artefact (headline, tweet, screenshot, filing) held ≥ its reading time, marker on the key line (D1). */
    receipt(b, {card, bg = 'paper', read, media} = {}) {
      const s = S(b.start, 'card', {bg, card: {...card, ...(read ? {read} : {})}, ...(media ? {media: A(media)} : {}), transition: 'push-through', rect: {x: 0.5, y: 0.5, w: 0.3}}, 'receipt');
      s.minHold = holdFor(read ?? 8, {receipt: true});
      say(b, {mode: 'free', x: 0.5, y: 0.1}, {}, {color: bg === 'paper' ? inkPaper : undefined});
      return [s];
    },
    /** The turn: "But …" — impact slate (C2) then the new direction; a dip in from bright pages. */
    turn(b, {media, slate = 'black', style = {}} = {}) {
      const out = [S(b.start, 'slate', {bg: slate, transition: slate === 'white' ? 'flash' : 'invert'}, 'turn')];
      if (media) out.push(S(w(Math.min(b.to, b.from + 2)), 'footage', {media: A(media), camera: push(1.0, 1.1)}, 'turn'));
      say(b, {mode: 'center', y: 0.5}, {[b.from]: {size: 'XL', font: 'serif'}, ...style}, slate === 'white' ? {color: 'charcoal'} : {});
      return out;
    },
    /** Montage burst: 4–12 sub-cuts across the beat on lists / "every" / scale (E2). */
    montage(b, {items = [], style = {}} = {}) {
      const s = S(b.start, 'burst', {items: items.map((m) => A(m))}, 'montage');
      say(b, {mode: 'center', y: 0.5}, {[b.to]: XL, ...style}, {flicker: true});
      return [s];
    },
    /** Escalation: footage cuts that get shorter toward the claim (cuts on words, the last shot pushes in). */
    escalation(b, {media = [], style = {}} = {}) {
      const n = media.length;
      const idx = media.map((_, k) => b.from + Math.round(((b.to - b.from) * (1 - Math.pow(1 - k / Math.max(1, n), 1.6)))));
      const out = media.map((m, k) => S(w(idx[k]), 'footage', {media: A(m), camera: k === n - 1 ? push(1.0, 1.12) : undefined, transition: k === 0 ? 'whip' : undefined}, 'escalation'));
      say(b, {mode: 'flank', y: 0.5, split: 2, gap: 0.2}, {[b.to]: XL, ...style});
      return out;
    },
    /** Metaphor / pop-culture stand-in or object pun on the charged word (E1/E3). */
    metaphor(b, {media, word, style = {}} = {}) {
      const at = word ?? b.from;
      const out = [S(w(at), 'footage', {media: A(media), transition: 'zoom-blur', camera: push(1.0, 1.1)}, 'metaphor')];
      say(b, {mode: 'center', y: 0.5}, {[at]: {size: 'XL', font: 'serif'}, ...style});
      return out;
    },
    /** A vs B: labelled split; the winner takes the frame on the decisive word. */
    versus(b, {left, right, winner, winWord} = {}) {
      const s = S(b.start, 'card', {bg: 'black', card: {type: 'versus', left: {...left, media: left?.media ? A(left.media) : undefined}, right: {...right, media: right?.media ? A(right.media) : undefined}, winner,
        winAt: winWord !== undefined ? Math.max(0.3, on(winWord) - b.start) : undefined}, transition: 'whip'}, 'versus');
      say(b, {mode: 'free', x: 0.5, y: 0.12});
      return [s];
    },
    /** How it works / money flow: nodes pop on the words that name them, arrows draw (diagram card). */
    diagram(b, {nodes, edges, title, flow = false, bg = 'paper', words: at = {}} = {}) {
      const ns = nodes.map((n) => ({...n, at: at[n.id] !== undefined ? Math.max(0, on(at[n.id]) - b.start) : n.at}));
      const s = S(b.start, 'card', {bg, card: {type: 'diagram', nodes: ns, edges, title, flow}, transition: 'flash'}, flow ? 'moneyFlow' : 'howItWorks');
      say(b, {mode: 'free', x: 0.5, y: 0.88}, {}, {color: bg === 'paper' ? inkPaper : undefined});
      return [s];
    },
    /** Timeline / year roll: items land when their year is said (matched in the beat's words). */
    timeline(b, {items, bg = 'paper'} = {}) {
      const its = items.map((it) => {
        const k = findWord(b, new RegExp(`^${it.year}\\b`));
        return {...it, at: k >= 0 ? Math.max(0, on(k) - b.start) : it.at};
      });
      const s = S(b.start, 'card', {bg, card: {type: 'timeline', items: its}}, 'timeline');
      say(b, {mode: 'free', x: 0.5, y: 0.08}, {}, {color: bg === 'paper' ? inkPaper : undefined});
      return [s];
    },
    /** Geography fly-in: world → place, highlighted country, pins (map card). */
    mapFly(b, {focus, highlight, pins, label, bg = 'black'} = {}) {
      const s = S(b.start, 'card', {bg, card: {type: 'map', focus, highlight, pins, label}, transition: 'zoom-blur'}, 'mapFly');
      say(b, {mode: 'free', x: 0.5, y: 0.1});
      return [s];
    },
    /** Colour slam: a full frame of colour with one punch word (teardown: red/green interstitials as act breaks). */
    colorSlam(b, {color = 'red', word, cutout} = {}) {
      const at = word ?? b.to;
      const s = S(w(at), 'color-block', {color, ...(cutout ? {cutout: A(cutout)} : {})}, 'colorSlam');
      ph(b.from, b.to, {mode: 'center', y: 0.5}, {[at]: {size: 'XXL', font: 'condensed'}});
      return [s];
    },
    /** Punch word: one giant word full-frame on the beat (BORING / NOBODY) over black. */
    punchWord(b, {word, bg = 'black'} = {}) {
      const at = word ?? b.to;
      const s = S(w(at), 'slate', {bg, transition: 'flash'}, 'punchWord');
      ph(at, at, {mode: 'center', y: 0.5}, {[at]: {size: 'XXL', font: 'condensed'}}, bg === 'white' ? {color: 'charcoal'} : {});
      if (at > b.from) ph(b.from, at - 1, {mode: 'center', y: 0.5}, {}, bg === 'white' ? {color: 'charcoal'} : {});
      return [s];
    },
    /** Mirrored close: two lines that echo the hook, the second held (5–7 s rule lives here). */
    mirrorClose(b1, b2, {media1, media2, style = {}} = {}) {
      const out = [S(b1.start, 'footage', {media: A(media1), look: {bw: true}, camera: push(1.0, 1.08)}, 'mirrorClose'),
        S(b2.start, 'footage', {media: A(media2), transition: 'flash', camera: push(1.0, 1.1)}, 'mirrorClose')];
      say(b1, {mode: 'stack', align: 'left', x: 0.06, y: 0.5}, {[b1.to]: XL});
      say(b2, {mode: 'center', y: 0.5}, {[b2.to]: XL, ...style});
      return out;
    },
    /** CTA: white slate, the keyword XXL charcoal ("Comment WORLD"). */
    cta(b, {keyword} = {}) {
      const k = keyword ?? findWord(b, /^[A-Z]{3,}$/);
      const s = S(b.start, 'slate', {bg: 'white', transition: 'flash'}, 'cta');
      ph(b.from, b.to, {mode: 'center', y: 0.5}, k >= 0 ? {[k]: {size: 'XXL'}} : {}, {color: 'charcoal'}); // white slate in every pack
      return [s];
    },
    /** End card (I1): bars → logo, after the last word. */
    endCard(at, {logo, bg = 'white'} = {}) {
      return [S(at, 'end-card', {logo: logo ? A(logo).src : undefined, bg}, 'endCard')];
    },
    /** Plain illustrated line: literal footage on the word, default captions (the glue between templates). */
    literal(b, {media, at, camera, style = {}, layout = {mode: 'center', y: 0.5}} = {}) {
      const out = (Array.isArray(media) ? media : [media]).map((m, k) => S(w(at?.[k] ?? b.from + k * 2), 'footage', {media: A(m), camera: camera ?? (k ? undefined : push(1.0, 1.06))}, 'literal'));
      say(b, layout, style);
      return out;
    },
  };

  /** Fill shot ends, honour minHold (receipts/cards push the next cut later), sort. */
  const finish = (duration) => {
    shots.sort((a, b) => a.start - b.start);
    for (let i = 0; i < shots.length; i++) {
      const s = shots[i];
      const next = shots[i + 1];
      if (s.minHold && next && next.start - s.start < s.minHold) {
        // Readability wins: drop later shots that would cut the receipt short (their beat keeps its captions).
        while (shots[i + 1] && shots[i + 1].start - s.start < s.minHold) shots.splice(i + 1, 1);
      }
      delete s.minHold;
    }
    shots.forEach((s, i) => (s.end = i < shots.length - 1 ? shots[i + 1].start : duration));
    return {shots, phrases: phrases.map((p) => ({...p, style: Object.fromEntries(Object.entries(p.style).map(([k, v]) => [String(k), v]))}))};
  };

  return {T, A, S, ph, say, beat, w, on, shots, phrases, finish, XL, L};
};
