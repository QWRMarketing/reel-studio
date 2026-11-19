// edo template macros: the @edo.growth 4:3 "case file" look (study/edo, templates/edo.json), built on the shared kit.
// Every beat speaks through small mid-frame subtitles (`sub`): ≤ 9 words a phrase, broken at punctuation, one key
// word or name run per phrase in a white box. Big things — money, years, the coined title, the struck word, a logo —
// sit over a dimmed plate and survive the cut under them. Cutting is fast and even (median shot 0.57 s, ~92 cuts/min)
// with short holds (longest ≈ 3.7 s, the CTA up to 6 s); the grade is low-key (pack `edo`).
//
//   import {edoKit} from '../../../tools/templates-edo.mjs';
//   const K = edoKit({words, dir, P, plan});
//   K.E.line(K.beat(0, 9), {media: ['A1', 'A2', 'A3']});
//   K.E.stat(K.beat(10, 17), {value: '$1.5', unit: 'billion', word: 14, media: ['R2', 'R3']});
//   … K.finish(duration) → {shots, phrases}
import fs from 'node:fs';
import {templateKit} from './templates.mjs';
import {cutAt, holdFor} from './plan-kit.mjs';

const STOP = new Set('the a an and of in on to for is was are were it its that this with by at from as be his her their they he she we you our your has had have not but or so then just now who which what when where while there here would could will can did does do been than over into out up about after before still even every these those being again since until other another because through really almost around later'.split(' '));
const clean = (t) => t.replace(/[^\w$%'-]/g, '');

export const edoKit = (opts) => {
  const K = templateKit({...opts, fps: 30, style: 'edo'});
  const {A, S, ph, w, on, words} = {...K, words: opts.words};
  // Subtitle line width: ~42 % of a 4:3 frame (≈ 600–720 px); a 9:16 frame (opts.vertical) needs ~74 % of its width,
  // and sits a little low (0.6) so faces in the upper-middle stay clear.
  const SUB = {mode: 'center', y: opts.vertical ? 0.6 : 0.5, wrap: opts.vertical ? 0.74 : 0.42};
  // Which phrases get a white key box: 'auto' (names, else the payoff word), 'names' (proper names only — the
  // 627k PayPal reel boxed nothing; Palantir / Theranos box ~1 per clause), 'none'.
  const keys = opts.keys ?? 'auto';
  const push = (z = 1.04) => ({scale: [1, z]}); // edo zoom-rate p90 ≈ 0.08: slow pushes only

  /**
   * Key run for a phrase: a name (Capitalised run; phrase-initial only when it is two words, "Elon Musk"), else the
   * last salient word (≥ 5 letters) — English puts the payoff at the end of the clause. No candidate → no box.
   */
  const pickKey = (from, to) => {
    const cap = (i) => i <= to && /^[A-Z][a-z]/.test(clean(words[i].text)) && !STOP.has(clean(words[i].text).toLowerCase());
    for (let i = cap(from) && cap(from + 1) ? from : from + 1; i <= to; i++) {
      if (cap(i)) {
        let j = i;
        while (j + 1 <= to && /^[A-Z]/.test(clean(words[j + 1].text)) && !/[.,;:!?]$/.test(words[j].text)) j++;
        return [i, j];
      }
    }
    if (keys === 'names') return null;
    for (let i = to; i >= from; i--) {
      const t = clean(words[i].text).toLowerCase();
      if (t.length >= 5 && !STOP.has(t) && !/\d/.test(t)) return [i, i];
    }
    return null;
  };

  /**
   * Subtitles for words [from, to]: chunks of ≤ `max` words broken at punctuation, each with one boxed key run.
   * key: false = no box; [i, j] = box exactly these words (in whichever chunk holds them).
   */
  const sub = (from, to, {key = keys === 'none' ? false : undefined, y = SUB.y, pill, max = 9, extra = {}} = {}) => {
    const out = [];
    let a = from;
    while (a <= to) {
      let z = Math.min(to, a + max - 1);
      for (let i = z; i > a + 2; i--) if (/[.,;:!?—]$/.test(words[i].text)) { z = i; break; }
      if (to - z > 0 && to - z < 3) z = to; // no 1–2 word orphans
      let k = key === false ? null : Array.isArray(key) ? (key[0] >= a && key[0] <= z ? key : null) : pickKey(a, z);
      const style = {};
      if (k) for (let i = k[0]; i <= Math.min(k[1], z); i++) style[i] = {box: 'white'};
      out.push(ph(a, z, {...SUB, y}, style, {...(pill ? {pill} : {}), ...extra}));
      a = z + 1;
    }
    return out;
  };

  // edo cuts sit near words, not on them (54 % within 0.1 s of an onset, 22 % inside a word, median offset 0.09 s):
  // every fourth cut lands mid-word, the rest lead the onset by 2–5 frames.
  let nCut = 0;
  const cutE = (i) => (nCut++ % 4 === 3 ? +(words[i].start + 0.45 * (words[i].end - words[i].start)).toFixed(3) : cutAt(words, i, {fps: 30, min: 2, max: 5}));

  /** Footage cuts at word indices `at` (default: a new picture every ~2 words, uneven). */
  const cutsOn = (b, media, at, template) => {
    const n = media.length;
    const idx = at ?? media.map((_, k) => b.from + Math.round(((b.to - b.from + 1) * k) / Math.max(1, n)));
    // Two cuts on the same word would make a zero-length shot: a picture whose cut word repeats the last one is dropped.
    // A media object may carry its own `cam` (a punch-in that crops burned-in captions, a contain-fit pull-back).
    return media.flatMap((m, k) => {
      if (k > 0 && !(idx[k] > idx[k - 1])) return [];
      const {cam, ...rest} = typeof m === 'object' && m ? m : {};
      return [S(k === 0 ? b.start : cutE(idx[k]), 'footage', {media: A(cam ? rest : m), camera: cam ?? (k === 0 ? push(1.05) : push())}, template)];
    });
  };

  const E = {
    /** E01 plain line (the glue, ~45 % of screen time): literal or film-metaphor footage cut every 1–3 words + subtitles. */
    line(b, {media = [], at, key, y} = {}) {
      const out = cutsOn(b, media, at, 'line');
      sub(b.from, b.to, {key, ...(y !== undefined ? {y} : {})});
      return out;
    },
    /** E02 name reveal: "His name is Alex Karp" over the person, the name boxed. name = [first, last] word index. */
    name(b, {name, media = []} = {}) {
      const out = cutsOn(b, media, undefined, 'name');
      sub(b.from, b.to, {key: name});
      return out;
    },
    /**
     * E03 money count: the figure counts up over a dimmed plate as it is said, the unit fades in under it, and it stays
     * through the next cut while jumping to the other side. word = first word of the spoken number ("one", "$1.5").
     */
    stat(b, {value, unit, from, word, media = [], at, dim = 0.4, pos} = {}) {
      const k = word ?? b.from;
      // The number lands on a fresh picture and holds through one or two more cuts.
      const after = Array.from({length: Math.max(0, media.length - 2)}, (_, j) => Math.min(b.to, k + 2 * (j + 1)));
      const out = cutsOn(b, media, at ?? (media.length > 1 ? [b.from, k, ...after] : undefined), 'stat');
      if (k > b.from) sub(b.from, k - 1);
      const cuts = out.map((s) => s.start).filter((t) => t > on(k));
      // 4:3 jumps side to side; 9:16 has no room beside a subject, so it jumps between upper and lower thirds.
      const spots = pos ?? (opts.vertical ? [{x: 0.5, y: 0.36}, {x: 0.5, y: 0.64}, {x: 0.5, y: 0.42}] : [{x: 0.72, y: 0.47}, {x: 0.32, y: 0.55}, {x: 0.5, y: 0.5}]);
      ph(k, b.to, undefined, {}, {dim, stat: {value, ...(unit ? {unit} : {}), ...(from ? {from} : {}), at: [spots[0], ...cuts.map((t, j) => ({t, ...spots[(j + 1) % spots.length]}))]}});
      return out;
    },
    /** E04 year stamp: the year big and centred on period footage; `from` makes it tick ("2004" → "2008"). */
    year(b, {value, from, word, media = [], dim = 0.3, count} = {}) {
      const k = word ?? b.from;
      const out = cutsOn(b, media, undefined, 'year');
      if (k > b.from) sub(b.from, k - 1);
      ph(k, k, undefined, {}, {dim, stat: {value: String(value), ...(from ? {from: String(from), count: count ?? 0.8} : {}), size: 190}});
      if (b.to > k) sub(k + 1, b.to);
      return out;
    },
    /** E05 pivot slate: "And this is where it gets crazy." — the small subtitle alone on black, no box. */
    pivot(b) {
      const s = S(b.start, 'slate', {bg: 'black'}, 'pivot');
      sub(b.from, b.to, {key: false});
      return [s];
    },
    /** E06 receipt: the headline / post fills the frame (vignette, soft edges), black-box highlight; subtitle in a pill. */
    receipt(b, {card, read} = {}) {
      const s = S(b.start, 'card', {card}, 'receipt');
      s.minHold = holdFor(read ?? 7, {receipt: true});
      sub(b.from, b.to, {key: false, y: 0.7, pill: 0.72});
      return [s];
    },
    /** E07 logo drop: the company's white logo over its dimmed footage (or on black) when the name is said. */
    logo(b, {logo, word, media, dim = 0.5} = {}) {
      const k = word ?? b.to;
      const out = [S(w(k), media ? 'footage' : 'slate', media ? {media: A(media), camera: push()} : {bg: 'black'}, 'logo')];
      if (k > b.from) sub(b.from, k - 1);
      // Until the logo file exists (animatic), the company name stands in, set big.
      const file = logo && fs.existsSync(opts.dir + logo) ? opts.P + logo : null;
      ph(k, k, {mode: 'center', y: 0.5}, {[k]: file ? {logo: file, size: 'L'} : {size: 'L'}}, media ? {dim} : {});
      if (b.to > k) sub(k + 1, b.to);
      return out;
    },
    /** E08 coined title: "THE PAYPAL MAFIA" in big Helvetica caps over the anchor picture, dimmed. from = first title word. */
    title(b, {from, media, dim = 0.45} = {}) {
      const k = from ?? b.from;
      const out = [S(b.start, 'footage', {media: A(media), camera: push(1.06)}, 'title')];
      if (k > b.from) sub(b.from, k - 1);
      ph(k, b.to, {mode: 'center', y: 0.5, wrap: 0.9}, {}, {base: {size: 'XL', upper: true}, dim});
      return out;
    },
    /** E09 struck word: the claim word big, then a line through it ("profit" → never made one). */
    strike(b, {word, media, dim = 0.35, after = 0.35} = {}) {
      const k = word ?? b.to;
      const out = [S(b.start, 'footage', {media: A(media), camera: push()}, 'strike')];
      if (k > b.from) sub(b.from, k - 1);
      ph(k, k, {mode: 'center', y: 0.5}, {}, {base: {size: 'XL', strike: after}, dim});
      return out;
    },
    /** E10 photo board: small photos dropped on a grey page (a group, "three PayPal guys"). */
    board(b, {photos = []} = {}) {
      const spots = [[0.34, 0.42, -3], [0.6, 0.38, 2], [0.47, 0.62, -1], [0.7, 0.66, 3]];
      const items = photos.map((p, k) => ({media: A(p), x: spots[k % 4][0], y: spots[k % 4][1], w: 0.26, rot: spots[k % 4][2], at: Math.max(0, on(b.from + Math.min(k * 2, b.to - b.from)) - b.start)}));
      const s = S(b.start, 'paper', {items, tone: 'grey'}, 'board');
      sub(b.from, b.to, {y: 0.86, pill: 0.72});
      return [s];
    },
    /** E11 CTA close: the anchor picture again, the share/comment line held to the end (no end card). */
    cta(b, {media} = {}) {
      const out = [S(b.start, 'footage', {media: A(media), camera: push(1.05)}, 'cta')];
      sub(b.from, b.to, {max: 12});
      return out;
    },
  };

  return {...K, E, sub, pickKey};
};
