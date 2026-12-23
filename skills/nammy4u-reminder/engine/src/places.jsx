// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: places (41). A full painted setting for one scene: sky (or a room), layers that fade with distance,
// a floor that runs under the words. People stand on y = G in front of it. Built from place-kit.jsx.
import React from "react";
import { random } from "remotion";
import { octa, twinkle } from "./shapes.js";
import { Glow, archPath, poly, Cloud } from "./common.jsx";
import { Props } from "./Props.jsx";
import { G, TOP, BOT, mix, isLight, tone, wall, litO, SkyFill, Floor, Room, Shaft, LitGlow, Shade, arabHouse, mudHouse, tower, gableHouse, MosqueSil, Palm, Tree, Lamp, Wires, Car, Hills, Peaks } from "./place-kit.jsx";

const W = 1080;
const R = (k, s) => random(k + s);
const Layer = ({ items, k }) => <g>{items.map((b) => b[0])}<LitGlow k={k}>{items.map((b) => b[1])}</LitGlow></g>;
// buildings side by side from x0 to x1
const row = (fn, { x0 = -60, x1 = 1140, d, T, k, t, minW = 140, maxW = 240, minH = 200, maxH = 400, lit, gap = 6, y = G, door = false }) => {
  const out = []; let x = x0, i = 0;
  while (x < x1) { const w = minW + R(k, "w" + i) * (maxW - minW), h = minH + R(k, "h" + i) * (maxH - minH); out.push(fn({ x, w, h, y, d, T, k: k + i, t, lit, door })); x += w + gap; i++; }
  return out;
};
const sky = (T, k, t, o = {}) => <SkyFill T={T} k={k} t={t} moon={isLight(T) || o.moon === false ? null : o.moon || { x: 800, y: 160, r: 44, crescent: true }} sun={isLight(T) && o.sun !== false ? o.sun || { x: 780, y: 220, r: 56 } : null} stars={o.stars ?? 50} glow={o.glow ?? 0.5} horizon={o.horizon ?? G} />;


// ---- small helpers for the places' details ----
const pick = (T, a, b) => (isLight(T) ? a : b);
const Things = ({ list, t, T, k, s = 0.8 }) => <Props list={list} t={t} T={T} k={k} scale={s} flat={isLight(T)} />;
const Smoke = ({ x, y, t, T }) => <g>{[0, 1, 2, 3].map((i) => { const ph = (t * 0.35 + i / 4) % 1; return <circle key={i} cx={x + Math.sin(ph * 5 + i) * 14 + ph * 30} cy={y - ph * 160} r={10 + ph * 22} fill={pick(T, "#ffffff", T.soft)} opacity={(1 - ph) * 0.35} />; })}</g>;
const Sign = ({ x, y = G, T }) => <g><rect x={x - 6} y={y - 300} width={12} height={300} fill={tone(T, 0.9)} /><rect x={x - 90} y={y - 310} width={180} height={70} rx={8} fill={pick(T, "#2f7a4f", tone(T, 0.85))} stroke={pick(T, "#f1ece2", T.gold)} strokeWidth="4" /><path d={"M" + (x - 50) + " " + (y - 275) + " L" + (x + 30) + " " + (y - 275) + " M" + (x + 14) + " " + (y - 291) + " L" + (x + 34) + " " + (y - 275) + " L" + (x + 14) + " " + (y - 259)} fill="none" stroke={pick(T, "#f1ece2", T.gold)} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g>;
const Bush = ({ x, y = G, s = 1, T, c }) => <g transform={"translate(" + x + " " + y + ") scale(" + s + ")"} fill={c || pick(T, "#6f9a5a", tone(T, 0.85))}><circle cx={-26} cy={-22} r={26} /><circle cx={6} cy={-34} r={32} /><circle cx={34} cy={-20} r={24} /><rect x={-50} y={-22} width={104} height={22} rx={11} /></g>;
const Flowers = ({ k, T, n = 40, y0 = G + 20, y1 = G + 220 }) => <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={R(k, "fx" + i) * W} cy={y0 + R(k, "fy" + i) * (y1 - y0)} r={4 + R(k, "fr" + i) * 4} fill={pick(T, ["#e0b25a", "#d97c6a", "#f5f5f0", "#9c6f86"][i % 4], T.gold)} opacity={pick(T, 0.9, 0.35)} />)}</g>;
const Pigeons = ({ k, t, T, ground = false }) => <g>{Array.from({ length: ground ? 7 : 9 }, (_, i) => {
  if (ground) { const x = 120 + R(k, "gx" + i) * 840, y = G + 20 + R(k, "gy" + i) * 90, b = Math.max(0, Math.sin(t * 3 + i * 1.7)) * 6; return <g key={i} fill={pick(T, "#8a8f98", tone(T, 0.9))}><ellipse cx={x} cy={y - 10} rx={16} ry={10} /><circle cx={x + 14} cy={y - 18 + b} r={6} /><path d={"M" + (x - 14) + " " + (y - 12) + " l-12 -4 l2 8 Z"} /></g>; }
  const a = t * 0.5 + (i / 9) * Math.PI * 2, x = 540 + Math.cos(a) * (300 + (i % 3) * 60), y = 200 + Math.sin(a) * 70 + (i % 3) * 30, f = Math.sin(t * 10 + i) * 6;
  return <path key={i} d={"M" + (x - 12) + " " + (y - f) + " Q" + (x - 5) + " " + (y - 5) + " " + x + " " + y + " Q" + (x + 5) + " " + (y - 5) + " " + (x + 12) + " " + (y - f)} fill="none" stroke={pick(T, "#6b7378", T.text)} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />;
})}</g>;
const HangLamp = ({ x, l, t, T, k, i = 0 }) => <g transform={"rotate(" + (Math.sin(t + i) * 2).toFixed(2) + " " + x + " -100)"}><line x1={x} y1={-100} x2={x} y2={l} stroke={T.line} strokeWidth="2" /><Glow id={k} color={T.gold} cx={x} cy={l + 40} r={110} o={0.5} /><path d={"M" + (x - 20) + " " + l + " L" + (x + 20) + " " + l + " L" + (x + 28) + " " + (l + 40) + " L" + (x + 16) + " " + (l + 76) + " L" + (x - 16) + " " + (l + 76) + " L" + (x - 28) + " " + (l + 40) + " Z"} fill={T.gold} opacity="0.9" /></g>;

// =============================== OUTSIDE ===============================
const OldTown = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { moon: { x: 300, y: 150, r: 40, crescent: true } })}
    <Hills T={T} y={G - 230} amp={50} d={0.06} k={k + "hl"} />
    <MosqueSil x={720} y={G - 120} s={0.62} fill={tone(T, 0.12)} T={T} t={t} lit={false} />
    {[[330, 0.62], [610, 0.55], [130, 0.5]].map(([x, s], i) => <Palm key={"op" + i} x={x} y={G - 60} s={s} fill={tone(T, 0.4)} t={t} i={i} />)}
    <Layer k={k + "a"} items={row(mudHouse, { d: 0.25, T, k: k + "a", t, minH: 240, maxH: 380, lit: 0.35, y: G - 60 })} />
    <Layer k={k + "b"} items={row(mudHouse, { d: 0.55, T, k: k + "b", t, minW: 180, maxW: 280, minH: 200, maxH: 300, lit: 0.55, y: G - 10 })} />
    <Layer k={k + "c"} items={[mudHouse({ x: -40, w: 230, h: 560, d: 0.92, T, k: k + "c1", t, lit: 0.6 }), mudHouse({ x: 880, w: 240, h: 520, d: 0.92, T, k: k + "c2", t, lit: 0.6 })]} />
    <Lamp x={196} h={330} T={T} fill={tone(T, 0.95)} k={k + "l"} t={t} />
    <path d={`M880 ${G - 300} L1080 ${G - 300} L1080 ${G - 250} L860 ${G - 262} Z`} fill={isLight(T) ? "#3f7a5c" : tone(T, 0.7)} />
    {Array.from({ length: 5 }, (_, i) => <path key={"aw" + i} d={`M${864 + i * 44} ${G - 262 + i * 2.4} l22 1.2 l-10 22 Z`} fill={isLight(T) ? (i % 2 ? "#f1e6cc" : "#3f7a5c") : tone(T, 0.75)} />)}
    <path d={`M-20 ${G - 330} Q120 ${G - 290} 250 ${G - 320}`} fill="none" stroke={T.line} strokeWidth="2" opacity="0.6" />
    {[30, 90, 150, 210].map((x, i) => <path key={"fl" + i} d={`M${x} ${G - 318 + Math.abs(x - 120) * -0.12 + 22} l14 0 l-2 ${26 + (i % 2) * 8} l-12 0 Z`} fill={isLight(T) ? ["#b5532f", "#e0b25a", "#5f8f8a", "#9c6f86"][i] : tone(T, 0.85)} transform={`rotate(${(Math.sin(t * 1.5 + i) * 4).toFixed(1)} ${x + 7} ${G - 300})`} />)}
    <Floor T={T} k={k} t={t} kind="sand" />
  </g>
);
const Village = ({ t, T, k }) => (
  <g>
    {sky(T, k, t)}
    <Hills T={T} y={860} amp={50} d={0.12} k={k} />
    <Hills T={T} y={950} amp={34} d={0.3} k={k} seed={2} />
    <Layer k={k + "h"} items={[gableHouse({ x: 120, w: 170, h: 140, y: G - 40, d: 0.5, T, k: k + "1", t }), gableHouse({ x: 640, w: 190, h: 150, y: G - 40, d: 0.5, T, k: k + "2", t })]} />
    {[[60, 0.7], [380, 0.8], [520, 0.65], [900, 0.9]].map(([x, s], i) => <Tree key={i} x={x} y={G - 40} s={s} fill={tone(T, 0.55)} t={t} i={i} />)}
    <rect x={-80} y={G - 40} width={W + 160} height={44} fill={tone(T, 0.7)} />
    <g fill={tone(T, 0.92)}>{Array.from({ length: 24 }, (_, i) => <rect key={i} x={-20 + i * 48} y={G - 70} width={10} height={70} />)}<rect x={-40} y={G - 56} width={W + 80} height={8} /><rect x={-40} y={G - 26} width={W + 80} height={8} /></g>
    <Floor T={T} k={k} t={t} kind="grass" />
    <Smoke x={190} y={G - 250} t={t} T={T} /><Smoke x={720} y={G - 260} t={t + 1.3} T={T} /><Things list={[{ what: "crate", x: 990 }, { what: "sacks", x: 80 }]} t={t} T={T} k={k + "th"} />
  </g>
);
const City = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { stars: 20, moon: { x: 860, y: 120, r: 38 } })}
    <Layer k={k + "a"} items={row(tower, { d: 0.12, T, k: k + "a", t, minW: 90, maxW: 150, minH: 420, maxH: 760, lit: 0.2, gap: 10 })} />
    <Layer k={k + "b"} items={row(tower, { d: 0.45, T, k: k + "b", t, minW: 130, maxW: 190, minH: 300, maxH: 520, lit: 0.32, gap: 26 })} />
    <Layer k={k + "c"} items={[arabHouse({ x: -40, w: 260, h: 380, d: 0.9, T, k: k + "c1", t, lit: 0.5 }), arabHouse({ x: 860, w: 260, h: 340, d: 0.9, T, k: k + "c2", t, lit: 0.5 })]} />
    <Lamp x={300} h={320} T={T} fill={tone(T, 0.95)} k={k + "l1"} t={t} />
    <Lamp x={760} h={320} T={T} fill={tone(T, 0.95)} k={k + "l2"} t={t} i={1} />
    <Floor T={T} k={k} t={t} kind="street" />
    <g><rect x={1000} y={G - 380} width={12} height={380} fill={tone(T, 0.9)} /><rect x={980} y={G - 470} width={52} height={120} rx={10} fill={tone(T, 0.95)} />{["#d9463a", "#e8b43a", "#3fae5f"].map((c, i) => <circle key={i} cx={1006} cy={G - 446 + i * 36} r={12} fill={c} opacity={Math.floor(t / 2.5) % 3 === i ? 1 : 0.25} />)}</g><Things list={[{ what: "bench", x: 600 }, { what: "plant", x: 430 }, { what: "plant", x: 880 }]} t={t} T={T} k={k + "th"} />
  </g>
);
const MosqueYard = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { moon: { x: 220, y: 130, r: 40, crescent: true } })}
    <MosqueSil x={540} y={760} s={1.05} fill={tone(T, 0.3)} T={T} t={t} />
    {[[90, 0.75], [990, 0.8]].map(([x, s], i) => <Palm key={"mp" + i} x={x} y={730} s={s} fill={tone(T, 0.45)} t={t} i={i} />)}
    <rect x={-80} y={720} width={W + 160} height={G - 720} fill={wall(T, 0.55)} />
    {Array.from({ length: 6 }, (_, j) => <line key={"sc" + j} x1={-80} y1={760 + j * 52} x2={W + 80} y2={760 + j * 52} stroke={mix(wall(T, 0.55), T.text, 0.1)} strokeWidth="2" />)}
    {Array.from({ length: 8 }, (_, i) => { const x = -30 + i * 150; return (
      <g key={i}>
        <path d={archPath(x, x + 120, G - 20, 830, 770) + " Z"} fill={tone(T, 0.75)} />
        <Glow id={k + "a" + i} color={T.gold} cx={x + 60} cy={860} r={70} o={0.4 * litO(k, i, t)} />
        <line x1={x + 60} y1={770} x2={x + 60} y2={840} stroke={T.line} strokeWidth="2" />
        <path d={octa(x + 60, 858, 14)} fill={T.gold} />
      </g>); })}
    <rect x={-80} y={714} width={W + 160} height={12} fill={wall(T, 0.4)} />
    <Floor T={T} k={k} t={t} kind="tiles" d={0.6} />
    <g transform={`translate(880 ${G + 40})`}>
      <ellipse cx={0} cy={0} rx={120} ry={26} fill={tone(T, 0.85)} />
      <ellipse cx={0} cy={-8} rx={104} ry={18} fill={isLight(T) ? "#7fb6c8" : mix(tone(T, 0.5), T.gold, 0.25)} />
      <rect x={-10} y={-80} width={20} height={72} fill={tone(T, 0.9)} />
      <path d={octa(0, -90, 18)} fill={T.gold} />
      {[-1, 1].map((s) => [0, 1, 2].map((j) => { const ph = (t * 1.2 + j / 3) % 1; return <circle key={s + "w" + j} cx={s * (8 + ph * 60)} cy={-86 + ph * 70 - Math.sin(ph * Math.PI) * 30} r={4} fill={isLight(T) ? "#7fb6c8" : T.soft} opacity={(1 - ph) * 0.8} />; }))}
    </g>
  </g>
);
const Street = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { stars: 30 })}
    <Layer k={k + "a"} items={row(tower, { d: 0.12, T, k: k + "a", t, minW: 110, maxW: 160, minH: 300, maxH: 520, lit: 0.18, gap: 30 })} />
    <Layer k={k + "b"} items={row(arabHouse, { d: 0.5, T, k: k + "b", t, minW: 200, maxW: 280, minH: 300, maxH: 440, lit: 0.5, gap: 4, y: G - 4, door: true })} />
    <Wires x0={-40} x1={560} y={500} T={T} /><Wires x0={560} x1={1120} y={500} T={T} />
    <rect x={552} y={480} width={14} height={G - 480} fill={tone(T, 0.85)} />
    <Lamp x={140} h={330} T={T} fill={tone(T, 0.95)} k={k + "l"} t={t} />
    <Car x={860} s={0.9} fill={tone(T, 0.95)} T={T} dir={-1} lights={false} />
    <Floor T={T} k={k} t={t} kind="street" />
    <Things list={[{ what: "crate", x: 330 }, { what: "plant", x: 1000 }, { what: "sacks", x: 60 }]} t={t} T={T} k={k + "th"} />
  </g>
);
const Alley = ({ t, T, k }) => {
  const vx = 540, vy = 700, L = tone(T, 0.6), Rr = tone(T, 0.8);
  return (
    <g>
      {sky(T, k, t, { moon: { x: 560, y: 140, r: 30, crescent: true }, stars: 26 })}
      <path d={archPath(484, 596, 780, 690, 650) + " Z"} fill={T.gold} opacity="0.9" />
      <Glow id={k + "g"} color={T.gold} cx={540} cy={720} r={300} o={0.7} />
      <path d={`M-80 ${TOP} L484 560 L484 780 L-80 ${BOT} Z`} fill={L} />
      <path d={`M${W + 80} ${TOP} L596 560 L596 780 L${W + 80} ${BOT} Z`} fill={Rr} />
      {[0, 1, 2].map((i) => { const f = [0.9, 0.62, 0.38][i], xl = vx - (vx + 80) * f + 40, xr = vx + (vx + 80) * f - 40, top = vy - 420 * f, dh = 260 * f; return (
        <g key={i}>
          <path d={archPath(xl, xl + 90 * f, vy + 420 * f, vy + 420 * f - dh * 0.7, vy + 420 * f - dh)} fill={mix(L, "#000000", 0.35)} />
          <path d={archPath(xr - 90 * f, xr, vy + 420 * f, vy + 420 * f - dh * 0.7, vy + 420 * f - dh)} fill={mix(Rr, "#000000", 0.35)} />
          <rect x={xl + 20 * f} y={top + 60 * f} width={50 * f} height={70 * f} fill={T.gold} opacity={0.75 * litO(k, i, t)} />
          <Glow id={k + "l" + i} color={T.gold} cx={xr - 40 * f} cy={top + 40 * f} r={90 * f} o={0.6} />
          <path d={octa(xr - 40 * f, top + 40 * f, 16 * f)} fill={T.gold} />
        </g>); })}
      <path d={`M484 780 L596 780 L${W + 200} ${BOT} L-200 ${BOT} Z`} fill={tone(T, 0.7)} />
      {Array.from({ length: 8 }, (_, j) => { const y = 780 + j * j * 14 + j * 10; return <line key={j} x1={540 - (y - 700) * 0.9} y1={y} x2={540 + (y - 700) * 0.9} y2={y} stroke={T.line} strokeWidth="1.5" opacity="0.18" />; })}
      <Shade T={T} k={k} from={G + 20} />
      <g><path d="M120 430 Q540 500 960 440" fill="none" stroke={T.line} strokeWidth="3" />{[220, 340, 470, 610, 740, 860].map((x, i) => { const y = 430 + Math.sin(((x - 120) / 840) * Math.PI) * 60; return <path key={i} d={"M" + (x - 26) + " " + y + " L" + (x + 26) + " " + y + " L" + (x + 22) + " " + (y + 70 + (i % 2) * 20) + " L" + (x - 22) + " " + (y + 70 + (i % 2) * 20) + " Z"} fill={pick(T, ["#b5532f", "#f1e6cc", "#5f8f8a", "#e0b25a", "#9c6f86", "#f1e6cc"][i], tone(T, 0.7 + (i % 2) * 0.1))} transform={"rotate(" + (Math.sin(t * 1.4 + i) * 5).toFixed(1) + " " + x + " " + y + ")"} />; })}</g><Things list={[{ what: "plant", x: 150 }, { what: "plant", x: 930, s: 0.8 }]} t={t} T={T} k={k + "th"} s={0.9} />
    </g>
  );
};
const Souq = ({ t, T, k }) => (
  <g>
    <Room T={T} k={k} back={900} x0={120} x1={960} ceil={120} floor="tiles" d={0.45} />
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${120 + i * 210} 120 Q${225 + i * 210} 40 ${330 + i * 210} 120`} fill="none" stroke={T.line} strokeWidth="6" opacity="0.5" />)}
    {Array.from({ length: 3 }, (_, i) => {
      const x = 150 + i * 280, c = tone(T, 0.7);
      return (
        <g key={i}>
          <rect x={x} y={560} width={230} height={340} fill={wall(T, 0.65)} />
          {[0, 1, 2].map((r) => <rect key={r} x={x} y={620 + r * 80} width={230} height={8} fill={c} />)}
          {Array.from({ length: 15 }, (_, j) => <circle key={j} cx={x + 22 + (j % 5) * 46} cy={604 + Math.floor(j / 5) * 80} r={16} fill={j % 3 ? T.gold : mix(T.gold, T.text, 0.4)} opacity="0.8" />)}
          <rect x={x - 10} y={820} width={250} height={80} fill={c} />
          {Array.from({ length: 7 }, (_, j) => <path key={j} d={`M${x - 14 + j * 36} 520 h36 l6 46 h-36 Z`} fill={j % 2 ? T.gold : T.text} opacity="0.75" />)}
          <line x1={x + 115} y1={120} x2={x + 115} y2={420} stroke={T.line} strokeWidth="2" />
          <Glow id={k + "l" + i} color={T.gold} cx={x + 115} cy={444} r={100} o={0.6 * litO(k, i, t)} />
          <path d={`M${x + 100} 420 h30 l8 24 l-8 30 h-30 l-8 -30 Z`} fill={T.gold} />
        </g>
      );
    })}
    {[[10, 300], [990, 340]].map(([x, y], i) => <g key={"cp" + i}><rect x={x} y={y} width={80} height={360} fill={pick(T, i ? "#8a3b2e" : "#3f7a5c", tone(T, 0.75))} /><rect x={x + 10} y={y + 14} width={60} height={332} fill="none" stroke={pick(T, "#e0b25a", T.gold)} strokeWidth="4" /><path d={octa(x + 40, y + 180, 22)} fill={pick(T, "#e0b25a", T.gold)} /></g>)}<Things list={[{ what: "sacks", x: 90 }, { what: "crate", x: 990 }]} t={t} T={T} k={k + "th"} s={0.95} />
  </g>
);
const Camp = ({ t, T, k }) => {
  const fl = 1 + 0.12 * Math.sin(t * 11) + 0.08 * Math.sin(t * 23);
  return (
    <g>
      {sky(T, k, t, { stars: 140, moon: false, glow: 0.35 })}
      {!isLight(T) && <path d="M-80 300 Q 540 120 1160 -40 L1160 80 Q 540 260 -80 420 Z" fill={T.soft} opacity="0.06" />}
      <Hills T={T} y={900} amp={40} d={0.15} k={k} />
      <Hills T={T} y={990} amp={30} d={0.4} k={k} seed={3} />
      <g fill={tone(T, 0.88)}>
        <path d={`M60 ${G} L80 820 Q240 760 400 820 L420 ${G} Z`} />
        {[80, 240, 400].map((x) => <rect key={x} x={x - 4} y={x === 240 ? 760 : 820} width={8} height={G - (x === 240 ? 760 : 820)} />)}
      </g>
      <path d={`M180 ${G} L200 880 L280 880 L300 ${G} Z`} fill={T.gold} opacity="0.4" />
      <Glow id={k + "f"} color={T.gold} cx={760} cy={G - 40} r={300 * fl} o={0.55} />
      <g transform={`translate(760 ${G - 12}) scale(${fl})`}><path d="M0 -120 C46 -56 38 -12 0 0 C-38 -12 -46 -56 0 -120 Z" fill={T.gold} /><path d="M0 -66 C20 -34 18 -8 0 0 C-18 -8 -20 -34 0 -66 Z" fill={T.text} /></g>
      <path d={`M690 ${G - 4} L830 ${G - 22} M690 ${G - 22} L830 ${G - 4}`} stroke={tone(T, 0.95)} strokeWidth="12" strokeLinecap="round" />
      {Array.from({ length: 8 }, (_, i) => { const ph = (t * 0.7 + i / 8) % 1; return <circle key={i} cx={760 + Math.sin(i * 3 + t * 2) * 30 * ph} cy={G - 120 - ph * 260} r={2.5} fill={T.gold} opacity={1 - ph} />; })}
      <Floor T={T} k={k} t={t} kind="sand" />
      <Things list={[{ what: "rug", x: 240 }, { what: "water", x: 650 }]} t={t} T={T} k={k + "th"} />
    </g>
  );
};
const Oasis = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { moon: { x: 540, y: 300, r: 50 } })}
    <Hills T={T} y={900} amp={50} d={0.15} k={k} />
    <rect x={-80} y={980} width={W + 160} height={100} fill={tone(T, 0.45)} />
    <ellipse cx={540} cy={1010} rx={380} ry={44} fill={T.sky[2]} />
    <ellipse cx={540} cy={1010} rx={380} ry={44} fill={T.glow} opacity="0.25" />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={360 + i * 60 + Math.sin(t * 2 + i) * 10} y1={996 + (i % 3) * 10} x2={400 + i * 60 + Math.sin(t * 2 + i) * 10} y2={996 + (i % 3) * 10} stroke={T.text} strokeWidth="2" opacity="0.4" />)}
    {[[110, 1.05, 0.85], [250, 0.8, 0.7], [830, 1, 0.85], [960, 0.75, 0.7], [680, 0.62, 0.55], [420, 0.55, 0.5]].map(([x, s, d], i) => <Palm key={i} x={x} y={1000 + (1 - s) * 40} s={s} fill={tone(T, d)} t={t} i={i} />)}
    <Floor T={T} k={k} t={t} kind="sand" />
    <Things list={[{ what: "jars", x: 170 }, { what: "sack", x: 900 }]} t={t} T={T} k={k + "th"} />
  </g>
);
const Farm = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { sun: { x: 820, y: 640, r: 60 }, moon: { x: 820, y: 220, r: 40 } })}
    <Hills T={T} y={760} amp={40} d={0.12} k={k} />
    <Layer k={k + "h"} items={[gableHouse({ x: 180, w: 180, h: 130, y: 790, d: 0.4, T, k: k + "h", t })]} />
    <Tree x={420} y={790} s={0.5} fill={tone(T, 0.4)} t={t} />
    <rect x={-80} y={790} width={W + 160} height={G - 790} fill={tone(T, 0.55)} />
    {Array.from({ length: 18 }, (_, i) => <line key={i} x1={540 + (i - 9) * 22} y1={790} x2={540 + (i - 9) * 150} y2={G} stroke={tone(T, 0.85)} strokeWidth={6} />)}
    {Array.from({ length: 60 }, (_, i) => { const q = R(k, "q" + i), x = 540 + (R(k, "c" + i) - 0.5) * (300 + q * 1000), y = 800 + q * 250; return <path key={i} d={`M${x} ${y} q${Math.sin(t * 1.5 + i) * 4} ${-10 - q * 20} ${Math.sin(t * 1.5 + i) * 8} ${-18 - q * 30}`} fill="none" stroke={T.gold} strokeWidth={1.5 + q * 2.5} opacity="0.7" />; })}
    <Floor T={T} k={k} t={t} kind="grass" />
    <Things list={[{ what: "crate", x: 900 }, { what: "sacks", x: 130 }]} t={t} T={T} k={k + "th"} />
  </g>
);
const Coast = ({ t, T, k }) => {
  const a = Math.sin(t * 0.8) * 35;
  return (
    <g>
      {sky(T, k, t, { moon: { x: 300, y: 200, r: 46 }, horizon: 820 })}
      <g transform={`rotate(${a} 880 430)`}><path d="M880 430 L-300 330 L-300 530 Z" fill={T.gold} opacity="0.1" /></g>
      <rect x={-80} y={820} width={W + 160} height={260} fill={tone(T, 0.45)} />
      <path d="M300 822 L280 1066 L320 1066 Z" fill={T.text} opacity="0.12" />
      {Array.from({ length: 7 }, (_, i) => <line key={i} x1={-80} y1={840 + i * 32} x2={W + 80} y2={840 + i * 32} stroke={T.soft} strokeWidth="2" strokeDasharray={`${30 + i * 10} ${40 + i * 8}`} strokeDashoffset={-t * 20 * (i % 2 ? 1 : -1)} opacity="0.25" />)}
      <path d="M760 820 Q820 760 900 770 Q980 760 1160 820 Z" fill={tone(T, 0.7)} />
      <path d="M856 776 L864 430 L896 430 L904 776 Z" fill={mix(tone(T, 0.6), T.text, 0.2)} />
      {[520, 620, 700].map((y) => <rect key={y} x={858} y={y} width={44} height={20} fill={tone(T, 0.8)} />)}
      <rect x={852} y={396} width={56} height={36} fill={T.gold} /><path d="M846 396 L880 356 L914 396 Z" fill={tone(T, 0.8)} />
      <Glow id={k + "lh"} color={T.gold} cx={880} cy={414} r={120} o={0.7} />
      {[[200, 900, 0.8], [520, 940, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(t * 2 + i) * 5}) rotate(${Math.sin(t * 1.6 + i) * 3}) scale(${s})`} fill={tone(T, 0.85)}><path d="M-80 0 L80 0 L58 34 L-58 34 Z" /><rect x={-2} y={-130} width={5} height={130} /><path d="M6 -124 L66 -10 L6 -10 Z" fill={mix(T.text, tone(T, 0.5), 0.4)} /></g>)}
      <Floor T={T} k={k} t={t} kind="planks" d={0.85} />
      <Things list={[{ what: "crate", x: 160 }, { what: "jar", x: 990 }]} t={t} T={T} k={k + "th"} />
    </g>
  );
};
const MountainVillage = ({ t, T, k }) => (
  <g>
    {sky(T, k, t)}
    <Peaks T={T} y={900} d={0.06} pts={[[-40, 260], [160, 480], [330, 300], [560, 560], [780, 340], [940, 450], [1120, 240]]} />
    <ellipse cx={540 + Math.sin(t * 0.3) * 60} cy={820} rx={700} ry={50} fill={T.text} opacity="0.1" />
    <Hills T={T} y={940} amp={70} d={0.35} k={k} />
    <Layer k={k + "h"} items={[[100, 860, 110], [300, 900, 100], [700, 890, 110], [880, 850, 100]].map(([x, y, w], i) => gableHouse({ x, w, h: w * 0.75, y, d: 0.5, T, k: k + i, t }))} />
    {[[40, 1], [980, 1.1], [200, 0.7]].map(([x, s], i) => <path key={i} d="M0 0 l-60 0 l50 -90 l-36 0 l46 -90 l-28 0 l28 -70 l28 70 l-28 0 l46 90 l-36 0 l50 90 Z" transform={`translate(${x} ${G}) scale(${s})`} fill={tone(T, 0.9)} />)}
    <Floor T={T} k={k} t={t} kind="grass" />
    <Smoke x={150} y={770} t={t} T={T} /><Smoke x={930} y={760} t={t + 2} T={T} />
  </g>
);
const SnowyTown = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { moon: false, sun: false, stars: 10 })}
    <Hills T={T} y={880} amp={40} d={0.15} k={k} />
    <Layer k={k + "h"} items={[[40, 200, 170], [290, 230, 210], [570, 200, 160], [810, 230, 200]].map(([x, w, h], i) => gableHouse({ x, w, h, y: G - 6, d: 0.55, T, k: k + i, t, lit: 0.85, snow: true }))} />
    <Floor T={T} k={k} t={t} kind="snow" />
    {Array.from({ length: 70 }, (_, i) => { const y = TOP + ((R(k, "y" + i) * 1300 + t * (40 + R(k, "s" + i) * 60)) % 1300); return <circle key={i} cx={R(k, "x" + i) * W + Math.sin(t + i) * 16} cy={y} r={2 + R(k, "r" + i) * 4} fill={T.text} opacity="0.8" />; })}
    <Smoke x={160} y={G - 230} t={t} T={T} /><Smoke x={690} y={G - 220} t={t + 1.5} T={T} /><Lamp x={530} h={300} T={T} fill={tone(T, 0.95)} k={k + "sl"} t={t} />
  </g>
);
const RainyStreet = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { moon: false, sun: false, stars: 0, glow: 0.3 })}
    {[0, 1, 2, 3].map((i) => <Cloud key={i} x={100 + i * 300 + Math.sin(t * 0.3 + i) * 20} y={40 + (i % 2) * 60} s={1.4} fill={tone(T, 0.2)} />)}
    <Layer k={k + "b"} items={row(arabHouse, { d: 0.5, T, k: k + "b", t, minW: 220, maxW: 300, minH: 320, maxH: 460, lit: 0.55, gap: 6, door: true })} />
    <Lamp x={780} h={330} T={T} fill={tone(T, 0.95)} k={k + "l"} t={t} />
    <Floor T={T} k={k} t={t} kind="street" />
    <rect x={770} y={G + 30} width={40} height={220} fill={T.gold} opacity="0.12" />
    {[[300, G + 60], [560, G + 110]].map(([x, y], i) => { const ph = (t * 0.8 + i * 0.5) % 1; return <ellipse key={i} cx={x} cy={y} rx={20 + ph * 60} ry={(20 + ph * 60) * 0.2} fill="none" stroke={T.soft} strokeWidth="2" opacity={1 - ph} />; })}
    {Array.from({ length: 80 }, (_, i) => { const y = TOP + ((R(k, "y" + i) * 1300 + t * 900) % 1300), x = R(k, "x" + i) * W; return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 60} stroke={T.soft} strokeWidth="2" opacity="0.4" />; })}
    <Things list={[{ what: "plant", x: 110 }, { what: "crate", x: 990 }]} t={t} T={T} k={k + "th"} />
  </g>
);
const NightRoad = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { moon: { x: 820, y: 180, r: 40, crescent: true }, horizon: 760, stars: 70 })}
    <Layer k={k + "c"} items={row(tower, { x0: 300, x1: 780, y: 760, d: 0.15, T, k: k + "c", t, minW: 26, maxW: 50, minH: 40, maxH: 120, lit: 0.4, gap: 2 })} />
    <Hills T={T} y={770} amp={14} d={0.6} k={k} />
    <path d={`M515 760 L565 760 L1300 ${BOT} L-220 ${BOT} Z`} fill={tone(T, 0.75)} />
    {Array.from({ length: 9 }, (_, i) => { const q = (i / 9 + t * 0.25) % 1, y = 760 + q * q * 1050, hw = 2 + q * 14; return <rect key={i} x={540 - hw} y={y} width={hw * 2} height={8 + q * 90} fill={T.text} opacity="0.55" />; })}
    {Array.from({ length: 6 }, (_, i) => { const q = (i / 6 + t * 0.18) % 1, x = 530 - q * 560, y = 760 + q * q * 900; return <g key={i}><circle cx={x} cy={y} r={2 + q * 14} fill={T.gold} /><circle cx={x + 8 + q * 40} cy={y} r={2 + q * 14} fill={T.gold} /></g>; })}
    {Array.from({ length: 6 }, (_, i) => { const q = 1 - ((i / 6 + t * 0.2) % 1), x = 552 + q * 560, y = 760 + q * q * 900; return <g key={"r" + i}><circle cx={x} cy={y} r={2 + q * 12} fill="#ff5a4a" /><circle cx={x + 8 + q * 36} cy={y} r={2 + q * 12} fill="#ff5a4a" /></g>; })}
    <Shade T={T} k={k} from={G + 30} />
    <Sign x={950} T={T} />
  </g>
);
const Cemetery = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { moon: { x: 760, y: 220, r: 56 }, glow: 0.35 })}
    <Hills T={T} y={900} amp={20} d={0.15} k={k} />
    <g transform={`translate(210 ${G - 80})`} fill={tone(T, 0.8)}>
      <path d="M-14 0 L-8 -170 L-70 -270 L-60 -278 L-2 -200 L0 -300 L10 -300 L12 -210 L70 -300 L80 -292 L16 -170 L14 0 Z" />
      <path d="M-50 -236 L-110 -260 M60 -250 L120 -290 M2 -280 L-30 -340" stroke={tone(T, 0.8)} strokeWidth="8" strokeLinecap="round" />
    </g>
    <rect x={-80} y={G - 90} width={W + 160} height={20} fill={tone(T, 0.6)} />
    <rect x={-80} y={G - 72} width={W + 160} height={80} fill={tone(T, 0.7)} />
    {Array.from({ length: 11 }, (_, i) => { const back = i < 6, x = back ? 80 + i * 170 : 160 + (i - 6) * 190, y = back ? G - 56 : G + 6, s = back ? 0.7 : 1; return (
      <g key={i}>
        <ellipse cx={x} cy={y + 8 * s} rx={64 * s} ry={10 * s} fill={tone(T, back ? 0.8 : 0.9)} />
        <rect x={x - 46 * s} y={y - 18 * s} width={92 * s} height={18 * s} rx={8 * s} fill={tone(T, back ? 0.75 : 0.88)} />
        <rect x={x + 30 * s} y={y - 60 * s} width={14 * s} height={46 * s} rx={5 * s} fill={mix(tone(T, 0.6), T.text, 0.2)} />
      </g>); })}
    <Floor T={T} k={k} t={t} y={G + 20} d={0.85} />
    <Bush x={480} y={G - 70} s={0.6} T={T} /><Bush x={920} y={G - 70} s={0.7} T={T} /><Bush x={60} y={G + 10} s={0.8} T={T} />
  </g>
);
const HajjTents = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { sun: { x: 300, y: 500, r: 60 } })}
    <Peaks T={T} y={780} d={0.18} snow={false} pts={[[-40, 120], [200, 260], [380, 160], [600, 300], [820, 180], [1120, 220]]} />
    <rect x={-80} y={780} width={W + 160} height={G - 780} fill={tone(T, 0.35)} />
    {Array.from({ length: 7 }, (_, r) => { const y = 800 + r * r * 6 + r * 22, s = 0.35 + r * 0.14, n = Math.ceil(1240 / (100 * s)); return Array.from({ length: n }, (_, i) => { const x = i * 100 * s + (r % 2) * 50 * s - 80; return <g key={r + "-" + i}><path d={`M${x - 46 * s} ${y} L${x - 30 * s} ${y - 46 * s} L${x} ${y - 66 * s} L${x + 30 * s} ${y - 46 * s} L${x + 46 * s} ${y} Z`} fill={mix(T.text, tone(T, 0.3), 0.12 + (6 - r) * 0.06)} /><line x1={x} y1={y - 66 * s} x2={x} y2={y} stroke={tone(T, 0.5)} strokeWidth={1.2} opacity="0.5" /></g>; }); })}
    <Floor T={T} k={k} t={t} kind="street" d={0.75} />
    {[200, 880].map((x, i) => <g key={"fg" + i}><rect x={x - 4} y={G - 420} width={8} height={420} fill={tone(T, 0.9)} /><path d={"M" + (x + 4) + " " + (G - 420) + " q40 " + (Math.sin(t * 3 + i) * 10).toFixed(1) + " 90 0 l0 54 q-50 " + (Math.sin(t * 3 + i + 1) * 10).toFixed(1) + " -90 0 Z"} fill={pick(T, i ? "#3f7a5c" : "#f1ece2", tone(T, 0.75))} /></g>)}<Things list={[{ what: "water", x: 960 }]} t={t} T={T} k={k + "th"} />
  </g>
);
const Plain = ({ t, T, k }) => (
  <g>
    {sky(T, k, t)}
    <Hills T={T} y={960} amp={22} d={0.2} k={k} />
    <Tree x={820} y={980} s={0.45} fill={tone(T, 0.35)} t={t} />
    <Floor T={T} k={k} t={t} kind="grass" />
    <Flowers k={k} T={T} /><g fill={pick(T, "#a8a08e", tone(T, 0.9))}><ellipse cx={240} cy={G + 30} rx={46} ry={20} /><ellipse cx={290} cy={G + 36} rx={26} ry={12} /><ellipse cx={760} cy={G + 80} rx={36} ry={16} /></g>
  </g>
);
const DesertRoad = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { sun: { x: 540, y: 700, r: 70 }, moon: { x: 760, y: 200, r: 40, crescent: true }, horizon: 790 })}
    <Hills T={T} y={790} amp={30} d={0.2} k={k} />
    <rect x={-80} y={800} width={W + 160} height={BOT - 800} fill={tone(T, 0.55)} />
    <path d={`M530 790 L550 790 L1100 ${BOT} L-20 ${BOT} Z`} fill={tone(T, 0.85)} />
    {Array.from({ length: 8 }, (_, i) => { const q = (i / 8 + t * 0.15) % 1, y = 790 + q * q * 1000, hw = 1 + q * 10; return <rect key={i} x={540 - hw} y={y} width={hw * 2} height={6 + q * 70} fill={T.gold} opacity="0.6" />; })}
    {Array.from({ length: 7 }, (_, i) => { const q = (i + 1) / 7, x = 600 + q * q * 700, y = 790 + q * q * 360, h = 20 + q * q * 300; return <g key={i} fill={tone(T, 0.8)}><rect x={x} y={y - h} width={3 + q * 8} height={h} /><rect x={x - q * 30} y={y - h} width={q * 66} height={3 + q * 6} /></g>; })}
    <Shade T={T} k={k} from={G + 20} />
    <Sign x={990} y={G + 40} T={T} /><Bush x={150} y={G + 10} s={0.6} T={T} c={pick(T, "#9a8f5a", tone(T, 0.85))} /><Bush x={330} y={G - 20} s={0.4} T={T} c={pick(T, "#9a8f5a", tone(T, 0.8))} />
  </g>
);
const River = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { moon: { x: 700, y: 240, r: 48 }, horizon: 860 })}
    <rect x={-80} y={830} width={W + 160} height={40} fill={tone(T, 0.3)} />
    {[60, 170, 300, 690, 800, 950].map((x, i) => <Palm key={i} x={x} y={840} s={0.45 + (i % 2) * 0.1} fill={tone(T, 0.3)} t={t} i={i} />)}
    <rect x={-80} y={866} width={W + 160} height={150} fill={T.sky[1]} />
    <rect x={-80} y={866} width={W + 160} height={150} fill={T.glow} opacity="0.18" />
    {Array.from({ length: 10 }, (_, i) => <line key={i} x1={600 + Math.sin(t * 1.4 + i) * 40 + (i % 3) * 40} y1={880 + i * 13} x2={680 + Math.sin(t * 1.4 + i) * 40 + (i % 3) * 40} y2={880 + i * 13} stroke={T.text} strokeWidth="2" opacity="0.35" />)}
    <g transform={`translate(${260 + Math.sin(t * 0.4) * 30} ${960 + Math.sin(t * 1.6) * 4})`} fill={tone(T, 0.8)}><path d="M-110 0 Q-70 24 0 24 Q70 24 120 -14 L90 4 Q0 8 -100 -6 Z" /><line x1={30} y1={4} x2={90} y2={-120} stroke={tone(T, 0.8)} strokeWidth="4" /></g>
    <path d={`M-80 1010 Q300 990 600 1012 T1160 1000 L1160 ${BOT} L-80 ${BOT} Z`} fill={tone(T, 0.85)} />
    {Array.from({ length: 30 }, (_, i) => { const x = R(k, "rx" + i) * W, h = 40 + R(k, "rh" + i) * 60, sw = Math.sin(t + i) * 5; return <path key={i} d={`M${x} ${G} q${sw} ${-h / 2} ${sw * 2} ${-h}`} stroke={tone(T, 0.9)} strokeWidth="4" fill="none" />; })}
    <Floor T={T} k={k} t={t} d={0.88} />
    <g fill={pick(T, "#8a5a32", tone(T, 0.9))}><rect x={-40} y={1000} width={260} height={16} />{[0, 70, 140, 200].map((x) => <rect key={x} x={x} y={1000} width={12} height={70} />)}</g><Things list={[{ what: "jars", x: 920 }]} t={t} T={T} k={k + "th"} />
  </g>
);
const Park = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { stars: 30 })}
    <Layer k={k + "a"} items={row(tower, { d: 0.12, T, k: k + "a", t, minW: 100, maxW: 160, minH: 260, maxH: 480, lit: 0.2, gap: 40 })} />
    {[[80, 1.15, 0.6], [330, 0.85, 0.45], [760, 1, 0.5], [1000, 1.2, 0.65]].map(([x, s, d], i) => <Tree key={i} x={x} y={G - 40} s={s} fill={tone(T, d)} t={t} i={i} />)}
    <rect x={-80} y={G - 50} width={W + 160} height={60} fill={tone(T, 0.6)} />
    <g fill={tone(T, 0.92)}><rect x={560} y={G - 70} width={200} height={10} /><rect x={560} y={G - 110} width={200} height={8} /><rect x={574} y={G - 70} width={8} height={70} /><rect x={736} y={G - 70} width={8} height={70} /><rect x={574} y={G - 112} width={6} height={44} /><rect x={738} y={G - 112} width={6} height={44} /></g>
    <Lamp x={480} h={320} T={T} fill={tone(T, 0.95)} k={k + "l"} t={t} />
    <Floor T={T} k={k} t={t} kind="grass" />
    <Flowers k={k} T={T} n={30} /><Things list={[{ what: "plant", x: 220 }, { what: "plant", x: 930 }]} t={t} T={T} k={k + "th"} />
  </g>
);
const Ruins = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { sun: { x: 540, y: 820, r: 80 }, moon: { x: 300, y: 260, r: 50 } })}
    <Hills T={T} y={900} amp={20} d={0.15} k={k} />
    <g fill={tone(T, 0.55)}>
      <path d={archPath(380, 700, 960, 640, 520) + " L640 960 L640 690 Q540 600 440 690 L440 960 Z"} />
      <rect x={366} y={940} width={348} height={30} />
    </g>
    <g fill={tone(T, 0.85)}>
      {[[80, 520], [210, 380], [850, 460], [980, 300]].map(([x, h], i) => <g key={i}><rect x={x - 30} y={G - h} width={60} height={h} /><rect x={x - 42} y={G - h - 20} width={84} height={22} />{i % 2 ? <path d={`M${x - 30} ${G - h - 20} l20 -30 l14 24 l26 -18 v24 Z`} /> : <rect x={x - 42} y={G - 18} width={84} height={18} />}</g>)}
      {[[320, 30], [700, 22], [560, 16]].map(([x, r], i) => <rect key={i} x={x} y={G - r * 1.4} width={r * 3} height={r * 1.4} rx={6} transform={`rotate(${i * 9 - 8} ${x} ${G})`} />)}
    </g>
    <Floor T={T} k={k} t={t} kind="sand" />
    {[[80, 520], [210, 380], [850, 460], [980, 300]].map(([x, h], i) => <g key={"vn" + i} fill={pick(T, "#6f9a5a", tone(T, 0.7))}>{Array.from({ length: 7 }, (_, j) => <circle key={j} cx={x - 30 + Math.sin(j * 1.7 + i) * 24} cy={G - j * (h / 9)} r={8 + (j % 3) * 4} />)}</g>)}<Bush x={500} y={G} s={0.5} T={T} />
  </g>
);
const Cave = ({ t, T, k }) => {
  const hole = `M180 ${G} C150 860 140 600 230 420 C300 260 420 170 560 180 C720 190 830 300 880 480 C930 660 920 880 900 ${G} Z`;
  return (
    <g>
      {sky(T, k, t, { stars: 90, moon: { x: 560, y: 420, r: 46, crescent: true } })}
      <Hills T={T} y={900} amp={50} d={0.25} k={k} />
      <path d={`M-80 ${TOP - 40} L${W + 80} ${TOP - 40} L${W + 80} ${BOT} L-80 ${BOT} Z ` + hole} fill={tone(T, 0.92)} fillRule="evenodd" />
      <path d={hole} fill="none" stroke={T.gold} strokeWidth="3" opacity="0.35" />
      {[[260, 300, 40], [820, 360, 30], [540, 190, 26]].map(([x, y, h], i) => <path key={i} d={`M${x - 14} ${y} L${x} ${y + h} L${x + 14} ${y} Z`} fill={tone(T, 0.92)} />)}
      <Floor T={T} k={k} t={t} d={0.9} />
      <g stroke={pick(T, "#ffffff", T.text)} strokeWidth="1.6" fill="none" opacity="0.6">{Array.from({ length: 8 }, (_, i) => { const a = Math.PI * 0.5 + (i / 7) * Math.PI * 0.5; return <line key={i} x1={232} y1={430} x2={232 + Math.cos(a) * 180} y2={430 + Math.sin(a) * 180} />; })}{[40, 80, 120, 160].map((r) => <path key={r} d={Array.from({ length: 8 }, (_, i) => { const a = Math.PI * 0.5 + (i / 7) * Math.PI * 0.5; return (i ? "L" : "M") + (232 + Math.cos(a) * r).toFixed(1) + " " + (430 + Math.sin(a) * r).toFixed(1); }).join(" ")} />)}</g><Bush x={240} y={G} s={0.45} T={T} /><Bush x={860} y={G} s={0.5} T={T} />
    </g>
  );
};
const Haram = ({ t, T, k }) => {
  const cx = 540, cy = 900, people = [];
  for (let i = 0; i < 120; i++) { const a = R(k, "a" + i) * Math.PI * 2 - t * (0.12 + R(k, "v" + i) * 0.05), rr = 0.55 + R(k, "r" + i) * 0.45; people.push({ x: cx + Math.cos(a) * 330 * rr, y: cy + 20 + Math.sin(a) * 70 * rr, front: Math.sin(a) > 0, c: R(k, "c" + i) > 0.25 }); }
  const dot = (p, i) => <g key={i} fill={p.c ? T.text : tone(T, 0.8)} opacity="0.85"><rect x={p.x - 3} y={p.y - 16} width={6} height={14} rx={3} /><circle cx={p.x} cy={p.y - 19} r={3} /></g>;
  return (
    <g>
      {sky(T, k, t, { moon: { x: 840, y: 140, r: 36, crescent: true }, glow: 0.6 })}
      <rect x={-80} y={560} width={W + 160} height={260} fill={tone(T, 0.3)} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={archPath(-60 + i * 100, 10 + i * 100, 820, 690, 650) + " Z"} fill={T.gold} opacity={0.3 + 0.15 * litO(k, i, t)} />)}
      {[40, 260, 820, 1040].map((x, i) => <g key={i} fill={tone(T, 0.2)}><rect x={x - 14} y={300} width={28} height={260} /><path d={`M${x - 14} 300 L${x} 240 L${x + 14} 300 Z`} /><rect x={x - 20} y={380} width={40} height={10} /></g>)}
      <rect x={-80} y={820} width={W + 160} height={260} fill={mix(tone(T, 0.3), T.text, 0.35)} />
      <Glow id={k + "kg"} color={T.glow} cx={cx} cy={820} r={360} o={0.4} />
      {people.filter((p) => !p.front).map(dot)}
      <path d={`M${cx - 100} ${cy} L${cx - 100} ${cy - 210} L${cx + 40} ${cy - 230} L${cx + 120} ${cy - 206} L${cx + 120} ${cy - 8} L${cx + 40} ${cy + 10} Z`} fill="#0a0a0c" />
      <path d={`M${cx + 40} ${cy - 230} L${cx + 40} ${cy + 10}`} stroke="#1c1c20" strokeWidth="2" />
      <path d={`M${cx - 100} ${cy - 160} L${cx + 40} ${cy - 176} L${cx + 120} ${cy - 154} L${cx + 120} ${cy - 140} L${cx + 40} ${cy - 162} L${cx - 100} ${cy - 146} Z`} fill={T.gold} />
      <path d={`M${cx + 68} ${cy - 120} L${cx + 96} ${cy - 112} L${cx + 96} ${cy - 50} L${cx + 68} ${cy - 56} Z`} fill={T.gold} opacity="0.85" />
      {people.filter((p) => p.front).map(dot)}
      <Floor T={T} k={k} t={t} kind="tiles" d={0.5} />
      <Pigeons k={k + "pg"} t={t} T={T} />
    </g>
  );
};
const Madinah = ({ t, T, k }) => {
  const green = mix("#2f8a57", tone(T, 0.4), 0.25);
  return (
    <g>
      {sky(T, k, t, { moon: { x: 220, y: 160, r: 40 } })}
      <g fill={tone(T, 0.25)}>
        <rect x={-80} y={700} width={W + 160} height={200} />
        {[120, 340, 760, 960].map((x, i) => <g key={i}><rect x={x - 16} y={300 + (i % 2) * 60} width={32} height={420} /><rect x={x - 24} y={420 + (i % 2) * 60} width={48} height={12} /><path d={`M${x - 16} ${300 + (i % 2) * 60} L${x} ${230 + (i % 2) * 60} L${x + 16} ${300 + (i % 2) * 60} Z`} /></g>)}
      </g>
      <rect x={540} y={560} width={150} height={150} fill={tone(T, 0.3)} />
      <path d="M545 566 C545 470 585 450 615 410 C645 450 685 470 685 566 Z" fill={green} />
      <rect x={612} y={380} width={6} height={36} fill={T.gold} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={archPath(-40 + i * 120, 20 + i * 120, 900, 790, 760) + " Z"} fill={T.gold} opacity={0.35 + 0.2 * litO(k, i, t)} />)}
      <rect x={-80} y={900} width={W + 160} height={180} fill={mix(tone(T, 0.3), T.text, 0.3)} />
      {[[140, 0.9], [540, 1.1], [940, 0.9]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${G - 20}) scale(${s})`}><rect x={-5} y={-300} width={10} height={300} fill={tone(T, 0.8)} /><path d="M-230 -250 L0 -310 L230 -250 L200 -236 L0 -286 L-200 -236 Z" fill={mix(T.text, tone(T, 0.5), 0.25)} /></g>)}
      <Floor T={T} k={k} t={t} kind="tiles" d={0.5} />
      <Pigeons k={k + "pg"} t={t} T={T} ground />
    </g>
  );
};
const Rooftop = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { stars: 120, moon: { x: 780, y: 170, r: 50 } })}
    <Layer k={k + "a"} items={row(arabHouse, { d: 0.25, T, k: k + "a", t, minW: 160, maxW: 240, minH: 120, maxH: 260, lit: 0.4, gap: 10, y: 880 })} />
    <MosqueSil x={300} y={880} s={0.45} fill={tone(T, 0.25)} T={T} t={t} />
    <rect x={-80} y={880} width={W + 160} height={30} fill={tone(T, 0.6)} />
    <rect x={-80} y={900} width={W + 160} height={110} fill={tone(T, 0.85)} />
    <g fill={tone(T, 0.92)}><rect x={820} y={760} width={150} height={130} rx={14} /><rect x={834} y={890} width={10} height={40} /><rect x={946} y={890} width={10} height={40} /></g>
    <line x1={60} y1={800} x2={560} y2={820} stroke={tone(T, 0.9)} strokeWidth="2" />
    {[120, 210, 330, 440].map((x, i) => <path key={i} d={`M${x} ${802 + i * 4} h${50 + (i % 2) * 20} v${60 + (i % 3) * 20} h-${50 + (i % 2) * 20} Z`} fill={mix(T.text, tone(T, 0.5), 0.4)} opacity="0.7" transform={`rotate(${Math.sin(t + i) * 3} ${x} ${802 + i * 4})`} />)}
    <Floor T={T} k={k} t={t} y={1010} d={0.8} kind="tiles" />
    <g><path d="M40 760 Q300 820 560 770 Q800 730 1040 780" fill="none" stroke={T.line} strokeWidth="2" />{Array.from({ length: 14 }, (_, i) => { const x = 60 + i * 70, y = i < 7 ? 760 + Math.sin((i / 7) * Math.PI) * 40 : 770 + Math.sin(((i - 7) / 7) * Math.PI) * 18; return <circle key={i} cx={x} cy={y + 8} r={6} fill={["#e0b25a", "#d97c6a", "#7fb6c8"][i % 3]} opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />; })}</g><Things list={[{ what: "plant", x: 640 }, { what: "plant", x: 740, s: 0.8 }]} t={t} T={T} k={k + "th"} />
  </g>
);
const Station = ({ t, T, k }) => {
  const tx = ((t * 260) % 2400) - 1400;
  return (
    <g>
      {sky(T, k, t, { stars: 20 })}
      <Layer k={k + "a"} items={row(tower, { d: 0.15, T, k: k + "a", t, minW: 100, maxW: 160, minH: 200, maxH: 400, lit: 0.25, gap: 20, y: 800 })} />
      <g transform={`translate(${tx} 0)`}>
        {Array.from({ length: 4 }, (_, i) => <g key={i}><rect x={i * 420} y={640} width={400} height={170} rx={20} fill={tone(T, 0.55)} />{Array.from({ length: 6 }, (_, j) => <rect key={j} x={i * 420 + 24 + j * 62} y={672} width={44} height={50} rx={6} fill={T.gold} opacity="0.75" />)}</g>)}
      </g>
      <rect x={-80} y={810} width={W + 160} height={14} fill={tone(T, 0.7)} />
      <rect x={-80} y={530} width={W + 160} height={40} fill={tone(T, 0.88)} />
      {[100, 420, 740, 1060].map((x) => <rect key={x} x={x - 10} y={560} width={20} height={G - 560} fill={tone(T, 0.9)} />)}
      <g transform="translate(540 600)"><circle r={34} fill={tone(T, 0.92)} stroke={T.gold} strokeWidth="3" /><line x1={0} y1={0} x2={0} y2={-22} stroke={T.text} strokeWidth="3" transform={`rotate(${t * 30})`} /><line x1={0} y1={0} x2={16} y2={0} stroke={T.text} strokeWidth="3" /></g>
      <rect x={-80} y={824} width={W + 160} height={G - 824} fill={tone(T, 0.75)} />
      <rect x={-80} y={G - 14} width={W + 160} height={14} fill={T.gold} opacity="0.4" />
      <Floor T={T} k={k} t={t} kind="tiles" d={0.8} />
      {[100, 420, 740].map((x, i) => <rect key={"po" + i} x={x + 14} y={620} width={70} height={100} fill={pick(T, ["#b5532f", "#3f7a5c", "#e0b25a"][i], tone(T, 0.7))} stroke={tone(T, 0.95)} strokeWidth="4" />)}<Things list={[{ what: "bench", x: 600 }]} t={t} T={T} k={k + "th"} />
    </g>
  );
};
const SchoolYard = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { sun: { x: 200, y: 200, r: 50 }, moon: { x: 200, y: 200, r: 40, crescent: true } })}
    <rect x={160} y={560} width={760} height={360} fill={wall(T, 0.45)} />
    <rect x={150} y={540} width={780} height={24} fill={tone(T, 0.6)} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={190 + (i % 6) * 120} y={600 + Math.floor(i / 6) * 150} width={80} height={90} fill={R(k, "w" + i) < 0.5 ? T.gold : tone(T, 0.6)} opacity={R(k, "w" + i) < 0.5 ? 0.7 : 1} />)}
    <path d={archPath(490, 590, 920, 860, 830) + " Z"} fill={tone(T, 0.8)} />
    <rect x={980} y={380} width={8} height={G - 380} fill={tone(T, 0.8)} />
    {[[60, 0.9], [1020, 0.7]].map(([x, s], i) => <Tree key={i} x={x} y={G - 40} s={s} fill={tone(T, 0.7)} t={t} i={i} />)}
    <g fill={tone(T, 0.9)}>{Array.from({ length: 27 }, (_, i) => <rect key={i} x={-20 + i * 42} y={G - 110} width={6} height={110} />)}<rect x={-40} y={G - 110} width={W + 80} height={8} /></g>
    <Floor T={T} k={k} t={t} kind="plain" />
    <path d={"M988 380 q50 " + (Math.sin(t * 3) * 10).toFixed(1) + " 110 0 l0 66 q-60 " + (Math.sin(t * 3 + 1) * 10).toFixed(1) + " -110 0 Z"} fill={pick(T, "#3f7a5c", tone(T, 0.75))} /><Things list={[{ what: "plant", x: 400 }, { what: "plant", x: 680 }]} t={t} T={T} k={k + "th"} />
  </g>
);

// =============================== INSIDE ===============================
const Home = ({ t, T, k }) => (
  <g>
    <Room T={T} k={k} floor="wood" />
    <path d={archPath(400, 680, 600, 300, 200) + " Z"} fill={T.sky[0]} />
    <circle cx={600} cy={330} r={40} fill={isLight(T) ? mix(T.gold, "#fff3c4", 0.6) : mix(T.text, T.gold, 0.3)} />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={420 + R(k, "x" + i) * 240} cy={240 + R(k, "y" + i) * 340} r={1.8} fill={T.text} opacity="0.8" />)}
    <path d={archPath(400, 680, 600, 300, 200)} fill="none" stroke={tone(T, 0.85)} strokeWidth="14" />
    <path d="M380 190 Q440 400 386 620 L356 620 L356 190 Z M700 190 Q640 400 694 620 L724 620 L724 190 Z" fill={isLight(T) ? "#b5532f" : tone(T, 0.75)} opacity={isLight(T) ? 0.75 : 1} />
    <rect x={346} y={180} width={388} height={12} rx={6} fill={tone(T, 0.9)} />
    <circle cx={850} cy={330} r={56} fill={mix(tone(T, 0.6), T.gold, 0.35)} /><circle cx={850} cy={330} r={44} fill="none" stroke={T.gold} strokeWidth="4" /><path d={octa(850, 330, 26)} fill={T.gold} />
    <line x1={540} y1={210} x2={540} y2={600} stroke={tone(T, 0.85)} strokeWidth="8" /><line x1={400} y1={420} x2={680} y2={420} stroke={tone(T, 0.85)} strokeWidth="8" />
    <rect x={380} y={600} width={320} height={16} fill={tone(T, 0.7)} />
    <Shaft T={T} k={k} pts={[[400, 600], [680, 600], [760, 1000], [300, 1000]]} o={0.12} />
    <g fill={tone(T, 0.85)}><rect x={200} y={360} width={150} height={10} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={210 + i * 26} y={300 + (i % 2) * 12} width={20} height={60 - (i % 2) * 12} />)}</g>
    <rect x={288} y={318} width={20} height={42} fill={T.gold} />
    <Glow id={k + "lg"} color={T.gold} cx={820} cy={640} r={260} o={0.5 + 0.06 * Math.sin(t * 2)} />
    <g fill={tone(T, 0.9)}><rect x={816} y={650} width={8} height={260} /><rect x={790} y={900} width={60} height={12} /></g>
    <path d="M790 600 L850 600 L838 650 L802 650 Z" fill={T.gold} />
    <g fill={tone(T, 0.88)}><rect x={180} y={790} width={440} height={90} rx={16} /><rect x={180} y={740} width={440} height={70} rx={20} /><rect x={160} y={760} width={40} height={130} rx={12} /><rect x={600} y={760} width={40} height={130} rx={12} /></g>
    {[[230, "#b5532f"], [330, "#e0b25a"], [440, "#5f8f8a"], [540, "#b5532f"]].map(([x, c], i) => <rect key={"cu" + i} x={x} y={712} width={74} height={56} rx={18} fill={isLight(T) ? c : mix(tone(T, 0.7), T.gold, 0.2)} transform={`rotate(${i % 2 ? 6 : -6} ${x + 37} 740)`} />)}
    <ellipse cx={540} cy={1010} rx={360} ry={50} fill={T.gold} opacity="0.18" />
    <ellipse cx={540} cy={1010} rx={300} ry={36} fill="none" stroke={T.gold} strokeWidth="3" strokeDasharray="18 12" opacity="0.5" />
    <ellipse cx={540} cy={1010} rx={360} ry={50} fill="none" stroke={T.gold} strokeWidth="3" opacity="0.5" />
  </g>
);
const Bedroom = ({ t, T, k }) => (
  <g>
    <Room T={T} k={k} floor="wood" />
    <rect x={220} y={240} width={240} height={300} fill={T.sky[0]} />
    <circle cx={370} cy={330} r={34} fill={pick(T, mix(T.gold, "#fff3c4", 0.6), mix(T.text, T.gold, 0.3))} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={twinkle(240 + R(k, "a" + i) * 200, 260 + R(k, "b" + i) * 260, 5)} fill={T.text} opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)}
    <rect x={220} y={240} width={240} height={300} fill="none" stroke={tone(T, 0.85)} strokeWidth="12" /><line x1={340} y1={240} x2={340} y2={540} stroke={tone(T, 0.85)} strokeWidth="6" />
    <path d="M200 230 Q260 400 210 560 L180 560 L180 230 Z M480 230 Q420 400 470 560 L500 560 L500 230 Z" fill={tone(T, 0.75)} />
    <Shaft T={T} k={k} pts={[[220, 540], [460, 540], [600, 1000], [260, 1000]]} o={0.1} />
    <g fill={tone(T, 0.88)}><rect x={540} y={640} width={60} height={300} rx={10} /><rect x={540} y={800} width={400} height={110} rx={10} /><rect x={560} y={900} width={14} height={60} /><rect x={900} y={900} width={14} height={60} /></g>
    <rect x={600} y={760} width={120} height={50} rx={22} fill={mix(T.text, tone(T, 0.5), 0.45)} />
    <path d="M700 790 Q840 760 940 800 L940 860 L700 860 Z" fill={mix(tone(T, 0.6), T.gold, 0.2)} />
    <Glow id={k + "nl"} color={T.gold} cx={880} cy={640} r={140} o={0.55} />
    <rect x={840} y={700} width={80} height={100} fill={tone(T, 0.9)} />
    <path d="M856 700 L904 700 L896 650 L864 650 Z" fill={T.gold} />
    <ellipse cx={420} cy={1010} rx={300} ry={40} fill={pick(T, "#b5532f", mix(tone(T, 0.6), T.gold, 0.2))} opacity="0.6" /><g><rect x={640} y={300} width={140} height={110} fill={mix(tone(T, 0.6), T.gold, 0.25)} stroke={tone(T, 0.9)} strokeWidth="8" /><path d={octa(710, 355, 30)} fill={T.gold} /></g>
  </g>
);
const Iftar = ({ t, T, k }) => (
  <g>
    <Room T={T} k={k} floor="carpet" back={820} />
    <path d={archPath(470, 610, 700, 560, 500) + " Z"} fill={T.sky[0]} />
    <path d="M532 540 a16 16 0 1 0 22 -14 a12 12 0 1 1 -22 14" fill={T.gold} />
    <path d={archPath(470, 610, 700, 560, 500)} fill="none" stroke={tone(T, 0.85)} strokeWidth="10" />
    <path d="M420 560 L462 566 L462 700 L420 706 Z M660 560 L618 566 L618 700 L660 706 Z" fill={isLight(T) ? "#3f7a5c" : tone(T, 0.8)} />
    {Array.from({ length: 7 }, (_, i) => <rect key={"fc" + i} x={200 + i * 98} y={766} width={86} height={58} rx={16} fill={isLight(T) ? ["#b5532f", "#e0b25a", "#3f7a5c", "#9c6f86"][i % 4] : mix(tone(T, 0.7), T.gold, 0.15 + (i % 2) * 0.1)} />)}
    <rect x={190} y={810} width={700} height={14} rx={6} fill={tone(T, 0.8)} />
    {[[300, 230], [540, 180], [780, 240]].map(([x, l], i) => (
      <g key={i} transform={`rotate(${Math.sin(t + i) * 2.5} ${x} 40)`}>
        <line x1={x} y1={40} x2={x} y2={l} stroke={T.line} strokeWidth="2" />
        <Glow id={k + "l" + i} color={T.gold} cx={x} cy={l + 50} r={130} o={0.55} />
        <path d={`M${x - 26} ${l} L${x + 26} ${l} L${x + 38} ${l + 50} L${x + 22} ${l + 100} L${x - 22} ${l + 100} L${x - 38} ${l + 50} Z`} fill={T.gold} opacity="0.9" />
        <path d={`M${x - 10} ${l - 14} L${x} ${l - 26} L${x + 10} ${l - 14} Z`} fill={T.gold} />
      </g>
    ))}
    <ellipse cx={540} cy={G + 20} rx={500} ry={70} fill={mix(tone(T, 0.5), T.gold, 0.2)} stroke={T.gold} strokeWidth="3" />
    <ellipse cx={330} cy={G + 10} rx={76} ry={20} fill={tone(T, 0.85)} />
    {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={286 + i * 13} cy={G - 2 - (i % 2) * 6} rx={10} ry={6} fill="#5a2a10" />)}
    <path d={`M518 ${G - 70} L562 ${G - 70} L572 ${G + 10} L508 ${G + 10} Z`} fill={T.soft} opacity="0.7" />
    <ellipse cx={750} cy={G + 10} rx={92} ry={24} fill={tone(T, 0.85)} /><ellipse cx={750} cy={G} rx={72} ry={16} fill={T.gold} opacity="0.7" />
    {Array.from({ length: 4 }, (_, i) => { const ph = (t * 0.4 + i / 4) % 1; return <path key={i} d={`M${730 + i * 12} ${G - 14 - ph * 120} q8 -14 0 -28`} fill="none" stroke={T.text} strokeWidth="3" opacity={(1 - ph) * 0.6} />; })}
  </g>
);
const Classroom = ({ t, T, k }) => (
  <g>
    <Room T={T} k={k} floor="tiles" />
    <rect x={220} y={230} width={480} height={290} fill={mix("#163024", tone(T, 0.6), 0.2)} stroke={tone(T, 0.85)} strokeWidth="12" />
    <path d={octa(360, 375, 80)} fill="none" stroke="#e8efe6" strokeWidth="3" />
    <circle cx={560} cy={375} r={80} fill="none" stroke="#e8efe6" strokeWidth="3" />
    <rect x={220} y={520} width={480} height={12} fill={tone(T, 0.8)} />
    <rect x={760} y={240} width={120} height={300} fill={T.gold} opacity="0.4" stroke={tone(T, 0.85)} strokeWidth="8" />
    <Shaft T={T} k={k} pts={[[760, 540], [880, 540], [960, 1000], [600, 1000]]} o={0.16} />
    <g fill={tone(T, 0.9)}>{[150, 440, 730].map((x, i) => <g key={i}><rect x={x} y={900} width={210} height={14} /><rect x={x + 10} y={914} width={10} height={106} /><rect x={x + 190} y={914} width={10} height={106} /></g>)}</g>
    <g><circle cx={460} cy={160} r={34} fill={tone(T, 0.95)} stroke={tone(T, 0.8)} strokeWidth="6" /><line x1={460} y1={160} x2={460} y2={138} stroke={T.text} strokeWidth="4" /><line x1={460} y1={160} x2={476} y2={168} stroke={T.text} strokeWidth="3" /></g><Things list={[{ what: "plant", x: 960 }]} t={t} T={T} k={k + "th"} s={0.95} />
  </g>
);
const Library = ({ t, T, k }) => (
  <g>
    <Room T={T} k={k} floor="wood" />
    {Array.from({ length: 5 }, (_, r) => (
      <g key={r}>
        <rect x={170} y={180 + r * 140} width={740} height={10} fill={tone(T, 0.85)} />
        {Array.from({ length: 24 }, (_, i) => { const h = 70 + R(k, r + "h" + i) * 50, w = 18 + R(k, r + "w" + i) * 10, c = R(k, r + "c" + i); return <rect key={i} x={180 + i * 30} y={180 + r * 140 - h} width={w} height={h} fill={c > 0.85 ? T.gold : c > 0.5 ? tone(T, 0.7) : tone(T, 0.5)} />; })}
      </g>
    ))}
    <Glow id={k + "g"} color={T.gold} cx={540} cy={880} r={320} o={0.45 + 0.05 * Math.sin(t * 2)} />
    <g fill={tone(T, 0.9)}><rect x={360} y={920} width={360} height={16} /><rect x={380} y={936} width={12} height={130} /><rect x={688} y={936} width={12} height={130} /><rect x={600} y={830} width={6} height={90} /></g>
    <path d="M570 830 L636 830 L622 800 L584 800 Z" fill={T.gold} />
    <Things list={[{ what: "plant", x: 90 }, { what: "plant", x: 990 }]} t={t} T={T} k={k + "th"} s={0.95} /><ellipse cx={540} cy={1030} rx={330} ry={36} fill={pick(T, "#8a3b2e", mix(tone(T, 0.6), T.gold, 0.2))} opacity="0.5" />
  </g>
);
const Hospital = ({ t, T, k }) => {
  const pts = [];
  for (let x = 0; x <= 200; x += 4) { const ph = (x / 200 + t * 0.8) % 1; pts.push([680 + x, 330 - (ph > 0.45 && ph < 0.5 ? 60 : ph > 0.5 && ph < 0.55 ? -30 : 0)]); }
  return (
    <g>
      <Room T={T} k={k} floor="tiles" d={0.25} />
      <rect x={220} y={220} width={260} height={320} fill={T.sky[0]} stroke={tone(T, 0.8)} strokeWidth="10" />
      <Shaft T={T} k={k} pts={[[220, 540], [480, 540], [600, 1000], [240, 1000]]} o={0.12} />
      <rect x={660} y={250} width={240} height={160} rx={12} fill={tone(T, 0.9)} stroke={tone(T, 0.7)} strokeWidth="3" />
      <path d={poly(pts)} fill="none" stroke="#5fe08a" strokeWidth="4" />
      <g fill={tone(T, 0.88)}><rect x={300} y={830} width={560} height={30} /><rect x={320} y={860} width={12} height={110} /><rect x={830} y={860} width={12} height={110} /><rect x={300} y={720} width={18} height={150} /></g>
      <rect x={300} y={800} width={560} height={34} rx={8} fill={mix(T.text, tone(T, 0.5), 0.4)} />
      <rect x={330} y={770} width={130} height={40} rx={18} fill={mix(T.text, tone(T, 0.5), 0.3)} />
      <g fill={tone(T, 0.85)}><rect x={950} y={420} width={8} height={560} /><rect x={920} y={420} width={68} height={8} /></g>
      <rect x={932} y={430} width={40} height={70} rx={10} fill={T.soft} opacity="0.6" />
      <path d="M560 200 Q600 420 566 700 L540 700 L540 200 Z" fill={pick(T, "#7fb6c8", tone(T, 0.8))} opacity="0.8" /><Things list={[{ what: "plant", x: 160 }]} t={t} T={T} k={k + "th"} s={0.95} />
    </g>
  );
};
const Courtyard = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { moon: { x: 540, y: 60, r: 36, crescent: true } })}
    <rect x={-80} y={240} width={W + 160} height={G - 240} fill={wall(T, 0.4)} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={archPath(-30 + i * 190, 120 + i * 190, 560, 380, 320) + " Z"} fill={tone(T, 0.7)} />)}
    {Array.from({ length: 6 }, (_, i) => <path key={"w" + i} d={archPath(10 + i * 190, 80 + i * 190, 520, 450, 420) + " Z"} fill={T.gold} opacity={0.65 * litO(k, i, t)} />)}
    <rect x={-80} y={560} width={W + 160} height={20} fill={tone(T, 0.6)} />
    {Array.from({ length: 6 }, (_, i) => <path key={"g" + i} d={archPath(-30 + i * 190, 120 + i * 190, G, 820, 740) + " Z"} fill={tone(T, 0.75)} />)}
    <Tree x={260} y={G - 10} s={1.15} fill={tone(T, 0.85)} t={t} />
    <rect x={640} y={G - 40} width={220} height={40} fill={tone(T, 0.85)} stroke={T.gold} strokeWidth="3" /><rect x={742} y={G - 100} width={16} height={60} fill={tone(T, 0.85)} />
    {Array.from({ length: 8 }, (_, i) => { const ph = (t * 1.2 + i / 8) % 1; return <circle key={i} cx={750 + (i % 2 ? 1 : -1) * ph * 70} cy={G - 100 - 50 * Math.sin(ph * Math.PI) + ph * 60} r={4} fill={T.soft} opacity={1 - ph * 0.5} />; })}
    <Floor T={T} k={k} t={t} kind="tiles" d={0.6} />
    <Things list={[{ what: "plant", x: 590 }, { what: "plant", x: 920 }, { what: "jars", x: 110 }]} t={t} T={T} k={k + "th"} />
  </g>
);
const MosqueHall = ({ t, T, k }) => (
  <g>
    <Room T={T} k={k} floor="carpet" back={860} x0={130} x1={950} d={0.3} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={archPath(130 + i * 164, 294 + i * 164, 860, 420, 340)} fill="none" stroke={tone(T, 0.75)} strokeWidth="20" />)}
    <path d={archPath(470, 610, 860, 640, 560) + " Z"} fill={T.gold} opacity="0.3" />
    <path d={archPath(470, 610, 860, 640, 560)} fill="none" stroke={T.gold} strokeWidth="6" />
    <path d={octa(540, 700, 30)} fill="none" stroke={T.gold} strokeWidth="3" />
    <g fill={tone(T, 0.8)}><path d="M740 860 L740 660 L760 660 L840 860 Z" />{[0, 1, 2, 3].map((i) => <rect key={i} x={760 + i * 20} y={700 + i * 40} width={40} height={8} />)}</g>
    <line x1={540} y1={40} x2={540} y2={200} stroke={T.line} strokeWidth="2" />
    <Glow id={k + "ch"} color={T.gold} cx={540} cy={240} r={260} o={0.55} />
    <ellipse cx={540} cy={230} rx={150} ry={26} fill="none" stroke={T.gold} strokeWidth="5" />
    {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <circle key={i} cx={540 + Math.cos(a) * 150} cy={230 + Math.sin(a) * 26} r={7} fill={T.gold} opacity={0.7 + 0.3 * Math.sin(t * 2 + i)} />; })}
    {[60, 1020].map((x) => <rect key={x} x={x - 30} y={TOP} width={60} height={G - TOP} fill={tone(T, 0.88)} />)}
    <HangLamp x={300} l={300} t={t} T={T} k={k + "h1"} /><HangLamp x={780} l={300} t={t} T={T} k={k + "h2"} i={1} /><g>{[0, 1].map((r) => <g key={r}><rect x={170} y={720 + r * 70} width={150} height={10} fill={tone(T, 0.85)} />{Array.from({ length: 7 }, (_, i) => <rect key={i} x={176 + i * 20} y={672 + r * 70} width={16} height={48} fill={pick(T, ["#3f7a5c", "#8a3b2e", "#e0b25a"][i % 3], mix(tone(T, 0.6), T.gold, 0.2 + (i % 2) * 0.15))} />)}</g>)}</g>
  </g>
);
const Kitchen = ({ t, T, k }) => (
  <g>
    <Room T={T} k={k} floor="tiles" d={0.3} />
    <rect x={400} y={260} width={280} height={240} fill={T.sky[0]} stroke={tone(T, 0.8)} strokeWidth="10" />
    <g fill={tone(T, 0.82)}><rect x={170} y={260} width={200} height={140} /><rect x={710} y={260} width={200} height={140} /><rect x={170} y={640} width={740} height={240} /><rect x={160} y={630} width={760} height={18} /></g>
    {[0, 1, 2, 3].map((i) => <rect key={i} x={190 + i * 180} y={680} width={150} height={180} fill={tone(T, 0.88)} />)}
    <g fill={tone(T, 0.95)}><rect x={480} y={590} width={120} height={44} rx={6} /><rect x={470} y={584} width={140} height={10} /></g>
    {Array.from({ length: 5 }, (_, i) => { const ph = (t * 0.45 + i / 5) % 1; return <path key={i} d={`M${510 + i * 14} ${574 - ph * 160} q12 -16 0 -32 q-12 -16 0 -32`} fill="none" stroke={T.text} strokeWidth="3" opacity={(1 - ph) * 0.45} />; })}
    {[[230, 600], [270, 610], [800, 600]].map(([x, y], i) => <rect key={i} x={x} y={y} width={28} height={630 - y} rx={6} fill={i === 2 ? T.gold : tone(T, 0.7)} />)}
    <line x1={540} y1={40} x2={540} y2={140} stroke={T.line} strokeWidth="2" />
    <Glow id={k + "kl"} color={T.gold} cx={540} cy={170} r={220} o={0.55} />
    <path d="M500 140 L580 140 L600 180 L480 180 Z" fill={T.gold} />
    <g><rect x={720} y={440} width={180} height={8} fill={tone(T, 0.9)} />{[750, 800, 860].map((x, i) => <g key={i} transform={"rotate(" + (Math.sin(t * 1.5 + i) * 3).toFixed(1) + " " + x + " 448)"}><line x1={x} y1={448} x2={x} y2={470} stroke={tone(T, 0.9)} strokeWidth="3" /><circle cx={x} cy={470 + 18 + i * 4} r={18 + i * 4} fill={pick(T, "#9aa3a8", tone(T, 0.85))} /></g>)}</g><Things list={[{ what: "jar", x: 990 }]} t={t} T={T} k={k + "th"} s={0.95} />
  </g>
);
const Majlis = ({ t, T, k }) => (
  <g>
    <Room T={T} k={k} floor="carpet" back={840} d={0.35} />
    {[0, 1, 2].map((i) => <g key={i}><path d={archPath(260 + i * 200, 360 + i * 200, 560, 360, 300) + " Z"} fill={T.sky[0]} /><path d={archPath(260 + i * 200, 360 + i * 200, 560, 360, 300)} fill="none" stroke={T.gold} strokeWidth="4" opacity="0.7" /><path d={octa(310 + i * 200, 380, 22)} fill="none" stroke={T.gold} strokeWidth="2" opacity="0.6" /></g>)}
    <rect x={170} y={720} width={740} height={120} fill={tone(T, 0.8)} />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={186 + i * 104} y={640} width={92} height={90} rx={14} fill={i % 2 ? mix(tone(T, 0.6), T.gold, 0.3) : tone(T, 0.65)} />)}
    <ellipse cx={540} cy={G + 10} rx={160} ry={24} fill={tone(T, 0.85)} stroke={T.gold} strokeWidth="3" />
    <g fill={T.gold} transform={`translate(0 ${G - 1000})`}><path d="M470 990 Q470 950 500 940 L530 940 Q520 960 540 980 L560 960 L560 990 Z" /><path d="M518 930 L540 900 L548 910 L532 934 Z" /></g>
    {[600, 640, 680].map((x) => <path key={x} d={`M${x - 12} ${G - 20} L${x + 12} ${G - 20} L${x + 8} ${G - 2} L${x - 8} ${G - 2} Z`} fill={T.text} opacity="0.8" />)}
    {Array.from({ length: 3 }, (_, i) => { const ph = (t * 0.5 + i / 3) % 1; return <path key={i} d={`M${500 + i * 8} ${G - 60 - ph * 100} q8 -12 0 -24`} fill="none" stroke={T.text} strokeWidth="2.5" opacity={(1 - ph) * 0.5} />; })}
    <HangLamp x={260} l={220} t={t} T={T} k={k + "h1"} /><HangLamp x={820} l={220} t={t} T={T} k={k + "h2"} i={1} /><Things list={[{ what: "plant", x: 110 }, { what: "plant", x: 980 }]} t={t} T={T} k={k + "th"} s={0.95} />
  </g>
);
const Office = ({ t, T, k }) => (
  <g>
    <Room T={T} k={k} floor="tiles" d={0.3} />
    <rect x={260} y={200} width={560} height={360} fill={T.sky[0]} />
    <Layer k={k + "c"} items={row(tower, { x0: 260, x1: 760, y: 560, d: 0.2, T, k: k + "c", t, minW: 50, maxW: 90, minH: 100, maxH: 300, lit: 0.45, gap: 6 })} />
    <path d="M260 200 h560 v360 h-560 Z M540 200 v360" fill="none" stroke={tone(T, 0.85)} strokeWidth="12" />
    <rect x={150} y={-110} width={110} height={1000} fill={wall(T, 0.4)} /><rect x={820} y={-110} width={110} height={1000} fill={wall(T, 0.4)} />
    <g fill={tone(T, 0.9)}><rect x={300} y={830} width={480} height={18} /><rect x={320} y={848} width={14} height={140} /><rect x={746} y={848} width={14} height={140} /><rect x={500} y={760} width={12} height={70} /></g>
    <rect x={420} y={680} width={170} height={100} rx={6} fill={tone(T, 0.95)} />
    <rect x={430} y={690} width={150} height={80} fill={T.soft} opacity={0.5 + 0.1 * Math.sin(t * 3)} />
    <Glow id={k + "sc"} color={T.soft} cx={505} cy={730} r={150} o={0.35} />
    <g><circle cx={205} cy={400} r={34} fill={tone(T, 0.95)} stroke={tone(T, 0.8)} strokeWidth="6" /><line x1={205} y1={400} x2={205} y2={378} stroke={T.text} strokeWidth="4" /><line x1={205} y1={400} x2={221} y2={408} stroke={T.text} strokeWidth="3" /></g><Things list={[{ what: "plant", x: 960 }]} t={t} T={T} k={k + "th"} s={0.95} />
  </g>
);
const Bakery = ({ t, T, k }) => {
  const fl = 1 + 0.1 * Math.sin(t * 9);
  return (
    <g>
      <Room T={T} k={k} floor="tiles" d={0.4} />
      <rect x={600} y={260} width={260} height={220} fill={T.sky[0]} stroke={tone(T, 0.8)} strokeWidth="10" />
      <g fill={tone(T, 0.85)}>{[0, 1, 2].map((r) => <rect key={r} x={190} y={300 + r * 110} width={300} height={10} />)}</g>
      {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={220 + (i % 4) * 74} cy={292 + Math.floor(i / 4) * 110} rx={30} ry={8} fill={mix(T.gold, "#7a4a1a", 0.3)} />)}
      <Glow id={k + "tn"} color={T.gold} cx={720} cy={720} r={300 * fl} o={0.55} />
      <path d="M600 900 Q590 720 640 680 L800 680 Q850 720 840 900 Z" fill={mix(tone(T, 0.7), "#7a4a1a", 0.35)} />
      <ellipse cx={720} cy={684} rx={80} ry={18} fill={T.gold} opacity={0.9} />
      <ellipse cx={720} cy={684} rx={50} ry={10} fill={T.text} opacity={0.7 * fl} />
      {Array.from({ length: 6 }, (_, i) => { const ph = (t * 0.6 + i / 6) % 1; return <circle key={i} cx={720 + Math.sin(i * 2 + t) * 30 * ph} cy={670 - ph * 200} r={3} fill={T.gold} opacity={1 - ph} />; })}
      <g fill={tone(T, 0.9)}><rect x={170} y={820} width={360} height={20} /><rect x={180} y={840} width={340} height={140} /></g>
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={350} cy={815 - i * 9} rx={90} ry={16} fill={mix(T.gold, "#7a4a1a", 0.25 + i * 0.05)} />)}
      <Things list={[{ what: "basket", x: 110 }, { what: "sacks", x: 960 }]} t={t} T={T} k={k + "th"} s={0.95} />
    </g>
  );
};
const Prison = ({ t, T, k }) => (
  <g>
    <Room T={T} k={k} floor="plain" d={0.6} x0={240} x1={840} />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={250 + (i % 6) * 100} y={60 + Math.floor(i / 6) * 160 + (i % 2) * 20} width={90} height={2} fill={T.line} opacity="0.12" />)}
    <rect x={460} y={200} width={160} height={120} fill={T.sky[0]} />
    <circle cx={580} cy={240} r={18} fill={pick(T, mix(T.gold, "#fff3c4", 0.6), mix(T.text, T.gold, 0.3))} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={478 + i * 40} y={200} width={8} height={120} fill={tone(T, 0.95)} />)}
    <rect x={460} y={200} width={160} height={120} fill="none" stroke={tone(T, 0.95)} strokeWidth="8" />
    <Shaft T={T} k={k} pts={[[460, 320], [620, 320], [740, 1000], [400, 1000]]} o={0.2} />
    <g fill={tone(T, 0.9)}><rect x={620} y={820} width={260} height={24} /><rect x={640} y={844} width={12} height={100} /><rect x={850} y={844} width={12} height={100} /></g>
    <Things list={[{ what: "rug", x: 420 }, { what: "water", x: 300 }]} t={t} T={T} k={k + "th"} s={0.95} />
  </g>
);

export const PLACES = {
  old_town: OldTown, village: Village, city: City, mosque_yard: MosqueYard, street: Street, alley: Alley, souq: Souq, camp: Camp, oasis: Oasis,
  farm: Farm, coast: Coast, mountain_village: MountainVillage, snowy_town: SnowyTown, rainy_street: RainyStreet, night_road: NightRoad, cemetery: Cemetery,
  hajj_tents: HajjTents, plain: Plain, desert_road: DesertRoad, river: River, park: Park, ruins: Ruins, cave: Cave, haram: Haram, madinah: Madinah,
  rooftop: Rooftop, station: Station, school_yard: SchoolYard,
  home: Home, bedroom: Bedroom, iftar: Iftar, classroom: Classroom, library: Library, hospital: Hospital, courtyard: Courtyard, mosque_hall: MosqueHall,
  kitchen: Kitchen, majlis: Majlis, office: Office, bakery: Bakery, prison: Prison,
};
// people stand smaller outside (the world is bigger) and near full size in a room
const INSIDE = ["home", "bedroom", "iftar", "classroom", "library", "hospital", "mosque_hall", "kitchen", "majlis", "office", "bakery", "prison", "souq"];
export const placeScale = (name) => (!name ? 1 : INSIDE.includes(name) ? 0.95 : 0.8);

export const Place = ({ name, t, T, k }) => {
  const C = PLACES[name];
  if (!C) return null;
  return <C t={t} T={T} k={k + "p"} />;
};
