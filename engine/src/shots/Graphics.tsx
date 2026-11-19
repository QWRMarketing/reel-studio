import {geoGraticule10, geoInterpolate, geoMercator, geoPath} from 'd3-geo';
import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {feature} from 'topojson-client';
import world from 'world-atlas/countries-110m.json';
import {MediaElement, MediaView} from '../Media';
import {type Pack, usePack} from '../style/packs';
import type {Card} from '../types';
import {easeOutBack} from './common';
import {AxisTimeline} from './Motion';

// Full-frame explainer graphics for the faceless template library: diagram (how it works / money flow), timeline
// (year roll), map (geography fly-in) and versus (A vs B). Every colour, face and entrance comes from the active style
// pack (src/style/packs.ts): Metromedia = charcoal on paper, Helvetica (Heros) for everything, one red; XR = white on
// cobalt, Akira Expanded caps, flat green land with the focus country in orange, primary-colour accents, hard cuts.
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const isLight = (hex: string) => {
  const n = parseInt(hex.replace('#', '').slice(0, 6), 16);
  return 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255) > 150;
};

type Tone = {ink: string; dim: string; line: string; chip: string; chipInk: string; accent: string};
/** Ink for the surface the graphic sits on: the pack's canvas, or its dark canvas when `dark`. */
const toneFor = (p: Pack, dark: boolean): Tone => {
  const light = !dark && isLight(p.canvas);
  if (light) return {ink: p.ink, dim: p.inkDim, line: p.line, chip: p.ink, chipInk: p.paper, accent: p.hot};
  const ink = isLight(p.ink) ? p.ink : '#f4f3ef';
  return {ink, dim: isLight(p.ink) ? p.inkDim : 'rgba(244,243,239,0.6)', line: ink, chip: p.card.bg, chipInk: p.id === 'metromedia' ? '#111' : p.canvas, accent: p.hot};
};

/** Display type (names, years, big labels), shrunk only when the text would overflow `maxW`. */
const display = (p: Pack, px: number, text = '', maxW = Infinity): React.CSSProperties => ({
  fontFamily: p.type.display.family,
  fontWeight: p.type.display.weight,
  letterSpacing: `${p.type.display.tracking}em`,
  lineHeight: p.type.display.lineHeight,
  fontSize: Math.min(px, maxW / Math.max(1, text.length * p.type.display.widthPerChar)),
  textTransform: p.type.display.upper ? 'uppercase' : 'none',
  whiteSpace: 'nowrap',
});
/** Label type, sized relative to the pack's label size (Metromedia 40 px is the reference). */
const label = (p: Pack, px: number): React.CSSProperties => ({
  fontFamily: p.type.label.family,
  fontWeight: p.type.label.weight,
  letterSpacing: `${p.type.label.tracking}em`,
  textTransform: p.type.label.upper ? 'uppercase' : 'none',
  fontSize: (px * p.type.label.size) / 40,
  whiteSpace: 'nowrap',
});

/** Entrance at `atSec`: pop (overshoot), slide (offset + settle) or cut (on in one frame), per pack. */
const useEnter = (atSec: number, frames?: number) => {
  const p = usePack();
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const n = frames ?? p.motion.enter;
  const k = interpolate(f - Math.round(atSec * fps), [0, p.motion.entrance === 'cut' ? 1 : n], [0, 1], clamp);
  const s = p.motion.entrance === 'pop' ? easeOutBack(k) : p.motion.entrance === 'slide' ? 0.96 + 0.04 * p.ease.arrive(k) : k > 0 ? 1 : 0;
  const dy = p.motion.entrance === 'slide' ? (1 - p.ease.arrive(k)) * 24 : 0;
  return {k, s, dy};
};

// ---------- diagram ----------
const Diagram: React.FC<{c: Extract<Card, {type: 'diagram'}>; dur: number; dark: boolean}> = ({c, dur, dark}) => {
  const p = usePack();
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const t = f / fps;
  const ink = toneFor(p, dark);
  const step = Math.min(0.45, ((dur / fps) * 0.55) / Math.max(1, c.nodes.length));
  const nodeAt = (i: number) => c.nodes[i].at ?? 0.1 + i * step;
  const byId = Object.fromEntries(c.nodes.map((n, i) => [n.id, {n, i}]));
  const R = 105; // node half-size in px — arrows stop short of it
  const titleIn = useEnter(0);
  return (
    <AbsoluteFill>
      {c.title ? (
        <div style={{position: 'absolute', top: H * 0.07, width: '100%', textAlign: 'center', color: ink.ink, opacity: titleIn.k, transform: `translateY(${titleIn.dy}px)`, ...display(p, 92, c.title, W * 0.9)}}>
          {c.title}
        </div>
      ) : null}
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <marker id="dg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill={ink.line} />
          </marker>
        </defs>
        {(c.edges ?? []).map((e, j) => {
          const a = byId[e.from];
          const b = byId[e.to];
          if (!a || !b) return null;
          const start = e.at ?? Math.max(nodeAt(a.i), nodeAt(b.i)) + 0.12;
          const k = p.ease.draw(interpolate(t, [start, start + 0.32], [0, 1], clamp));
          const ax = a.n.x * W, ay = a.n.y * H, bx = b.n.x * W, by = b.n.y * H;
          const len = Math.hypot(bx - ax, by - ay) || 1;
          const ux = (bx - ax) / len, uy = (by - ay) / len;
          const x1 = ax + ux * R, y1 = ay + uy * R, x2 = bx - ux * (R + 10), y2 = by - uy * (R + 10);
          const seg = Math.hypot(x2 - x1, y2 - y1);
          const dots = c.flow && k >= 0.99 ? [0, 0.33, 0.66].map((o) => ((t - start - 0.32) / 0.9 + o) % 1) : [];
          return (
            <g key={j}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={ink.line} strokeWidth={5} strokeDasharray={seg} strokeDashoffset={seg * (1 - k)} markerEnd={k > 0.95 ? 'url(#dg-arrow)' : undefined} strokeLinecap="round" />
              {dots.map((q, d) => (
                <circle key={d} cx={x1 + (x2 - x1) * q} cy={y1 + (y2 - y1) * q} r={9} fill={p.up} />
              ))}
            </g>
          );
        })}
      </svg>
      {(c.edges ?? []).map((e, j) => {
        const a = byId[e.from];
        const b = byId[e.to];
        if (!a || !b || !e.label) return null;
        return <EdgeChip key={`l${j}`} text={e.label} at={(e.at ?? Math.max(nodeAt(a.i), nodeAt(b.i)) + 0.12) + 0.2} x={((a.n.x + b.n.x) / 2) * W} y={((a.n.y + b.n.y) / 2) * H} ink={ink} />;
      })}
      {c.nodes.map((n, i) => (
        <DiagramNode key={n.id} n={n} at={nodeAt(i)} ink={ink} R={R} />
      ))}
    </AbsoluteFill>
  );
};

const EdgeChip: React.FC<{text: string; at: number; x: number; y: number; ink: Tone}> = ({text, at, x, y, ink}) => {
  const p = usePack();
  const {k, s} = useEnter(at, 5);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s})`, opacity: k, background: ink.chip, color: ink.chipInk, padding: '8px 20px', borderRadius: p.id === 'metromedia' ? 999 : 10, ...label(p, 34)}}>
      {text}
    </div>
  );
};

const DiagramNode: React.FC<{n: Extract<Card, {type: 'diagram'}>['nodes'][number]; at: number; ink: Tone; R: number}> = ({n, at, ink, R}) => {
  const p = usePack();
  const {width: W, height: H} = useVideoConfig();
  const {k, s, dy} = useEnter(at);
  // Metromedia nodes are photo circles; packs with their own canvas use rounded photo tiles like their insets.
  const radius = p.id === 'metromedia' ? R : 22;
  const fill = n.accent ? p.mark : ink.ink;
  return (
    <div style={{position: 'absolute', left: n.x * W, top: n.y * H, transform: `translate(-50%, -${R}px) translateY(${dy}px) scale(${s})`, transformOrigin: `50% ${R}px`, opacity: Math.min(1, k * 2), display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: 2 * R, height: 2 * R, borderRadius: radius, overflow: 'hidden', background: fill, border: `6px solid ${fill}`, boxShadow: '0 14px 30px rgba(0,0,0,0.25)'}}>
        {n.image ? <Img src={staticFile(n.image)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : null}
      </div>
      <div style={{marginTop: 18, color: n.accent ? p.mark : ink.ink, ...label(p, 44)}}>{n.label}</div>
      {n.sub ? <div style={{color: ink.dim, ...label(p, 30), fontWeight: p.id === 'metromedia' ? 400 : p.type.label.weight}}>{n.sub}</div> : null}
    </div>
  );
};

// ---------- timeline ----------
const PITCH = 640; // px between years on the ruler
const Timeline: React.FC<{c: Extract<Card, {type: 'timeline'}>; dur: number; dark: boolean}> = ({c, dur, dark}) => {
  const p = usePack();
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const t = f / fps;
  const ink = toneFor(p, dark);
  const n = c.items.length;
  const ats = c.items.map((it, i) => it.at ?? (i * (dur / fps) * 0.8) / Math.max(1, n));
  // Camera position along the ruler in item units, eased between items over 0.4 s.
  let pos = 0;
  for (let i = 1; i < n; i++) pos += p.ease.move(interpolate(t, [ats[i] - 0.4, ats[i]], [0, 1], clamp));
  const cur = Math.min(n - 1, Math.round(pos));
  const a = c.items[Math.floor(pos)];
  const b = c.items[Math.min(n - 1, Math.floor(pos) + 1)];
  const frac = pos - Math.floor(pos);
  const numeric = typeof a.year === 'number' && typeof b.year === 'number';
  const year = numeric ? Math.round((a.year as number) + ((b.year as number) - (a.year as number)) * frac) : c.items[cur].year;
  const item = c.items[cur];
  const labelK = p.motion.entrance === 'cut' ? (t >= ats[cur] + 0.08 ? 1 : 0) : interpolate(t, [ats[cur] + 0.05, ats[cur] + 0.3], [0, 1], clamp);
  const tickInk = isLight(ink.ink) ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.16)';
  const ticks = [];
  const x0 = W / 2 - pos * PITCH;
  for (let x = -PITCH; x < (n + 1) * PITCH; x += 50) {
    const major = Math.round(x / 50) % 2 === 0;
    ticks.push(<div key={x} style={{position: 'absolute', left: x0 + x, top: H * 0.74 - (major ? 70 : 35), width: 6, height: major ? 140 : 70, background: tickInk, borderRadius: 3}} />);
  }
  return (
    <AbsoluteFill>
      {ticks}
      {c.items.map((it, i) => (
        <div key={i} style={{position: 'absolute', left: x0 + i * PITCH, top: H * 0.74 + 90, transform: 'translateX(-50%)', color: i === cur ? ink.accent : ink.dim, ...label(p, 34)}}>
          {it.year}
        </div>
      ))}
      <div style={{position: 'absolute', left: W / 2 - 3, top: H * 0.74 - 110, width: 6, height: 220, background: ink.accent, borderRadius: 3}} />
      <div style={{position: 'absolute', top: H * 0.16, width: '100%', textAlign: 'center', color: ink.ink, fontVariantNumeric: 'tabular-nums', ...display(p, 300, String(year), W * 0.8), fontFamily: p.type.number.family, letterSpacing: `${p.type.number.tracking}em`}}>
        {year}
      </div>
      {item.label ? (
        <div style={{position: 'absolute', top: H * 0.5, left: W * 0.12, width: W * 0.76, textAlign: 'center', color: ink.ink, opacity: labelK, transform: `translateY(${(1 - labelK) * 12}px)`, ...label(p, 56), whiteSpace: 'normal', lineHeight: 1.15}}>
          {item.label}
        </div>
      ) : null}
      {item.image ? (
        <Img src={staticFile(item.image)} style={{position: 'absolute', left: W * 0.06, top: H * 0.16, width: W * 0.22, height: W * 0.22, objectFit: 'cover', borderRadius: p.card.radius, opacity: labelK, boxShadow: p.card.shadow}} />
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- map ----------
const COUNTRIES = feature(world as never, (world as never as {objects: {countries: never}}).objects.countries) as unknown as {
  features: {properties: {name: string}; geometry: unknown}[];
};
const MapGraphic: React.FC<{c: Extract<Card, {type: 'map'}>; dur: number; dark: boolean}> = ({c, dur, dark}) => {
  const p = usePack();
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const t = f / fps;
  const from = c.from ?? {lon: 10, lat: 25, zoom: 1};
  const to = c.focus;
  const k = p.ease.move(interpolate(t, [0.05, Math.min(1.3, (dur / fps) * 0.6)], [0, 1], clamp));
  const lon = from.lon + (to.lon - from.lon) * k;
  const lat = from.lat + (to.lat - from.lat) * k;
  const zoom = Math.exp(Math.log(from.zoom ?? 1) + (Math.log(to.zoom ?? 4) - Math.log(from.zoom ?? 1)) * k);
  const projection = geoMercator().scale((W / (2 * Math.PI)) * zoom * 1.15).center([lon, lat]).translate([W / 2, H / 2]);
  const path = geoPath(projection);
  const hl = new Set(c.highlight ?? []);
  // Metromedia on black keeps its dark map; every other surface uses the pack's map colours.
  const mono = p.id === 'metromedia' && dark;
  const land = mono ? '#2b2b2e' : p.map.land;
  const border = mono ? '#3e3e42' : p.map.border;
  const water = mono ? '#0d0d10' : p.map.water;
  const cut = p.motion.entrance === 'cut';
  const pulse = cut ? 1 : 0.85 + 0.15 * Math.sin(t * 6);
  const hlK = cut ? (t >= 0.7 ? 1 : 0) : interpolate(t, [0.6, 1.0], [0, 1], clamp);
  const routeLen = 4000;
  const routeK = p.ease.draw(interpolate(t, [0.9, 1.6], [0, 1], clamp));
  const routeD = c.route?.length ? path({type: 'LineString', coordinates: c.route} as never) : null;
  const ink = mono ? '#f4f3ef' : isLight(water) ? p.inkOnPaper : '#ffffff';
  return (
    <AbsoluteFill style={{background: water}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {COUNTRIES.features.map((ft, i) => {
          const on = hl.has(ft.properties.name);
          return (
            <path key={i} d={path(ft as never) ?? ''} fill={on && hlK > 0 ? p.map.highlight : land} fillOpacity={on ? Math.max(cut ? 1 : 0.25, hlK * pulse) : 1} stroke={on && hlK > 0 ? p.map.highlight : border} strokeWidth={on ? 2.5 : p.map.borderWidth} />
          );
        })}
        {routeD ? <path d={routeD} fill="none" stroke={p.map.pin} strokeWidth={6} strokeDasharray={`${routeLen}`} strokeDashoffset={routeLen * (1 - routeK)} strokeLinecap="round" /> : null}
      </svg>
      {(c.pins ?? []).map((pin, i) => (
        <MapPin key={i} xy={projection([pin.lon, pin.lat])} at={pin.at ?? 0.9 + i * 0.25} text={pin.label} ink={ink} />
      ))}
      {c.label ? (
        <div style={{position: 'absolute', left: W * 0.06, bottom: H * 0.09, color: ink, opacity: hlK, ...display(p, 120, c.label, W * 0.7)}}>{c.label}</div>
      ) : null}
    </AbsoluteFill>
  );
};

const MapPin: React.FC<{xy: [number, number] | null; at: number; text?: string; ink: string}> = ({xy, at, text, ink}) => {
  const p = usePack();
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const {k, s} = useEnter(at, 5);
  if (!xy) return null;
  const ring = ((t - at) % 1.2) / 1.2;
  return (
    <>
      <div style={{position: 'absolute', left: xy[0], top: xy[1], width: 26, height: 26, marginLeft: -13, marginTop: -13, borderRadius: 13, background: p.map.pin, transform: `scale(${s})`}} />
      {k >= 1 ? <div style={{position: 'absolute', left: xy[0], top: xy[1], width: 26, height: 26, marginLeft: -13, marginTop: -13, borderRadius: 13, border: `3px solid ${p.map.pin}`, transform: `scale(${1 + ring * 3})`, opacity: 1 - ring}} /> : null}
      {text ? (
        <div style={{position: 'absolute', left: xy[0] + 26, top: xy[1] - 30, color: ink, opacity: k, textShadow: isLight(ink) ? '0 2px 8px rgba(0,0,0,0.45)' : '0 1px 0 rgba(255,255,255,0.6)', ...label(p, 40)}}>{text}</div>
      ) : null}
    </>
  );
};

// ---------- flows ----------
const mixHex = (a: string, b: string, k: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((pa >> s) & 255) + (((pb >> s) & 255) - ((pa >> s) & 255)) * k);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};
const GRATICULE = geoGraticule10();
const LAND = '#3a3a40', GOLD = '#e8b84a', AMBER = '#f2a33a', CODE = '#9dffc4'; // graphite, not black: Metromedia maps read mid-grey
const SNIPPETS = ['</>', 'git push', 'deploy()', 'npm run build', 'return 200', 'SELECT *'];

/** Trade flows on a dark world map: code (or chips) ships out of the origin along great-circle arcs, or goes dark. */
const FlowsMap: React.FC<{c: Extract<Card, {type: 'flows'}>; dur: number}> = ({c, dur}) => {
  const p = usePack();
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const t = f / fps;
  // tempo > 1 compresses every timing (Metromedia: arcs fire in ~0.3 s, each landing is a hit).
  const T = c.tempo ?? 1;
  const from = c.from ?? c.focus;
  const k = p.ease.move(interpolate(t, [0, dur / fps], [0, 1], clamp));
  const zoom = Math.exp(Math.log(from.zoom ?? 1) + (Math.log(c.focus.zoom ?? 1) - Math.log(from.zoom ?? 1)) * k);
  const projection = geoMercator()
    .scale((W / (2 * Math.PI)) * zoom * 1.15)
    .center([from.lon + (c.focus.lon - from.lon) * k, from.lat + (c.focus.lat - from.lat) * k])
    .translate([W / 2, H / 2]);
  const path = geoPath(projection);
  const hl = new Set(c.highlight ?? []);
  const dim = c.mode === 'dim';
  const chip = c.payload === 'chip';
  const dimAt = c.dimAt ?? 0.3;
  const step = (typeof c.stepped === 'number' ? c.stepped : 2) / fps; // stop-motion: one arc off every n frames
  const fade = (i: number) =>
    !dim ? 0 : c.stepped ? (t >= dimAt + i * step ? 1 : 0) : p.ease.exit(interpolate(t, [dimAt + (i * 0.22) / T, dimAt + (i * 0.22 + 0.35) / T], [0, 1], clamp));
  // Lights out: India flickers on twos after the last arc, then stays dark.
  const lastOff = dimAt + c.routes.length * step;
  const flicker = c.stepped && t >= lastOff && t < lastOff + 6 / fps ? (Math.floor((t - lastOff) * fps / 2) % 2 === 0 ? 0.6 : 0) : null;
  const glowK = dim ? flicker ?? 1 - fade(c.routes.length) : interpolate(t, [0, 0.3 / T], [0.45, 1], clamp);
  const o = projection(c.origin);
  const drawLen = 0.8 / T;
  const arcs = c.routes.map((r, i) => {
    const interp = geoInterpolate(c.origin, r.to);
    const at = (r.at ?? 0.15 + i * 0.16) / T;
    const kk = dim ? 1 : p.ease.draw(interpolate(t, [at, at + drawLen], [0, 1], clamp));
    return {i, r, at, kk, interp, d: path({type: 'LineString', coordinates: Array.from({length: 49}, (_, j) => interp(j / 48))} as never) ?? ''};
  });
  const pulse = (t * T) % 1.1 / 1.1;
  const hot = chip ? GOLD : '#ffffff';
  return (
    <AbsoluteFill style={{background: '#1c1c21'}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <filter id="fl-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path d={path(GRATICULE as never) ?? ''} fill="none" stroke="#2c2c33" strokeWidth={0.8} />
        {COUNTRIES.features.map((ft, i) => (
          <path key={i} d={path(ft as never) ?? ''} fill={hl.has(ft.properties.name) ? mixHex(LAND, chip ? GOLD : AMBER, glowK) : LAND} stroke="#4a4a52" strokeWidth={0.8} />
        ))}
        {arcs.map((a) => (
          <path key={a.i} d={a.d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - a.kk} fill="none" stroke={hot}
            strokeOpacity={0.85 * (1 - 0.88 * fade(a.i))} strokeWidth={2.5} strokeLinecap="round" filter="url(#fl-glow)" />
        ))}
        {T > 1
          ? arcs.map((a) => {
              // Each landing is a hit: a dot that stays, a ring that bursts out over 5 frames.
              const end = projection(a.r.to);
              const since = t - (a.at + drawLen);
              if (!end || (dim ? fade(a.i) >= 1 : since < 0)) return null;
              const ring = dim ? 1 : interpolate(since, [0, 5 / fps], [0, 1], clamp);
              return (
                <g key={a.i}>
                  <circle cx={end[0]} cy={end[1]} r={6} fill={hot} />
                  {ring < 1 ? <circle cx={end[0]} cy={end[1]} r={8 + 34 * ring} fill="none" stroke={hot} strokeWidth={3} opacity={1 - ring} /> : null}
                </g>
              );
            })
          : null}
        {o && glowK > 0.05 ? <circle cx={o[0]} cy={o[1]} r={8 + 26 * pulse} fill="none" stroke={chip ? GOLD : AMBER} strokeWidth={3} opacity={(1 - pulse) * glowK} /> : null}
      </svg>
      {arcs.map((a) => {
        // Destination names stamp on as their arc lands (1.6× → 1 in 3 frames), and go dark with it.
        const end = projection(a.r.to);
        const since = t - (a.at + drawLen);
        if (!a.r.name || !end || (dim ? fade(a.i) >= 1 : since < 0)) return null;
        const s = dim ? 1 : interpolate(since, [0, 3 / fps], [1.6, 1], clamp);
        const corner = a.r.label ?? 'ne';
        const north = corner[0] === 'n', east = corner[1] === 'e';
        return (
          <div key={a.i} style={{position: 'absolute', left: end[0] + (east ? 14 : -14), top: end[1] + (north ? -14 : 14),
            transform: `translate(${east ? 0 : -100}%, ${north ? -100 : 0}%) scale(${s})`, transformOrigin: `${east ? 0 : 100}% ${north ? 100 : 0}%`,
            ...label(p, 26), color: '#f4f3ef', whiteSpace: 'nowrap', textShadow: '0 2px 10px rgba(0,0,0,0.6)'}}>
            {a.r.name}
          </div>
        );
      })}
      {dim
        ? null
        : arcs.map((a) => {
            // The payload rides the head while the arc draws; chips stay at the destination, code dissolves into it.
            const head = projection(a.interp(Math.min(1, a.kk)));
            if (!head || a.kk <= 0) return null;
            const landed = a.kk >= 0.999;
            if (chip) {
              const s = landed ? 1 : 0.85;
              return (
                <div key={a.i} style={{position: 'absolute', left: head[0] - 14 * s, top: head[1] - 14 * s, width: 28 * s, height: 28 * s, background: GOLD, borderRadius: 4,
                  boxShadow: `0 0 14px ${GOLD}`, outline: `3px dotted ${GOLD}`, outlineOffset: 3}} />
              );
            }
            if (landed) return null;
            // At tempo a snippet is a blur in flight: carry the code mark instead.
            const tag = T > 1.5 ? '</>' : (c.snippets ?? SNIPPETS)[a.i % (c.snippets ?? SNIPPETS).length];
            return (
              <div key={a.i} style={{position: 'absolute', left: head[0], top: head[1], transform: 'translate(-50%, -130%)', fontFamily: 'Consolas, monospace', fontSize: 36, fontWeight: 700,
                color: CODE, textShadow: `0 0 10px ${CODE}`, whiteSpace: 'nowrap'}}>
                {tag}
              </div>
            );
          })}
    </AbsoluteFill>
  );
};

// ---------- versus ----------
const Versus: React.FC<{c: Extract<Card, {type: 'versus'}>; dur: number}> = ({c, dur}) => {
  const p = usePack();
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const t = f / fps;
  const enter = p.motion.entrance === 'cut' ? 1 : p.ease.arrive(interpolate(f, [0, 7], [0, 1], clamp));
  const win = c.winner && c.winAt !== undefined ? p.ease.move(interpolate(t, [c.winAt, c.winAt + 0.4], [0, 1], clamp)) : 0;
  // Divider position (fraction of width at the vertical centre); the winner pushes it to 78 %.
  const mid = 0.5 + (c.winner === 'left' ? 0.28 : c.winner === 'right' ? -0.28 : 0) * win;
  const slant = 0.06;
  const vs = useEnter(0.25, 7);
  const own = p.id !== 'metromedia';
  const side = (s: 'left' | 'right') => {
    const d = s === 'left' ? c.left : c.right;
    const loser = c.winner && c.winner !== s ? win : 0;
    const clip = s === 'left' ? `polygon(0 0, ${(mid + slant) * 100}% 0, ${(mid - slant) * 100}% 100%, 0 100%)` : `polygon(${(mid + slant) * 100}% 0, 100% 0, 100% 100%, ${(mid - slant) * 100}% 100%)`;
    const dx = (s === 'left' ? -1 : 1) * (1 - enter) * W * 0.5;
    const cx = s === 'left' ? mid / 2 : (1 + mid) / 2;
    const room = (s === 'left' ? mid : 1 - mid) * W * 0.82; // labels fit their side, also while the loser's side shrinks
    const plate = own ? (s === 'left' ? p.canvasDark : p.canvas) : s === 'left' ? '#1b1b1e' : '#2a2a2e';
    return (
      <AbsoluteFill style={{clipPath: clip, transform: `translateX(${dx}px)`}}>
        <AbsoluteFill style={{filter: loser ? `grayscale(${loser}) brightness(${1 - 0.4 * loser})` : 'none', background: plate}}>
          {d.media ? <MediaView media={d.media} durationFrames={dur} /> : null}
        </AbsoluteFill>
        {d.media ? <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)'}} /> : null}
        <div style={{position: 'absolute', left: `${cx * 100}%`, bottom: H * 0.1, transform: 'translateX(-50%)', textAlign: 'center', color: '#fff'}}>
          <div style={{textShadow: d.media ? '0 4px 18px rgba(0,0,0,0.55)' : 'none', ...display(p, 130, d.label, room)}}>{d.label}</div>
          {d.value ? (
            <div style={{marginTop: 10, textShadow: d.media ? '0 2px 10px rgba(0,0,0,0.6)' : 'none', color: c.winner === s && win > 0.5 ? p.up : '#fff', ...label(p, 52)}}>{d.value}</div>
          ) : null}
        </div>
      </AbsoluteFill>
    );
  };
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {side('left')}
      {side('right')}
      <div style={{position: 'absolute', left: `${mid * 100}%`, top: '50%', width: 190, height: 190, marginLeft: -95, marginTop: -95, borderRadius: 95, background: own ? p.hot : '#0b0b0c', border: own ? 'none' : '6px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${vs.s * (1 - 0.25 * win)})`, opacity: vs.k}}>
        <span style={{color: own ? p.canvasDark : '#fff', ...display(p, 96, 'VS', 150)}}>VS</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- atom ----------
// Orbit planes (screen rotation, degrees) and the nucleus: 13 shaded balls (protons red, neutrons paper) as [x, y, z].
const ORBIT_ROT = [0, 60, 120];
const NUCLEONS: [number, number, number][] = [[0, 0, -0.6], [0.85, -0.05, 0.1], [-0.85, -0.1, 0.1], [0, -0.85, 0.1], [0.6, 0.5, 0.3], [-0.6, 0.55, 0.3],
  [-0.45, -0.45, 0.5], [0.5, -0.4, 0.5], [0.05, 0.6, 0.6], [0.55, 0.1, 0.8], [-0.5, 0.2, 0.8], [0.1, -0.55, 0.8], [0, 0, 1]];
const BALL = {
  red: 'radial-gradient(circle at 34% 30%, #ff8a80 0%, #d8141c 48%, #5c0306 100%)',
  paper: 'radial-gradient(circle at 34% 30%, #ffffff 0%, #e6e3db 46%, #77756f 100%)',
};

const AtomCard: React.FC<{c: Extract<Card, {type: 'atom'}>; dur: number}> = ({c, dur}) => {
  const p = usePack();
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const t = f / fps;
  const T = dur / fps;
  const C = {x: W / 2, y: H / 2};
  const A = 470;
  const B = A * 0.31;
  const R = 100;
  const hit = c.hitAt;
  const spin = 1 - Math.pow(1 - interpolate(t, [hit, hit + 0.7], [0, 1], clamp), 3);
  const punch = t >= hit ? 0.08 * Math.exp(-(t - hit) * 7) : 0;
  const dv = c.dive;
  const ed = dv ? Math.pow(interpolate(t, [dv.at, dv.at + (dv.dur ?? 0.55)], [0, 1], clamp), 2.6) : 0;
  // Camera: a slow roll and push, a punch on the hit, easing back to identity during the dive.
  const rot = interpolate(t, [0, T], [-7, 5]) * (1 - ed);
  const sc = interpolate(t, [0, T], [0.88, 1.0]) + punch;
  const cam = sc + (1 - sc) * ed;

  // Electron i at time u: orbit position, depth z (-1 back .. 1 front), pop-in progress.
  const angle = (e: Extract<Card, {type: 'atom'}>['electrons'][number], u: number) => (e.phase ?? 0) * Math.PI * 2 + 1.25 * u + 2.6 * (1 - Math.pow(1 - interpolate(u, [hit, hit + 0.7], [0, 1], clamp), 3));
  const place = (i: number) => {
    const e = c.electrons[i];
    const u = dv && i === dv.index ? Math.min(t, dv.at) : t;
    const th = angle(e, u);
    const ph = (ORBIT_ROT[e.orbit % 3] * Math.PI) / 180;
    const ox = A * Math.cos(th);
    const oy = B * Math.sin(th);
    const z = Math.sin(th);
    const kp = interpolate(t, [e.at, e.at + 0.2], [0, 1], clamp);
    const out = 1 - Math.pow(1 - kp, 3);
    return {
      x: C.x + (ox * Math.cos(ph) - oy * Math.sin(ph)) * out,
      y: C.y + (ox * Math.sin(ph) + oy * Math.cos(ph)) * out,
      z,
      kp,
      s: (0.8 + 0.2 * (z + 1)) * (kp > 0 ? 0.35 + 0.65 * easeOutBack(kp) : 0),
    };
  };
  const placed = c.electrons.map((_, i) => ({i, ...place(i)}));
  // The dive pivots on the chosen electron's on-screen position (camera applied), flying it to the frame centre.
  const camPt = (x: number, y: number) => {
    const a = (rot * Math.PI) / 180;
    const dx = (x - C.x) * cam;
    const dy = (y - C.y) * cam;
    return {x: C.x + dx * Math.cos(a) - dy * Math.sin(a), y: C.y + dx * Math.sin(a) + dy * Math.cos(a)};
  };
  const de = dv ? c.electrons[dv.index] : undefined;
  const dp = dv ? placed[dv.index] : undefined;
  const D = dp ? camPt(dp.x, dp.y) : C;
  const zEnd = de ? 1 / ((de.zoom ?? 0.42) * (dp?.s ?? 1)) : 1;
  const zg = 1 + ed * (zEnd - 1);
  const diveT = `translate(${(C.x - D.x) * ed}px, ${(C.y - D.y) * ed}px) scale(${zg})`;
  const others = 1 - interpolate(ed, [0, 0.35], [0, 1], clamp);

  // Capital: glyphs spiral in from off-frame and are swallowed by the core.
  const glyphSet = c.glyphs ?? ['$', '₹'];
  const glyphs = Array.from({length: 60}, (_, i) => {
    const d = 0.32 + random(`atom-d-${i}`) * 0.22;
    const s0 = random(`atom-s-${i}`) * Math.max(0.05, c.coreAt - d);
    const k = (t - s0) / d;
    if (k <= 0 || k >= 1) return null;
    const e = Math.pow(k, 1.7);
    const a = random(`atom-a-${i}`) * Math.PI * 2 + 1.7 * e;
    const r = (950 + random(`atom-r-${i}`) * 650) * (1 - e);
    const size = 70 + random(`atom-z-${i}`) * 110;
    return (
      <div key={i} style={{position: 'absolute', left: C.x + r * Math.cos(a), top: C.y + r * Math.sin(a) * 0.78, transform: `translate(-50%, -50%) rotate(${(random(`atom-t-${i}`) - 0.5) * 24}deg) scale(${1 - 0.7 * e})`,
        opacity: k > 0.85 ? (1 - k) / 0.15 : 1, filter: e > 0.7 ? 'blur(1.5px)' : undefined,
        color: i % 4 === 0 ? '#f7d117' : i % 7 === 0 ? '#52ff3a' : '#f4f3ef', ...display(p, size)}}>{glyphSet[i % glyphSet.length]}</div>
    );
  });

  const core = interpolate(t, [c.coreAt - 0.06, c.coreAt + 0.16], [0, 1], clamp);
  const coreS = core > 0 ? easeOutBack(core) : 0;
  const pre = interpolate(t, [0, c.coreAt], [0, 1], clamp);
  const glow = (core > 0 ? 0.55 + 0.25 * Math.sin(t * 9) : 0.4 * pre) + (t >= hit ? 0.9 * Math.exp(-(t - hit) * 4) : 0);
  const nucleus = (
    <div style={{position: 'absolute', left: C.x, top: C.y, transform: `scale(${coreS})`}}>
      {[...NUCLEONS].map((n, i) => ({n, i})).sort((a, b) => a.n[2] - b.n[2]).map(({n, i}) => {
        const a = t * 0.9;
        const jx = 3 * Math.sin(t * 17 + i * 1.7);
        const jy = 3 * Math.cos(t * 15 + i * 2.3);
        const x = (n[0] * Math.cos(a) - n[1] * Math.sin(a)) * 66 + jx;
        const y = (n[0] * Math.sin(a) + n[1] * Math.cos(a)) * 66 + jy;
        const r = 40 * (0.86 + 0.14 * n[2]);
        return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, background: i % 2 ? BALL.red : BALL.paper}} />;
      })}
    </div>
  );

  const orbits = (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      {ORBIT_ROT.map((deg, o) => {
        const first = Math.min(...c.electrons.filter((e) => e.orbit % 3 === o).map((e) => e.at), T);
        const k = 1 - Math.pow(1 - interpolate(t, [first - 0.05, first + 0.28], [0, 1], clamp), 3);
        const flash = t >= hit ? Math.exp(-(t - hit) * 5) : 0;
        return (
          <g key={o} transform={`rotate(${deg} ${C.x} ${C.y})`}>
            <ellipse cx={C.x} cy={C.y} rx={A} ry={B} fill="none" stroke="#f4f3ef" strokeOpacity={0.12 + 0.3 * flash} strokeWidth={14} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} />
            <ellipse cx={C.x} cy={C.y} rx={A} ry={B} fill="none" stroke="#f4f3ef" strokeOpacity={0.8} strokeWidth={3} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} />
          </g>
        );
      })}
    </svg>
  );

  const disc = (pl: (typeof placed)[number], diving: boolean) => {
    const e = c.electrons[pl.i];
    if (pl.kp <= 0) return null;
    // slow Ken Burns inside the disc, about the look point (off during a dive so it lands frame-exact)
    const zoom = (e.zoom ?? 0.42) * pl.s * (1 + 0.04 * t * (diving ? 1 - ed : 1));
    const look = e.look ?? [0.5, 0.5];
    const lx = (look[0] + (0.5 - look[0]) * (diving ? ed : 0)) * W;
    const ly = (look[1] + (0.5 - look[1]) * (diving ? ed : 0)) * H;
    const r = diving ? R * pl.s + (Math.hypot(W, H) / 2 * zoom + 4 - R * pl.s) * Math.pow(ed, 0.6) : R * pl.s;
    const dim = diving ? 1 : 0.62 + 0.38 * ((pl.z + 1) / 2);
    const ring = interpolate(t, [e.at, e.at + 0.22], [0, 1], clamp);
    return (
      <React.Fragment key={pl.i}>
        <AbsoluteFill style={{clipPath: `circle(${r}px at ${pl.x}px ${pl.y}px)`, opacity: diving ? 1 : others}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0', transform: `translate(${pl.x - lx * zoom}px, ${pl.y - ly * zoom}px) scale(${zoom})`,
            filter: dim < 1 ? `brightness(${dim.toFixed(2)})` : undefined, background: '#111'}}>
            <MediaElement media={e.media} />
          </div>
        </AbsoluteFill>
        <div style={{position: 'absolute', left: pl.x - r, top: pl.y - r, width: r * 2, height: r * 2, borderRadius: r, boxSizing: 'border-box', border: `${Math.max(3, 6 * pl.s)}px solid #f4f3ef`,
          opacity: diving ? Math.max(0, 1 - ed * 3) : others, pointerEvents: 'none'}} />
        {ring < 1 ? (
          <div style={{position: 'absolute', left: pl.x, top: pl.y, width: 0, height: 0}}>
            <div style={{position: 'absolute', left: -R * (1 + ring), top: -R * (1 + ring), width: 2 * R * (1 + ring), height: 2 * R * (1 + ring), borderRadius: '50%', border: `${4 * (1 - ring)}px solid #f4f3ef`, opacity: 1 - ring}} />
          </div>
        ) : null}
      </React.Fragment>
    );
  };

  // Labels type on under their electrons; the counter rolls in the lower left.
  const labels = c.labelsAt === undefined ? null : placed.map((pl, n) => {
    const e = c.electrons[pl.i];
    const k = interpolate(t, [c.labelsAt! + n * 0.1, c.labelsAt! + n * 0.1 + 0.22], [0, 1], clamp);
    if (k <= 0 || pl.kp <= 0) return null;
    const text = e.label.slice(0, Math.max(1, Math.ceil(k * e.label.length)));
    return (
      <div key={pl.i} style={{position: 'absolute', left: pl.x, top: pl.y + R * pl.s + 16, transform: 'translateX(-50%)', color: '#f4f3ef', opacity: others, ...label(p, 38), letterSpacing: '0.16em', textTransform: 'uppercase'}}>
        {text}
        <div style={{height: 3, marginTop: 6, background: p.hot, width: `${k * 100}%`}} />
      </div>
    );
  });
  const ct = c.counter;
  const counter = ct ? (() => {
    const k = interpolate(t, [ct.at, ct.at + 0.12], [0, 1], clamp);
    if (k <= 0) return null;
    const roll = 1 - Math.pow(1 - interpolate(t, [ct.at + 0.15, ct.at + 0.15 + (ct.dur ?? 0.6)], [0, 1], clamp), 3);
    const v = Math.round(ct.from + (ct.to - ct.from) * roll);
    const done = roll > 0.98;
    return (
      <div style={{position: 'absolute', left: W * 0.045, top: H * 0.7, color: '#f4f3ef', opacity: k * others, transform: `translateY(${(1 - k) * 20}px)`}}>
        <div style={{...label(p, 28), letterSpacing: '0.16em', textTransform: 'uppercase', color: p.hot}}>{ct.label}</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 22}}>
          <span style={{fontFamily: p.type.number.family, fontWeight: 700, fontSize: 150, lineHeight: 1.05, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums'}}>{ct.prefix ?? ''}{v}{ct.suffix ?? ''}</span>
          {ct.delta && done ? <span style={{...label(p, 40), color: p.up}}>{ct.delta}</span> : null}
        </div>
        {ct.notes ? <div style={{...label(p, 26), letterSpacing: '0.14em', opacity: 0.8}}>{roll < 0.5 ? ct.notes[0] : ct.notes[1]}</div> : null}
      </div>
    );
  })() : null;

  const shock = t >= hit && t < hit + 0.6 ? [0, 0.07].map((lag, i) => {
    const k = interpolate(t, [hit + lag, hit + lag + 0.5], [0, 1], clamp);
    const r = 90 + 1300 * (1 - Math.pow(1 - k, 2.4));
    return <div key={i} style={{position: 'absolute', left: C.x - r, top: C.y - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `${Math.max(1, 22 * (1 - k))}px solid ${i ? p.hot : '#fff'}`, opacity: k > 0 ? 1 - k : 0}} />;
  }) : null;
  const flash = t >= hit ? interpolate(t, [hit, hit + 0.16], [0.85, 0], clamp) : 0;

  const back = placed.filter((pl) => pl.z < 0 && !(dv && pl.i === dv.index && ed > 0)).sort((a, b) => a.z - b.z);
  const front = placed.filter((pl) => pl.z >= 0 && !(dv && pl.i === dv.index && ed > 0)).sort((a, b) => a.z - b.z);
  return (
    <AbsoluteFill style={{background: '#050506', overflow: 'hidden'}}>
      <AbsoluteFill style={{transformOrigin: `${D.x}px ${D.y}px`, transform: diveT}}>
        <AbsoluteFill style={{transform: `rotate(${rot}deg) scale(${cam})`}}>
          <div style={{position: 'absolute', inset: '-25%', backgroundImage: 'radial-gradient(rgba(244,243,239,0.08) 1.3px, transparent 1.8px)', backgroundSize: '46px 46px', opacity: others}} />
          <div style={{position: 'absolute', left: C.x - 420, top: C.y - 420, width: 840, height: 840, borderRadius: '50%', opacity: Math.min(1, glow) * others,
            background: 'radial-gradient(circle, rgba(255,236,214,0.55) 0%, rgba(216,20,28,0.18) 32%, rgba(0,0,0,0) 68%)'}} />
          <div style={{opacity: others}}>{orbits}</div>
          {back.map((pl) => disc(pl, false))}
          <div style={{opacity: others}}>{nucleus}</div>
          {front.map((pl) => disc(pl, false))}
          {glyphs}
          {shock}
          {labels}
          {dv && dp && ed > 0 ? disc(dp, true) : null}
        </AbsoluteFill>
      </AbsoluteFill>
      {counter}
      {flash > 0 ? <AbsoluteFill style={{background: '#fff', opacity: flash}} /> : null}
    </AbsoluteFill>
  );
};

export const isGraphic = (card: Card) => ['diagram', 'timeline', 'map', 'versus', 'flows', 'atom'].includes(card.type);

export const GraphicCard: React.FC<{card: Card; dur: number; dark: boolean}> = ({card, dur, dark}) => {
  const push = interpolate(useCurrentFrame(), [0, dur], [1, 1.04]);
  const body =
    card.type === 'diagram' ? <Diagram c={card} dur={dur} dark={dark} />
      : card.type === 'timeline' ? (card.style === 'axis' ? <AxisTimeline c={card} dur={dur} dark={dark} /> : <Timeline c={card} dur={dur} dark={dark} />)
        : card.type === 'map' ? <MapGraphic c={card} dur={dur} dark={dark} />
          : card.type === 'versus' ? <Versus c={card} dur={dur} />
            : card.type === 'flows' ? <FlowsMap c={card} dur={dur} />
              : card.type === 'atom' ? <AtomCard c={card} dur={dur} /> : null;
  // A slow push keeps a held graphic alive (craft-rules: holds still move); the map and versus move on their own.
  return card.type === 'map' || card.type === 'versus' || card.type === 'flows' || card.type === 'atom' ? <>{body}</> : <AbsoluteFill style={{transform: `scale(${push})`}}>{body}</AbsoluteFill>;
};

