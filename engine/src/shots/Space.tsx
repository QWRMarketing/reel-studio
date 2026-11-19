import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {MediaView} from '../Media';
import type {SpaceItem} from '../types';
import {PaperBg} from './common';

type Key = {at: number; x: number; y: number; z?: number; rotY?: number; zoom?: number};
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const cameraAt = (keys: Key[], t: number) => {
  const ks = [...keys].sort((a, b) => a.at - b.at);
  if (t <= ks[0].at) return {...ks[0], z: ks[0].z ?? 0, rotY: ks[0].rotY ?? 0, zoom: ks[0].zoom ?? 1};
  for (let i = 0; i < ks.length - 1; i++) {
    const a = ks[i];
    const b = ks[i + 1];
    if (t >= a.at && t <= b.at) {
      const p = easeInOut((t - a.at) / Math.max(0.001, b.at - a.at));
      const l = (u: number, v: number) => u + (v - u) * p;
      return {x: l(a.x, b.x), y: l(a.y, b.y), z: l(a.z ?? 0, b.z ?? 0), rotY: l(a.rotY ?? 0, b.rotY ?? 0), zoom: l(a.zoom ?? 1, b.zoom ?? 1), at: t};
    }
  }
  const last = ks[ks.length - 1];
  return {...last, z: last.z ?? 0, rotY: last.rotY ?? 0, zoom: last.zoom ?? 1};
};

/**
 * Virtual camera through a canvas / card space: cards, footage and world-pinned words placed in 3D,
 * camera keyframes with eased glides; fast moves get motion blur (the 4–6 f whips of the reference reels).
 * Text items: `w` is the font size in px.
 */
export const SpaceShot: React.FC<{items: SpaceItem[]; keys: Key[]; bg?: string; durationFrames: number}> = ({items, keys, bg = 'black', durationFrames}) => {
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const t = f / fps;
  const cam = cameraAt(keys, t);
  const before = cameraAt(keys, t - 1 / fps);
  const speed = Math.hypot(cam.x - before.x, cam.y - before.y) * cam.zoom; // px per frame on screen
  const blur = interpolate(speed, [30, 160], [0, 14], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const light = bg === 'paper';
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {light ? <PaperBg /> : bg === 'black' ? <PaperBg tone="black" /> : <AbsoluteFill style={{background: bg}} />}
      <AbsoluteFill style={{perspective: 1400, filter: blur > 0.2 ? `blur(${blur}px)` : undefined}}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            transformStyle: 'preserve-3d',
            transformOrigin: '0 0',
            transform: `translate(${W / 2}px, ${H / 2}px) scale(${cam.zoom}) rotateY(${-cam.rotY}deg) translate3d(${-cam.x}px, ${-cam.y}px, ${-cam.z}px)`,
          }}
        >
          {items.map((it, i) => {
            const h = (it.w * 9) / 16;
            const place: React.CSSProperties = {
              position: 'absolute',
              left: it.x,
              top: it.y,
              transform: `translate(-50%, -50%) translateZ(${it.z ?? 0}px) rotateY(${it.rotY ?? 0}deg)`,
            };
            if (it.text) {
              return (
                <div
                  key={i}
                  style={{
                    ...place,
                    fontFamily: 'Heros, "Helvetica Neue", Helvetica, Arial, sans-serif',
                    fontWeight: 700,
                    fontSize: it.w,
                    letterSpacing: '-0.025em',
                    whiteSpace: 'pre',
                    color: light ? '#3a3a3a' : '#fff',
                    textShadow: light ? '0 2px 6px rgba(0,0,0,0.14)' : '0 2px 10px rgba(0,0,0,0.5)',
                  }}
                >
                  {it.text}
                </div>
              );
            }
            return (
              <div key={i} style={place}>
                <div style={{position: 'relative', width: it.w, height: h, borderRadius: 18, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.5)'}}>
                  {it.media ? <MediaView media={it.media} durationFrames={durationFrames} /> : null}
                </div>
                {it.label ? (
                  <div
                    style={{
                      marginTop: 16,
                      fontFamily: 'Heros, "Helvetica Neue", Helvetica, Arial, sans-serif',
                      fontWeight: 700,
                      fontSize: Math.max(22, it.w * 0.06),
                      color: light ? '#3a3a3a' : '#f2f2f2',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {it.label}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
