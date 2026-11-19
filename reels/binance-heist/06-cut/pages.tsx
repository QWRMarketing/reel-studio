import { AbsoluteFill, Easing, Img, interpolate, interpolateColors, useCurrentFrame, useDelayRender } from "remotion";
import { useLayoutEffect, useRef, useState } from "react";
import { geoGraticule10, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import { CL, EASE, FONT, INK, Page, PAPER, Pawn, RED, ramp, Stat } from "/edo/kit.tsx";

// edo paper pages: DfE29 diagram language (paper, ink, one red, pawns for people).

const GREY = "rgba(17,17,17,0.45)";

const Header = ({ text, dark = false }: { text: string; dark?: boolean }) => (
  <div style={{ position: "absolute", left: 72, top: 64, fontFamily: FONT, fontWeight: 600, fontSize: 24, letterSpacing: "0.14em",
    color: dark ? "rgba(255,255,255,0.55)" : GREY }}>{text}</div>
);

const draw = (len: number, p: number) => ({ strokeDasharray: len, strokeDashoffset: len * (1 - p) });
const dist = (a: number[], b: number[]) => Math.hypot(b[0] - a[0], b[1] - a[1]);

/* ---------- Pipeline: primary school -> middle school -> Mirim -> Bureau 121 ---------- */

const COLS = [200, 547, 893, 1240];
const LABELS = ["PRIMARY SCHOOL", "MIDDLE SCHOOL", "MIRIM COLLEGE", "BUREAU 121"];
const LINE_Y = 700;
type P = { x: number; y: number; sel: boolean };
const grid = (cx: number, perRow: number, n: number, gap: number, sel: number[]): P[] =>
  Array.from({ length: n }, (_, i) => {
    const r = Math.floor(i / perRow), c = i % perRow;
    return { x: cx + (c - (perRow - 1) / 2) * gap, y: 668 - r * 96, sel: sel.includes(i) };
  });
const PAWNS: P[][] = [
  grid(COLS[0], 4, 12, 64, [1, 4, 6, 11]),
  grid(COLS[1], 2, 4, 76, [0, 3]),
  grid(COLS[2], 2, 2, 76, [1]),
  grid(COLS[3], 1, 1, 0, [0]),
];
const SEL_AT = [15, 8, 12, 4];

export const Pipeline = ({ step }: { step: 1 | 2 | 3 | 4 }) => {
  const f = useCurrentFrame();
  const cur = step - 1;
  const lineEnd = interpolate(f, [0, 8], [cur === 0 ? COLS[0] - 150 : COLS[cur - 1], COLS[cur]], { ...CL, easing: EASE });
  return (
    <Page name={`Pipeline ${step}`}>
      <div style={{ position: "absolute", inset: 0, transformOrigin: `${COLS[cur]}px 600px`, scale: String(interpolate(f, [0, 50], [1, 1.035], CL)) }}>
        <Header text="HOW NORTH KOREA PICKS ITS HACKERS" />
        <svg width={1440} height={1080} style={{ position: "absolute", inset: 0 }}>
          <line x1={COLS[0] - 150} x2={COLS[3] + 150} y1={LINE_Y} y2={LINE_Y} stroke="rgba(17,17,17,0.12)" strokeWidth={3} />
          <line x1={COLS[0] - 150} x2={lineEnd} y1={LINE_Y} y2={LINE_Y} stroke={INK} strokeWidth={3} />
          {COLS.map((x, c) => (
            <circle key={c} cx={x} cy={LINE_Y} r={c === cur ? 9 : 6} fill={c === cur ? RED : c < cur ? INK : "#f3f3f1"}
              stroke={c > cur ? "rgba(17,17,17,0.25)" : "none"} strokeWidth={2} opacity={c === cur ? ramp(f, 4, 8) : 1} />
          ))}
          {COLS.slice(0, 3).map((x, c) => c < cur ? (
            <path key={c} d={`M${x + 164} 590 l18 18 l-18 18`} fill="none" stroke={INK} strokeWidth={3}
              opacity={c === cur - 1 ? ramp(f, 2, 6) : 0.35} />
          ) : null)}
          {PAWNS.map((col, c) => c > cur ? null : col.map((p, i) => {
            const old = c < cur;
            const appear = old ? 1 : ramp(f, 1 + i * (c === 0 ? 0.8 : 2), 5 + i * (c === 0 ? 0.8 : 2));
            const k = old ? 1 : ramp(f, SEL_AT[c], SEL_AT[c] + 4);
            const hot = c >= 2 ? RED : INK;
            const fill = p.sel ? interpolateColors(k, [0, 1], ["#ffffff", hot]) : "#ffffff";
            const fade = p.sel ? 1 : interpolate(k, [0, 1], [1, 0.22]);
            const size = c === 3 ? interpolate(old ? 1 : ramp(f, 4, 14), [0, 1], [1.15, 1.9]) : 1.15;
            return <Pawn key={`${c}-${i}`} x={p.x} y={p.y + (1 - appear) * 10} size={size} fill={fill}
              stroke={p.sel && k > 0.5 && c >= 2 ? RED : INK} opacity={appear * fade * (old ? 0.4 : 1)} />;
          }))}
        </svg>
        {LABELS.map((t, c) => (
          <div key={c} style={{ position: "absolute", left: COLS[c] - 160, width: 320, top: LINE_Y + 34, textAlign: "center", fontFamily: FONT,
            fontWeight: 600, fontSize: 28, letterSpacing: "0.08em", color: c === 3 && cur === 3 ? RED : INK,
            opacity: c === cur ? ramp(f, 2, 6) : c < cur ? 0.4 : 0.16 }}>{t}</div>
        ))}
      </div>
    </Page>
  );
};

/* ---------- CrowdStat: ~420 pawns, then 6,000 ---------- */

export const CrowdStat = () => {
  const f = useCurrentFrame();
  const cols = 30, rows = 14;
  return (
    <Page name="Crowd Stat" dark>
      <svg width={1440} height={1080} style={{ position: "absolute", inset: 0, scale: String(interpolate(f, [0, 60], [1.04, 1], CL)) }}>
        {Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => (
          <Pawn key={`${r}-${c}`} x={82 + c * 44} y={196 + r * 58} size={0.42} fill="#cfcfcc" stroke="none" opacity={ramp(f, r * 0.6, r * 0.6 + 3)} />
        )))}
      </svg>
      <Stat name="6,000" value={6000} unit="hackers" at={9} unitAt={31} dim={0.62} start={0.8} />
    </Page>
  );
};

/* ---------- LonePawn: "isn't one hacker" ---------- */

export const LonePawn = () => {
  const f = useCurrentFrame();
  const pop = ramp(f, 12, 18);
  const strike = ramp(f, 22, 27);
  return (
    <Page name="Lone Pawn">
      <svg width={1440} height={1080} style={{ position: "absolute", inset: 0 }}>
        <ellipse cx={720} cy={652} rx={70 * pop} ry={12 * pop} fill="rgba(0,0,0,0.12)" />
        <g opacity={pop} transform={`translate(720 650) scale(${interpolate(pop, [0, 1], [0.6, 1])}) translate(-720 -650)`}>
          <Pawn x={720} y={650} size={3.2} fill={INK} stroke={INK} />
        </g>
        <line x1={600} y1={700} x2={600 + 240 * strike} y2={700 - 330 * strike} stroke={RED} strokeWidth={12} strokeLinecap="round" opacity={strike > 0 ? 1 : 0} />
      </svg>
    </Page>
  );
};

/* ---------- SwarmDiagram: 4 agents + a boss on a network ---------- */

const AG = [[220, 330], [220, 470], [220, 610], [220, 750]];
const BOSS = [220, 190];
const N = [[760, 290], [990, 210], [1210, 320], [880, 500], [1110, 520], [760, 720], [1000, 770], [1240, 690]];
const E = [[0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4], [3, 4], [3, 5], [3, 6], [4, 6], [4, 7], [2, 7], [5, 6], [6, 7]];
const WEAK = 3;
const PATHS = [[3, 4, 7], [3, 6], [3, 5]];
const REROUTE = [3, 6, 7];

const Route = ({ nodes, p, color, width }: { nodes: number[]; p: number; color: string; width: number }) => {
  const pts = nodes.map((n) => N[n]);
  let len = 0;
  for (let i = 1; i < pts.length; i++) len += dist(pts[i - 1], pts[i]);
  return <polyline points={pts.map((q) => q.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round"
    strokeLinejoin="round" style={draw(len, p)} />;
};

const Badge = ({ x, y, n, color, o }: { x: number; y: number; n: number; color: string; o: number }) => (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${interpolate(o, [0, 1], [1.5, 1])})`}>
    <circle r={22} fill={color} />
    <text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill="#fff">{n}</text>
  </g>
);

export const SwarmDiagram = ({ step }: { step: 1 | 2 | 3 | 4 | 5 | 6 }) => {
  const f = useCurrentFrame();
  const s = step;
  const active = s <= 4 ? s - 1 : -1;
  const netP = (i: number) => (s === 1 ? ramp(f, 2 + i * 1.1, 8 + i * 1.1) : 1);
  const weakRed = s > 2 ? 1 : s === 2 ? ramp(f, 8, 11) : 0;
  const linkTo = (a: number[], b: number[], p: number, color: string, dash?: string) => (
    <line x1={a[0] + 34} y1={a[1]} x2={a[0] + 34 + (b[0] - a[0] - 34) * p} y2={a[1] + (b[1] - a[1]) * p} stroke={color} strokeWidth={3}
      strokeDasharray={dash} />
  );
  const mid = (a: number, b: number) => [(N[a][0] + N[b][0]) / 2, (N[a][1] + N[b][1]) / 2];
  return (
    <Page name={`Swarm ${s}`}>
      <div style={{ position: "absolute", inset: 0, transformOrigin: "760px 500px", scale: String(interpolate(f, [0, 40], [1, 1.03], CL)) }}>
        <Header text="ANATOMY OF AN AI SWARM" />
        <svg width={1440} height={1080} style={{ position: "absolute", inset: 0 }}>
          {E.map(([a, b], i) => (
            <line key={i} x1={N[a][0]} y1={N[a][1]} x2={N[b][0]} y2={N[b][1]} stroke="rgba(17,17,17,0.3)" strokeWidth={3}
              style={draw(dist(N[a], N[b]), netP(i))} />
          ))}
          {/* step 1: agent 1 maps */}
          {s === 1 ? linkTo(AG[0], N[0], ramp(f, 0, 6), INK, "8 8") : null}
          {/* step 2: agent 2 finds the weak spot */}
          {s === 2 ? linkTo(AG[1], N[WEAK], ramp(f, 0, 7), INK, "8 8") : null}
          {s === 2 ? [8, 15].map((t) => (
            <circle key={t} cx={N[WEAK][0]} cy={N[WEAK][1]} r={interpolate(f, [t, t + 12], [22, 80], CL)} fill="none" stroke={RED} strokeWidth={3}
              opacity={interpolate(f, [t, t + 12], [0.8, 0], CL)} />
          )) : null}
          {/* step 3: agent 3 breaks in */}
          {s === 3 ? linkTo(AG[2], N[WEAK], ramp(f, 0, 10), RED) : null}
          {/* paths ranked by the boss */}
          {s >= 5 ? PATHS.map((path, i) => (
            <Route key={i} nodes={path} width={i === 0 ? 7 : 5} color={s === 6 && i === 0 ? "rgba(17,17,17,0.25)" : INK}
              p={s === 5 ? ramp(f, 8 + i * 8, 14 + i * 8) : 1} />
          )) : null}
          {s === 6 ? <Route nodes={REROUTE} width={7} color={RED} p={ramp(f, 11, 22)} /> : null}
          {N.map((q, i) => {
            const o = s === 1 ? ramp(f, 2 + i, 6 + i) : 1;
            const isWeak = i === WEAK;
            return (
              <g key={i} opacity={o}>
                <circle cx={q[0]} cy={q[1]} r={28} fill={isWeak ? interpolateColors(weakRed, [0, 1], ["#ffffff", RED]) : "#ffffff"} stroke={isWeak && weakRed > 0.5 ? RED : INK} strokeWidth={3} />
                <rect x={q[0] - 10} y={q[1] - 10} width={20} height={20} fill={INK} opacity={isWeak && s >= 3 ? (s === 3 ? ramp(f, 10, 12) : 1) : 0} />
              </g>
            );
          })}
          {/* step 3: the agent travels into the node */}
          {s === 3 ? (() => {
            const p = ramp(f, 2, 12);
            const x = AG[2][0] + (N[WEAK][0] - AG[2][0]) * p, y = AG[2][1] + (N[WEAK][1] - AG[2][1]) * p;
            return <rect x={x - 12} y={y - 12} width={24} height={24} rx={4} fill={RED} opacity={p < 1 ? 1 : 0} />;
          })() : null}
          {s === 3 ? <circle cx={N[WEAK][0]} cy={N[WEAK][1]} r={interpolate(f, [12, 22], [22, 90], CL)} fill="none" stroke={RED} strokeWidth={4}
            opacity={interpolate(f, [12, 22], [0.9, 0], CL)} /> : null}
          {/* step 4: data drags out */}
          {s === 4 ? [0, 1, 2, 3, 4, 5].map((k) => {
            const p = interpolate(f, [2 + k * 3, 14 + k * 3], [0, 1], CL);
            const x = N[WEAK][0] + (AG[3][0] + 34 - N[WEAK][0]) * p, y = N[WEAK][1] + (AG[3][1] - N[WEAK][1]) * p;
            return <rect key={k} x={x - 7} y={y - 7} width={14} height={14} fill={RED} opacity={p > 0 && p < 1 ? 1 : 0} />;
          }) : null}
          {s === 4 ? linkTo(AG[3], N[WEAK], ramp(f, 0, 6), INK, "8 8") : null}
          {/* step 5/6: boss to the team */}
          {s >= 5 ? AG.map((a, i) => (
            <line key={i} x1={BOSS[0]} y1={BOSS[1] + 36} x2={a[0]} y2={BOSS[1] + 36 + (a[1] - 28 - BOSS[1] - 36) * ramp(f, i * 1.5, 6 + i * 1.5)} stroke={RED}
              strokeWidth={2.5} strokeDasharray="6 6" opacity={s === 6 ? interpolate(f, [10, 13, 22], [0.35, 1, 0.6], CL) : 0.8} />
          )) : null}
          {s >= 5 ? PATHS.map((path, i) => {
            const m = mid(path[0], path[1]);
            return <Badge key={i} x={m[0]} y={m[1]} n={i + 1} color={i === 0 ? RED : INK} o={s === 5 ? ramp(f, 12 + i * 8, 16 + i * 8) : s === 6 && i === 0 ? 0.3 : 1} />;
          }) : null}
          {s === 6 ? (() => {
            const m = mid(4, 7);
            const k = ramp(f, 4, 8);
            return <g stroke={RED} strokeWidth={9} strokeLinecap="round">
              <line x1={m[0] - 24} y1={m[1] - 24} x2={m[0] - 24 + 48 * k} y2={m[1] - 24 + 48 * k} />
              <line x1={m[0] + 24} y1={m[1] - 24} x2={m[0] + 24 - 48 * ramp(f, 6, 10)} y2={m[1] - 24 + 48 * ramp(f, 6, 10)} />
            </g>;
          })() : null}
          {/* agents */}
          {AG.map((a, i) => {
            const on = i === active;
            const o = s >= 5 ? 0.85 : on ? 1 : 0.3;
            return (
              <g key={i} opacity={o} transform={`translate(${a[0]} ${a[1]}) scale(${on ? interpolate(f, [0, 5], [1.25, 1], CL) : 1})`}>
                {on ? <rect x={-36} y={-36} width={72} height={72} rx={12} fill="none" stroke={RED} strokeWidth={3} /> : null}
                <rect x={-28} y={-28} width={56} height={56} rx={9} fill={INK} />
                <text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={22} fill="#fff">{`A${i + 1}`}</text>
              </g>
            );
          })}
          <g opacity={s >= 5 ? 1 : 0.3} transform={`translate(${BOSS[0]} ${BOSS[1]}) scale(${s === 5 ? interpolate(f, [0, 5], [1.25, 1], CL) : 1})`}>
            <rect x={-36} y={-36} width={72} height={72} rx={12} fill={RED} />
            <text y={7} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={18} letterSpacing="0.06em" fill="#fff">BOSS</text>
          </g>
        </svg>
        <div style={{ position: "absolute", right: 72, top: 60, display: "flex", gap: 26, fontFamily: FONT, fontWeight: 600, fontSize: 20, letterSpacing: "0.1em", color: GREY }}>
          <span><span style={{ display: "inline-block", width: 16, height: 16, borderRadius: 4, background: INK, marginRight: 8, translate: "0 2px" }} />AI AGENT</span>
          <span><span style={{ display: "inline-block", width: 16, height: 16, borderRadius: "50%", border: `3px solid ${INK}`, marginRight: 8, translate: "0 3px", boxSizing: "border-box" }} />SYSTEM</span>
        </div>
      </div>
    </Page>
  );
};

/* ---------- Globe: rotate to Taiwan ---------- */

let WORLD: any = null;
const useWorld = () => {
  const { delayRender, continueRender } = useDelayRender();
  const [world, setWorld] = useState<any>(WORLD);
  const handle = useRef<number | null>(null);
  useLayoutEffect(() => {
    if (WORLD) return;
    const h = delayRender("Loading world map");
    handle.current = h;
    const ctrl = new AbortController();
    const release = () => { if (handle.current !== null) { continueRender(handle.current); handle.current = null; } };
    fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json", { signal: ctrl.signal })
      .then((r) => r.json())
      .then((topo) => { WORLD = feature(topo, topo.objects.countries); setWorld(WORLD); })
      .catch(() => { if (!ctrl.signal.aborted) release(); });
    return () => { ctrl.abort(); release(); };
  }, [delayRender, continueRender]);
  useLayoutEffect(() => {
    if (world && handle.current !== null) { continueRender(handle.current); handle.current = null; }
  }, [world, continueRender]);
  return world;
};

type LonLat = [number, number];

/** Dark globe that turns from `from` to `target`, lights one country red and pins it. Timings are local frames. */
export const Globe = ({ name = "Globe", target = [121, 23.7], from = [88, 8], countryId = "158", label = "TAIWAN", stamp = "",
  turn = 22, pinAt = 18, stampAt = 4 }: {
  name?: string; target?: LonLat; from?: LonLat; countryId?: string; label?: string; stamp?: string; turn?: number; pinAt?: number; stampAt?: number;
}) => {
  const f = useCurrentFrame();
  const world = useWorld();
  const lon = interpolate(f, [0, turn], [-from[0], -target[0]], { ...CL, easing: EASE });
  const lat = interpolate(f, [0, turn], [-from[1], -target[1]], { ...CL, easing: EASE });
  const proj = geoOrthographic().scale(interpolate(f, [0, turn * 2], [410, 450], CL)).translate([720, 520]).rotate([lon, lat, 0]).clipAngle(90);
  const path = geoPath(proj);
  const pin = proj(target) ?? [720, 520];
  const country = world ? world.features.find((c: any) => String(c.id) === countryId) : null;
  const pinO = ramp(f, pinAt, pinAt + 4);
  return (
    <Page name={name} dark>
      <svg width={1440} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path d={path({ type: "Sphere" } as any) ?? ""} fill="#151517" stroke="rgba(255,255,255,0.22)" strokeWidth={2} />
        <path d={path(geoGraticule10()) ?? ""} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={1.2} />
        {world ? <path d={path(world) ?? ""} fill="#3b3b3e" stroke="rgba(255,255,255,0.28)" strokeWidth={1} /> : null}
        {country ? <path d={path(country) ?? ""} fill={RED} opacity={pinO} /> : null}
        <g opacity={pinO}>
          <circle cx={pin[0]} cy={pin[1]} r={interpolate(f, [pinAt + 2, pinAt + 16], [10, 60], CL)} fill="none" stroke={RED} strokeWidth={3}
            opacity={interpolate(f, [pinAt + 2, pinAt + 16], [0.9, 0], CL)} />
          <circle cx={pin[0]} cy={pin[1]} r={9} fill={RED} stroke="#fff" strokeWidth={2.5} />
          <line x1={pin[0]} y1={pin[1]} x2={pin[0] + 150 * ramp(f, pinAt + 2, pinAt + 8)} y2={pin[1] - 120 * ramp(f, pinAt + 2, pinAt + 8)} stroke="#fff" strokeWidth={2.5} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: pin[0] + 162, top: pin[1] - 150, fontFamily: FONT, fontWeight: 600, fontSize: 44, letterSpacing: "0.08em",
        color: "#fff", whiteSpace: "nowrap", opacity: ramp(f, pinAt + 6, pinAt + 9) }}>{label}</div>
      {stamp ? <div style={{ position: "absolute", left: 80, top: 120, padding: "10px 22px", border: `4px solid ${RED}`, color: RED, fontFamily: FONT, fontWeight: 800,
        fontSize: 46, letterSpacing: "0.1em", rotate: "-5deg", opacity: ramp(f, stampAt, stampAt + 2), scale: String(ramp(f, stampAt, stampAt + 4, 1.5, 1)) }}>{stamp}</div> : null}
    </Page>
  );
};

/* ---------- Chapter card: DfE29 paper card with a three-stop chapter line ---------- */

const CHAPTERS = ["THE PIPELINE", "THE MACHINE", "THE RECRUITS"];

export const ChapterCard = ({ num, title }: { num: 1 | 2 | 3; title: string }) => {
  const f = useCurrentFrame();
  const x0 = 360, x1 = 1080, ys = 760;
  const xs = CHAPTERS.map((_, i) => x0 + ((x1 - x0) * i) / 2);
  const reach = interpolate(f, [2, 12], [xs[Math.max(0, num - 2)], xs[num - 1]], { ...CL, easing: EASE });
  return (
    <Page name={`Chapter ${num}`}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 28,
        letterSpacing: "0.3em", color: GREY, opacity: ramp(f, 0, 3) }}>CHAPTER {num}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", fontFamily: FONT, fontWeight: 500, fontSize: 150,
        letterSpacing: "-0.035em", lineHeight: 1, color: INK, opacity: ramp(f, 1, 4), scale: String(ramp(f, 1, 9, 1.05, 1)) }}>{title}</div>
      <svg width={1440} height={1080} style={{ position: "absolute", inset: 0 }}>
        <line x1={x0} y1={ys} x2={x1} y2={ys} stroke="rgba(17,17,17,0.18)" strokeWidth={3} />
        <line x1={x0} y1={ys} x2={reach} y2={ys} stroke={INK} strokeWidth={3} />
        {xs.map((x, i) => {
          const active = i === num - 1;
          const done = i < num - 1;
          return (
            <g key={i}>
              <circle cx={x} cy={ys} r={active ? 15 * ramp(f, 10, 14, 0.5, 1) : 11} fill={active ? RED : done ? INK : PAPER}
                stroke={active ? RED : INK} strokeWidth={3} opacity={active ? ramp(f, 10, 12) : 1} />
              <text x={x} y={ys + 62} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={20} letterSpacing="0.14em"
                fill={active ? RED : GREY}>{CHAPTERS[i]}</text>
            </g>
          );
        })}
      </svg>
    </Page>
  );
};


/* ---------- PromptBox: a free agent called Cairn ---------- */

export const PromptBox = () => {
  const f = useCurrentFrame();
  const text = "Find a way into these company websites.";
  const n = Math.round(interpolate(f, [3, 27], [0, text.length], CL));
  const cursorOn = Math.floor(f / 8) % 2 === 0 || n < text.length;
  const targets = Math.round(interpolate(f, [34, 50], [0, 100], { ...CL, easing: EASE }));
  const ring = ramp(f, 33, 37);
  return (
    <Page name="Prompt Box">
      <Header text="FREE, OPEN-SOURCE AI AGENT" />
      <div style={{ position: "absolute", left: 220, top: 330, width: 1000, height: 250, background: "#ffffff", borderRadius: 24, boxSizing: "border-box",
        border: "2px solid rgba(17,17,17,0.12)", boxShadow: "0 30px 60px rgba(0,0,0,0.10)", padding: "30px 40px", fontFamily: FONT,
        scale: String(interpolate(f, [0, 52], [1, 1.04], CL)) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 16, height: 16, borderRadius: "50%", background: RED }} />
          <div style={{ position: "relative", fontWeight: 700, fontSize: 30, color: INK, padding: "2px 10px", margin: "0 -10px" }}>
            Cairn
            <div style={{ position: "absolute", inset: -6, border: `3px solid ${RED}`, borderRadius: 10, opacity: ring, scale: String(interpolate(ring, [0, 1], [1.3, 1])) }} />
          </div>
          <div style={{ fontWeight: 500, fontSize: 22, color: GREY, marginLeft: 12 }}>agent · free</div>
        </div>
        <div style={{ marginTop: 34, fontWeight: 400, fontSize: 40, color: INK, letterSpacing: "-0.01em" }}>
          {text.slice(0, n)}<span style={{ display: "inline-block", width: 3, height: 44, background: INK, marginLeft: 4, translate: "0 8px", opacity: cursorOn ? 1 : 0 }} />
        </div>
        <div style={{ position: "absolute", right: 30, bottom: 26, width: 54, height: 54, borderRadius: "50%", background: f >= 29 ? RED : "rgba(17,17,17,0.15)",
          display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 30, fontWeight: 700, scale: String(f >= 29 ? interpolate(f, [29, 33], [0.85, 1], CL) : 1) }}>↑</div>
      </div>
      <div style={{ position: "absolute", left: 220, top: 620, fontFamily: FONT, fontWeight: 600, fontSize: 26, letterSpacing: "0.12em", color: GREY, opacity: ramp(f, 34, 37) }}>
        TARGETS QUEUED <span style={{ color: INK, fontVariantNumeric: "tabular-nums", marginLeft: 10 }}>{targets}</span>
      </div>
    </Page>
  );
};

/* ---------- JobsChart: developers 22-25, ~20% below the late-2022 peak ---------- */

const X0 = 170, X1 = 1270, Y0 = 290, Y1 = 760;
const T0 = 2021, T1 = 2025.6, V0 = 72, V1 = 104;
const px = (t: number) => X0 + ((t - T0) / (T1 - T0)) * (X1 - X0);
const py = (v: number) => Y1 - ((v - V0) / (V1 - V0)) * (Y1 - Y0);
const SERIES = [[2021, 86], [2021.5, 90], [2022, 94.5], [2022.5, 98.5], [2022.83, 100], [2023.2, 97], [2023.6, 92.5], [2024, 88], [2024.5, 84.5], [2025, 81.5], [2025.55, 80]];

export const JobsChart = () => {
  const f = useCurrentFrame();
  const pts = SERIES.map(([t, v]) => [px(t), py(v)]);
  let len = 0;
  for (let i = 1; i < pts.length; i++) len += dist(pts[i - 1], pts[i]);
  const end = pts[pts.length - 1];
  const peak = pts[4];
  const drop = ramp(f, 27, 33);
  return (
    <Page name="Jobs Chart">
      <div style={{ position: "absolute", left: 72, top: 70, fontFamily: FONT }}>
        <div style={{ fontWeight: 600, fontSize: 38, color: INK, letterSpacing: "-0.01em" }}>US software developers aged 22–25</div>
        <div style={{ fontWeight: 500, fontSize: 22, color: GREY, marginTop: 8 }}>Employment, indexed to the late-2022 peak · Stanford Digital Economy Lab, 2025</div>
      </div>
      <svg width={1440} height={1080} style={{ position: "absolute", inset: 0 }}>
        {[80, 90, 100].map((v) => (
          <g key={v}>
            <line x1={X0} x2={X1} y1={py(v)} y2={py(v)} stroke="rgba(17,17,17,0.10)" strokeWidth={2} />
            <text x={X0 - 18} y={py(v) + 8} textAnchor="end" fontFamily={FONT} fontSize={22} fill={GREY}>{v}</text>
          </g>
        ))}
        {[2021, 2022, 2023, 2024, 2025].map((t) => (
          <text key={t} x={px(t)} y={Y1 + 46} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={500} fill={GREY}>{t}</text>
        ))}
        <line x1={X0} x2={X1} y1={Y1} y2={Y1} stroke={INK} strokeWidth={2.5} />
        <g opacity={ramp(f, 8, 12)}>
          <line x1={px(2022.92)} x2={px(2022.92)} y1={Y0 - 10} y2={Y1} stroke={INK} strokeWidth={2.5} strokeDasharray="8 8" />
          <text x={px(2022.92) + 14} y={Y0 + 10} fontFamily={FONT} fontWeight={600} fontSize={26} fill={INK}>ChatGPT</text>
        </g>
        <polyline points={pts.map((q) => q.join(",")).join(" ")} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"
          style={draw(len, ramp(f, 0, 24))} />
        <circle cx={peak[0]} cy={peak[1]} r={9} fill={INK} opacity={ramp(f, 10, 13)} />
        <g opacity={drop > 0 ? 1 : 0}>
          <line x1={peak[0]} x2={peak[0] + (end[0] + 40 - peak[0]) * drop} y1={peak[1]} y2={peak[1]} stroke={RED} strokeWidth={3} strokeDasharray="8 8" />
          <line x1={end[0] + 40} x2={end[0] + 40} y1={peak[1]} y2={peak[1] + (end[1] - peak[1]) * drop} stroke={RED} strokeWidth={5} />
          <path d={`M${end[0] + 28} ${end[1] - 14} L${end[0] + 40} ${end[1]} L${end[0] + 52} ${end[1] - 14}`} fill="none" stroke={RED} strokeWidth={5} opacity={drop >= 1 ? 1 : 0} />
          <circle cx={end[0]} cy={end[1]} r={10} fill={RED} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: end[0] - 420, top: py(92) - 70, width: 380, textAlign: "right", fontFamily: FONT, fontWeight: 400, fontSize: 140,
        letterSpacing: "-0.04em", color: RED, opacity: ramp(f, 27, 30), scale: String(ramp(f, 27, 33, 1.12, 1)) }}>−20%</div>
    </Page>
  );
};

/* ---------- RegimeBar: the regime keeps 90% ---------- */

export const RegimeBar = () => {
  const f = useCurrentFrame();
  const fill = ramp(f, 14, 26);
  const pct = Math.round(interpolate(f, [18, 26], [70, 90], { ...CL, easing: EASE }));
  return (
    <Page name="Regime Bar">
      <Header text="WHERE A FAKE WORKER'S PAY GOES" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: FONT, fontWeight: 400, fontSize: 200,
        letterSpacing: "-0.04em", color: RED, lineHeight: 1, fontVariantNumeric: "tabular-nums", opacity: ramp(f, 18, 21) }}>{pct}%</div>
      <div style={{ position: "absolute", left: 220, top: 420, fontFamily: FONT, fontWeight: 600, fontSize: 34, color: INK, letterSpacing: "0.04em" }}>$300,000 A YEAR</div>
      <div style={{ position: "absolute", left: 220, top: 480, width: 1000, height: 120, border: `3px solid ${INK}`, borderRadius: 8, boxSizing: "border-box", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${fill * 90}%`, background: RED }} />
        <div style={{ position: "absolute", left: 30, top: 0, bottom: 0, display: "flex", alignItems: "center", fontFamily: FONT, fontWeight: 700, fontSize: 32,
          letterSpacing: "0.1em", color: "#fff", opacity: ramp(f, 22, 25) }}>THE REGIME</div>
        <div style={{ position: "absolute", left: "90%", top: 0, bottom: 0, width: 3, background: INK, opacity: ramp(f, 24, 26) }} />
      </div>
      <div style={{ position: "absolute", left: 220 + 900, width: 100, top: 620, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 22,
        letterSpacing: "0.1em", color: GREY, opacity: ramp(f, 26, 29) }}>WORKER</div>
    </Page>
  );
};

/* ---------- ChairsGrid: 4.8 million empty chairs ---------- */

const Chair = ({ x, y, s, o }: { x: number; y: number; s: number; o: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill="none" stroke={INK} strokeWidth={2.4 / s} strokeLinejoin="round">
    <rect x={8} y={2} width={24} height={18} rx={2} />
    <rect x={6} y={22} width={28} height={6} rx={1.5} />
    <line x1={9} y1={28} x2={9} y2={40} />
    <line x1={31} y1={28} x2={31} y2={40} />
  </g>
);

export const ChairsGrid = () => {
  const f = useCurrentFrame();
  const cols = 16, rows = 6;
  const dimTo = interpolate(f, [19, 24], [1, 0.2], CL);
  return (
    <Page name="Empty Chairs">
      <svg width={1440} height={1080} style={{ position: "absolute", inset: 0, transformOrigin: "720px 480px", scale: String(interpolate(f, [0, 92], [1, 1.05], CL)) }}>
        {Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => (
          <Chair key={`${r}-${c}`} x={720 - (cols / 2) * 82 + c * 82 + 3} y={176 + r * 104} s={1.9} o={ramp(f, r * 2 + (c % 4) * 0.4, r * 2 + 3 + (c % 4) * 0.4) * dimTo} />
        )))}
      </svg>
      <Stat name="4.8 million" value={4.8} decimals={1} unit="million" at={21} unitAt={51} start={0.6} color={INK} dim={0} size={230} top="46%" />
    </Page>
  );
};

/* ---------- Hook: North Korea at night, the OFFLINE stamp, slugs, the Bybit heist ---------- */

const NK_BLUE = "#024FA2";
const NK_RED = "#ED1C27";
const SHADOW = "0 2px 16px rgba(0,0,0,0.85)";
const star = (cx: number, cy: number, R: number, r = R * 0.382) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r : R;
    return `${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
const typed = (s: string, f: number, at: number, cps = 3) => Math.max(0, Math.min(s.length, Math.floor((f - at) * cps)));

/** North Korean flag (1:2); round crops it to the star disc for a badge. */
export const NKFlag = ({ w = 90, round = false }: { w?: number; round?: boolean }) => (
  <svg width={w} height={round ? w : w / 2} viewBox={round ? "5 0 30 30" : "0 0 60 30"}
    style={{ display: "block", borderRadius: round ? "50%" : 3, boxShadow: "0 2px 12px rgba(0,0,0,0.45)" }}>
    <rect width={60} height={30} fill={NK_BLUE} />
    <rect y={6} width={60} height={18} fill="#fff" />
    <rect y={7} width={60} height={16} fill={NK_RED} />
    <circle cx={20} cy={15} r={7.6} fill="#fff" />
    <polygon points={star(20, 15.5, 7.1)} fill={NK_RED} />
  </svg>
);

const MapLabel = ({ x, y, text, at, big = false, flag = false, out = 1e9 }: {
  x: number; y: number; text: string; at: number; big?: boolean; flag?: boolean; out?: number;
}) => {
  const f = useCurrentFrame();
  if (f < at || f >= out) return null;
  const n = typed(text, f, at + (flag ? 1 : 0), big ? 3 : 4);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 20, whiteSpace: "nowrap" }}>
      {flag ? <div style={{ scale: String(ramp(f, at, at + 4, 1.6, 1)), opacity: ramp(f, at, at + 2) }}><NKFlag w={104} /></div> : null}
      <div style={{ position: "relative", fontFamily: FONT, fontWeight: big ? 800 : 600, fontSize: big ? 66 : 32, letterSpacing: big ? "0.05em" : "0.18em",
        color: big ? "#fff" : "rgba(255,255,255,0.75)", textShadow: SHADOW, lineHeight: 1 }}>
        {text.slice(0, n)}<span style={{ opacity: 0 }}>{text.slice(n)}</span>
        {big ? <div style={{ position: "absolute", left: 0, bottom: -16, height: 7, width: `${ramp(f, at + 3, at + 10) * 100}%`, background: RED }} /> : null}
      </div>
    </div>
  );
};

// The DMZ as it shows in the top-down ISS photo (1920 x 2400 image px): the lit border fence, west -> east.
const DMZ_TOP = [[645, 1248], [720, 1232], [770, 1200], [805, 1172], [850, 1158], [900, 1153], [950, 1160], [990, 1185], [1010, 1205],
  [1050, 1218], [1100, 1240], [1130, 1262], [1160, 1278], [1200, 1297], [1240, 1303], [1300, 1302], [1340, 1295], [1380, 1285],
  [1400, 1260], [1405, 1225], [1425, 1203], [1435, 1212]];

/**
 * NASA night photo with North Korea called out. view "top": the top-down ISS shot; the DMZ draws in red and the north glows.
 * view "iss": the oblique ISS shot (China lit, the North dark, the South lit); step-zooms into the dark at local frame stepAt.
 */
export const NightMap = ({ name = "Night Map", src, view, stepAt = 12 }: { name?: string; src: string; view: "top" | "iss"; stepAt?: number }) => {
  const f = useCurrentFrame();
  const top = view === "top";
  const W = 1920;
  const H = top ? 2400 : 1278;
  const s0 = top ? 1440 / W : 1080 / H;
  const stepped = !top && f >= stepAt;
  const z = top ? interpolate(f, [0, 24], [1, 1.07], CL)
    : stepped ? interpolate(f, [stepAt, stepAt + 14], [1.32, 1.38], CL) : interpolate(f, [0, stepAt], [1, 1.04], CL);
  const fc = top ? [960, 1200] : stepped ? [1120, 600] : [960, 639];
  const s = s0 * z;
  const P = (x: number, y: number): [number, number] => [(x - fc[0]) * s + 720, (y - fc[1]) * s + 540];
  const dmz = DMZ_TOP.map(([x, y]) => P(x, y));
  const dmzLen = dmz.slice(1).reduce((a, p, i) => a + dist(dmz[i], p), 0);
  const north = [P(0, 0), P(W, 0), P(W, 1212), ...[...dmz].reverse(), P(0, 1248)];
  const glow = top ? P(820, 820) : P(1110, 565);
  const nk = top ? P(800, 860) : P(1130, 540);
  return (
    <AbsoluteFill name={name} style={{ background: "#000", overflow: "hidden" }}>
      <Img src={src} style={{ position: "absolute", left: 720 - fc[0] * s, top: 540 - fc[1] * s, width: W * s, height: H * s,
        filter: "brightness(0.84) contrast(1.08) saturate(0.7)" }} />
      <svg width={1440} height={1080} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id={`nk-glow-${view}`}>
            <stop offset="0" stopColor={RED} stopOpacity={0.5} />
            <stop offset="0.6" stopColor={RED} stopOpacity={0.26} />
            <stop offset="1" stopColor={RED} stopOpacity={0} />
          </radialGradient>
          {top ? <clipPath id="nk-north"><polygon points={north.map((p) => p.join(",")).join(" ")} /></clipPath> : null}
          <filter id="nk-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={14} /></filter>
        </defs>
        {top ? (
          <g opacity={ramp(f, 1, 9)}>
            <g filter="url(#nk-soft)"><ellipse cx={glow[0]} cy={glow[1]} rx={760 * s} ry={700 * s} fill="url(#nk-glow-top)" clipPath="url(#nk-north)" /></g>
            <polyline points={dmz.map((p) => p.join(",")).join(" ")} fill="none" stroke={RED} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round"
              style={draw(dmzLen, ramp(f, 0, 12))} />
          </g>
        ) : (
          <ellipse cx={glow[0]} cy={glow[1]} rx={340 * s} ry={140 * s} fill="url(#nk-glow-iss)" />
        )}
      </svg>
      {top ? <>
        <MapLabel x={nk[0]} y={nk[1]} text="NORTH KOREA" at={3} big flag />
        <MapLabel x={P(950, 1490)[0]} y={P(950, 1490)[1]} text="SOUTH KOREA" at={10} />
      </> : <>
        <MapLabel x={nk[0]} y={nk[1]} text="NORTH KOREA" at={-10} big flag />
        <MapLabel x={P(430, 300)[0]} y={P(430, 300)[1]} text="CHINA" at={2} out={stepAt} />
        <MapLabel x={P(1530, 930)[0]} y={P(1530, 930)[1]} text="SOUTH KOREA" at={4} out={stepAt} />
      </>}
    </AbsoluteFill>
  );
};

/** Rubber stamp that slams onto the footage at local frame `at`: crossed-out wifi + OFFLINE. */
export const OfflineStamp = ({ at = 0, text = "OFFLINE" }: { at?: number; text?: string }) => {
  const f = useCurrentFrame();
  const k = f - at - 4;
  const shake = k >= 0 && k < 4 ? [-7, 5, -3, 1][k] : 0;
  const arc = (r: number) => `M ${55 - 0.707 * r} ${84 - 0.707 * r} A ${r} ${r} 0 0 1 ${55 + 0.707 * r} ${84 - 0.707 * r}`;
  return (
    <AbsoluteFill name={`${text} stamp`}>
      <AbsoluteFill style={{ background: "#000", opacity: ramp(f, at - 2, at + 2, 0, 0.3) }} />
      <div style={{ position: "absolute", left: "50%", top: "46%", translate: `calc(-50% + ${shake}px) -50%`, rotate: "-7deg",
        scale: String(ramp(f, at, at + 4, 1.8, 1)), opacity: ramp(f, at, at + 2), display: "flex", alignItems: "center", gap: 28,
        padding: "20px 40px 20px 32px", border: `9px solid ${RED}`, borderRadius: 16, background: "rgba(243,243,241,0.93)", color: RED,
        boxShadow: "0 10px 40px rgba(0,0,0,0.45)" }}>
        <svg width={118} height={100} viewBox="0 0 110 94">
          <path d={arc(22)} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" />
          <path d={arc(44)} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" />
          <path d={arc(66)} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" />
          <circle cx={55} cy={84} r={7} fill={RED} />
          <line x1={10} y1={8} x2={100} y2={90} stroke={PAPER} strokeWidth={20} strokeLinecap="round" />
          <line x1={10} y1={8} x2={100} y2={90} stroke={RED} strokeWidth={10} strokeLinecap="round" />
        </svg>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 128, letterSpacing: "0.06em", lineHeight: 1 }}>{text}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Lower-left location slug with the flag: PYONGYANG / NORTH KOREA. */
export const PlaceSlug = ({ place, country, at = 0 }: { place: string; country: string; at?: number }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill name={`${place} slug`}>
      <div style={{ position: "absolute", left: 72, top: 690, display: "flex", alignItems: "center", gap: 22, opacity: ramp(f, at, at + 3),
        translate: `${ramp(f, at, at + 8, -36, 0)}px 0` }}>
        <NKFlag w={92} />
        <div style={{ borderLeft: `6px solid ${RED}`, paddingLeft: 20, fontFamily: FONT, color: "#fff", textShadow: SHADOW }}>
          <div style={{ fontWeight: 800, fontSize: 54, letterSpacing: "0.04em", lineHeight: 1.05 }}>
            {place.slice(0, typed(place, f, at + 1, 4))}<span style={{ opacity: 0 }}>{place.slice(typed(place, f, at + 1, 4))}</span>
          </div>
          <div style={{ fontWeight: 600, fontSize: 26, letterSpacing: "0.22em", marginTop: 6, opacity: ramp(f, at + 4, at + 8) }}>{country}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** edo name tag: the name boxed white, the role underneath. */
export const NameTag = ({ name, role, at = 0 }: { name: string; role: string; at?: number }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill name={`${name} tag`}>
      <div style={{ position: "absolute", left: 72, top: 660, fontFamily: FONT, opacity: ramp(f, at, at + 3), translate: `${ramp(f, at, at + 8, -36, 0)}px 0` }}>
        <div style={{ display: "inline-block", background: "#fff", color: INK, fontWeight: 800, fontSize: 52, letterSpacing: "0.02em", padding: "6px 16px", lineHeight: 1.1 }}>{name}</div>
        <div style={{ color: "#fff", fontWeight: 600, fontSize: 26, letterSpacing: "0.2em", marginTop: 12, textShadow: SHADOW, opacity: ramp(f, at + 3, at + 7) }}>{role}</div>
      </div>
    </AbsoluteFill>
  );
};

/** The Bybit hack in one move: the ETH cold wallet drains, coins arc into North Korea, $1.5 billion counts up (lands at `land`). */
export const HeistDrain = ({ land = 16 }: { land?: number }) => {
  const f = useCurrentFrame();
  const A = [560, 380]; // wallet
  const B = [1130, 380]; // North Korea badge
  const C = [845, 110]; // arc control point
  const bez = (t: number) => [0, 1].map((j) => (1 - t) ** 2 * A[j] + 2 * (1 - t) * t * C[j] + t * t * B[j]);
  const drain = ramp(f, 2, 30);
  const drained = f >= 30;
  const stolen = 1.5 * interpolate(f, [3, land], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  const beat = f >= 12 ? (f - 12) % 9 : -1; // the badge pulses as coins land, every 9 frames from frame 12
  const route = Array.from({ length: 41 }, (_, i) => bez(i / 40).join(",")).join(" ");
  const coins = Array.from({ length: 22 }, (_, i) => 3 + i * 1.2);
  return (
    <Page name="Bybit heist drain" dark>
      <Header text="21 FEB 2025 · THE BYBIT HACK" dark />
      <svg width={1440} height={1080} style={{ position: "absolute", inset: 0 }}>
        <polyline points={route} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth={3} strokeDasharray="4 12" opacity={ramp(f, 0, 4)} />
        {beat >= 0 ? <circle cx={B[0]} cy={B[1]} r={interpolate(beat, [0, 8], [92, 150], CL)} fill="none" stroke={RED} strokeWidth={4}
          opacity={interpolate(beat, [0, 8], [0.85, 0], CL)} /> : null}
        {coins.map((t0, i) => {
          const p = interpolate(f, [t0, t0 + 9], [0, 1], { ...CL, easing: Easing.inOut(Easing.quad) });
          if (f < t0 || p >= 1) return null;
          const [x, y] = bez(p);
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${1.4 - 0.45 * p})`}>
              <circle r={24} fill="#e9e9ec" stroke="rgba(0,0,0,0.35)" strokeWidth={2} />
              <polygon points="0,-15 9,1 0,6 -9,1" fill={INK} />
              <polygon points="0,9 9,3 0,16 -9,3" fill={INK} />
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 90, top: 280, width: 470, height: 200, boxSizing: "border-box", padding: "26px 30px", borderRadius: 18,
        background: "#18181b", border: `2px solid ${drained ? RED : "rgba(255,255,255,0.18)"}`, fontFamily: FONT, color: "#fff",
        translate: `${f >= 2 && f < 30 ? Math.sin(f * 2.3) * 2 : 0}px 0` }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
          <span style={{ fontWeight: 800, fontSize: 46, letterSpacing: "0.03em" }}>BYBIT</span>
          <span style={{ fontWeight: 600, fontSize: 20, letterSpacing: "0.16em", color: "rgba(255,255,255,0.55)" }}>ETH COLD WALLET</span>
        </div>
        <div style={{ marginTop: 26, height: 18, borderRadius: 9, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
          <div style={{ width: `${(1 - drain) * 100}%`, height: "100%", background: interpolateColors(drain, [0, 0.6, 1], ["#ffffff", "#ffffff", RED]) }} />
        </div>
        <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 12, fontWeight: 600, fontSize: 24, letterSpacing: "0.16em",
          color: drained ? RED : "rgba(255,255,255,0.8)" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: drained ? RED : f >= 2 ? "#f0b429" : "#3ecf6e" }} />
          {drained ? "DRAINED" : f >= 2 ? "TRANSFERRING OUT" : "SECURE"}
        </div>
      </div>
      <div style={{ position: "absolute", left: B[0], top: B[1], translate: "-50% -50%", borderRadius: "50%", border: "5px solid #fff",
        scale: String(beat >= 0 ? 1 + 0.07 * Math.max(0, 1 - beat / 4) : 1) }}>
        <NKFlag w={176} round />
      </div>
      <div style={{ position: "absolute", left: B[0], top: B[1] + 116, translate: "-50% 0", fontFamily: FONT, fontWeight: 800, fontSize: 40,
        letterSpacing: "0.08em", color: "#fff", whiteSpace: "nowrap" }}>NORTH KOREA</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 556, textAlign: "center", fontFamily: FONT, color: "#fff" }}>
        <div style={{ fontWeight: 600, fontSize: 26, letterSpacing: "0.3em", color: RED, opacity: ramp(f, 3, 6) }}>STOLEN</div>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", marginTop: 8, fontSize: 210, fontWeight: 400,
          letterSpacing: "-0.035em", lineHeight: 1, fontVariantNumeric: "tabular-nums", scale: String(ramp(f, land, land + 5, 1.07, 1)) }}>
          <span>${stolen.toFixed(1)}</span>
          <span style={{ fontStyle: "italic", fontSize: 58, letterSpacing: 0, marginLeft: 18, opacity: ramp(f, land - 2, land + 2) }}>billion</span>
        </div>
      </div>
    </Page>
  );
};

/* ---------- Binance heist (29 Oct 2026): ten hot wallets drain into North Korea, $6.3B counts up ----------
   Adapted from HeistDrain (Bybit) for the binance-heist reel. Colours follow the metro pack (Metromedia study):
   money = acid green, the enemy = red with glow, everything else white on near-black. Timings are local frames. */
const MONEY = "#ffffff"; // metro white palette (acid green was rejected by the user)
const CHAINS = ["ETH", "BTC", "TRX", "XRP", "SOL", "ARB", "OP", "BASE", "AVAX", "POL"];
export const BinanceDrain = ({ land = 30, amount = 6.3, thief = true, kicker = "STOLEN" }: { land?: number; amount?: number; thief?: boolean; kicker?: string }) => {
  const f = useCurrentFrame();
  const B = [1150, 420]; // North Korea badge
  const wallets = CHAINS.map((c, i) => ({ c, x: 110 + (i % 2) * 230, y: 210 + Math.floor(i / 2) * 118 }));
  const start = (i: number) => 2 + i * 1.6; // each wallet starts draining 1.6 frames after the last
  const stolen = amount * interpolate(f, [4, land], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
  const beat = f >= 14 ? (f - 14) % 8 : -1;
  const mins = Math.min(20, Math.floor(interpolate(f, [4, land], [0, 20], CL)));
  const coins = Array.from({ length: 40 }, (_, i) => ({ t0: 3 + i * 0.75, w: i % CHAINS.length }));
  const bez = (a: number[], t: number) => {
    const c = [(a[0] + B[0]) / 2, Math.min(a[1], B[1]) - 220];
    return [0, 1].map((j) => (1 - t) ** 2 * a[j] + 2 * (1 - t) * t * c[j] + t * t * B[j]);
  };
  return (
    <Page name="Binance heist drain" dark>
      <Header text="29 OCT 2026 · 20:05 UTC · BINANCE" dark />
      <div style={{ position: "absolute", right: 72, top: 58, fontFamily: FONT, fontWeight: 700, fontSize: 34, color: "#fff",
        fontVariantNumeric: "tabular-nums", opacity: ramp(f, 2, 6) }}>+{String(mins).padStart(2, "0")}:00 MIN</div>
      <svg width={1440} height={1080} style={{ position: "absolute", inset: 0 }}>
        {beat >= 0 ? <circle cx={B[0]} cy={B[1]} r={interpolate(beat, [0, 7], [96, 160], CL)} fill="none" stroke={RED} strokeWidth={4}
          opacity={interpolate(beat, [0, 7], [0.85, 0], CL)} /> : null}
        {coins.map(({ t0, w }, i) => {
          const p = interpolate(f, [t0, t0 + 10], [0, 1], { ...CL, easing: Easing.inOut(Easing.quad) });
          if (f < t0 || p >= 1) return null;
          const a = [wallets[w].x + 200, wallets[w].y + 40];
          const [x, y] = bez(a, p);
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${1.15 - 0.5 * p})`}>
              <circle r={20} fill="#e9e9ec" stroke="rgba(0,0,0,0.35)" strokeWidth={2} />
              <text y={6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={CHAINS[w].length > 3 ? 10 : 13} fill={INK}>{CHAINS[w]}</text>
            </g>
          );
        })}
      </svg>
      {wallets.map(({ c, x, y }, i) => {
        const d = ramp(f, start(i), start(i) + 16);
        const empty = d >= 1;
        return (
          <div key={c} style={{ position: "absolute", left: x, top: y, width: 210, height: 92, boxSizing: "border-box", padding: "14px 16px",
            borderRadius: 14, background: "#18181b", border: `2px solid ${empty ? RED : "rgba(255,255,255,0.16)"}`, fontFamily: FONT, color: "#fff",
            translate: `${d > 0 && !empty ? Math.sin((f + i) * 2.3) * 2 : 0}px 0` }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 22, letterSpacing: "0.04em" }}>
              <span>{c}</span><span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", color: empty ? RED : "rgba(255,255,255,0.5)", alignSelf: "center" }}>{empty ? "DRAINED" : d > 0 ? "OUT" : "HOT WALLET"}</span>
            </div>
            <div style={{ marginTop: 14, height: 12, borderRadius: 6, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
              <div style={{ width: `${(1 - d) * 100}%`, height: "100%", background: interpolateColors(d, [0, 0.6, 1], ["#ffffff", "#ffffff", RED]) }} />
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: B[0], top: B[1], translate: "-50% -50%", borderRadius: "50%", border: "5px solid #fff",
        scale: String(beat >= 0 ? 1 + 0.07 * Math.max(0, 1 - beat / 4) : 1) }}>
        {thief ? <NKFlag w={176} round /> : (
          <div style={{ width: 176, height: 176, borderRadius: "50%", background: "#18181b", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: FONT, fontWeight: 800, fontSize: 96, color: "#fff" }}>?</div>
        )}
      </div>
      <div style={{ position: "absolute", left: B[0], top: B[1] + 116, translate: "-50% 0", fontFamily: FONT, fontWeight: 800, fontSize: 40,
        letterSpacing: "0.04em", color: thief ? RED : "rgba(255,255,255,0.75)", whiteSpace: "nowrap", textShadow: thief ? `0 0 18px ${RED}88` : "none" }}>{thief ? "NORTH KOREA" : "UNKNOWN WALLET"}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 772, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 22,
        letterSpacing: "0.32em", color: "rgba(255,255,255,0.8)", opacity: ramp(f, 3, 7) }}>{kicker}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontFamily: FONT, color: MONEY }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", fontSize: 190, fontWeight: 800,
          letterSpacing: "-0.035em", lineHeight: 1, fontVariantNumeric: "tabular-nums", textShadow: "0 6px 24px rgba(0,0,0,0.5)",
          scale: String(ramp(f, land, land + 5, 1.07, 1)) }}>
          <span>${stolen.toFixed(1)}</span>
          <span style={{ fontSize: 64, letterSpacing: 0, marginLeft: 18, opacity: ramp(f, land - 2, land + 2) }}>billion</span>
        </div>
      </div>
    </Page>
  );
};
