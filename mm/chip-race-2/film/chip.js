/* chip.js: shared helpers for the EP3 Part 2 beats (mm4, mm12, mm13_close). Pure functions of their inputs; no Math.random, no Date. */
window.Chip = (() => {
  const $ = (s) => (typeof s === 'string' ? document.querySelector(s) : s);
  const hash = (k) => { const a = Math.sin(k * 12.9898 + 78.233) * 43758.5453; return a - Math.floor(a); };
  const add = (parent, html, css, cls) => { const d = document.createElement('div'); if (cls) d.className = cls; d.style.cssText = css; d.innerHTML = html; $(parent).appendChild(d); return d; };
  const gapsOf = (onsets) => onsets.slice(1).map((o, i) => o - onsets[i]);
  const tint = (host, idx, color) => { const w = $(host).querySelectorAll('.mw'); idx.forEach((i) => { if (w[i]) w[i].style.color = color; }); };

  // A wafer as an object on the desk: silver disc with an iridescent sheen and a die grid of `cell` px (finer = a newer generation). Illustrative, not a real node.
  const wafer = (parent, x, y, d, cell) =>
    add(parent, '<div class="grid"></div><div class="glint"></div>', `left:${x - d / 2}px;top:${y - d / 2}px;width:${d}px;height:${d}px;--cell:${cell}px`, 'gwafer');

  // A steel-headed map pin: head + needle shadow. Its origin is the needle point (x, y).
  const pin = (parent, x, y, k) => {
    const p = add(parent, '<i></i>', `left:${x - 13}px;top:${y - 26}px`, 'pin');
    p.style.setProperty('--hue', String(Math.round(hash(k + 11) * 3)));
    return p;
  };

  // A chip package (QFP): black epoxy body with silver leads on four sides.
  const chip = (parent, x, y) => add(parent, '<i></i>', `left:${x - 38}px;top:${y - 38}px`, 'pkg');

  // Where the ray from (px,py) toward the rect centre first meets the rect (inset by `pad`): the end of an ink thread.
  const toRect = (px, py, r, pad) => {
    const cx = r.x + r.w / 2, cy = r.y + r.h / 2, hw = r.w / 2 - pad, hh = r.h / 2 - pad;
    const dx = px - cx, dy = py - cy, s = Math.min(hw / Math.abs(dx || 1e-6), hh / Math.abs(dy || 1e-6));
    return [cx + dx * s, cy + dy * s];
  };

  return { $, hash, add, gapsOf, tint, wafer, pin, chip, toRect };
})();
