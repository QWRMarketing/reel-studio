#!/usr/bin/env node
// artlist-stock: a local MCP server for Artlist STOCK FOOTAGE, next to Artlist's official MCP (https://mcp.artlist.io/mcp),
// which covers music/SFX catalog search, voiceovers and AI generation but not stock footage.
//
// It never searches, scrapes or downloads from artlist.io (the licence forbids automated downloading). It manages
// everything around the human download click: per-project shot needs, picks from clip links, filing downloads into the
// project (conform to 1920x1080 @25 fps; masters move from Downloads into docu-reel/stock-library/artlist), trim
// scanning, checks, credits and the daily cap.
//
// Register (user scope):  claude mcp add --scope user artlist-stock -- node ./engine/tools/artlist-mcp/server.mjs
import fs from 'node:fs';
import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js';
import {z} from 'zod';
import * as L from '../artlist-lib.mjs';

const server = new McpServer({name: 'artlist-stock', version: '0.1.0'});
const text = (obj) => ({content: [{type: 'text', text: typeof obj === 'string' ? obj : JSON.stringify(obj, null, 1)}]});
const fail = (e) => ({isError: true, content: [{type: 'text', text: String(e?.message ?? e)}]});
const slug = z.string().describe('Project folder under engine/public/projects, e.g. "gta-world-model"');
const shot = z.string().regex(/^[A-Z]\d+$/).describe('Stock shot id: a letter + number, e.g. "A7" or "C2"');

server.tool('stock_projects', 'List video projects that have stock needs or picks.', {}, async () => text(L.listProjects()));

server.tool(
  'stock_needs',
  'Every stock shot of a project with its state (needed → picked → downloaded → ingested), the search link to browse on artlist.io, and the clip page to download from. Start here.',
  {slug, only_open: z.boolean().optional().describe('Hide shots already ingested')},
  async ({slug: s, only_open}) => {
    try {
      const rows = L.status(s).filter((r) => !only_open || r.state !== 'ingested');
      const counts = rows.reduce((a, r) => ((a[r.state] = (a[r.state] ?? 0) + 1), a), {});
      return text({counts, shots: rows});
    } catch (e) {
      return fail(e);
    }
  },
);

server.tool(
  'stock_add_need',
  'Add or update a stock need in the project shot list (needs.json): what the shot must show, the Artlist search terms, minimum seconds, and the script line it covers.',
  {slug, shot, query: z.string().describe('Artlist search terms'), secs: z.number().positive().optional(), note: z.string().optional().describe('Script line / intent')},
  async ({slug: s, shot: k, query, secs, note}) => {
    try {
      L.upsertNeed(s, {shot: k, query, ...(secs ? {secs} : {}), ...(note ? {note} : {})});
      return text({ok: true, shot: k, search_url: L.searchUrl(query)});
    } catch (e) {
      return fail(e);
    }
  },
);

server.tool(
  'stock_pick',
  'Assign an Artlist clip to a shot from its clip page link (https://artlist.io/stock-footage/clip/<name>/<id>). Returns the page to download the HD file from (a person clicks Download → HD).',
  {slug, shot, clip: z.string().describe('Artlist clip URL or "<name>/<id>"')},
  async ({slug: s, shot: k, clip}) => {
    try {
      const pick = L.parseClip(clip);
      const picks = L.readPicks(s);
      const previous = picks[k] ?? null;
      picks[k] = pick;
      L.writePicks(s, picks);
      return text({ok: true, shot: k, pick, replaced: previous, download_from: L.clipUrl(pick), next: 'Download → HD on that page, then call stock_ingest.'});
    } catch (e) {
      return fail(e);
    }
  },
);

server.tool(
  'stock_ingest',
  'Move new Artlist downloads from Downloads into the stock library (docu-reel/stock-library/artlist/<footage|music|sfx>, INDEX.md), then file every master that matches a pick into the project (stock → artlist/<shot>.c.mp4 at 1920x1080 25 fps; music/SFX copied), rebuild ARTLIST_CREDITS.md, and report missing picks and stalled downloads.',
  {slug},
  async ({slug: s}) => {
    try {
      const r = L.ingest(s);
      return text({...r, library: L.LIBRARY, quota: L.quota()});
    } catch (e) {
      return fail(e);
    }
  },
);

server.tool(
  'stock_scan',
  'Look at a stock clip over time before choosing its trim: returns a strip of evenly spaced frames, per-frame brightness/detail/change, blank moments, and a suggested trim (busiest non-blank moment that still leaves the shot length).',
  {slug, shot, frames: z.number().int().min(4).max(16).optional()},
  async ({slug: s, shot: k, frames}) => {
    try {
      const r = L.scan(s, k, frames ?? 10);
      const img = fs.readFileSync(r.strip).toString('base64');
      return {content: [{type: 'text', text: JSON.stringify({...r, strip: undefined, strip_file: r.strip}, null, 1)}, {type: 'image', data: img, mimeType: 'image/jpeg'}]};
    } catch (e) {
      return fail(e);
    }
  },
);

server.tool(
  'stock_check',
  'Check every ingested stock clip: long enough for its shot, no letterbox bars, which download it came from.',
  {slug},
  async ({slug: s}) => {
    try {
      const rows = L.check(s);
      return text({problems: rows.filter((r) => !r.ok), ok: rows.filter((r) => r.ok).map((r) => r.shot)});
    } catch (e) {
      return fail(e);
    }
  },
);

server.tool(
  'stock_quota',
  "How many Artlist stock files were downloaded today against the ~100/day cap, plus the licence rules to follow.",
  {},
  async () =>
    text({
      ...L.quota(),
      rules: [
        'Downloads are clicked by a person on artlist.io (the licence forbids automated downloading: no scripts, bots or bulk tools).',
        'HD is enough for 1080p delivery; masters live in docu-reel/stock-library/artlist (moved there from Downloads on ingest), only conformed copies go into the project.',
        'Social plan = your own channels; client work and paid/promoted posts need Pro or higher. Check the plan before client use.',
        'Credits for every clip are kept in the project ARTLIST_CREDITS.md.',
      ],
    }),
);

server.tool('stock_credits', 'The project ARTLIST_CREDITS.md (clip titles, authors, Artlist ids).', {slug}, async ({slug: s}) => {
  const f = `${L.projectDir(s)}/ARTLIST_CREDITS.md`;
  return fs.existsSync(f) ? text(fs.readFileSync(f, 'utf8')) : fail('no credits yet: run stock_ingest');
});

await server.connect(new StdioServerTransport());
