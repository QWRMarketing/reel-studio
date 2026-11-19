// Artlist → project with no manual renaming (CLI for tools/artlist-lib.mjs; the same logic is the stock_ingest tool of
// the artlist-stock MCP). Matches files in Downloads to the ids in public/projects/<slug>/artlist/picks.json:
//   stock  "A7": "<clip-slug>/<clip id>"         → artlist/A7.c.mp4 (conformed 1920x1080 @25 fps, no audio)
//   music  "AM": "music: <title> — <artist> …"    → artlist/AM.<ext>
//   sfx    "AS_whoosh": "sfx: <title> (…)"        → sfx/whoosh.<ext>
// Raw masters move from Downloads into docu-reel/stock-library/artlist/<footage|music|sfx> (never into public/, which
// Remotion copies on every render; INDEX.md there lists where each is used). Rewrites ARTLIST_CREDITS.md.
//
// Usage: node tools/artlist-ingest.mjs <slug> [--from %USERPROFILE%/Downloads] [--watch]
//   --watch keeps polling (every 3 s, up to 30 min) and files each pick as its download finishes.
import {DOWNLOADS, ingest} from './artlist-lib.mjs';

const [slug, ...rest] = process.argv.slice(2);
if (!slug) throw new Error('usage: node tools/artlist-ingest.mjs <slug> [--from <downloads>] [--watch]');
const i = rest.indexOf('--from');
const from = i >= 0 ? rest[i + 1] : DOWNLOADS;

const once = () => {
  const r = ingest(slug, from);
  if (r.shelved.length) console.log(`moved ${r.shelved.length} file(s) from ${from} into the stock library`);
  for (const x of r.ingested) console.log(`${x.shot.padEnd(10)} ← ${x.from}`);
  if (r.stalled.length) console.log(`stalled downloads in ${from}: ${r.stalled.join(', ')} (redo them on artlist.io)`);
  return r.missing.length;
};

let left = once();
console.log(left ? `${left} pick(s) not downloaded yet` : 'all picks ingested');
if (rest.includes('--watch') && left) {
  const until = Date.now() + 30 * 60 * 1000;
  const timer = setInterval(() => {
    left = once();
    if (!left || Date.now() > until) {
      clearInterval(timer);
      console.log(left ? `stopped watching, ${left} still missing` : 'all picks ingested');
    }
  }, 3000);
}
