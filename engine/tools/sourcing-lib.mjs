// Shared helpers for the sourcing tools (archive.mjs, destockd.mjs, receipts.mjs, stock.mjs).
//
// Conform formats (--format <name>; default keeps the original 16:9 output):
//   default  1920x1080 @25 fps (16:9 docu-reel)
//   edo      1440x1080 @30 fps (4:3 @edo.growth "case file")

export const FORMATS = {
  default: {w: 1920, h: 1080, fps: 25, label: '1920x1080 @25 fps'},
  edo: {w: 1440, h: 1080, fps: 30, label: '1440x1080 @30 fps (4:3 edo)'},
};

/** Reads `--format <name>` from argv-style args; unknown names throw instead of silently falling back. */
export function conformFormat(args) {
  const i = args.indexOf('--format');
  const name = i >= 0 ? args[i + 1] : 'default';
  const f = FORMATS[name];
  if (!f) throw new Error(`--format ${name}: unknown format (use ${Object.keys(FORMATS).join(' | ')})`);
  return {name, ...f};
}

/** ffmpeg -vf chain: optional bar crop, fill the frame (scale up + centre crop), set fps. */
export const conformVf = (f, bars = '', [w, h] = [f.w, f.h]) =>
  `${bars}scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},fps=${f.fps},setsar=1`;

const warned = new Set();
/** One-line warning when an API key env var is missing (printed once per source per run; never asks for the key). */
export function warnMissingKey(envVar, source) {
  if (warned.has(envVar)) return;
  warned.add(envVar);
  console.warn(`[${source}] skipped: ${envVar} is not set, so ${source} returns no results. Set ${envVar} in your environment to search ${source}.`);
}

const first = (v) => String([].concat(v ?? '')[0] ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * Licence of an Internet Archive item from its own metadata (licenseurl, then rights). Says public domain only when
 * the item itself says so: a CC public-domain dedication / CC0 / Public Domain Mark URL, or a rights field that is a
 * plain "public domain" statement. Collection membership (Prelinger etc.) is never treated as a licence: Prelinger
 * Archives states many of its films are NOT public domain (https://www.panix.com/~footage/prelarch.html).
 * @returns {{label: string, publicDomain: boolean}}
 */
export function iaLicence(md = {}) {
  const url = first(md.licenseurl);
  const rights = first(md.rights);
  if (url) {
    const u = url.toLowerCase();
    if (u.includes('publicdomain/mark/')) return {label: `public domain (Public Domain Mark, ${url})`, publicDomain: true};
    if (u.includes('publicdomain/zero/')) return {label: `public domain (CC0, ${url})`, publicDomain: true};
    if (u.includes('licenses/publicdomain')) return {label: `public domain (CC Public Domain Dedication, ${url})`, publicDomain: true};
    const m = u.match(/licenses\/([a-z-]+)\/(\d+(?:\.\d+)?)/);
    if (m) {
      const code = m[1].toUpperCase();
      const notes = ['credit required'];
      if (code.includes('NC')) notes.push('NON-COMMERCIAL: not for a monetised reel');
      if (code.includes('ND')) notes.push('NO DERIVATIVES: no crop/grade/edit');
      if (code.includes('SA')) notes.push('share-alike');
      return {label: `CC ${code} ${m[2]} (${url}): ${notes.join('; ')}`, publicDomain: false};
    }
    return {label: `licence ${url} (not recognised: check the item)`, publicDomain: false};
  }
  if (rights) {
    if (/^public domain\b/i.test(rights) && rights.length <= 80) return {label: `public domain (item rights field: "${rights}")`, publicDomain: true};
    return {label: `no licence URL; rights statement: "${rights.length > 160 ? rights.slice(0, 157) + '...' : rights}" (check the item)`, publicDomain: false};
  }
  if ([].concat(md.collection ?? []).some((c) => /^prelinger/i.test(String(c)))) {
    return {label: 'no licence on this item: NOT confirmed public domain (Prelinger says many of its films are not; use a copy with the CC public domain dedication or ask Prelinger)', publicDomain: false};
  }
  return {label: 'no licence in item metadata: check the item page before use', publicDomain: false};
}
