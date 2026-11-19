import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FAMILY} from '../fonts';
import {MediaView} from '../Media';
import {usePack} from '../style/packs';
import type {Camera, Look, Media, MoLayer} from '../types';
import {easeOutBack, outlineFilter} from './common';

type Dur = {durationFrames: number};
const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const out3 = (x: number) => 1 - Math.pow(1 - x, 3);
// Snappy in-out for layer moves (≈ cubic-bezier(.7,0,.2,1)): the move happens in the middle third.
const snap = (x: number) => (x < 0.5 ? 16 * Math.pow(x, 5) : 1 - Math.pow(-2 * x + 2, 5) / 2);

const useInk = () => {
  const pack = usePack();
  return (c?: string, fallback = '#ffffff') => (!c ? fallback : c === 'hot' ? pack.hot : c === 'white' ? '#ffffff' : c === 'black' ? '#0b0b0c' : c);
};

const tintId = (hex: string) => `mo-tint-${hex.replace(/[^\w]/g, '')}`;

/** SVG filters that flood an image's alpha with one colour (white logo, black silhouette, hot echo). */
const TintDefs: React.FC<{colors: string[]}> = ({colors}) => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      {colors.map((c) => (
        <filter key={c} id={tintId(c)} colorInterpolationFilters="sRGB">
          <feFlood floodColor={c} />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
      ))}
    </defs>
  </svg>
);

/** Entrance of a layer `t` frames after it starts: transform, opacity, clip, blur. */
const entrance = (enter: MoLayer['enter'], t: number, fps: number, H: number) => {
  if (t < 0) return null;
  switch (enter ?? 'pop') {
    case 'slam': {
      const k = out3(interpolate(t, [0, 4], [0, 1], CLAMP));
      const shake = t >= 4 ? 12 * Math.exp((-14 * (t - 4)) / fps) * (t % 2 ? -1 : 1) : 0;
      return {transform: `translate(${shake}px, ${-shake * 0.5}px) scale(${1 + 0.6 * (1 - k)})`, opacity: 1, blur: (1 - k) * 5};
    }
    case 'rise':
    case 'drop': {
      const k = interpolate(t, [0, 9], [0, 1], CLAMP);
      const dy = (1 - easeOutBack(k)) * 0.22 * H * (enter === 'rise' ? 1 : -1);
      return {transform: `translateY(${dy}px)`, opacity: Math.min(1, k * 3), blur: 0};
    }
    case 'wipe': {
      const k = out3(interpolate(t, [0, 5], [0, 1], CLAMP));
      return {transform: '', opacity: 1, blur: 0, clip: `inset(-5% ${(1 - k) * 105}% -5% -5%)`};
    }
    case 'scale': {
      const k = interpolate(t, [0, 8], [0, 1], CLAMP);
      return {transform: `scale(${Math.max(0, easeOutBack(k))})`, opacity: 1, blur: 0};
    }
    case 'fade':
      return {transform: '', opacity: interpolate(t, [0, 6], [0, 1], CLAMP), blur: 0};
    case 'none':
      return {transform: '', opacity: 1, blur: 0};
    case 'pop':
    default: {
      const k = interpolate(t, [0, 6], [0, 1], CLAMP);
      return {transform: `scale(${0.86 + 0.14 * easeOutBack(k)})`, opacity: Math.min(1, k * 2), blur: 0};
    }
  }
};

/** Position/size after the layer's moves at time `ts` (seconds after the shot starts). */
const placed = (l: MoLayer, ts: number) => {
  const p = {x: l.x, y: l.y, w: l.w, rot: l.rot ?? 0, opacity: l.opacity ?? 1};
  for (const m of [...(l.moves ?? [])].sort((a, b) => a.at - b.at)) {
    const k = snap(interpolate(ts, [m.at, m.at + (m.dur ?? 0.28)], [0, 1], CLAMP));
    if (k <= 0) break;
    if (m.x !== undefined) p.x += (m.x - p.x) * k;
    if (m.y !== undefined) p.y += (m.y - p.y) * k;
    if (m.w !== undefined) p.w += (m.w - p.w) * k;
    if (m.rot !== undefined) p.rot += (m.rot - p.rot) * k;
    if (m.opacity !== undefined) p.opacity += (m.opacity - p.opacity) * k;
  }
  return p;
};

/** The drawable body of a layer at width `w` px (no positioning). `ghost` = an echo copy. */
const Body: React.FC<{l: MoLayer; w: number; ghost?: boolean; ink: ReturnType<typeof useInk>}> = ({l, w, ghost, ink}) => {
  const {width: W, height: H} = useVideoConfig();
  if (l.type === 'img') {
    const tint = ghost ? (l.echo?.tint ?? l.tint) : l.tint;
    const filters = [
      tint ? `url(#${tintId(ink(tint))})` : '',
      !ghost && l.outline ? outlineFilter(l.outline) : '',
      !ghost && l.shadow ? `drop-shadow(${w * 0.025}px ${w * 0.025}px 0 ${ink(l.shadow)})` : '',
    ].filter(Boolean);
    return <Img src={staticFile(l.src ?? '')} style={{width: w, display: 'block', filter: filters.join(' ') || undefined}} />;
  }
  if (l.type === 'text') {
    const size = l.w * W;
    const color = ink(l.color);
    const outlined = l.stroke || ghost;
    return (
      <div
        style={{
          fontFamily: FAMILY.heros,
          fontWeight: 700,
          fontSize: size,
          lineHeight: 0.86,
          letterSpacing: '-0.045em',
          whiteSpace: 'pre',
          textAlign: 'center',
          textTransform: l.upper ? 'uppercase' : undefined,
          color: outlined ? 'transparent' : color,
          WebkitTextStroke: outlined ? `${Math.max(2, size * 0.012)}px ${color}` : undefined,
        }}
      >
        {l.text}
      </div>
    );
  }
  if (l.type === 'disc' || l.type === 'ring') {
    const color = ink(l.color, '#d8141c');
    return (
      <div
        style={{
          width: w,
          height: w,
          borderRadius: '50%',
          background: l.type === 'disc' ? color : 'transparent',
          border: l.type === 'ring' ? `${w * (l.thick ?? 0.03)}px solid ${color}` : undefined,
          boxSizing: 'border-box',
        }}
      />
    );
  }
  // bar
  return <div style={{width: w, height: (l.h ?? 0.02) * H, background: ink(l.color, '#d8141c')}} />;
};

const Layer: React.FC<{l: MoLayer; ink: ReturnType<typeof useInk>}> = ({l, ink}) => {
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const ts = f / fps;
  const t = f - Math.round((l.at ?? 0) * fps);
  if (l.until !== undefined && ts >= l.until) return null;
  const e = entrance(l.enter, t, fps, H);
  if (!e) return null;
  if (l.flicker && ts >= l.flicker[0] && ts < l.flicker[1] && random(`mo-fl-${l.src ?? l.text}-${f}`) < 0.45) return null;
  const p = placed(l, ts);
  const life = Math.max(1, (l.until !== undefined ? Math.round(l.until * fps) : f + 1) - Math.round((l.at ?? 0) * fps));
  const push = l.push ? interpolate(t, [0, l.until !== undefined ? life : 3 * fps], l.push, CLAMP) : 1;
  const w = p.w * W;
  const anchorY = l.anchor === 'bottom' ? '-100%' : '-50%';
  const at = (x: number, y: number, extra: React.CSSProperties, child: React.ReactNode, key?: React.Key) => (
    <div
      key={key}
      style={{
        position: 'absolute',
        left: x * W,
        top: y * H,
        transform: `translate(-50%, ${anchorY}) rotate(${p.rot}deg) ${e.transform} scale(${push})`,
        transformOrigin: l.anchor === 'bottom' ? '50% 100%' : '50% 50%',
        clipPath: e.clip,
        filter: e.blur > 0.2 ? `blur(${e.blur}px)` : undefined,
        ...extra,
      }}
    >
      {child}
    </div>
  );
  const echoes: React.ReactNode[] = [];
  if (l.echo) {
    const {n, dx = 0, dy = 0, stagger = 2, opacity = 0.55, both} = l.echo;
    for (let i = n; i >= 1; i--) {
      if (t < i * stagger) continue;
      const op = p.opacity * opacity * (1 - (i - 1) / (n + 1));
      for (const s of both ? [1, -1] : [1]) {
        echoes.push(at(p.x + dx * i * s, p.y + dy * i * s, {opacity: op}, <Body l={l} w={w} ghost ink={ink} />, `${i}${s}`));
      }
    }
  }
  return (
    <>
      {echoes}
      {at(p.x, p.y, {opacity: e.opacity * p.opacity}, <Body l={l} w={w} ink={ink} />)}
    </>
  );
};

/** Motion graphic: logo slams with kinetic echoes, founder cut-out reveals, discs/rings/bars, over a stock plate. */
export const MographShot: React.FC<{layers: MoLayer[]; bg?: Media; bgCamera?: Camera; bgLook?: Look; color?: string} & Dur> = ({
  layers,
  bg,
  bgCamera,
  bgLook,
  color,
  durationFrames,
}) => {
  const ink = useInk();
  const tints = [...new Set(layers.flatMap((l) => [l.tint, l.echo?.tint ?? (l.echo ? l.tint : undefined)]).filter((c): c is string => Boolean(c)).map((c) => ink(c)))];
  return (
    <AbsoluteFill style={{background: ink(color, '#0b0b0c')}}>
      {tints.length ? <TintDefs colors={tints} /> : null}
      {bg ? <MediaView media={bg} camera={bgCamera ?? {scale: [1.0, 1.08]}} look={bgLook} durationFrames={durationFrames} /> : null}
      {layers.map((l, i) => (
        <Layer key={i} l={l} ink={ink} />
      ))}
    </AbsoluteFill>
  );
};
