// Builds media/map-data.js for the film: equirectangular country paths (Natural Earth 110m via world-atlas, public
// domain), 167 lit countries in landing order, and 48,940 pin positions (one per ImageNet AMT worker, illustrative
// placement) sorted by the frame they land. Pure and seeded: same output every run.   node gen.mjs
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';

const ENGINE = './engine/node_modules/';
const require = createRequire(import.meta.url);
const topo = require(ENGINE + 'world-atlas/countries-110m.json');
const tc = require(ENGINE + 'topojson-client');
const d3 = await import(pathToFileURL(ENGINE + 'd3-geo/src/index.js').href);

const TW = 4096;
const LAT0 = 84; // top edge
const LAT1 = -58; // bottom edge (no Antarctica)
const TH = Math.round((TW * (LAT0 - LAT1)) / 360);
const s = TW / (2 * Math.PI);
const proj = d3.geoEquirectangular().scale(s).translate([TW / 2, (s * LAT0 * Math.PI) / 180]).precision(0.1);
const path = d3.geoPath(proj);

const WORKERS = 48940; // ImageNet: 48,940 AMT workers from 167 countries (Fei-Fei Li, TED 2015)
const UNLIT = new Set(['Antarctica', 'Fr. S. Antarctic Lands', 'Falkland Is.', 'W. Sahara', 'N. Cyprus', 'Somaliland', 'Kosovo', 'North Korea', 'Greenland', 'New Caledonia']);

let seed = 7;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

const feats = tc.feature(topo, topo.objects.countries).features.filter((f) => f.properties.name !== 'Antarctica');
const lit = feats.filter((f) => !UNLIT.has(f.properties.name));
if (lit.length !== 167) throw new Error(`lit countries = ${lit.length}, want 167`);

// Workers per country: the US and India carried most of AMT; the rest share by sqrt(area). Illustrative, not data.
const share = {'United States of America': 0.34, India: 0.22};
const rest = lit.filter((f) => !share[f.properties.name]);
const restW = rest.map((f) => Math.sqrt(d3.geoArea(f)));
const restSum = restW.reduce((a, b) => a + b, 0);
const counts = new Map();
for (const f of lit) counts.set(f, share[f.properties.name] ? Math.round(WORKERS * share[f.properties.name]) : 0);
rest.forEach((f, i) => counts.set(f, Math.max(3, Math.round((0.44 * WORKERS * restW[i]) / restSum))));
// Exact total.
let diff = WORKERS - [...counts.values()].reduce((a, b) => a + b, 0);
counts.set(lit[lit.findIndex((f) => f.properties.name === 'India')], counts.get(lit.find((f) => f.properties.name === 'India')) + diff);

// Landing wave: US first, India next, then the world west to east with jitter.
const base = (f) => {
  const n = f.properties.name;
  if (n === 'United States of America') return 0;
  if (n === 'India') return 0.1;
  const [lon] = d3.geoCentroid(f);
  return 0.18 + 0.62 * ((lon + 180) / 360);
};
const pins = [];
for (const f of lit) {
  const [[x0, y0], [x1, y1]] = d3.geoBounds(f);
  const lonSpan = x1 >= x0 ? x1 - x0 : x1 + 360 - x0;
  const b = base(f);
  let need = counts.get(f);
  let guard = 0;
  while (need > 0 && guard++ < 4e6) {
    let lon = x0 + rnd() * lonSpan;
    if (lon > 180) lon -= 360;
    const lat = y0 + rnd() * (y1 - y0);
    if (!d3.geoContains(f, [lon, lat])) continue;
    const [px, py] = proj([lon, lat]);
    if (py < 0 || py > TH) continue;
    pins.push({k: b + rnd() * 0.22, x: px, y: py, c: f.properties.name});
    need--;
  }
}
pins.sort((a, b) => a.k - b.k);
// Country ink order = order of each country's first landed pin.
const order = [];
for (const p of pins) if (!order.includes(p.c)) order.push(p.c);

const countries = feats.map((f) => ({n: f.properties.name, ink: order.indexOf(f.properties.name), d: path(f)}));
const out = {
  TW, TH, LAT0, LAT1, workers: WORKERS,
  countries,
  pins: pins.map((p) => [Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10]).flat(),
};
fs.writeFileSync('media/map-data.js', 'window.MAP = ' + JSON.stringify(out) + ';\n');
console.log(`${countries.length} shapes, ${order.length} lit, ${pins.length} pins, texture ${TW}x${TH}, ${(fs.statSync('media/map-data.js').size / 1e6).toFixed(2)} MB`);
console.log('first lit:', order.slice(0, 6).join(', '));
