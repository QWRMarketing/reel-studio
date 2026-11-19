import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Card, CountValue, Cursor} from '../types';

// UI recreation kit: the app/web screens the reference reels use as proof (IG profile & post, request lists,
// App Store rank, search results, Wikipedia, growth chart, code). Neutral styling, no third-party logos.
const SANS = 'Heros, "Helvetica Neue", Helvetica, Arial, sans-serif';
const SERIF = 'Georgia, "Times New Roman", serif';
const MONO = 'Consolas, "Courier New", monospace';
const MARKER = 'rgba(247,229,90,0.88)';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

const useCount = (v: CountValue, dur: number) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (typeof v === 'number') return v;
  const k = interpolate(f, [0, Math.min(dur * 0.7, fps * 2.5)], [0, 1], {...clamp, easing: easeOut});
  return v[0] + (v[1] - v[0]) * k;
};
const fmt = (n: number) => {
  const r = Math.round(n);
  if (Math.abs(r) < 10000) return r.toLocaleString('en-US');
  if (Math.abs(r) < 1e6) return `${(r / 1000).toFixed(r < 1e5 ? 1 : 0).replace(/\.0$/, '')}K`;
  return `${(r / 1e6).toFixed(1).replace(/\.0$/, '')}M`;
};

const Mark: React.FC<{text: string; mark?: string; at: number}> = ({text, mark, at}) => {
  const f = useCurrentFrame();
  if (!mark || !text.includes(mark)) return <>{text}</>;
  const [a, ...rest] = text.split(mark);
  const k = interpolate(f, [at, at + 6], [0, 100], clamp);
  return (
    <>
      {a}
      <span style={{backgroundImage: `linear-gradient(${MARKER}, ${MARKER})`, backgroundRepeat: 'no-repeat', backgroundSize: `${k}% 78%`, backgroundPosition: '0 60%'}}>
        {mark}
      </span>
      {rest.join(mark)}
    </>
  );
};

const Avatar: React.FC<{src?: string; size: number; ring?: boolean}> = ({src, size, ring}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      padding: ring ? 5 : 0,
      background: ring ? 'linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)' : 'transparent',
      flexShrink: 0,
    }}
  >
    {src ? (
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', borderRadius: size / 2, objectFit: 'cover', border: ring ? '4px solid #fff' : 'none'}} />
    ) : (
      <div style={{width: '100%', height: '100%', borderRadius: size / 2, background: '#c7ccd1'}} />
    )}
  </div>
);

const Verified = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" style={{marginLeft: 10}}>
    <path fill="#0095f6" d="M12 1l2.6 2.2 3.4-.4.9 3.3 3 1.7-1.2 3.2 1.2 3.2-3 1.7-.9 3.3-3.4-.4L12 23l-2.6-2.2-3.4.4-.9-3.3-3-1.7L3.3 13 2.1 9.8l3-1.7.9-3.3 3.4.4z" />
    <path fill="#fff" d="M10.4 15.6l-3.2-3.2 1.4-1.4 1.8 1.8 5-5 1.4 1.4z" />
  </svg>
);

const IgProfile: React.FC<{c: Extract<Card, {type: 'ig-profile'}>; dur: number}> = ({c, dur}) => {
  const followers = useCount(c.followers, dur);
  const following = useCount(c.following, dur);
  return (
    <div style={{width: 940, background: '#fff', borderRadius: 28, padding: '54px 56px', fontFamily: SANS, color: '#111'}}>
      <div style={{display: 'flex', alignItems: 'center', fontSize: 46, fontWeight: 700}}>
        {c.handle}
        {c.verified ? <Verified /> : null}
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 60, marginTop: 34}}>
        <Avatar src={c.avatar} size={180} ring />
        {[
          [fmt(c.posts), 'posts'],
          [fmt(followers), 'followers'],
          [fmt(following), 'following'],
        ].map(([v, l]) => (
          <div key={l} style={{textAlign: 'center'}}>
            <div style={{fontSize: 52, fontWeight: 700}}>{v}</div>
            <div style={{fontSize: 30, color: '#333', fontWeight: 400}}>{l}</div>
          </div>
        ))}
      </div>
      {c.name ? <div style={{fontSize: 34, fontWeight: 700, marginTop: 30}}>{c.name}</div> : null}
      {c.bio ? <div style={{fontSize: 30, fontWeight: 400, marginTop: 8, lineHeight: 1.3}}>{c.bio}</div> : null}
      <div style={{marginTop: 34, background: c.private ? '#efefef' : '#0095f6', color: c.private ? '#111' : '#fff', borderRadius: 16, textAlign: 'center', padding: '18px 0', fontSize: 32, fontWeight: 700}}>
        {c.private ? 'Requested' : 'Follow'}
      </div>
      {c.private ? (
        <div style={{marginTop: 40, borderTop: '1px solid #ddd', paddingTop: 40, textAlign: 'center', fontSize: 34, fontWeight: 700}}>
          This account is private
        </div>
      ) : null}
    </div>
  );
};

const IgPost: React.FC<{c: Extract<Card, {type: 'ig-post'}>; dur: number}> = ({c, dur}) => {
  const likes = useCount(c.likes, dur);
  return (
    <div style={{width: 760, background: '#fff', borderRadius: 24, overflow: 'hidden', fontFamily: SANS, color: '#111'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '22px 26px'}}>
        <Avatar src={c.avatar} size={64} ring />
        <div style={{fontSize: 30, fontWeight: 700}}>{c.handle}</div>
      </div>
      <Img src={staticFile(c.image)} style={{width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', display: 'block'}} />
      <div style={{padding: '22px 26px 28px'}}>
        <svg width="190" height="44" viewBox="0 0 190 44">
          <path d="M22 40s-18-11-18-24a10 10 0 0118-6 10 10 0 0118 6c0 13-18 24-18 24z" fill="#ff3040" />
          <path d="M78 6a17 17 0 11-8 32l-9 3 3-8a17 17 0 0114-27z" fill="none" stroke="#111" strokeWidth="3.5" />
          <path d="M120 6l38 0-24 34-2-18z M132 22l26-16" fill="none" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
        <div style={{fontSize: 30, fontWeight: 700, marginTop: 10}}>{fmt(likes)} likes</div>
        {c.caption ? (
          <div style={{fontSize: 28, marginTop: 8, lineHeight: 1.3, fontWeight: 400}}>
            <b>{c.handle}</b> {c.caption}
          </div>
        ) : null}
        {(c.comments ?? []).map((cm, i) => (
          <div key={i} style={{fontSize: 26, marginTop: 8, color: '#222', fontWeight: 400}}>
            <b>{cm.user}</b> {cm.text}
          </div>
        ))}
      </div>
    </div>
  );
};

const ROW_H = 104;
const List: React.FC<{c: Extract<Card, {type: 'list'}>; dur: number; dark: boolean}> = ({c, dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const theme = c.theme ?? 'light';
  const bg = theme === 'dark' ? '#121214' : '#fff';
  const ink = theme === 'dark' ? '#f2f2f2' : '#111';
  const sub = theme === 'dark' ? '#9a9a9f' : '#737373';
  const scroll = c.scroll ? interpolate(f, [0, dur], [c.scroll[0], c.scroll[1]], {...clamp, easing: easeOut}) * ROW_H : 0;
  const act = [...(c.active ?? [])].reverse().find((a) => f >= Math.round(a.at * fps));
  return (
    <div style={{width: 900, background: bg, borderRadius: 26, overflow: 'hidden', fontFamily: SANS, color: ink}}>
      {c.title ? (
        <div style={{fontSize: 38, fontWeight: 700, padding: '30px 34px', borderBottom: `1px solid ${theme === 'dark' ? '#2a2a2e' : '#e6e6e6'}`}}>{c.title}</div>
      ) : null}
      <div style={{height: ROW_H * 7.5, overflow: 'hidden', position: 'relative'}}>
        <div style={{transform: `translateY(${-scroll}px)`}}>
          {c.rows.map((r, i) => {
            const isActive = act?.row === i;
            return (
              <div
                key={i}
                style={{
                  height: ROW_H,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 22,
                  padding: '0 34px',
                  background: isActive ? (theme === 'dark' ? '#23324d' : '#e8f1ff') : 'transparent',
                  opacity: act && !isActive ? 0.42 : 1,
                }}
              >
                <Avatar src={r.avatar} size={68} />
                <div style={{flex: 1, minWidth: 0}}>
                  <div style={{fontSize: 32, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{r.title}</div>
                  {r.subtitle ? <div style={{fontSize: 26, color: sub, fontWeight: 400}}>{r.subtitle}</div> : null}
                </div>
                {r.right ? (
                  <div style={{fontSize: 26, fontWeight: 700, background: '#0095f6', color: '#fff', borderRadius: 12, padding: '12px 24px'}}>{r.right}</div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const AppStore: React.FC<{c: Extract<Card, {type: 'app-store'}>; dur: number}> = ({c, dur}) => {
  const counted = useCount(c.rank ?? 0, dur);
  const rank = c.rank !== undefined ? counted : undefined;
  return (
    <div style={{width: 1000, background: '#fff', borderRadius: 30, padding: '50px 54px', fontFamily: SANS, color: '#111', display: 'flex', gap: 44}}>
      {c.icon ? (
        <Img src={staticFile(c.icon)} style={{width: 230, height: 230, borderRadius: 52, objectFit: 'cover', boxShadow: '0 6px 18px rgba(0,0,0,0.15)'}} />
      ) : (
        <div style={{width: 230, height: 230, borderRadius: 52, background: 'linear-gradient(135deg,#ffcc00,#ff6a00)'}} />
      )}
      <div style={{flex: 1}}>
        <div style={{fontSize: 58, fontWeight: 700, letterSpacing: '-0.02em'}}>{c.app}</div>
        {c.developer ? <div style={{fontSize: 30, color: '#8a8a8e', fontWeight: 400, marginTop: 6}}>{c.developer}</div> : null}
        <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 34}}>
          <div style={{background: '#0a7aff', color: '#fff', fontWeight: 700, fontSize: 32, borderRadius: 40, padding: '14px 46px'}}>GET</div>
          {rank !== undefined ? (
            <div>
              <div style={{fontSize: 56, fontWeight: 700}}>#{Math.max(1, Math.round(rank))}</div>
              <div style={{fontSize: 24, color: '#8a8a8e', fontWeight: 400}}>{c.category ?? 'Top Free'}</div>
            </div>
          ) : null}
          {c.rating ? <div style={{fontSize: 30, color: '#8a8a8e', fontWeight: 700}}>{c.rating} ★</div> : null}
        </div>
      </div>
    </div>
  );
};

const Search: React.FC<{c: Extract<Card, {type: 'search'}>; mark: number; dur: number}> = ({c, mark, dur}) => {
  const f = useCurrentFrame();
  const typeEnd = Math.max(8, Math.round(dur * 0.35));
  const n = Math.round(interpolate(f, [0, typeEnd], [0, c.query.length], clamp));
  return (
    <div style={{width: 1240, background: '#fff', borderRadius: 18, padding: '40px 50px', fontFamily: 'Arial, sans-serif', color: '#202124'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
        <div style={{fontSize: 40, fontWeight: 700, color: '#4d5156'}}>{c.engine ?? 'Search'}</div>
        <div style={{flex: 1, border: '1px solid #dfe1e5', borderRadius: 40, padding: '18px 30px', fontSize: 32, boxShadow: '0 1px 6px rgba(32,33,36,0.18)'}}>
          {c.query.slice(0, n)}
          {f % 16 < 9 && n < c.query.length + 1 ? <span style={{borderLeft: '2px solid #202124', marginLeft: 2}} /> : null}
        </div>
      </div>
      <div style={{marginTop: 34, opacity: interpolate(f, [typeEnd, typeEnd + 5], [0, 1], clamp)}}>
        {c.results.map((r, i) => (
          <div key={i} style={{marginTop: i ? 30 : 0}}>
            <div style={{fontSize: 26, color: '#4d5156'}}>{r.url}</div>
            <div style={{fontSize: 50, color: '#1a0dab', marginTop: 4}}>{r.title}</div>
            <div style={{fontSize: 40, color: '#4d5156', marginTop: 8, lineHeight: 1.3}}>
              <Mark text={r.snippet} mark={c.highlight} at={Math.max(mark, typeEnd + 6)} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Wiki: React.FC<{c: Extract<Card, {type: 'wiki'}>; mark: number}> = ({c, mark}) => (
  <div style={{width: 1240, background: '#fff', padding: '46px 56px', color: '#202122', boxShadow: '0 30px 70px rgba(0,0,0,0.3)'}}>
    <div style={{fontFamily: SERIF, fontSize: 64, borderBottom: '1px solid #a2a9b1', paddingBottom: 10}}>{c.title}</div>
    <div style={{fontFamily: SERIF, fontSize: 34, lineHeight: 1.55, marginTop: 24}}>
      <Mark text={c.text} mark={c.highlight} at={mark} />
    </div>
  </div>
);

const Chart: React.FC<{c: Extract<Card, {type: 'chart'}>; dur: number}> = ({c, dur}) => {
  const f = useCurrentFrame();
  const dark = c.theme === 'dark';
  const W = 1240;
  const H = 600;
  const pad = 70;
  const min = Math.min(0, ...c.values);
  const max = Math.max(...c.values) * 1.1;
  const pts = c.values.map((v, i) => [pad + (i / Math.max(1, c.values.length - 1)) * (W - pad * 2), H - pad - ((v - min) / (max - min || 1)) * (H - pad * 2)]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
  const k = interpolate(f, [0, Math.min(dur * 0.7, 40)], [0, 1], {...clamp, easing: easeOut});
  const color = c.color ?? (dark ? '#52ff3a' : '#1f5fd1');
  const last = pts[pts.length - 1];
  const lastV = c.values[c.values.length - 1];
  return (
    <div style={{width: W, background: dark ? '#0d0f14' : '#fff', borderRadius: 26, padding: '34px 0 10px', fontFamily: SANS, color: dark ? '#fff' : '#111', boxShadow: '0 30px 70px rgba(0,0,0,0.35)'}}>
      {c.label ? <div style={{fontSize: 38, fontWeight: 700, padding: '0 56px'}}>{c.label}</div> : null}
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="chartfill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.35" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
          <clipPath id="chartclip">
            <rect x="0" y="0" width={pad + (W - pad * 2) * k} height={H} />
          </clipPath>
        </defs>
        <line x1={pad} x2={W - pad} y1={H - pad} y2={H - pad} stroke={dark ? '#333' : '#ddd'} strokeWidth="2" />
        <path d={`${d} L${last[0]},${H - pad} L${pts[0][0]},${H - pad} Z`} fill="url(#chartfill)" clipPath="url(#chartclip)" />
        <path d={d} fill="none" stroke={color} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
        {(c.labels ?? []).map((l, i) => (
          <text key={i} x={pts[i]?.[0] ?? 0} y={H - pad + 42} fill={dark ? '#9a9aa0' : '#777'} fontSize="26" textAnchor="middle" fontFamily={SANS}>
            {l}
          </text>
        ))}
        {k > 0.98 ? (
          <>
            <circle cx={last[0]} cy={last[1]} r="12" fill={color} />
            <text x={last[0] - 20} y={last[1] - 30} fill={dark ? '#fff' : '#111'} fontSize="54" fontWeight="700" textAnchor="end" fontFamily={SANS}>
              {lastV > 0 && c.unit === '%' ? '+' : ''}
              {lastV.toLocaleString('en-US')}
              {c.unit ?? ''}
            </text>
          </>
        ) : null}
      </svg>
    </div>
  );
};

const Code: React.FC<{c: Extract<Card, {type: 'code'}>; dur: number}> = ({c, dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const total = c.lines.join('\n').length;
  const typed = Math.round(interpolate(f, [0, Math.max(10, Math.min(dur * 0.6, total / 2.5))], [0, total], clamp));
  let left = typed;
  const strike = c.strikeAt === undefined ? 0 : interpolate(f, [Math.round(c.strikeAt * fps), Math.round(c.strikeAt * fps) + 6], [0, 1], clamp);
  return (
    <div style={{width: 1180, background: '#0f1117', borderRadius: 20, overflow: 'hidden', boxShadow: '0 30px 70px rgba(0,0,0,0.5)', position: 'relative'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '18px 24px', background: '#1a1d26'}}>
        {['#ff5f56', '#ffbd2e', '#27c93f'].map((col) => (
          <div key={col} style={{width: 18, height: 18, borderRadius: 9, background: col}} />
        ))}
        <div style={{marginLeft: 18, fontFamily: MONO, fontSize: 24, color: '#8b93a7'}}>{c.title ?? 'rules.js'}</div>
      </div>
      <div style={{padding: '30px 40px 40px', fontFamily: MONO, fontSize: 40, lineHeight: 1.55, color: '#e6e9ef', opacity: 1 - strike * 0.45}}>
        {c.lines.map((line, i) => {
          const show = line.slice(0, Math.max(0, left));
          left -= line.length + 1;
          const highlighted = show
            .replace(/\b(if|then|else|return|function|const|let|while)\b/g, '\u0001$1\u0002')
            .split(/(\u0001[^\u0002]*\u0002)/);
          return (
            <div key={i} style={{whiteSpace: 'pre', minHeight: '1.55em'}}>
              <span style={{color: '#5c6370', marginRight: 26}}>{String(i + 1).padStart(2, ' ')}</span>
              {highlighted.map((s, j) =>
                s.startsWith('\u0001') ? (
                  <span key={j} style={{color: '#c678dd'}}>
                    {s.slice(1, -1)}
                  </span>
                ) : (
                  <span key={j}>{s}</span>
                ),
              )}
              {left < 0 && left > -line.length - 2 && f % 14 < 8 ? <span style={{background: '#e6e9ef', marginLeft: 2}}>&nbsp;</span> : null}
            </div>
          );
        })}
      </div>
      {strike > 0 ? (
        <svg style={{position: 'absolute', inset: 0}} width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M4,88 L96,18" stroke="#ff3b3b" strokeWidth="1.6" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - strike} strokeLinecap="round" />
          <path d="M4,18 L96,88" stroke="#ff3b3b" strokeWidth="1.6" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, strike * 2 - 1)} strokeLinecap="round" />
        </svg>
      ) : null}
    </div>
  );
};

/** A chat prompt box that just sits there: the "it doesn't react" picture. Typed text builds over the first 40 %. */
const Chat: React.FC<{c: Extract<Card, {type: 'chat'}>; dur: number}> = ({c, dur}) => {
  const f = useCurrentFrame();
  const typed = c.typed ?? '';
  const n = typed ? Math.round(interpolate(f, [0, Math.max(6, dur * 0.4)], [0, typed.length], clamp)) : 0;
  const caret = f % 16 < 9;
  return (
    <div style={{width: 1300, display: 'flex', alignItems: 'center', gap: 24, background: '#fff', border: '1.5px solid #e3e3e3', borderRadius: 999, padding: '34px 34px 34px 60px', boxShadow: '0 10px 40px rgba(0,0,0,0.08)', fontFamily: SANS}}>
      <div style={{flex: 1, fontSize: 46, color: n ? '#1d1d1f' : '#9b9b9b', whiteSpace: 'nowrap', overflow: 'hidden'}}>
        {n ? typed.slice(0, n) : null}
        {caret ? <span style={{display: 'inline-block', width: 3, height: 50, background: '#1d1d1f', verticalAlign: 'middle', marginLeft: n ? 4 : 0, marginRight: n ? 0 : 6}} /> : null}
        {n ? null : (c.placeholder ?? 'Ask anything')}
      </div>
      <div style={{width: 76, height: 76, borderRadius: 38, background: n ? '#1d1d1f' : '#d8d8d8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 40, fontWeight: 700}}>↑</div>
    </div>
  );
};

export const UiCard: React.FC<{card: Card; mark: number; dur: number; dark: boolean}> = ({card, mark, dur, dark}) => {
  switch (card.type) {
    case 'ig-profile':
      return <IgProfile c={card} dur={dur} />;
    case 'ig-post':
      return <IgPost c={card} dur={dur} />;
    case 'list':
      return <List c={card} dur={dur} dark={dark} />;
    case 'app-store':
      return <AppStore c={card} dur={dur} />;
    case 'search':
      return <Search c={card} mark={mark} dur={dur} />;
    case 'wiki':
      return <Wiki c={card} mark={mark} />;
    case 'chart':
      return <Chart c={card} dur={dur} />;
    case 'code':
      return <Code c={card} dur={dur} />;
    case 'chat':
      return <Chat c={card} dur={dur} />;
    default:
      return null;
  }
};

/** Cursor that glides between keyframes (seconds after the shot starts, x/y in 0..1) and clicks with a ripple. */
export const CursorLayer: React.FC<{cursor: Cursor}> = ({cursor}) => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = f / fps;
  const path = [...cursor.path].sort((a, b) => a.at - b.at);
  let x = path[0].x;
  let y = path[0].y;
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    if (t >= a.at && t <= b.at) {
      const p = interpolate(t, [a.at, b.at], [0, 1], {...clamp, easing: (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2)});
      x = a.x + (b.x - a.x) * p;
      y = a.y + (b.y - a.y) * p;
    } else if (t > b.at) {
      x = b.x;
      y = b.y;
    }
  }
  const click = (cursor.clicks ?? []).map((c) => f - Math.round(c * fps)).find((d) => d >= 0 && d < 10);
  const press = click !== undefined && click < 3 ? 0.85 : 1;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {click !== undefined ? (
        <div
          style={{
            position: 'absolute',
            left: x * width - 40,
            top: y * height - 40,
            width: 80,
            height: 80,
            borderRadius: 40,
            border: '4px solid rgba(255,255,255,0.9)',
            transform: `scale(${0.3 + click * 0.12})`,
            opacity: 1 - click / 10,
          }}
        />
      ) : null}
      <svg
        width={cursor.size ?? 54}
        height={cursor.size ?? 54}
        viewBox="0 0 24 24"
        style={{position: 'absolute', left: x * width - (cursor.size ?? 54) * 0.11, top: y * height - (cursor.size ?? 54) * 0.07, transform: `scale(${press})`, filter: 'drop-shadow(0 3px 4px rgba(0,0,0,0.4))'}}
      >
        <path d="M4 2l15 11-7 1 4 8-3 1-4-8-5 5z" fill="#fff" stroke="#111" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </AbsoluteFill>
  );
};
