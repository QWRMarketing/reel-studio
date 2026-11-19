// Artlist stock helpers shared by tools/artlist-ingest.mjs (CLI) and tools/artlist-mcp/server.mjs (MCP).
// Nothing here searches, scrapes or downloads from artlist.io: picks come from clip links a person (or Claude in the
// user's browser) chose, and files come from what the user downloaded. Paths are absolute, so it works from any cwd.
// Downloads is only an inbox: every Artlist master is moved, under its Artlist file name, into LIBRARY/<footage|music|sfx>
// (outside public/, which Remotion copies on every render) and LIBRARY/INDEX.md lists where each one is used.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

export const ENGINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DOWNLOADS = path.join(process.env.USERPROFILE ?? os.homedir(), 'Downloads');
export const LIBRARY = path.join(ENGINE, '..', 'stock-library', 'artlist');
const SHELF = {stock: 'footage', music: 'music', sfx: 'sfx'};
export const DAILY_CAP = 100; // Artlist Pro: ~100 stock downloads a day, by hand

export const projectDir = (slug) => path.join(ENGINE, 'public', 'projects', slug);
const file = (slug, ...p) => path.join(projectDir(slug), ...p);
const readJson = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);

export const listProjects = () =>
  fs.readdirSync(path.join(ENGINE, 'public', 'projects')).filter((d) => fs.existsSync(path.join(ENGINE, 'public', 'projects', d, 'needs.json')) || fs.existsSync(path.join(ENGINE, 'public', 'projects', d, 'artlist', 'picks.json')));

export const readNeeds = (slug) => readJson(file(slug, 'needs.json'), []);
export const readPicks = (slug) => readJson(file(slug, 'artlist', 'picks.json'), {});
export function writePicks(slug, picks) {
  fs.mkdirSync(file(slug, 'artlist'), {recursive: true});
  fs.writeFileSync(file(slug, 'artlist', 'picks.json'), JSON.stringify(picks, null, 1));
}
export const searchUrl = (q) => `https://artlist.io/stock-footage/search?terms=${encodeURIComponent(q)}`;
export const clipUrl = (pick) => `https://artlist.io/stock-footage/clip/${pick}`;

/** "https://artlist.io/stock-footage/clip/eye-reflecting-staring-streaks/699714" | "eye-…/699714" → "eye-…/699714". */
export function parseClip(input) {
  const s = String(input).trim();
  const m = s.match(/stock-footage\/clip\/([a-z0-9-]+)\/(\d+)/i) ?? s.match(/^([a-z0-9-]+)\/(\d+)$/i);
  if (!m) throw new Error(`not an Artlist clip link: ${s} (expected https://artlist.io/stock-footage/clip/<name>/<id>)`);
  return `${m[1].toLowerCase()}/${m[2]}`;
}

export function upsertNeed(slug, need) {
  const needs = readNeeds(slug);
  const i = needs.findIndex((n) => n.shot === need.shot);
  if (i >= 0) needs[i] = {...needs[i], ...need};
  else needs.push(need);
  fs.mkdirSync(projectDir(slug), {recursive: true});
  fs.writeFileSync(file(slug, 'needs.json'), JSON.stringify(needs, null, 1));
  return needs;
}

// Vertical clips download as "…_Artlist_Vertical_HD.mp4".
const ARTLIST_VIDEO = /^(\d+)_(.*)_By_(.*)_Artlist_(?:Vertical_)?(HD|4K)\.(mp4|mov)$/i;
const AUDIO = /\.(wav|mp3|m4a|aac|aif|aiff)$/i;
const finished = (f) => !/\.(crdownload|part|tmp)$/i.test(f) && !/^Unconfirmed /.test(f);
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const titleOf = (v) => String(v).replace(/^(music|sfx):\s*/i, '').split(/\s+[—(]/)[0].trim();

function targetFor(slug, key) {
  if (/^[A-Z]\d+$/.test(key)) return {kind: 'stock', out: () => file(slug, 'artlist', `${key}.c.mp4`)};
  if (key === 'AM') return {kind: 'music', out: (ext) => file(slug, 'artlist', `AM${ext}`)};
  const m = key.match(/^AS_(.+)$/);
  if (m) return {kind: 'sfx', out: (ext) => file(slug, 'sfx', `${m[1]}${ext}`)};
  return null;
}

/** `files` are full paths; returns the full path of the master for this pick. */
function findDownload(key, val, files) {
  const base = (f) => path.basename(f);
  if (/^[A-Z]\d+$/.test(key)) {
    const id = String(val).split('/').pop();
    return files.find((f) => base(f).startsWith(`${id}_`) && ARTLIST_VIDEO.test(base(f)));
  }
  const want = norm(titleOf(val));
  return files.filter((f) => AUDIO.test(f) && norm(base(f)).includes(want)).sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
}

const listDir = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter(finished).map((f) => path.join(dir, f)) : []);
/** Every finished master: the library shelves first, then the inbox. */
const masters = (from) => [...Object.values(SHELF).flatMap((s) => listDir(path.join(LIBRARY, s))), ...listDir(from)];

/** Move a master from the inbox onto its library shelf (same drive: a rename). An existing library copy wins. */
function shelve(src, kind) {
  const dir = path.join(LIBRARY, SHELF[kind]);
  const dst = path.join(dir, path.basename(src));
  if (src === dst || fs.existsSync(dst)) return dst;
  fs.mkdirSync(dir, {recursive: true});
  try {
    fs.renameSync(src, dst);
  } catch (e) {
    if (e.code !== 'EXDEV') throw e;
    const st = fs.statSync(src);
    fs.copyFileSync(src, dst);
    fs.utimesSync(dst, st.atime, st.mtime);
    fs.unlinkSync(src);
  }
  return dst;
}

/**
 * Inbox → library: every Artlist footage master, plus the music/SFX files that match a pick in any project.
 * Rewrites LIBRARY/INDEX.md. Returns the file names moved.
 */
export function sweep(from = DOWNLOADS) {
  const moved = [];
  for (const f of listDir(from).filter((f) => ARTLIST_VIDEO.test(path.basename(f)))) moved.push(path.basename(shelve(f, 'stock')));
  const used = {};
  for (const slug of listProjects())
    for (const [key, val] of Object.entries(readPicks(slug))) {
      const t = targetFor(slug, key);
      if (!t) continue;
      let f = findDownload(key, val, masters(from));
      if (f && path.dirname(f) === path.resolve(from)) {
        f = shelve(f, t.kind);
        moved.push(path.basename(f));
      }
      if (f) (used[f] ??= []).push(`${slug} ${key}`);
    }
  let md = `# Artlist stock library\n\nEvery Artlist master, under its Artlist file name. Downloads is only the inbox: stock_ingest / artlist-ingest.mjs move new downloads here; projects get conformed copies in public/projects/<slug>/artlist/.\n`;
  for (const s of Object.values(SHELF)) {
    const files = listDir(path.join(LIBRARY, s));
    md += `\n## ${s} (${files.length})\n\n| file | MB | used in |\n|---|---|---|\n`;
    for (const f of files.sort()) md += `| ${path.basename(f)} | ${(fs.statSync(f).size / 1e6).toFixed(0)} | ${(used[f] ?? []).join(', ')} |\n`;
  }
  fs.mkdirSync(LIBRARY, {recursive: true});
  fs.writeFileSync(path.join(LIBRARY, 'INDEX.md'), md);
  return moved;
}

export const probeDuration = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], {encoding: 'utf8'}).trim());

/**
 * Burned-in letterbox/pillarbox bars: rows/cols whose brightest pixel over 12 sampled frames stays near black.
 * (cropdetect misreads dark scenes; the max over time doesn't.) Returns the picture box as fractions, or null.
 */
export function letterbox(src) {
  const W = 320;
  const H = 180;
  const d = probeDuration(src);
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', src, '-vf', `fps=${(12 / d).toFixed(5)},scale=${W}:${H},format=gray`, '-f', 'rawvideo', '-'], {maxBuffer: 1e8});
  const rowMax = new Uint8Array(H);
  const colMax = new Uint8Array(W);
  for (let f = 0; (f + 1) * W * H <= raw.length; f++)
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const v = raw[f * W * H + y * W + x];
        if (v > rowMax[y]) rowMax[y] = v;
        if (v > colMax[x]) colMax[x] = v;
      }
  const rows = [...rowMax.keys()].filter((y) => rowMax[y] > 14);
  const cols = [...colMax.keys()].filter((x) => colMax[x] > 14);
  if (!rows.length || !cols.length) return null;
  const box = {x0: cols[0] / W, x1: (cols[cols.length - 1] + 1) / W, y0: rows[0] / H, y1: (rows[rows.length - 1] + 1) / H};
  return box.y1 - box.y0 > 0.96 && box.x1 - box.x0 > 0.96 ? null : box;
}

/**
 * Conform to 1920x1080 @25 fps, no audio, cropping any burned-in bars first so the picture fills the frame. Portrait
 * masters (Artlist "Vertical" clips) conform to 1080x1920 instead of being cropped to a 16:9 sliver.
 */
export function conform(src, out) {
  const lb = letterbox(src);
  const crop = lb ? `crop=iw*${(lb.x1 - lb.x0).toFixed(4)}:ih*${(lb.y1 - lb.y0).toFixed(4)}:iw*${lb.x0.toFixed(4)}:ih*${lb.y0.toFixed(4)},` : '';
  // Display shape, not storage: some Artlist "Vertical" HD files are 1920x1080 storage with SAR 81:256 (DAR 9:16).
  const [w, h, sar] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,sample_aspect_ratio', '-of', 'csv=p=0', src], {encoding: 'utf8'}).trim().split(/\s+/)[0].split(','); // first line: side data can follow
  const [sn, sd] = /^\d+:\d+$/.test(sar ?? '') ? sar.split(':').map(Number) : [1, 1];
  const [ow, oh] = Number(h) > (Number(w) * (sn / sd || 1)) * 1.2 ? [1080, 1920] : [1920, 1080];
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', src, '-vf', `scale=iw*sar:ih,setsar=1,${crop}scale=${ow}:${oh}:force_original_aspect_ratio=increase,crop=${ow}:${oh},fps=25,setsar=1`,
    '-an', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', out]);
  return lb;
}

/** Status of every shot in needs.json plus every pick (needed / picked / downloaded / ingested). */
export function status(slug, from = DOWNLOADS) {
  const needs = readNeeds(slug);
  const picks = readPicks(slug);
  const files = masters(from);
  const keys = [...new Set([...needs.map((n) => n.shot), ...Object.keys(picks)])];
  return keys.map((key) => {
    const need = needs.find((n) => n.shot === key) ?? {};
    const pick = picks[key];
    const t = targetFor(slug, key);
    const dl = pick ? findDownload(key, pick, files) : undefined;
    const ingested = t?.kind === 'stock' ? fs.existsSync(t.out()) : t ? fs.existsSync(t.out(path.extname(dl ?? '.wav'))) : false;
    return {
      shot: key, query: need.query ?? null, secs: need.secs ?? null, note: need.note ?? null,
      state: ingested ? 'ingested' : dl ? 'downloaded' : pick ? 'picked' : 'needed',
      pick: pick ?? null, clip_url: pick && /^[A-Z]\d+$/.test(key) ? clipUrl(pick) : null, search_url: need.query ? searchUrl(need.query) : null, download: dl ?? null,
    };
  });
}

/** Moves new downloads into the library, then files every master that matches a pick into the project; reports stalled downloads. */
export function ingest(slug, from = DOWNLOADS) {
  const shelved = sweep(from);
  const picks = readPicks(slug);
  const all = fs.existsSync(from) ? fs.readdirSync(from) : [];
  const files = masters(from);
  const res = {shelved, ingested: [], already: [], missing: [], stalled: all.filter((f) => /\.crdownload$/i.test(f))};
  const credits = [];
  fs.mkdirSync(file(slug, 'artlist'), {recursive: true});
  fs.mkdirSync(file(slug, 'sfx'), {recursive: true});
  for (const [key, val] of Object.entries(picks)) {
    const t = targetFor(slug, key);
    if (!t) continue;
    const src = findDownload(key, val, files);
    const f = src && path.basename(src);
    credits.push({key, val, file: f ?? null});
    if (!f) {
      res.missing.push(key);
      continue;
    }
    const out = t.out(path.extname(f).toLowerCase());
    if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs) {
      res.already.push(key);
      continue;
    }
    if (t.kind === 'stock') conform(src, out);
    else fs.copyFileSync(src, out);
    res.ingested.push({shot: key, from: src, to: path.relative(projectDir(slug), out)});
  }
  let md = `# Artlist assets — ${slug}\n\nLicensed under the user's Artlist subscription; downloaded by hand from artlist.io and filed by the artlist-stock tools.\n\n| id | asset | author | Artlist id / file |\n|---|---|---|---|\n`;
  for (const c of credits) {
    const m = c.file?.match(ARTLIST_VIDEO);
    if (m) md += `| ${c.key} | ${m[2]} | ${m[3].replace(/_/g, ' ')} | ${m[1]} |\n`;
    else md += `| ${c.key} | ${titleOf(c.val)} | ${c.file ? c.file.replace(/ - .*$/, '') : ''} | ${c.file ?? '**not downloaded yet**'} |\n`;
  }
  fs.writeFileSync(file(slug, 'ARTLIST_CREDITS.md'), md);
  return res;
}

/** Artlist stock files downloaded today (local date; a move keeps the download time) vs the daily cap. */
export function quota(from = DOWNLOADS) {
  const today = new Date().toDateString();
  const n = masters(from).filter((f) => ARTLIST_VIDEO.test(path.basename(f)) && new Date(fs.statSync(f).mtimeMs).toDateString() === today).length;
  return {today: n, cap: DAILY_CAP, left: Math.max(0, DAILY_CAP - n)};
}

/**
 * Scan a clip over time: a strip image of `frames` evenly spaced frames, per-frame brightness / detail / change, and a
 * suggested trim at the busiest moment that is not blank and still leaves `secs` of clip.
 */
export function scan(slug, shot, frames = 10, from = DOWNLOADS) {
  const picks = readPicks(slug);
  const conformed = file(slug, 'artlist', `${shot}.c.mp4`);
  let src = fs.existsSync(conformed) ? conformed : null;
  if (!src && picks[shot]) src = findDownload(shot, picks[shot], masters(from)) ?? null;
  if (!src) throw new Error(`${shot}: no conformed clip or download found yet`);
  const d = probeDuration(src);
  const rate = (frames / d).toFixed(5);
  fs.mkdirSync(file(slug, '.strips'), {recursive: true});
  const strip = file(slug, '.strips', `${shot}.jpg`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', src, '-vf', `fps=${rate},scale=192:108,tile=${frames}x1`, '-frames:v', '1', strip]);
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', src, '-vf', `fps=${rate},scale=64:36,format=gray`, '-frames:v', String(frames), '-f', 'rawvideo', '-'], {maxBuffer: 1e7});
  const px = 64 * 36;
  const need = readNeeds(slug).find((n) => n.shot === shot)?.secs ?? 1;
  const rows = [];
  for (let i = 0; i * px < raw.length && i < frames; i++) {
    const fr = raw.subarray(i * px, (i + 1) * px);
    let sum = 0;
    let sq = 0;
    let diff = 0;
    for (let k = 0; k < px; k++) {
      sum += fr[k];
      sq += fr[k] * fr[k];
      if (i) diff += Math.abs(fr[k] - raw[(i - 1) * px + k]);
    }
    const mean = sum / px;
    rows.push({t: +((i * d) / frames).toFixed(2), brightness: +mean.toFixed(0), detail: +Math.sqrt(sq / px - mean * mean).toFixed(1), change: i ? +(diff / px).toFixed(1) : 0});
  }
  const ok = rows.filter((r) => r.brightness > 18 && r.brightness < 235 && r.detail > 8 && r.t <= d - need);
  const best = ok.sort((a, b) => b.change + b.detail * 0.5 - (a.change + a.detail * 0.5))[0];
  const blank = rows.filter((r) => r.brightness <= 18 || r.brightness >= 235 || r.detail <= 8).map((r) => r.t);
  return {shot, source: path.relative(ENGINE, src), duration: +d.toFixed(2), strip, frames: rows, blank_at: blank,
    suggested_trim: best ? +Math.max(0, best.t - 0.3).toFixed(2) : 0, note: best ? `busiest non-blank moment ≈ ${best.t}s` : 'no clear action moment; check the strip'};
}

/** Per ingested stock shot: long enough for its need, letterbox bars, source resolution. */
export function check(slug, from = DOWNLOADS) {
  const needs = readNeeds(slug);
  const picks = readPicks(slug);
  const files = masters(from);
  return Object.keys(picks).filter((k) => /^[A-Z]\d+$/.test(k)).map((key) => {
    const out = file(slug, 'artlist', `${key}.c.mp4`);
    if (!fs.existsSync(out)) return {shot: key, ok: false, issues: ['not ingested yet']};
    const issues = [];
    const d = probeDuration(out);
    const need = needs.find((n) => n.shot === key)?.secs;
    if (need && d < need) issues.push(`clip is ${d.toFixed(1)}s, shot needs ≥ ${need}s`);
    const lb = letterbox(out);
    if (lb) issues.push(`bars: picture is ${Math.round((lb.x1 - lb.x0) * 1920)}x${Math.round((lb.y1 - lb.y0) * 1080)} inside 1920x1080 (re-ingest crops them)`);
    const raw = findDownload(key, picks[key], files);
    return {shot: key, ok: !issues.length, duration: +d.toFixed(2), source: raw ?? null, issues};
  });
}
