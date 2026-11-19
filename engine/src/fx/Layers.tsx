import React from 'react';
import {AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {MediaElement} from '../Media';
import {easeOutBack, outlineFilter} from '../shots/common';
import {TapeLabel} from './Print';
import {usePack} from '../style/packs';
import type {Annotation, Overlay, Tag} from '../types';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Memes, stickers, app icons, 3D props (alpha WebM) layered over any shot, below the captions. */
export const Overlays: React.FC<{items: Overlay[]}> = ({items}) => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {items.map((o, i) => {
        const t0 = Math.round((o.at ?? 0) * fps);
        const t1 = o.until !== undefined ? Math.round(o.until * fps) : Infinity;
        if (f < t0 || f >= t1) return null;
        const t = f - t0;
        let scale = 1;
        let dy = 0;
        let opacity = 1;
        const anim = o.anim ?? 'pop';
        if (anim === 'pop') {
          const k = interpolate(t, [0, 6], [0, 1], clamp);
          scale = 0.86 + 0.14 * easeOutBack(k);
          opacity = Math.min(1, k * 2);
        } else if (anim === 'rise') {
          const k = interpolate(t, [0, 8], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
          dy = (1 - k) * 60;
          opacity = k;
        } else if (anim === 'spring') {
          scale = spring({frame: t, fps, config: {damping: 11, stiffness: 160, mass: 0.7}});
        } else if (anim === 'drift') {
          dy = Math.sin(t / 14) * 8;
          opacity = interpolate(t, [0, 4], [0, 1], clamp);
        }
        const w = o.w * width;
        const filters = [o.outline ? outlineFilter(o.outline) : '', o.shadow ? 'drop-shadow(0 18px 26px rgba(0,0,0,0.35))' : '']
          .filter(Boolean)
          .join(' ');
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: o.x * width - w / 2,
              top: o.y * height,
              width: w,
              transform: `translateY(calc(-50% + ${dy}px)) rotate(${o.rot ?? 0}deg) scale(${scale})`,
              opacity,
              filter: filters || undefined,
              mixBlendMode: o.blend,
            }}
          >
            <MediaElement media={o.media} style={{height: 'auto', objectFit: 'contain'}} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Hand-drawn paths in a 0..1000 box, with seeded wobble so two marks never look identical.
const wobble = (seed: string, i: number, amt: number) => (random(`${seed}-${i}`) - 0.5) * amt;

const ellipsePath = (seed: string) => {
  const pts: string[] = [];
  const n = 28;
  for (let i = 0; i <= n + 3; i++) {
    const a = (i / n) * Math.PI * 2 - 0.4;
    const r = 1 + wobble(seed, i, 0.06) + (i > n ? 0.05 : 0);
    pts.push(`${500 + Math.cos(a) * 480 * r},${500 + Math.sin(a) * 460 * r}`);
  }
  return `M${pts.join(' L')}`;
};

/** Marker strokes drawn on over 8–10 frames: red ellipse round a name, arrow, underline, box, cross-out. */
export const Annotations: React.FC<{items: Annotation[]; seed: string}> = ({items, seed}) => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {items.map((a, i) => {
        const t = f - Math.round((a.at ?? 0) * fps);
        if (t < 0) return null;
        const k = interpolate(t, [0, a.type === 'underline' ? 7 : 10], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 2)});
        const [l, tp, w, h] = a.rect;
        const color = a.color ?? '#e3201b';
        const sw = a.width ?? 9;
        const s = `${seed}-a${i}`;
        let d: string;
        let head: string | null = null;
        if (a.type === 'ellipse') d = ellipsePath(s);
        else if (a.type === 'underline') d = `M0,${880 + wobble(s, 1, 30)} Q500,${960 + wobble(s, 2, 40)} 1000,${870 + wobble(s, 3, 30)}`;
        else if (a.type === 'box') d = `M${wobble(s, 1, 20)},${wobble(s, 2, 20)} L1000,${wobble(s, 3, 20)} L${1000 + wobble(s, 4, 20)},1000 L${wobble(s, 5, 20)},1000 Z`;
        else if (a.type === 'cross') d = `M0,0 L1000,1000 M1000,0 L0,1000`;
        else {
          d = `M0,1000 Q${300 + wobble(s, 1, 120)},${200 + wobble(s, 2, 120)} 1000,0`;
          head = 'M1000,0 L840,40 M1000,0 L930,150';
        }
        return (
          <svg
            key={i}
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            style={{position: 'absolute', left: l * width, top: tp * height, width: w * width, height: h * height, overflow: 'visible'}}
          >
            <path
              d={d}
              pathLength={1}
              fill="none"
              stroke={color}
              strokeWidth={sw}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              strokeDasharray={1}
              strokeDashoffset={1 - k}
              style={{filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.35))'}}
            />
            {head && k > 0.95 ? (
              <path d={head} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            ) : null}
          </svg>
        );
      })}
    </AbsoluteFill>
  );
};

const MARKER = 'rgba(247,229,90,0.92)';

/** Text riding on footage (types.ts `Tag`): labels stamp, pins burst, quotes get a highlighter, numbers race, stamps slam. */
export const Tags: React.FC<{items: Tag[]}> = ({items}) => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const p = usePack();
  const face = {fontFamily: p.type.label.family, fontWeight: 700} as const;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {items.map((g, i) => {
        const t0 = Math.round((g.at ?? 0) * fps);
        const t1 = g.until !== undefined ? Math.round(g.until * fps) : Infinity;
        if (f < t0 || f >= t1) return null;
        const t = f - t0;
        const size = g.size ?? 40;
        const fg = g.ink ? '#1d1d1f' : '#fff';
        const halo = g.ink ? 'none' : '0 4px 20px rgba(0,0,0,0.7)';
        const shift = g.align === 'left' ? '0%' : g.align === 'right' ? '-100%' : '-50%';
        const box: React.CSSProperties = {position: 'absolute', left: g.x * width, top: g.y * height, whiteSpace: 'nowrap', ...face};
        const slam = (from: number) => interpolate(t, [0, 3], [from, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
        if (g.style === 'tape') return <TapeLabel key={i} g={g} t={t} />;
        if (g.style === 'name') {
          const u = interpolate(t, [2, 8], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 2)});
          return (
            <div key={i} style={{...box, transform: `translate(${shift}, -50%) scale(${slam(1.5)})`, color: '#fff', fontSize: size, letterSpacing: '0.01em',
              textShadow: '0 3px 14px rgba(0,0,0,0.65)'}}>
              {g.text}
              <div style={{height: Math.max(4, size * 0.1), marginTop: size * 0.08, background: p.hot, width: `${u * 100}%`, boxShadow: '0 2px 6px rgba(0,0,0,0.4)'}} />
            </div>
          );
        }
        if (g.style === 'label') {
          const k = interpolate(t, [0, 8], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
          const u = interpolate(t, [5, 14], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 2)});
          return (
            <div key={i} style={{...box, transform: `translate(${shift}, calc(-50% + ${(1 - k) * 10}px))`, opacity: k, color: fg, fontSize: size,
              letterSpacing: '0.01em', textShadow: g.ink ? 'none' : '0 2px 12px rgba(0,0,0,0.6)'}}>
              {g.text}
              <div style={{height: Math.max(3, size * 0.08), marginTop: size * 0.1, background: p.hot, width: `${u * 100}%`}} />
            </div>
          );
        }
        if (g.style === 'pin') {
          const ring = interpolate(t, [0, 7], [0, 1], clamp);
          return (
            <div key={i} style={{...box, transform: 'translate(-50%, -50%)'}}>
              <div style={{position: 'absolute', left: -12, top: -12, width: 24, height: 24, borderRadius: 12, background: p.hot, boxShadow: '0 0 0 4px #fff'}} />
              {ring < 1 ? (
                <div style={{position: 'absolute', left: -12 - 60 * ring, top: -12 - 60 * ring, width: 24 + 120 * ring, height: 24 + 120 * ring,
                  borderRadius: '50%', border: `4px solid ${p.hot}`, opacity: 1 - ring}} />
              ) : null}
              <div style={{position: 'absolute', left: 30, top: -size * 0.62, color: '#fff', fontSize: size, letterSpacing: '0.08em', textTransform: 'uppercase',
                textShadow: '0 3px 14px rgba(0,0,0,0.7)', transform: `scale(${slam(1.4)})`, transformOrigin: '0 50%'}}>
                {g.text}
              </div>
            </div>
          );
        }
        if (g.style === 'quote') {
          const k = interpolate(t, [0, 5], [0, 100], clamp);
          return (
            <div key={i} style={{...box, transform: `translate(${shift}, -50%) rotate(${g.rot ?? -1.5}deg)`, color: '#111', fontSize: size, padding: `${size * 0.12}px ${size * 0.3}px`,
              backgroundImage: `linear-gradient(${MARKER}, ${MARKER})`, backgroundRepeat: 'no-repeat', backgroundSize: `${k}% 100%`,
              boxShadow: k >= 100 ? '0 10px 30px rgba(0,0,0,0.35)' : undefined}}>
              <span style={{opacity: k > 15 ? 1 : 0}}>{g.text}</span>
            </div>
          );
        }
        if (g.style === 'count') {
          const k = interpolate(t, [0, Math.max(1, (g.dur ?? 0.5) * fps)], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
          const v = Math.round((g.from ?? 0) + ((g.to ?? 0) - (g.from ?? 0)) * k);
          return (
            <div key={i} style={{...box, transform: `translate(${shift}, -50%) scale(${slam(1.3)})`, color: fg, textAlign: g.align ?? 'center', textShadow: halo}}>
              <div style={{fontFamily: p.type.number.family, fontWeight: 700, fontSize: size, lineHeight: 1, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums'}}>
                {g.prefix ?? ''}
                {v.toLocaleString('en-US')}
                {g.suffix ?? ''}
              </div>
              {g.label ? <div style={{fontSize: size * 0.22, letterSpacing: '0.12em', marginTop: size * 0.12, textTransform: 'uppercase', opacity: 0.92}}>{g.label}</div> : null}
            </div>
          );
        }
        // stamp
        const sc = interpolate(t, [0, 3], [2.1, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
        const shake = t >= 3 && t <= 6 ? 9 * Math.exp(-(t - 3)) * (t % 2 ? 1 : -1) : 0;
        return (
          <div key={i} style={{...box, transform: `translate(calc(-50% + ${shake}px), calc(-50% + ${shake * 0.6}px)) rotate(${g.rot ?? -8}deg) scale(${sc})`,
            color: p.hot, fontSize: size, letterSpacing: '0.04em', textTransform: 'uppercase', padding: `${size * 0.18}px ${size * 0.4}px`,
            border: `${Math.max(4, size * 0.09)}px double ${p.hot}`, opacity: t < 3 ? 0.6 + 0.13 * t : 0.92, background: 'rgba(255,255,255,0.08)'}}>
            {g.text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
