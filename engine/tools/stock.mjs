// Free stock + archival search/download with a licence ledger.
//
// Search:   node tools/stock.mjs <slug> search "<query>" [--src mixkit,pexels,pixabay,commons,archive,nasa] [--type video|image] [--n 8]
//           then rank the candidates by what's actually in the picture:
//           …/python.exe -I tools/stock-rank.py public/projects/<slug>/stock/candidates.json "<what the beat needs>"
// Download: node tools/stock.mjs <slug> get <index|id> <name>
//
// Search prints numbered candidates (and saves them to stock/candidates.json); `get` downloads one into
// public/projects/<slug>/stock/<name>.<ext>, writes <name>.json (source, author, licence, url, real WxH) and appends
// CREDITS.md. Files are saved as downloaded (no conform); `get` probes and prints the real resolution.
// Keys: PEXELS_API_KEY, PIXABAY_API_KEY (optional; the archives need none). A missing key prints a one-line warning
// and that source is skipped.
// Mixkit: each clip's licence is read from its own page. Newer clips are under the Mixkit RESTRICTED License (personal
// use only, not for monetised/business video) and only their 720p file is free (1080 returns 403); both are reported.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {iaLicence, warnMissingKey} from './sourcing-lib.mjs';

const [slug, cmd, ...rest] = process.argv.slice(2);
const opt = (k, d) => {
  const i = rest.indexOf(`--${k}`);
  return i >= 0 ? rest[i + 1] : d;
};
const UA = {'User-Agent': 'docu-reel/0.1 (personal video research; contact via GitHub)'};
const dir = path.join('public', 'projects', slug ?? '', 'stock');
fs.mkdirSync(dir, {recursive: true});
const getJSON = async (url, headers = {}) => {
  const r = await fetch(url, {headers: {...UA, ...headers}});
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
};
const expectArray = (j, key, src) => {
  if (!Array.isArray(j?.[key])) throw new Error(`${src}: unexpected response shape (no "${key}" array; keys: ${Object.keys(j ?? {}).join(', ')})`);
  return j[key];
};

// --- Mixkit -----------------------------------------------------------------------------------------------------
const MIXKIT_UA = {'User-Agent': 'Mozilla/5.0 docu-reel'};
const MIXKIT_LICENCE = {
  videoFree: 'Mixkit Free License (commercial OK, no attribution; no raw redistribution)',
  videoRestricted: 'Mixkit RESTRICTED License: personal projects only, NOT for commercial/monetised/business video',
};
// The clip page is the authority: its own JSON-LD copyrightNotice ("Free" / "Mixkit Restricted License") or its
// data-license attribute (videoFree / videoRestricted). The JSON-LD "license" URL says #videoFree even on Restricted
// clips, so it is ignored.
async function mixkitLicence(id, page) {
  try {
    const r = await fetch(page, {headers: MIXKIT_UA});
    if (!r.ok) return null;
    const html = await r.text();
    for (const [, block] of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
      const found = [];
      const walk = (o) => {
        if (Array.isArray(o)) return o.forEach(walk);
        if (o && typeof o === 'object') {
          if (o['@type'] === 'VideoObject' && String(o['@id'] ?? o.url ?? '').includes(`-${id}/`)) found.push(o);
          Object.values(o).forEach(walk);
        }
      };
      try {
        walk(JSON.parse(block));
      } catch {}
      const notice = found[0]?.copyrightNotice;
      if (/restricted/i.test(notice ?? '')) return 'videoRestricted';
      if (/free/i.test(notice ?? '')) return 'videoFree';
    }
    const attrs = [...new Set([...html.matchAll(/data-license="(video(?:Free|Restricted))"/g)].map((m) => m[1]))];
    return attrs.length === 1 ? attrs[0] : null;
  } catch {
    return null;
  }
}
const mixkitHead = async (id, res) => {
  try {
    return (await fetch(`https://assets.mixkit.co/videos/${id}/${id}-${res}.mp4`, {method: 'HEAD', headers: MIXKIT_UA})).ok;
  } catch {
    return false;
  }
};
// Real licence + the largest free rendition (1080 if it is not 403, else 720).
async function mixkitCheck(id, page) {
  const [lic, has1080] = await Promise.all([mixkitLicence(id, page), mixkitHead(id, 1080)]);
  const res = has1080 ? 1080 : (await mixkitHead(id, 720)) ? 720 : null;
  return {
    licenceKey: lic,
    restricted: lic === 'videoRestricted',
    license: MIXKIT_LICENCE[lic] ?? 'Mixkit licence UNKNOWN (clip page unreadable): check the clip page before use',
    res,
    size: res === 1080 ? '1080p' : res === 720 ? '720p (1080 not free: 403)' : 'no free mp4 found',
    url: res ? `https://assets.mixkit.co/videos/${id}/${id}-${res}.mp4` : undefined,
    alt: res === 1080 ? `https://assets.mixkit.co/videos/${id}/${id}-720.mp4` : undefined,
  };
}

const searchers = {
  async pexels(q, type, n) {
    const key = process.env.PEXELS_API_KEY;
    if (!key) {
      warnMissingKey('PEXELS_API_KEY', 'pexels');
      return [];
    }
    if (type === 'video') {
      // API v1 video search (the unversioned /videos/ path is being deprecated). size=medium = Full HD minimum
      // (size=large means 4K only and returns few hits).
      const j = await getJSON(`https://api.pexels.com/v1/videos/search?query=${encodeURIComponent(q)}&orientation=landscape&size=medium&per_page=${n}`, {Authorization: key});
      return expectArray(j, 'videos', 'pexels').flatMap((v) => {
        // video_files mixes hd/sd/uhd mp4s with an "hls" entry whose width/height are null: keep real mp4s, take the
        // smallest one that is at least 1080 tall (avoids 4K bulk), else the largest there is.
        const mp4 = (v.video_files ?? []).filter((f) => f.file_type === 'video/mp4' && f.width && f.height && f.link);
        const file = mp4.filter((f) => f.height >= 1080).sort((a, b) => a.width - b.width)[0] ?? mp4.sort((a, b) => b.width - a.width)[0];
        if (!file) return [];
        return [{src: 'pexels', id: String(v.id), title: v.url?.split('/').filter(Boolean).pop(), dur: v.duration, size: `${file.width}x${file.height}`, url: file.link, thumb: v.image, page: v.url, author: v.user?.name, license: 'Pexels License'}];
      });
    }
    const j = await getJSON(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&orientation=landscape&per_page=${n}`, {Authorization: key});
    return expectArray(j, 'photos', 'pexels').map((p) => ({src: 'pexels', id: String(p.id), title: p.alt, size: `${p.width}x${p.height}`, url: p.src.original, thumb: p.src.medium, page: p.url, author: p.photographer, license: 'Pexels License'}));
  },
  async pixabay(q, type, n) {
    const key = process.env.PIXABAY_API_KEY;
    if (!key) {
      warnMissingKey('PIXABAY_API_KEY', 'pixabay');
      return [];
    }
    if (type === 'video') {
      const j = await getJSON(`https://pixabay.com/api/videos/?key=${key}&q=${encodeURIComponent(q)}&per_page=${Math.max(3, n)}`);
      return expectArray(j, 'hits', 'pixabay').map((h) => {
        const v = h.videos.large?.url ? h.videos.large : h.videos.medium;
        return {src: 'pixabay', id: String(h.id), title: h.tags, dur: h.duration, size: `${v.width}x${v.height}`, url: v.url, thumb: v.thumbnail ?? h.videos.small?.thumbnail, page: h.pageURL, author: h.user, license: 'Pixabay Content License'};
      });
    }
    const j = await getJSON(`https://pixabay.com/api/?key=${key}&q=${encodeURIComponent(q)}&image_type=photo&orientation=horizontal&per_page=${Math.max(3, n)}`);
    return expectArray(j, 'hits', 'pixabay').map((h) => ({src: 'pixabay', id: String(h.id), title: h.tags, size: `${h.imageWidth}x${h.imageHeight}`, url: h.largeImageURL, page: h.pageURL, author: h.user, license: 'Pixabay Content License'}));
  },
  async commons(q, type, n) {
    const ft = type === 'video' ? ' filetype:video' : ' filetype:bitmap';
    const j = await getJSON(
      `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=${n}&gsrsearch=${encodeURIComponent(q + ft)}&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=1920`,
    );
    return Object.values(j.query?.pages ?? {}).map((p) => {
      const ii = p.imageinfo[0];
      const m = ii.extmetadata ?? {};
      const strip = (s) => (s ?? '').replace(/<[^>]+>/g, '').trim();
      return {src: 'commons', id: p.title, title: p.title.replace(/^File:/, ''), size: `${ii.width}x${ii.height}`, url: type === 'video' ? ii.url : (ii.thumburl ?? ii.url), thumb: ii.thumburl, page: ii.descriptionurl, author: strip(m.Artist?.value), license: strip(m.LicenseShortName?.value)};
    });
  },
  async archive(q, type, n) {
    const mt = type === 'video' ? 'movies' : 'image';
    const j = await getJSON(`https://archive.org/advancedsearch.php?q=${encodeURIComponent(`(${q}) AND mediatype:${mt}`)}&fl[]=identifier&fl[]=title&fl[]=licenseurl&fl[]=rights&fl[]=collection&fl[]=creator&rows=${n}&output=json`);
    // Licence from the item's own licenseurl/rights only (see sourcing-lib.mjs iaLicence): never assumed public domain.
    return j.response.docs.map((d) => ({src: 'archive', id: d.identifier, title: d.title, thumb: `https://archive.org/services/img/${d.identifier}`, page: `https://archive.org/details/${d.identifier}`, author: [].concat(d.creator ?? '').join(', '), license: iaLicence(d).label}));
  },
  async nasa(q, type, n) {
    const j = await getJSON(`https://images-api.nasa.gov/search?q=${encodeURIComponent(q)}&media_type=${type}`);
    return j.collection.items.slice(0, n).map((it) => ({src: 'nasa', id: it.data[0].nasa_id, title: it.data[0].title, thumb: it.links?.[0]?.href, page: `https://images.nasa.gov/details/${it.data[0].nasa_id}`, manifest: it.href, author: it.data[0].center ?? 'NASA', license: 'NASA media (generally public domain)'}));
  },
  // Mixkit: no key. Scrapes the listing, then checks each clip's own page (licence) and its 1080 file (403 or not).
  async mixkit(q, type, n) {
    if (type !== 'video') return [];
    const slug = q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const r = await fetch(`https://mixkit.co/free-stock-video/discover/${slug}/`, {headers: MIXKIT_UA});
    if (!r.ok) return [];
    const html = await r.text();
    const seen = new Set();
    const base = [];
    for (const m of html.matchAll(/\/free-stock-video\/([a-z0-9-]+)-(\d+)\//g)) {
      if (seen.has(m[2])) continue;
      seen.add(m[2]);
      const thumb = html.match(new RegExp(`https://assets\\.mixkit\\.co/videos/${m[2]}/${m[2]}-thumb-360-\\d+\\.jpg`))?.[0] ?? `https://assets.mixkit.co/videos/${m[2]}/${m[2]}-thumb-360-0.jpg`;
      base.push({src: 'mixkit', id: m[2], title: m[1].replace(/-/g, ' '), thumb, page: `https://mixkit.co/free-stock-video/${m[1]}-${m[2]}/`, author: 'Mixkit'});
      if (base.length >= n) break;
    }
    return Promise.all(base.map(async (c) => ({...c, ...(await mixkitCheck(c.id, c.page))})));
  },
};

const resolveUrl = async (c) => {
  if (c.url) return c.url;
  if (c.src === 'archive') {
    const m = await getJSON(`https://archive.org/metadata/${c.id}`);
    const f = m.files.filter((x) => /\.(mp4|mpeg4|jpg|jpeg|png)$/i.test(x.name)).sort((a, b) => Number(b.size ?? 0) - Number(a.size ?? 0));
    const pick = f.find((x) => /\.mp4$/i.test(x.name) && Number(x.size) < 800e6) ?? f[0];
    return `https://archive.org/download/${c.id}/${encodeURIComponent(pick.name)}`;
  }
  if (c.src === 'nasa') {
    const files = await getJSON(c.manifest);
    return files.find((u) => /~orig\.mp4$/.test(u)) ?? files.find((u) => /~large\.(mp4|jpg)$/.test(u)) ?? files[0];
  }
  throw new Error(`no downloadable file for ${c.src} ${c.id}${c.size ? ` (${c.size})` : ''}`);
};

// Real pixel size of a downloaded file (video or image), or null if ffprobe can't read it.
const probeSize = (file) => {
  try {
    const [w, h] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file], {encoding: 'utf8'}).trim().split(/\r?\n/)[0].split(',').map(Number);
    return w && h ? {w, h} : null;
  } catch {
    return null;
  }
};

if (cmd === 'search') {
  const q = rest[0];
  const type = opt('type', 'video');
  const n = Number(opt('n', '8'));
  const srcs = opt('src', 'mixkit,pexels,pixabay,commons,archive,nasa').split(',');
  const out = [];
  for (const s of srcs) {
    try {
      out.push(...(await searchers[s](q, type, n)));
    } catch (e) {
      console.error(`[${s}] ${e.message}`);
    }
  }
  out.forEach((c, i) => console.log(`${String(i).padStart(2)} [${c.src}] ${c.title?.slice(0, 70)} ${c.size ?? ''} ${c.dur ? c.dur + 's' : ''} — ${c.license} — ${c.page}`));
  fs.writeFileSync(path.join(dir, 'candidates.json'), JSON.stringify(out, null, 1));
} else if (cmd === 'get') {
  const [which, name] = [rest[0], rest[1]];
  const cands = JSON.parse(fs.readFileSync(path.join(dir, 'candidates.json'), 'utf8'));
  let c = /^\d+$/.test(which) ? cands[Number(which)] : cands.find((x) => x.id === which);
  if (!c) throw new Error('candidate not found; run search first');
  // Re-check Mixkit live: licence and free resolution can differ from an older candidates.json.
  if (c.src === 'mixkit') c = {...c, ...(await mixkitCheck(c.id, c.page))};
  let url = await resolveUrl(c);
  const ext = (url.split('?')[0].match(/\.(mp4|mov|webm|jpg|jpeg|png|webp)$/i)?.[1] ?? 'mp4').toLowerCase();
  const file = path.join(dir, `${name}.${ext}`);
  let r = await fetch(url, {headers: UA});
  let fallbackFrom;
  if (!r.ok && c.alt) {
    console.warn(`WARNING: ${url} returned ${r.status}; falling back to ${c.alt}`);
    fallbackFrom = url;
    url = c.alt;
    r = await fetch(url, {headers: UA});
  }
  if (!r.ok) throw new Error(`${r.status} downloading ${url}`);
  fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
  const dim = probeSize(file);
  const size = dim ? `${dim.w}x${dim.h}` : (c.size ?? 'unknown');
  const meta = {...c, url, size, file: path.basename(file), downloaded: new Date().toISOString(), ...(fallbackFrom ? {fallbackFrom} : {})};
  fs.writeFileSync(path.join(dir, `${name}.json`), JSON.stringify(meta, null, 1));
  fs.appendFileSync(path.join('public', 'projects', slug, 'CREDITS.md'), `- ${name}: "${c.title}" by ${c.author || 'unknown'} — ${c.license} — ${c.page} [${size}]\n`);
  console.log(`saved ${file} (${size})\nlicence: ${c.license}`);
  if (c.restricted) console.warn(`WARNING: ${name} is under the Mixkit Restricted License (personal use only). Do not use it in a monetised or business reel.`);
  else if (c.src === 'mixkit' && !c.licenceKey) console.warn(`WARNING: could not read ${name}'s Mixkit licence; check ${c.page} before use.`);
  if (dim && ext.match(/mp4|mov|webm/) && Math.min(dim.w, dim.h) < 1080) console.warn(`NOTE: ${name} is ${size}, below 1080p; it will be upscaled when conformed/rendered.`);
} else {
  console.log('usage: stock.mjs <slug> search "<query>" [--src ...] [--type video|image] [--n 8] | get <index|id> <name>');
}
