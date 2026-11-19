import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FAMILY, fontFamily, fontWeight} from './fonts';
import {usePack} from './style/packs';
import type {FontPreset, FontRole, Phrase, PhraseLayout, SizeClass, StatSpec, TextColor, Word, WordStyle} from './types';

// Measured on 1080p Metromedia frames: S cap ≈ 30 px, M ≈ 52, L ≈ 90, XL ≈ 135 (cap ≈ 0.72 × font-size).
// XXL is the giant word (40–75 % of the width), usually set behind the subject.
const SIZE_PX: Record<SizeClass, number> = {S: 42, M: 72, L: 124, XL: 184, XXL: 420};
const COLOR: Record<TextColor, string> = {
  white: '#ffffff',
  charcoal: '#3a3a3a',
  black: '#111111',
  red: '#d8141c',
  green: '#52ff3a',
  yellow: '#f7d117',
  cyan: '#45e6d6',
  teal: '#1fb5a5',
  navy: '#1d2f6f',
  blue: '#1f5fd1',
};
const MARK: Record<NonNullable<WordStyle['mark']>, string> = {yellow: 'rgba(247,229,90,0.9)', tan: 'rgba(217,196,154,0.9)', black: '#0c0c0d', red: '#d8141c', white: '#f4f3ef'};
// Solid bars (black / red / white) sit behind the whole line height and join up between words; the highlighters are a marker stroke.
const BAR = new Set(['black', 'red', 'white']);
const WEIGHT = {regular: 400, medium: 500, bold: 700, black: 900} as const;
const ENTER_FRAMES = 3;
// edo subtitles measure ~15 % larger than the house S/M (study/edo/type: "This guy says" ≈ 312 px wide at 1080 tall).
const EDO_SMALL = 1.25; // ≈ 52–54 px (cap ≈ 37 px, x-height ≈ 27 px, line pitch 70 px — study/edo beats DetrQZDRxxu / DemBfAYzjVW)
// Caption easing per storyboard (`captionEase`): word entry frames, and a fade-out before the phrase clears.
const EaseCtx = React.createContext<{enter: number; exit: number; blur: boolean; shadow: boolean; reflow: boolean}>({enter: ENTER_FRAMES, exit: 0, blur: true, shadow: true, reflow: true});

type Resolved = Omit<WordStyle, 'size' | 'color' | 'font'> & {size: SizeClass; color: TextColor; font: FontRole};
type Placed = {index: number; word: Word; style: Resolved};

const styleFor = (phrase: Phrase, index: number): Resolved => {
  const s = {...(phrase.base ?? {}), ...(phrase.style?.[String(index)] ?? {})};
  return {...s, size: s.size ?? 'S', color: s.color ?? phrase.color ?? 'white', font: s.font ?? 'sans'};
};

// Small words tuck above/below big ones: start a new line whenever the size class jumps between S/M and L/XL.
const toLines = (words: Placed[]): Placed[][] => {
  const big = (p: Placed) => p.style.size === 'L' || p.style.size === 'XL' || p.style.size === 'XXL';
  const lines: Placed[][] = [];
  for (const w of words) {
    const last = lines[lines.length - 1];
    if (!last || big(last[last.length - 1]) !== big(w) || (big(w) && last.length >= 2)) lines.push([w]);
    else last.push(w);
  }
  return lines;
};

/** joinL / joinR: the neighbour is boxed too, so the boxes run together as one ("out loud" in one box). */
const WordSpan: React.FC<{p: Placed; preset: FontPreset; frame: number; fps: number; joinL?: boolean; joinR?: boolean}> = ({p, preset, frame, fps, joinL, joinR}) => {
  const st = p.style;
  const startF = Math.round(p.word.start * fps);
  const t = frame - startF;
  const {enter, blur, shadow: withShadow} = React.useContext(EaseCtx);
  const k = interpolate(t, [0, enter], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
  const size = SIZE_PX[st.size];
  // Packs with their own palette re-map the semantic caption colours (XR: neon green up, red down, yellow, electric blue).
  const pack = usePack();
  const packColor: Partial<Record<TextColor, string>> = pack.id === 'metromedia' ? {} : {red: pack.down, green: pack.up, yellow: pack.hot, blue: pack.cool};
  const color = packColor[st.color] ?? COLOR[st.color];
  const darkInk = st.color === 'charcoal' || st.color === 'black' || st.color === 'navy';
  const edo = preset === 'edo';
  // Light ink always carries a dark soft shadow so it holds on bright footage; the serif keeps its glow on top.
  // edo's captions are flat: a faint 1 px shadow only (study/edo/type).
  let shadow = edo
    ? darkInk ? 'none' : `0 1px 4px rgba(0,0,0,0.45)`
    : st.font === 'serif'
      ? darkInk
        ? `0 0 18px rgba(255,255,255,0.55), 0 0 4px rgba(255,255,255,0.6)`
        : `0 0 18px rgba(255,255,255,0.3), 0 2px 10px rgba(0,0,0,0.55), 0 0 2px rgba(0,0,0,0.35)`
      : st.color === 'red'
        ? `0 0 22px rgba(216,20,28,0.65), 0 2px 6px rgba(0,0,0,0.35)`
        : darkInk
          ? `0 2px 6px rgba(0,0,0,0.14)`
          : `0 2px 10px rgba(0,0,0,0.55), 0 0 2px rgba(0,0,0,0.35)`;
  if (!withShadow) shadow = 'none';
  // Slam (punch words): on in one frame at 1.9×, lands in 4 frames, then one decaying shake and dead still
  // (motion-stack study §6 rule 14; titles never drift after they land).
  const ks = pack.ease.arrive(interpolate(t, [0, 4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const shake = t >= 4 ? 10 * Math.exp((-14 * (t - 4)) / fps) * (t % 2 ? -1 : 1) : 0;
  const common: React.CSSProperties = st.slam
    ? {display: 'inline-block', opacity: t >= 0 ? 1 : 0, filter: `blur(${(1 - ks) * 4}px)`, transform: `translate(${shake}px, ${-shake * 0.5}px) scale(${1 + 0.9 * (1 - ks)})`}
    : {
        display: 'inline-block',
        opacity: k,
        filter: blur ? `blur(${(1 - k) * 10}px)` : undefined,
        // edo words only fade up in place (measured: 3 frames at 30 fps, no rise, no scale).
        transform: edo ? undefined : `translateY(${(1 - k) * 7}px) scale(${1 + (1 - k) * 0.05})`,
      };
  if (st.logo) {
    return <Img src={staticFile(st.logo)} style={{...common, height: size * 0.82, margin: `0 ${size * 0.12}px`}} />;
  }
  const condensed = st.font === 'condensed' || st.font === 'display';
  // XR preset: every caption is Akira Expanded caps; the face is ~1.5× wider than Helvetica, so small sizes step down.
  const xr = preset === 'xr';
  let text = st.upper || condensed || xr ? p.word.text.toUpperCase() : p.word.text;
  // edo's big type is a title, not a sentence: no trailing punctuation ("THE PAYPAL MAFIA", "said no").
  if (edo && size >= SIZE_PX.L) text = text.replace(/[.,;:!]+$/, '');
  if (st.build === 'chars') {
    // "1" → "1." → "1.4": reveal characters across the spoken span of the word.
    const span = Math.max(0.2, p.word.end - p.word.start);
    const n = Math.ceil(((frame / fps - p.word.start) / span) * text.length);
    text = text.slice(0, Math.max(1, Math.min(text.length, n)));
  }
  const fill: React.CSSProperties = {color};
  if (st.fill === 'chrome') {
    Object.assign(fill, {
      backgroundImage: 'linear-gradient(180deg,#ffffff 0%,#d5d9de 44%,#7c828b 50%,#eef0f2 78%,#a9aeb5 100%)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent',
    });
  } else if (st.fill === 'outline') {
    Object.assign(fill, {color: 'transparent', WebkitTextStroke: `${Math.max(2, size * 0.022)}px ${color}`});
    shadow = 'none';
  } else if (st.fill === 'rgb-split') {
    shadow = `-${Math.max(2, size * 0.02)}px 0 rgba(255,0,60,0.85), ${Math.max(2, size * 0.02)}px 0 rgba(0,220,255,0.85)`;
  } else if (st.fill === 'knockout' && st.fillImage) {
    Object.assign(fill, {
      backgroundImage: `url(${staticFile(st.fillImage)})`,
      backgroundSize: 'cover',
      backgroundPosition: '50% 50%',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent',
    });
    shadow = 'none';
  }
  if (st.box) {
    // Key-word box (edo, measured): near-square (#F2F2F2, radius ≤ 1 px), wiping left → right over 5 frames from the
    // word's onset; the ink flips to black once the box is mostly behind it. black = the inverse.
    const r = '0.02em';
    const m = interpolate(t, [0, 5], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const paper = st.box === 'white' ? '#f2f2f2' : '#0b0b0c';
    Object.assign(fill, {
      backgroundImage: `linear-gradient(${paper}, ${paper})`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: `${m}% 100%`,
      color: m >= 60 ? (st.box === 'white' ? '#0b0b0c' : '#ffffff') : color,
      borderRadius: `${joinL ? 0 : r} ${joinR ? 0 : r} ${joinR ? 0 : r} ${joinL ? 0 : r}`,
    });
    shadow = 'none';
  } else if (st.mark) {
    const m = interpolate(t, [0, 6], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const bar = BAR.has(st.mark);
    Object.assign(fill, {
      backgroundImage: `linear-gradient(${MARK[st.mark]}, ${MARK[st.mark]})`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: bar ? `${m}% 100%` : `${m}% 72%`,
      backgroundPosition: bar ? '0 50%' : '0 70%',
    });
    shadow = 'none';
  }
  const tracking =
    st.tracking ?? (edo ? (size >= SIZE_PX.L ? -0.02 : -0.005) : xr ? (st.size === 'S' ? 0.04 : 0) : st.font === 'sans' ? -0.025 : st.font === 'display' ? 0.01 : condensed ? 0 : -0.01);
  // Strike-through ("profit" crossed out): a rule in the ink colour drawn left → right over 5 frames.
  const struck = st.strike !== undefined ? interpolate(t, [st.strike * fps, st.strike * fps + 5], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  return (
    <span
      style={{
        ...common,
        position: struck ? 'relative' : undefined,
        fontFamily: fontFamily(st.font, preset, st.size),
        fontWeight: st.weight ? WEIGHT[st.weight] : fontWeight(st.font, preset, st.size),
        fontStyle: st.font === 'serif' && !xr && !edo ? 'italic' : 'normal',
        fontSize: condensed && st.font === 'condensed' && !edo ? size * 1.15 : xr ? size * (st.size === 'S' ? 0.62 : 0.74) : edo && size < SIZE_PX.L ? size * EDO_SMALL : size,
        letterSpacing: `${tracking}em`,
        // edo big type reads as Helvetica Neue Medium: Heros 400 thickened by a hairline stroke in the ink colour.
        WebkitTextStroke: edo && size >= SIZE_PX.L && !st.box && !st.fill ? `0.022em ${color}` : undefined,
        textShadow: shadow,
        whiteSpace: 'pre',
        lineHeight: edo && !st.box ? 1.15 : 0.9,
        // Joined boxes: no margin on the shared side, and the right-hand word's padding carries the word space.
        margin: st.box ? `0 ${joinR ? 0 : size * 0.06}px 0 ${joinL ? -1 : size * 0.06}px` : st.mark && BAR.has(st.mark) ? 0 : `0 ${size * (edo ? 0.11 : 0.13)}px`,
        padding: st.box ? `0.06em ${joinR ? 0 : '0.16em'} 0.1em ${joinL ? '0.27em' : '0.16em'}` : st.mark ? (BAR.has(st.mark) ? '0.1em 0.19em 0.06em' : '0 0.08em') : undefined,
        ...fill,
      }}
    >
      {text}
      {struck ? (
        <span style={{position: 'absolute', left: 0, top: '54%', height: Math.max(3, size * 0.07), width: `${struck}%`, background: color, boxShadow: shadow === 'none' ? undefined : '0 1px 4px rgba(0,0,0,0.4)'}} />
      ) : null}
    </span>
  );
};

/** Parse "$1.5" / "$500,000" / "2008" / "28 / 33" into literal and number parts so the digits can count. */
const statParts = (s: string) => s.split(/(\d[\d,]*(?:\.\d+)?)/).map((p, i) => (i % 2 ? {n: Number(p.replace(/,/g, '')), dec: (p.split('.')[1] ?? '').length, comma: p.includes(',')} : p));
const isYear = (s: string) => /^\s*(1[5-9]|20)\d\d\s*$/.test(s);

/**
 * The edo number: footage dims, the figure counts up in Helvetica Neue Regular (Heros 400) and a small italic unit
 * fades in under it once it lands (measured on "$1.5 billion": count 0.35 s from ~50 %, unit +0.2 s, dim to ~60 %).
 */
const StatView: React.FC<{stat: StatSpec; start: number}> = ({stat, start}) => {
  const frame = useCurrentFrame();
  const pack = usePack();
  // edo keeps its measured Helvetica Neue Medium look; other packs set the number in their own number face, flat (no shadow).
  const edoLook = pack.id === 'edo';
  const ink = stat.color ? COLOR[stat.color] : '#fff';
  const {fps, width: W, height: H} = useVideoConfig();
  const t = frame / fps;
  const dt = t - start;
  const parts = statParts(stat.value);
  const nums = parts.filter((p): p is {n: number; dec: number; comma: boolean} => typeof p !== 'string');
  // Count from `from`, else from 85 % of the value; years and multi-number values ("28 / 33") don't count unless `from` is set.
  const fromNums = stat.from ? statParts(stat.from).filter((p): p is {n: number; dec: number; comma: boolean} => typeof p !== 'string').map((p) => p.n) : nums.length === 1 && !isYear(stat.value) ? [nums[0].n * 0.85] : nums.map((p) => p.n); // the PayPal reel starts at 75–95 %
  const dur = stat.count ?? 0.35;
  // Money rolls and settles (ease-out); years tick through every value at an even pace.
  const year = isYear(stat.value);
  const k = interpolate(dt, [0, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: year ? (x) => x : (x) => 1 - Math.pow(1 - x, 3)});
  let j = 0;
  const text = parts
    .map((p) => {
      if (typeof p === 'string') return p;
      const a = fromNums[j] ?? p.n;
      j++;
      const v = a + (p.n - a) * k;
      const r = p.dec ? v : k >= 1 ? p.n : Math.round(v);
      return p.comma ? r.toLocaleString('en-US', {minimumFractionDigits: p.dec, maximumFractionDigits: p.dec}) : r.toFixed(p.dec);
    })
    .join('');
  // 1080-tall frames: 170 px. Vertical frames size it to the width instead (≈ 0.2 of the width per em, like the
  // 9:16 keyword scale), so a 1080×1920 reel gets ~200 px, not 1920/1080 × 170.
  const size = (stat.size ?? 170) * (H > W ? (W / 1080) * 1.18 : H / 1080);
  const pos = [...(stat.at ?? [])].filter((a) => (a.t ?? 0) <= t + 1e-3).pop() ?? {x: 0.5, y: 0.5};
  const op = stat.slam ? (dt >= 0 ? 1 : 0) : interpolate(dt, [0, 4 / fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const unitOp = interpolate(dt, [dur + 0.2, dur + 0.2 + 5 / fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  // slam: lands from 1.35× in 4 frames, one decaying shake, then dead still (pair with an impact).
  const f = Math.round(dt * fps);
  const land = stat.slam ? 1 + 0.35 * (1 - Math.min(1, Math.max(0, f) / 4)) ** 2 : 1;
  const shake = stat.slam && f >= 4 ? 9 * Math.exp((-14 * (f - 4)) / fps) * (f % 2 ? -1 : 1) : 0;
  return (
    <div style={{position: 'absolute', left: `${pos.x * 100}%`, top: `${pos.y * 100}%`, transform: `translate(calc(-50% + ${shake}px), calc(-50% - ${shake * 0.5}px)) scale(${land})`, textAlign: 'center', color: '#fff', opacity: op}}>
      {/* Helvetica Neue Medium look (stroke ≈ 0.15 of cap height): Heros 400 thickened with a hairline stroke. */}
      <div
        style={
          edoLook
            ? {fontFamily: FAMILY.heros, fontWeight: 400, fontSize: size, letterSpacing: '-0.02em', lineHeight: 1, whiteSpace: 'nowrap', WebkitTextStroke: '0.022em #fff', textShadow: '0 2px 18px rgba(0,0,0,0.35)'}
            : {fontFamily: pack.type.number.family, fontWeight: pack.type.number.weight, fontSize: size, letterSpacing: `${pack.type.number.tracking}em`, lineHeight: 1, whiteSpace: 'nowrap', color: ink}
        }
      >
        {text}
      </div>
      {stat.unit ? (
        <div
          style={
            edoLook
              ? {fontFamily: FAMILY.heros, fontWeight: 400, fontStyle: 'italic', fontSize: size * 0.27, marginTop: size * 0.06, opacity: unitOp, whiteSpace: 'nowrap', textShadow: '0 1px 8px rgba(0,0,0,0.4)'}
              : {fontFamily: pack.type.number.family, fontWeight: pack.type.number.weight, fontSize: size * 0.3, letterSpacing: '-0.025em', marginTop: size * 0.02, opacity: unitOp, whiteSpace: 'nowrap'}
          }
        >
          {stat.unit}
        </div>
      ) : null}
    </div>
  );
};

// Rough width of a line in px (bold grotesque ≈ 0.56 em per character at −0.025 em tracking), used to keep blocks on screen.
const lineWidth = (line: Placed[]) =>
  line.reduce((w, p) => {
    const size = SIZE_PX[p.style.size] * (p.style.font === 'condensed' ? 1.15 : 1);
    const perChar = {condensed: 0.42, serif: 0.46, sans: 0.56, display: 0.8}[p.style.font];
    const body = p.style.logo ? size * 2.4 : p.word.text.length * size * perChar;
    return w + body + size * 0.26;
  }, 0);

/** Rough rendered width of one word in px, matching WordSpan's sizing (XR: Akira at 0.62–0.74 × the class size). */
const wordWidth = (p: Placed, preset: FontPreset) => {
  const size = SIZE_PX[p.style.size];
  if (p.style.logo) return size * 2.4;
  if (preset === 'xr') return p.word.text.length * size * (p.style.size === 'S' ? 0.62 : 0.74) * 0.86 + size * 0.26;
  // edo: Inter 500 ≈ 0.5 em a character at the subtitle size; Heros 400 ≈ 0.55 em for the big type.
  if (preset === 'edo') return size < SIZE_PX.L ? (p.word.text.length * 0.5 + 0.25) * size * EDO_SMALL : p.word.text.length * size * 0.55 + size * 0.26;
  const k = p.style.font === 'condensed' ? 1.15 : 1;
  return p.word.text.length * size * k * {condensed: 0.42, serif: 0.46, sans: 0.56, display: 0.8}[p.style.font] + size * 0.26;
};

const SAFE = 0.04; // keep text 4 % inside the frame edges

// Rough height of stacked lines in px (spans use line-height 0.9, Block gap 4 px).
const linesHeight = (lines: Placed[][]) =>
  lines.reduce((h, line) => h + Math.max(...line.map((p) => SIZE_PX[p.style.size] * (p.style.font === 'condensed' ? 1.15 : 1))) * 0.9 + 4, 0);

// Move a block's centre so the finished phrase (all its words) stays inside the safe area vertically.
const clampY = (y: number, h: number, H: number) => Math.min(Math.max(y * H, SAFE * H + h / 2), H - SAFE * H - h / 2) / H;

const Block: React.FC<{
  lines: Placed[][];
  align: 'left' | 'center' | 'right';
  preset: FontPreset;
  frame: number;
  fps: number;
  /** Available width in px; the block scales down (never up) to fit. */
  maxWidth?: number;
  /** Dark rounded pill behind each line (opacity). */
  pill?: number;
}> = ({lines, align, preset, frame, fps, maxWidth, pill}) => {
  const widest = Math.max(1, ...lines.map(lineWidth));
  const fit = maxWidth ? Math.min(1, maxWidth / widest) : 1;
  const pillStyle: React.CSSProperties = pill ? {background: `rgba(12,12,14,${pill})`, borderRadius: 10, padding: '4px 10px 6px'} : {};
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
        gap: 4,
        transform: fit < 1 ? `scale(${fit})` : undefined,
        transformOrigin: align === 'left' ? '0 50%' : align === 'right' ? '100% 50%' : '50% 50%',
      }}
    >
      {lines.map((line, i) => (
        <div key={i} style={{display: 'flex', alignItems: 'baseline', justifyContent: align, ...pillStyle}}>
          {line.map((p, j) => (
            <WordSpan
              key={p.index}
              p={p}
              preset={preset}
              frame={frame}
              fps={fps}
              joinL={Boolean(p.style.box) && line[j - 1]?.style.box === p.style.box}
              joinR={Boolean(p.style.box) && line[j + 1]?.style.box === p.style.box}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

const anchorStyle = (x: number, y: number, align: 'left' | 'center' | 'right'): React.CSSProperties => ({
  position: 'absolute',
  left: `${x * 100}%`,
  top: `${y * 100}%`,
  transform: `translate(${align === 'left' ? '0' : align === 'right' ? '-100%' : '-50%'}, -50%)`,
});

const PhraseView: React.FC<{phrase: Phrase; visible: Placed[]; all: Placed[]; preset: FontPreset; drift: number}> = ({
  phrase,
  visible,
  all,
  preset,
  drift,
}) => {
  const frame = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const {reflow} = React.useContext(EaseCtx);
  if (!reflow) visible = all; // words keep their final place; WordSpan hides each until it is spoken
  const layout: PhraseLayout = phrase.layout ?? {mode: 'center', y: 0.5};
  const room = (x: number, align: 'left' | 'center' | 'right') =>
    (align === 'left' ? 1 - x - SAFE : align === 'right' ? x - SAFE : 2 * Math.min(x, 1 - x) - 2 * SAFE) * W;
  const wrap = (child: React.ReactNode) => (
    <AbsoluteFill style={{transform: `translateX(${drift}px)`}}>{child}</AbsoluteFill>
  );

  if (layout.mode === 'row') {
    // Word-per-position: final slots are fixed, words fill in as spoken. Slots are as wide as their words (a wide face
    // like Akira would collide in even slots), spread across the frame with the leftover space as equal gaps.
    const widths = all.map((p) => wordWidth(p, preset));
    const span = (1 - 2 * SAFE) * W;
    const gap = Math.max(0, (span - widths.reduce((a, b) => a + b, 0)) / Math.max(1, all.length));
    const centres: number[] = [];
    let x = SAFE * W + gap / 2;
    for (const w of widths) {
      centres.push((x + w / 2) / W);
      x += w + gap;
    }
    return wrap(
      <>
        {all.map((p, i) =>
          visible.includes(p) ? (
            <div key={p.index} style={anchorStyle(centres[i], layout.y ?? 0.5, 'center')}>
              <WordSpan p={p} preset={preset} frame={frame} fps={fps} />
            </div>
          ) : null,
        )}
      </>,
    );
  }
  if (layout.mode === 'flank') {
    const split = layout.split ?? Math.ceil(all.length / 2);
    const gap = layout.gap ?? 0.22;
    const tallest = Math.max(linesHeight(toLines(all.slice(0, split))), linesHeight(toLines(all.slice(split))));
    const y = clampY(layout.y ?? 0.5, tallest, H);
    const left = visible.filter((p) => all.indexOf(p) < split);
    const right = visible.filter((p) => all.indexOf(p) >= split);
    return wrap(
      <>
        <div style={anchorStyle(0.5 - gap / 2, y, 'right')}>
          <Block lines={toLines(left)} align="right" preset={preset} frame={frame} fps={fps} maxWidth={room(0.5 - gap / 2, 'right')} />
        </div>
        <div style={anchorStyle(0.5 + gap / 2, y, 'left')}>
          <Block lines={toLines(right)} align="left" preset={preset} frame={frame} fps={fps} maxWidth={room(0.5 + gap / 2, 'left')} />
        </div>
      </>,
    );
  }
  if (layout.mode === 'stack') {
    return wrap(
      <div style={anchorStyle(layout.x, clampY(layout.y, linesHeight(all.map((p) => [p])), H), layout.align)}>
        <Block lines={visible.map((p) => [p])} align={layout.align} preset={preset} frame={frame} fps={fps} maxWidth={room(layout.x, layout.align)} />
      </div>,
    );
  }
  const x = layout.mode === 'free' ? layout.x : 0.5;
  const align = layout.mode === 'free' ? (layout.align ?? 'center') : 'center';
  // wrap: subtitle-style lines broken by width (edo), instead of one line per size group.
  const wrapW = layout.mode === 'center' && layout.wrap ? layout.wrap * W : 0;
  const lines = wrapW ? wrapLines(visible, wrapW, preset) : toLines(visible);
  const y = clampY(layout.y ?? 0.5, linesHeight(wrapW ? wrapLines(all, wrapW, preset) : toLines(all)), H);
  return wrap(
    <div style={anchorStyle(x, y, align)}>
      <Block lines={lines} align={align} preset={preset} frame={frame} fps={fps} maxWidth={room(x, align)} pill={phrase.pill} />
    </div>,
  );
};

/**
 * Balanced width wrap (subtitle lines of similar length, no one-word orphan) that still starts a new line where the
 * size class jumps (small words never share a line with big).
 */
const wrapLines = (words: Placed[], maxW: number, preset: FontPreset): Placed[][] => {
  const big = (p: Placed) => p.style.size === 'L' || p.style.size === 'XL' || p.style.size === 'XXL';
  const total = words.reduce((a, p) => a + wordWidth(p, preset), 0);
  const n = Math.max(1, Math.ceil(total / maxW));
  const greedy = (limit: number) => {
    const lines: Placed[][] = [];
    let w = 0;
    for (const p of words) {
      const last = lines[lines.length - 1];
      const ww = wordWidth(p, preset);
      if (!last || big(last[last.length - 1]) !== big(p) || w + ww > limit) {
        lines.push([p]);
        w = ww;
      } else {
        last.push(p);
        w += ww;
      }
    }
    return lines;
  };
  // Start from an even split and loosen (never past maxW) until the words fit in the fewest lines.
  let limit = (total / n) * 1.05;
  let lines = greedy(limit);
  while (lines.length > n && limit < maxW) lines = greedy((limit = Math.min(maxW, limit * 1.08)));
  return lines;
};

// Centre of the area a layout's text occupies (fractions of the frame), and the backdrop's half-size there.
export const phraseArea = (layout: PhraseLayout = {mode: 'center', y: 0.5}) => {
  if (layout.mode === 'stack') return {cx: layout.align === 'left' ? layout.x + 0.17 : layout.x - 0.17, cy: layout.y, rx: 0.3, ry: 0.42};
  if (layout.mode === 'free') return {cx: layout.x, cy: layout.y, rx: 0.42, ry: 0.16};
  if (layout.mode === 'row' || layout.mode === 'flank') return {cx: 0.5, cy: layout.y ?? 0.5, rx: 0.62, ry: 0.22};
  return {cx: 0.5, cy: layout.y ?? 0.5, rx: 0.48, ry: 0.22};
};

const Scrim: React.FC<{phrase: Phrase; opacity: number}> = ({phrase, opacity}) => {
  const {cx, cy, rx, ry} = phraseArea(phrase.layout);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse ${rx * 100}% ${ry * 100}% at ${cx * 100}% ${cy * 100}%, rgba(0,0,0,${opacity}) 0%, rgba(0,0,0,${opacity * 0.7}) 45%, rgba(0,0,0,0) 100%)`,
      }}
    />
  );
};

/**
 * The caption layer. Rendered twice by Reel: `behind` (under subject mattes, for `phrase.behind`) and `front`.
 * `cuts` are shot start times, used for the flicker on locked phrases.
 */
export const Captions: React.FC<{
  words: Word[];
  phrases: Phrase[];
  preset?: FontPreset;
  endAt: number;
  layer?: 'behind' | 'front';
  cuts?: number[];
  ease?: {enter?: number; exit?: number; drift?: number; blur?: boolean; shadow?: boolean; reflow?: boolean};
}> = ({words, phrases, preset = 'helvetica', endAt, layer = 'front', cuts = [], ease}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const sorted = [...phrases].sort((a, b) => words[a.from].start - words[b.from].start);
  const idx = sorted.findIndex((p, i) => {
    const s = words[p.from].start;
    const next = sorted[i + 1];
    const e = p.until ?? (next ? words[next.from].start : endAt);
    return t >= s && t < e;
  });
  if (idx < 0) return null;
  const phrase = sorted[idx];
  const enter = ease?.enter ?? ENTER_FRAMES;
  const exit = ease?.exit ?? 0;
  const nextP = sorted[idx + 1];
  const endT = phrase.until ?? (nextP ? words[nextP.from].start : endAt);
  const pause = nextP ? words[nextP.from].start - words[phrase.to].end : Infinity;
  const out = exit > 0 && pause > 0.25 ? interpolate(t, [endT - exit / fps, endT], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  const eased = (node: React.ReactNode) => (
    <EaseCtx.Provider value={{enter, exit, blur: ease?.blur ?? true, shadow: ease?.shadow ?? true, reflow: ease?.reflow ?? true}}>
      <AbsoluteFill style={{opacity: out}}>{node}</AbsoluteFill>
    </EaseCtx.Provider>
  );
  if (Boolean(phrase.behind) !== (layer === 'behind')) return null;
  const sinceStart = frame - Math.round(words[phrase.from].start * fps);
  const dim = phrase.dim ? <AbsoluteFill style={{background: '#000', opacity: phrase.dim * interpolate(sinceStart, [0, 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} /> : null;
  if (phrase.stat) {
    return eased(
      <>
        {dim}
        <StatView stat={phrase.stat} start={words[phrase.from].start} />
      </>,
    );
  }
  const all: Placed[] = [];
  for (let i = phrase.from; i <= phrase.to; i++) all.push({index: i, word: words[i], style: styleFor(phrase, i)});
  const visible = all.filter((p) => t >= p.word.start - 0.001);
  // Text lives in the scene: slow drift with the shot (≈1 px/frame).
  const drift = (frame - Math.round(words[phrase.from].start * fps)) * (ease?.drift ?? 0.6);
  const text = <PhraseView phrase={phrase} visible={visible} all={all} preset={preset} drift={drift} />;
  const view = (
    <>
      {dim}
      {phrase.scrim ? <Scrim phrase={phrase} opacity={phrase.scrim * interpolate(sinceStart, [0, 4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} /> : null}
      {text}
    </>
  );
  if (!phrase.flicker) return eased(view);
  // A cut under a held phrase: 3 frames of red/cyan fringe + soft blur.
  const phraseStart = words[phrase.from].start;
  const hit = cuts.some((c) => c > phraseStart + 0.01 && frame >= Math.round(c * fps) && frame < Math.round(c * fps) + 3);
  return eased(hit ? (
    <AbsoluteFill style={{filter: 'blur(1.5px) drop-shadow(-5px 0 rgba(255,0,60,0.85)) drop-shadow(5px 0 rgba(0,220,255,0.85))'}}>{view}</AbsoluteFill>
  ) : (
    view
  ));
};
