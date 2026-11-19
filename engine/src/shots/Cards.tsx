import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {MediaView} from '../Media';
import type {Card, Cursor, Media} from '../types';
import {easeOutBack, PaperBg} from './common';
import {CursorLayer, UiCard} from './UiKit';
import {GraphicCard, isGraphic} from './Graphics';
import {DesktopGlide} from './Motion';
import {usePack} from '../style/packs';

// UI recreations ("receipts"): the proof shots. Built in HTML so the text is crisp and the highlight can animate.
const SANS = 'Heros, "Helvetica Neue", Helvetica, Arial, sans-serif';
const SERIF = 'Georgia, "Times New Roman", serif';
const MARKER = 'rgba(247,229,90,0.88)';

/**
 * Yellow highlighter that wipes left→right behind text, starting `at` frames into the shot. In the edo pack it is a
 * black box with the words inverted to white, wiping on in 3 frames (study/edo: "eBay acquires PayPal in $1.5 billion").
 */
const Marked: React.FC<{text: string; mark?: string; at: number}> = ({text, mark, at}) => {
  const f = useCurrentFrame();
  const pack = usePack();
  if (!mark || !text.includes(mark)) return <>{text}</>;
  const [a, ...rest] = text.split(mark);
  const invert = pack.id === 'edo';
  const k = interpolate(f, [at, at + (invert ? 3 : 6)], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      {a}
      <span
        style={
          invert
            ? {
                backgroundImage: 'linear-gradient(#0b0b0c, #0b0b0c)',
                backgroundRepeat: 'no-repeat',
                backgroundSize: `${k}% 100%`,
                color: k >= 100 ? '#fff' : undefined,
                padding: '0 0.08em',
                boxDecorationBreak: 'clone',
                WebkitBoxDecorationBreak: 'clone',
              }
            : {
                backgroundImage: `linear-gradient(${MARKER}, ${MARKER})`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: `${k}% 78%`,
                backgroundPosition: '0 60%',
              }
        }
      >
        {mark}
      </span>
      {rest.join(mark)}
    </>
  );
};

/**
 * edo receipt page: the article fills the frame (no floating card), headline left-aligned, body lines soft below,
 * a slow push and a heavy vignette with the edges out of focus — the frame is a phone camera over a screen.
 */
const EdoPage: React.FC<{c: Extract<Card, {type: 'headline'}>; mark: number; dur: number}> = ({c, mark, dur}) => {
  const f = useCurrentFrame();
  const {width: W, height: H} = useVideoConfig();
  const push = interpolate(f, [0, dur], [1.0, 1.07], {extrapolateRight: 'clamp'});
  // 9:16: the headline is set ~1.45× larger against the narrow width and sits at the upper third.
  const k = H > W ? 1.45 : 1;
  return (
    <AbsoluteFill style={{background: '#f3f3f1'}}>
      <AbsoluteFill style={{transform: `scale(${push})`, transformOrigin: '30% 40%', padding: `${H * (k > 1 ? 0.28 : 0.2)}px ${W * 0.09}px`, color: '#111'}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: W * 0.016 * k * 1.2, color: '#8a8a8a', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: H * 0.03}}>{c.outlet}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: W * 0.052 * k, lineHeight: 1.12, letterSpacing: '-0.015em', maxWidth: W * 0.82}}>
          <Marked text={c.title} mark={c.highlight} at={mark} />
        </div>
        {c.dek ? <div style={{fontFamily: SANS, fontSize: W * 0.02, color: '#666', marginTop: H * 0.03, filter: 'blur(1.5px)'}}>{c.dek}</div> : null}
        <div style={{marginTop: H * 0.05, filter: 'blur(3px)', opacity: 0.55}}>
          {[0.92, 0.88, 0.95, 0.6].map((w, i) => (
            <div key={i} style={{height: H * 0.016, width: `${w * 100}%`, background: '#9a9a9a', borderRadius: 4, marginBottom: H * 0.022}} />
          ))}
        </div>
      </AbsoluteFill>
      <EdoLens />
    </AbsoluteFill>
  );
};

/** Vignette + out-of-focus edges over a full-frame receipt (edo). */
const EdoLens: React.FC = () => (
  <>
    <AbsoluteFill style={{backdropFilter: 'blur(6px)', WebkitMaskImage: 'radial-gradient(ellipse 62% 58% at 42% 45%, transparent 55%, #000 100%)', maskImage: 'radial-gradient(ellipse 62% 58% at 42% 45%, transparent 55%, #000 100%)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 70% at 45% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)'}} />
  </>
);

const Receipt: React.FC<{c: Extract<Card, {type: 'receipt'}>; mark: number}> = ({c, mark}) => {
  const f = useCurrentFrame();
  const arc = interpolate(f, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const done = f >= 10;
  return (
    <div style={{width: 900, padding: '60px 70px', background: '#fff', borderRadius: 10, fontFamily: SANS, textAlign: 'center', color: '#2c2e2f'}}>
      <div style={{textAlign: 'left', fontWeight: 700, color: '#1d3f8f', fontSize: 30, marginBottom: 40}}>{c.brand}</div>
      <svg width="120" height="120" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="50" fill="none" stroke="#2a6fdb" strokeWidth="5" strokeDasharray={314} strokeDashoffset={314 * (1 - arc)} />
        {done ? <path d="M38 62 L54 78 L84 44" fill="none" stroke="#2a6fdb" strokeWidth="6" strokeLinecap="round" /> : null}
      </svg>
      <div style={{fontSize: 56, marginTop: 34, fontWeight: 400}}>
        You paid{' '}
        <Marked text={c.amount} mark={c.highlight === false ? undefined : c.amount} at={mark} />
      </div>
      {c.line ? <div style={{fontSize: 28, color: '#8a8d90', marginTop: 18, filter: 'blur(5px)'}}>{c.line}</div> : null}
    </div>
  );
};

const Tweet: React.FC<{c: Extract<Card, {type: 'tweet'}>; mark: number}> = ({c, mark}) => (
  <div style={{width: 1000, padding: '40px 46px', background: '#fff', borderRadius: 22, fontFamily: SANS, color: '#0f1419'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
      {c.avatar ? (
        <Img src={staticFile(c.avatar)} style={{width: 84, height: 84, borderRadius: 42, objectFit: 'cover'}} />
      ) : (
        <div style={{width: 84, height: 84, borderRadius: 42, background: '#cfd9de'}} />
      )}
      <div>
        <div style={{fontSize: 34, fontWeight: 700}}>{c.name}</div>
        <div style={{fontSize: 28, color: '#536471'}}>{c.handle}</div>
      </div>
    </div>
    <div style={{fontSize: 40, lineHeight: 1.3, marginTop: 26, fontWeight: 400}}>
      <Marked text={c.text} mark={c.highlight} at={mark} />
    </div>
    {c.stats ? <div style={{fontSize: 26, color: '#536471', marginTop: 24}}>{c.stats}</div> : null}
  </div>
);

const Headline: React.FC<{c: Extract<Card, {type: 'headline'}>; mark: number}> = ({c, mark}) => (
  <div style={{width: 1180, padding: '46px 56px', background: '#fff', borderRadius: 6, color: '#121212', boxShadow: '0 30px 70px rgba(0,0,0,0.3)'}}>
    <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 30, letterSpacing: '0.02em', borderBottom: '1px solid #ddd', paddingBottom: 16}}>
      {c.outlet}
    </div>
    <div style={{fontFamily: SERIF, fontSize: 62, lineHeight: 1.12, marginTop: 26, fontWeight: 700}}>
      <Marked text={c.title} mark={c.highlight} at={mark} />
    </div>
    {c.dek ? <div style={{fontFamily: SERIF, fontSize: 30, color: '#555', marginTop: 18}}>{c.dek}</div> : null}
    {c.image ? <Img src={staticFile(c.image)} style={{width: '100%', marginTop: 26, maxHeight: 360, objectFit: 'cover'}} /> : null}
  </div>
);

const Stat: React.FC<{c: Extract<Card, {type: 'stat'}>; dur: number}> = ({c, dur}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, Math.min(dur * 0.7, 30)], [0, 1], {extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
  const from = c.from ?? 0;
  const fmt = (x: number) => x.toLocaleString('en-US', {minimumFractionDigits: c.decimals ?? 0, maximumFractionDigits: c.decimals ?? 0});
  const v = fmt(from + (c.value - from) * k);
  const pack = usePack();
  const {width} = useVideoConfig();
  if (pack.id !== 'metromedia') {
    // Pack money device (XR): the "before" number sits small in the down colour, the count runs in the up colour in the
    // display face, and the label is a headline bar (white on black) underneath.
    const W = width;
    const color = c.color === 'red' ? pack.down : c.color === 'yellow' ? pack.hot : c.color === 'white' ? pack.ink : pack.up;
    const text = `${c.prefix ?? ''}${v}${c.suffix ?? ''}`;
    const t = pack.type.number;
    const size = Math.min(250, (W * 0.86) / (text.length * pack.type.display.widthPerChar));
    return (
      <div style={{textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        {from ? (
          <div style={{fontFamily: t.family, fontWeight: t.weight, fontSize: size * 0.42, color: pack.down, lineHeight: 1}}>
            {c.prefix ?? ''}
            {fmt(from)}
            {c.suffix ?? ''}
          </div>
        ) : null}
        <div style={{fontFamily: t.family, fontWeight: t.weight, fontSize: size, letterSpacing: `${t.tracking}em`, color, lineHeight: 1.05, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>{text}</div>
        {c.label ? (
          <div style={{marginTop: 26, background: pack.bar.bg, color: pack.bar.ink, fontFamily: pack.bar.family, fontWeight: pack.bar.weight, fontSize: 40, padding: '14px 26px', maxWidth: W * 0.62, textAlign: 'left', lineHeight: 1.2}}>
            {c.label}
          </div>
        ) : null}
      </div>
    );
  }
  const color = c.color === 'yellow' ? '#ffd60a' : c.color === 'green' ? '#52ff3a' : c.color === 'red' ? '#ff3b3b' : '#fff';
  return (
    <div style={{fontFamily: SANS, textAlign: 'center', color}}>
      <div style={{fontSize: 230, fontWeight: 700, letterSpacing: '-0.04em', textShadow: '0 4px 20px rgba(0,0,0,0.4)'}}>
        {c.prefix ?? ''}
        {v}
        {c.suffix ?? ''}
      </div>
      {c.label ? <div style={{fontSize: 46, fontWeight: 700, opacity: 0.85}}>{c.label}</div> : null}
    </div>
  );
};

const Screenshot: React.FC<{c: Extract<Card, {type: 'screenshot'}>; mark: number; dur: number; full?: boolean}> = ({c, mark, dur, full}) => {
  const f = useCurrentFrame();
  const invert = usePack().id === 'edo';
  const k = interpolate(f, [mark, mark + (invert ? 3 : 6)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const h = c.highlight;
  const p = interpolate(f, [0, dur], [0, 1], {extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 2)});
  const pan = c.pan
    ? (() => {
        const [x0, y0, s0] = c.pan.from;
        const [x1, y1, s1] = c.pan.to;
        return `scale(${s0 + (s1 - s0) * p}) translate(${-(x0 + (x1 - x0) * p)}%, ${-(y0 + (y1 - y0) * p)}%)`;
      })()
    : undefined;
  return (
    <div style={{position: 'relative', width: full ? '100%' : 1300, boxShadow: full ? undefined : '0 30px 70px rgba(0,0,0,0.35)', transform: pan, transformOrigin: '0 0'}}>
      <Img src={staticFile(c.image)} style={{width: '100%', display: 'block'}} />
      {h ? (
        <div
          style={{
            position: 'absolute',
            left: `${h[0]}%`,
            top: `${h[1]}%`,
            width: `${h[2] * k}%`,
            height: `${h[3]}%`,
            // edo: a white 'difference' box inverts the page under it — black box, white words — on any screenshot.
            background: invert ? '#ffffff' : MARKER,
            mixBlendMode: invert ? 'difference' : 'multiply',
          }}
        />
      ) : null}
    </div>
  );
};

export const CardShot: React.FC<{card: Card; bg?: 'paper' | 'black' | 'media' | 'blue'; media?: Media; cursor?: Cursor; durationFrames: number}> = ({
  card,
  bg = 'paper',
  media,
  cursor,
  durationFrames,
}) => {
  const f = useCurrentFrame();
  const {fps, width: frameW} = useVideoConfig();
  const pack = usePack();
  const k = interpolate(f, [0, 7], [0, 1], {extrapolateRight: 'clamp'});
  const push = interpolate(f, [0, durationFrames], [1, 1.05]);
  const mark = Math.round(Math.min(durationFrames * 0.3, fps * 0.5));
  const dark = bg === 'black' || bg === 'blue' || bg === 'media';
  if (card.type === 'screenshot' && card.glide?.length) {
    // desktop-camera-glide: the page is the frame; one continuous camera instead of a centred card pop.
    return (
      <AbsoluteFill>
        <DesktopGlide c={card} />
        {cursor ? <CursorLayer cursor={cursor} /> : null}
      </AbsoluteFill>
    );
  }
  if (isGraphic(card)) {
    // Full-frame explainer graphics bring their own layout (no centred card pop). 'paper' means the pack's primary
    // canvas (Metromedia's paper texture, the XR cobalt), 'black' its dark canvas.
    const ownCanvas = pack.id !== 'metromedia';
    return (
      <AbsoluteFill>
        {bg === 'paper' && !ownCanvas ? <PaperBg /> : null}
        {bg === 'paper' && ownCanvas ? <AbsoluteFill style={{background: pack.canvas}} /> : null}
        {bg === 'black' ? <AbsoluteFill style={{background: pack.canvasDark}} /> : null}
        <GraphicCard card={card} dur={durationFrames} dark={dark || ownCanvas} />
        {cursor ? <CursorLayer cursor={cursor} /> : null}
      </AbsoluteFill>
    );
  }
  if (pack.id === 'edo' && (card.type === 'headline' || card.type === 'screenshot')) {
    // edo cuts straight onto a full-frame page: no card pop, no background around it.
    const push = interpolate(f, [0, durationFrames], [1, 1.07]);
    return (
      <AbsoluteFill style={{background: '#f3f3f1'}}>
        {card.type === 'headline' ? (
          <EdoPage c={card} mark={mark} dur={durationFrames} />
        ) : (
          <>
            <AbsoluteFill style={{transform: `scale(${push})`, transformOrigin: '35% 40%'}}>
              <Screenshot c={card} mark={mark} dur={durationFrames} full />
            </AbsoluteFill>
            <EdoLens />
          </>
        )}
        {cursor ? <CursorLayer cursor={cursor} /> : null}
      </AbsoluteFill>
    );
  }
  let body: React.ReactNode;
  if (card.type === 'receipt') body = <Receipt c={card} mark={mark} />;
  else if (card.type === 'tweet') body = <Tweet c={card} mark={mark} />;
  else if (card.type === 'headline') body = <Headline c={card} mark={mark} />;
  else if (card.type === 'stat') body = <Stat c={card} dur={durationFrames} />;
  else if (card.type === 'screenshot') body = <Screenshot c={card} mark={mark} dur={durationFrames} />;
  else body = <UiCard card={card} mark={mark} dur={durationFrames} dark={dark} />;
  return (
    <AbsoluteFill>
      {bg === 'paper' ? <PaperBg /> : null}
      {bg === 'black' ? <AbsoluteFill style={{background: '#070708'}} /> : null}
      {bg === 'blue' ? <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #1f63d6 0%, #1450b8 60%, #0e3f95 100%)'}} /> : null}
      {bg === 'media' && media ? (
        <MediaView media={media} look={{blur: 18}} durationFrames={durationFrames} style={{filter: 'brightness(0.55)'}} />
      ) : null}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        {/* Card bodies are laid out for 16:9 (up to ~1240 px wide); a narrow 9:16 frame scales them to fit. */}
        <div style={{transform: `scale(${(0.9 + 0.1 * easeOutBack(k)) * push * Math.min(1, (frameW * 0.9) / 1240)})`, opacity: Math.min(1, k * 2)}}>{body}</div>
      </AbsoluteFill>
      {cursor ? <CursorLayer cursor={cursor} /> : null}
    </AbsoluteFill>
  );
};
