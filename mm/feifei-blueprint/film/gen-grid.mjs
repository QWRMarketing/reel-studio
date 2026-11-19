// Quantises the Natural Earth countries onto a 160x63 grid (cell centre -> country index, -1 = sea) for the blueprint
// morph: the world map becomes a chip floorplan. Same projection as ../feifei-workers/film/gen.mjs.   node gen-grid.mjs
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
const ENGINE = './engine/node_modules/';
const require = createRequire(import.meta.url);
const topo = require(ENGINE + 'world-atlas/countries-110m.json');
const tc = require(ENGINE + 'topojson-client');
const d3 = await import(pathToFileURL(ENGINE + 'd3-geo/src/index.js').href);
const LAT0 = 84, LAT1 = -58, COLS = 160, ROWS = 63;
const feats = tc.feature(topo, topo.objects.countries).features.filter((f) => f.properties.name !== 'Antarctica');
const grid = [];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
  const lon = -180 + (c + 0.5) * 360 / COLS, lat = LAT0 - (r + 0.5) * (LAT0 - LAT1) / ROWS;
  grid.push(feats.findIndex((f) => d3.geoContains(f, [lon, lat])));
}
fs.writeFileSync('media/grid-data.js', `window.GRID = ${JSON.stringify({COLS, ROWS, cells: grid})};\n`);
console.log('land cells', grid.filter((g) => g >= 0).length, 'of', grid.length);
