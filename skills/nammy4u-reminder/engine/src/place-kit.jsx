// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: what the places share: the sky, the ground and what stands on it.
import React from "react";
import { R, random } from "./random.js";
import { blobs, box, f1, seq, W } from "./shapes.js";
import { hue, HUES, INK, inn, isLight, lightC, mix, pick, shadeC } from "./colours.js";
import { BOT, G, Glow, Moon, Puff, Sun, TOP } from "./nature-kit.jsx";
import { Props } from "./prop-kit.jsx";

// d = 0 far and hazy, d = 1 nearest and darkest
export const tone = (T, d) => (isLight(T) ? mix(T.sky[2], T.text, 0.1 + 0.55 * d) : mix(T.sky[2], T.deep, 0.32 + 0.68 * d));
export const litO = (k, i, t) => 0.72 + 0.28 * Math.sin(t * (0.5 + random(k + "w" + i)) + i * 2.1);
const SkyFill = ({ T, k, t = 0, stars = 40, moon = null, sun = null, glow = 0.5, horizon = G, clouds = 3 }) => {
  const L = isLight(T);
  return (
    <g>
      <defs>
        <linearGradient id={k + "sk"} gradientUnits="userSpaceOnUse" x1="0" y1={TOP} x2="0" y2={horizon}>
          <stop offset="0" stopColor={T.sky[0]} />
          <stop offset="0.6" stopColor={T.sky[1]} />
          <stop offset="1" stopColor={T.sky[2]} />
        </linearGradient>
      </defs>
      <rect x={-80} y={TOP - 40} width={W + 160} height={horizon - TOP + 80} fill={`url(#${k}sk)`} />
      <Glow id={k + "hz"} color={T.glow} cx={540} cy={horizon - 40} r={820} o={glow} />
      {!L && Array.from({ length: stars }, (_, i) => (
        <circle key={i} cx={R(k, "sx" + i) * W} cy={TOP + 30 + R(k, "sy" + i) * 520} r={0.8 + R(k, "sr" + i) * 1.7} fill={T.text}
          opacity={0.25 + 0.5 * Math.abs(Math.sin(t * (0.4 + R(k, "st" + i)) + i))} />
      ))}
      {moon && !T.heaven?.over && <Moon {...moon} T={T} k={k + "mo"} />}
      {sun && !T.heaven?.over && <Sun {...sun} T={T} k={k + "su"} />}
      {T.heaven?.over}
      {L && !T.heaven?.over && Array.from({ length: clouds }, (_, i) => <Puff key={"cl" + i} T={T} x={((R(k, "cx" + i) * 1400 + t * (8 + i * 4)) % 1500) - 210} y={TOP + 150 + i * 118 + R(k, "cy" + i) * 50} s={0.72 + R(k, "cs" + i) * 0.5} />)}
      {L && Array.from({ length: 4 }, (_, i) => {
        const x = ((R(k, "bx" + i) * 900 + t * 40) % 1300) - 100, y = TOP + 260 + R(k, "by" + i) * 200 + Math.sin(t * 0.8 + i) * 12, f = Math.sin(t * 9 + i * 2) * 7;
        return <path key={"bd" + i} d={`M${f1(x - 14)} ${f1(y - f)} Q${f1(x - 6)} ${f1(y - 6)} ${f1(x)} ${f1(y)} Q${f1(x + 6)} ${f1(y - 6)} ${f1(x + 14)} ${f1(y - f)}`} fill="none" stroke={T.text} strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />;
      })}
    </g>
  );
};
// the floor under the people and the words
export const Shade = ({ T, k, from = G + 10 }) => (
  <g>
    <defs>
      <linearGradient id={k + "sh"} gradientUnits="userSpaceOnUse" x1="0" y1={from} x2="0" y2={from + 360}>
        <stop offset="0" stopColor={T.deep} stopOpacity="0" />
        <stop offset="1" stopColor={T.deep} stopOpacity={isLight(T) ? 0.72 : 0.9} />
      </linearGradient>
    </defs>
    <rect x={-80} y={from} width={W + 160} height={BOT - from + 40} fill={`url(#${k}sh)`} />
  </g>
);
const GROUND = { street: "curb", tiles: "stone", wood: "wood", sand: "sand", grass: "grass", snow: "snow", planks: "wood", plain: "earth" };
// joints of a paved floor seen in perspective, between y and y2
const joints = (y, y2, step = 60, vp = 520) => { let d = ""; for (let i = -16; i <= 16; i++) d += `M${540 + i * step} ${y} L${f1(540 + i * step * ((y2 - y + vp) / vp))} ${y2} `; return d; };
export const Floor = ({ T, k, t = 0, y = G, kind = "plain", d = 0.82 }) => {
  const L = isLight(T), c = L ? hue(T, GROUND[kind], 0.7) : mix(hue(T, GROUND[kind], d), T.deep, 0.42), dk = shadeC(T, c, L ? 0.2 : 0.5), lt = L ? mix(c, "#ffffff", 0.3) : mix(c, T.text, 0.07);
  const ex = [];
  if (kind === "street") {
    const road = L ? hue(T, "road", 0.7) : mix(hue(T, "road", 0.95), T.deep, 0.55);
    ex.push(
      <path key="j" d={joints(y, y + 74, 92)} fill="none" stroke={dk} strokeWidth="2" opacity="0.4" />,
      <rect key="j2" x={-80} y={y + 30} width={W + 160} height={2} fill={dk} opacity="0.35" />,
      <rect key="kb" x={-80} y={y + 74} width={W + 160} height={16} fill={dk} />, <rect key="kt" x={-80} y={y + 72} width={W + 160} height={4} fill={lt} />,
      <rect key="rd" x={-80} y={y + 90} width={W + 160} height={BOT - y} fill={road} />,
      <path key="ln" d={Array.from({ length: 6 }, (_, i) => `M${i * 220 - 40} ${y + 196} L${i * 220 + 84} ${y + 196} L${i * 220 + 78} ${y + 210} L${i * 220 - 50} ${y + 210} Z`).join(" ")} fill={L ? "#fbf6ea" : T.text} opacity={L ? 0.7 : 0.14} />,
    );
  }
  if (kind === "tiles" || kind === "wood") {
    let rows = "", odd = "";
    for (let j = 0; j < 8; j++) {
      const a = y + 14 * j + j * j * 6, b = y + 14 * (j + 1) + (j + 1) * (j + 1) * 6;
      rows += `M-80 ${a} L${W + 80} ${a} `;
      if (kind === "tiles") for (let i = -9; i < 9; i++) if ((i + j) % 2 === 0) { const X = (q, yy) => f1(540 + q * 64 * ((yy - y + 520) / 520)); odd += `M${X(i, a)} ${a} L${X(i + 1, a)} ${a} L${X(i + 1, b)} ${b} L${X(i, b)} ${b} Z `; }
    }
    if (odd) ex.push(<path key="od" d={odd} fill={L ? lt : T.text} opacity={L ? 0.45 : 0.025} />);
    ex.push(<path key="v" d={joints(y, y + 480, 64)} fill="none" stroke={L ? dk : T.line} strokeWidth="1.6" opacity={L ? 0.4 : 0.14} />);
    if (kind === "tiles") ex.push(<path key="h" d={rows} fill="none" stroke={L ? dk : T.line} strokeWidth="1.6" opacity={L ? 0.4 : 0.14} />);
  }
  if (kind === "sand") {
    ex.push(<path key="s0" d={`M-80 ${y + 60} Q 220 ${y + 26} 560 ${y + 70} T 1160 ${y + 50} L1160 ${y + 150} Q 700 ${y + 96} 360 ${y + 140} T -80 ${y + 130} Z`} fill={lt} opacity={L ? 0.6 : 0.35} />);
    ex.push(<path key="sd" d={Array.from({ length: 7 }, (_, i) => `M-40 ${y + 26 + i * 34} Q ${270 + i * 30} ${y + 10 + i * 34} 540 ${y + 28 + i * 34} T 1120 ${y + 22 + i * 34}`).join(" ")} fill="none" stroke={L ? dk : T.line} strokeWidth="1.8" opacity={L ? 0.4 : 0.12} />);
  }
  if (kind === "grass") {
    const blade = (n, s, h0) => Array.from({ length: n }, (_, i) => { const x = R(k, s + "x" + i) * (W + 60) - 30, h = h0 + R(k, s + "h" + i) * h0 * 1.6, l = (R(k, s + "l" + i) - 0.5) * 12; return `M${f1(x - 4)} ${y + 3} Q${f1(x + l * 0.4)} ${f1(y - h * 0.6)} ${f1(x + l)} ${f1(y - h)} Q${f1(x + l * 0.4 + 3)} ${f1(y - h * 0.5)} ${f1(x + 5)} ${y + 3} Z`; }).join(" ");
    const sw = Math.sin(t * 1.3) * 2.2;
    ex.push(
      <path key="gp" d={`M-80 ${y + 46} Q 260 ${y + 20} 600 ${y + 56} T 1160 ${y + 36} L1160 ${y + 120} Q 760 ${y + 78} 420 ${y + 118} T -80 ${y + 110} Z`} fill={L ? lt : T.text} opacity={L ? 0.35 : 0.03} />,
      <g key="g1" transform={`translate(0 ${y}) skewX(${f1(-sw)}) translate(0 ${-y})`}><path d={blade(46, "ga", 12)} fill={L ? hue(T, "grassD", 0.75) : c} /></g>,
      <g key="g2" transform={`translate(0 ${y}) skewX(${f1(sw)}) translate(0 ${-y})`}><path d={blade(40, "gb", 9)} fill={c} /></g>,
      <path key="tf" d={Array.from({ length: 26 }, (_, i) => { const x = R(k, "tx" + i) * W, yy = y + 28 + R(k, "ty" + i) * 200, s = 6 + (yy - y) / 26; return `M${f1(x - s)} ${f1(yy - s)} L${f1(x)} ${f1(yy)} L${f1(x + s)} ${f1(yy - s)} M${f1(x)} ${f1(yy)} L${f1(x)} ${f1(yy - s * 1.4)}`; }).join(" ")} fill="none" stroke={L ? hue(T, "grassD", 0.8) : T.text} strokeWidth="2.4" strokeLinecap="round" opacity={L ? 0.6 : 0.06} />,
    );
  }
  if (kind === "snow") ex.push(
    <path key="sn" d={`M-80 ${y + 4} Q 200 ${y - 14} 460 ${y + 2} T 1160 ${y - 4} L1160 ${y + 60} L-80 ${y + 60} Z`} fill={L ? c : T.text} opacity={L ? 1 : 0.85} />,
    <path key="sn2" d={`M-80 ${y + 56} Q 240 ${y + 30} 560 ${y + 62} T 1160 ${y + 44} L1160 ${y + 96} Q 700 ${y + 74} 380 ${y + 100} T -80 ${y + 92} Z`} fill={L ? "#c9dcdf" : T.soft} opacity={L ? 0.5 : 0.16} />,
  );
  if (kind === "planks") {
    const at = (i) => y + 18 + i * 26 + i * i * 3;
    ex.push(<path key="p2" d={[0, 2, 4].map((i) => box(-80, at(i), W + 160, at(i + 1) - at(i))).join(" ")} fill={lt} opacity={L ? 0.4 : 0.5} />);
    ex.push(<path key="pk" d={Array.from({ length: 7 }, (_, i) => `M-80 ${at(i)} L${W + 80} ${at(i)} M${(i * 337) % 1080} ${at(i)} L${((i * 337) % 1080) - 8} ${at(i + 1)} M${(i * 337 + 560) % 1080} ${at(i)} L${((i * 337 + 560) % 1080) + 4} ${at(i + 1)}`).join(" ")} fill="none" stroke={L ? dk : T.line} strokeWidth="2.2" opacity={L ? 0.7 : 0.16} />);
  }
  const stones = (n, s) => blobs(Array.from({ length: n }, (_, i) => { const yy = y + 24 + Math.pow(R(k, s + "y" + i), 1.4) * 300, z = 0.6 + (yy - y) / 200; return [R(k, s + "x" + i) * W, yy, 5 * z, 2.6 * z]; }));
  return (
    <g>
      <rect x={-80} y={y} width={W + 160} height={BOT - y + 40} fill={c} />
      {ex}
      {(kind === "sand" || kind === "plain") && <><path d={stones(16, "pa")} fill={dk} opacity="0.55" /><path d={stones(12, "pb")} fill={lt} opacity="0.8" /></>}
      <rect x={-80} y={y} width={W + 160} height={14} fill={L ? INK : T.deep} opacity={L ? 0.1 : 0.2} />
      {!L && <line x1={-80} y1={y} x2={W + 80} y2={y} stroke={T.line} strokeWidth="2" opacity="0.28" />}
      <Shade T={T} k={k + "f"} from={y + (L ? 60 : 30)} />
    </g>
  );
};
// lit windows glow: two soft rings around every lit shape, then the shapes. No blur, so it costs little
export const LitGlow = ({ T, children }) => (
  <g>
    {!isLight(T) && <g stroke={T.gold} strokeLinejoin="round" strokeWidth="26" strokeOpacity="0.07">{children}</g>}
    {!isLight(T) && <g stroke={T.gold} strokeLinejoin="round" strokeWidth="12" strokeOpacity="0.14">{children}</g>}
    {children}
  </g>
);
const MOON = { x: 800, y: 160, r: 44, crescent: true };
// the sky chosen for the scene: a full moon, a crescent, or stars without a moon. It hangs below the words, unless a wall is there
const moonOf = ({ night, y, s }, m) => (night === "stars" ? null : { ...m, y: y + (m.y < 100 ? 110 : Math.max(m.y, 205)) * s, r: m.r * 1.35, crescent: night === "crescent" });
export const sky = (T, k, t, o = {}) => T.heaven?.night ? <SkyFill T={T} k={k} t={t} moon={moonOf(T.heaven, o.moon || MOON)} stars={Math.max(o.stars ?? 50, 50) * (T.heaven.night === "stars" ? 2.4 : 1.2)} glow={o.glow ?? 0.5} horizon={o.horizon ?? G} /> : <SkyFill T={T} k={k} t={t} moon={isLight(T) || o.moon === false ? null : o.moon || MOON} sun={isLight(T) && o.sun !== false ? o.sun || { x: 780, y: 220, r: 56 } : null} stars={o.stars ?? 50} glow={o.glow ?? 0.5} horizon={o.horizon ?? G} clouds={o.clouds} />;
// a cooler sky for snow and rain in the light themes
export const Cool = ({ T, k, c = "#c6d8dc", o = 0.75 }) => isLight(T) && <g><defs><linearGradient id={k + "co"} gradientUnits="userSpaceOnUse" x1="0" y1={TOP} x2="0" y2={G}><stop offset="0" stopColor={c} stopOpacity={o * 0.45} /><stop offset="0.45" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={o * 0.5} /></linearGradient></defs><rect x={-80} y={TOP - 40} width={W + 160} height={G - TOP + 60} fill={`url(#${k}co)`} /></g>;
export const Things = ({ of, list, t, T, k, s = 0.8 }) => <Props of={of} list={list} t={t} T={T} k={k} scale={s} flat={isLight(T) || !!T.flat} />;
export const Sign = ({ x, y = G, T }) => <g><path d={box(x - 6, y - 300, 12, 300)} fill={hue(T, "iron", 0.8)} /><rect x={x - 90} y={y - 310} width={180} height={70} rx={8} fill={pick(T, "#2f7a4f", mix(tone(T, 0.8), "#2f7a4f", 0.25))} stroke={pick(T, "#fbf6ea", T.gold)} strokeWidth="4" /><path d={`M${x - 50} ${y - 275} L${x + 30} ${y - 275} M${x + 14} ${y - 291} L${x + 34} ${y - 275} L${x + 14} ${y - 259}`} fill="none" stroke={pick(T, "#fbf6ea", T.gold)} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g>;
export const Flowers = ({ k, T, n = 44, y0 = G + 20, y1 = G + 240 }) => {
  const by = [[], [], [], []], mid = [];
  for (let i = 0; i < n; i++) { const y = y0 + R(k, "fy" + i) * (y1 - y0), x = R(k, "fx" + i) * W, r = 3 + ((y - y0) / (y1 - y0)) * 4; for (let j = 0; j < 4; j++) { const a = j * 1.57 + i; by[i % 4].push([x + Math.cos(a) * r, y + Math.sin(a) * r * 0.7, r * 0.8]); } mid.push([x, y, r * 0.55]); }
  return <g>{by.map((l, i) => <path key={i} d={blobs(l)} fill={pick(T, ["#f3c65f", "#dd7f63", "#fffdf5", "#b588a3"][i], mix(tone(T, 0.5), T.gold, 0.3))} />)}<path d={blobs(mid)} fill={pick(T, "#c98a2c", T.gold)} opacity={pick(T, 1, 0.6)} /></g>;
};
export const Pigeons = ({ k, t, T, ground = false }) => <g>{seq(ground ? 7 : 9, (i) => {
  if (ground) {
    const x = 120 + R(k, "gx" + i) * 840, y = G + 26 + R(k, "gy" + i) * 100, b = Math.max(0, Math.sin(t * 3 + i * 1.7)) * 6, q = R(k, "gd" + i) > 0.5 ? 1 : -1, c = pick(T, ["#8d95a0", "#a7a9ad", "#7a8290"][i % 3], mix(tone(T, 0.5), T.soft, 0.25));
    return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${q} 1)`}><ellipse cx={0} cy={1} rx={18} ry={3} fill="#000000" opacity="0.14" /><path d="M-4 0 L-4 -8 M4 0 L4 -8" stroke={pick(T, "#c2664a", T.gold)} strokeWidth="2" /><path d="M-30 -14 L-14 -20 Q0 -26 12 -16 Q12 -6 0 -5 Q-14 -5 -30 -14 Z" fill={c} /><path d="M-18 -16 Q-4 -20 4 -12 Q-6 -7 -18 -16 Z" fill={shadeC(T, c, 0.25)} /><circle cx={13} cy={-21 + b} r={6} fill={shadeC(T, c, 0.2)} /><path d={`M18 ${f1(-22 + b)} L24 ${f1(-20 + b)} L18 ${f1(-18.5 + b)} Z`} fill={pick(T, "#e0a94a", T.gold)} /></g>;
  }
  const a = t * 0.5 + (i / 9) * Math.PI * 2, x = 540 + Math.cos(a) * (300 + (i % 3) * 60), y = 200 + Math.sin(a) * 70 + (i % 3) * 30, f = Math.sin(t * 10 + i) * 7;
  return <path key={i} d={`M${f1(x - 14)} ${f1(y - f)} Q${f1(x - 6)} ${f1(y - 6)} ${f1(x)} ${f1(y)} Q${f1(x + 6)} ${f1(y - 6)} ${f1(x + 14)} ${f1(y - f)} Q${f1(x + 5)} ${f1(y - 1)} ${f1(x)} ${f1(y + 5)} Q${f1(x - 5)} ${f1(y - 1)} ${f1(x - 14)} ${f1(y - f)} Z`} fill={pick(T, "#7d858c", T.text)} opacity="0.75" />;
})}</g>;
export const Clock = ({ x, y, r = 34, T, t }) => <g><circle cx={x + 3} cy={y + 5} r={r + 4} fill="#000000" opacity="0.12" /><circle cx={x} cy={y} r={r} fill={pick(T, "#fffaf0", inn(T, "cream", 0.3))} stroke={inn(T, "woodD", 0.4)} strokeWidth="7" /><path d={seq(12, (i) => { const a = (i * Math.PI) / 6; return `M${f1(x + Math.cos(a) * r * 0.66)} ${f1(y + Math.sin(a) * r * 0.66)} L${f1(x + Math.cos(a) * r * 0.78)} ${f1(y + Math.sin(a) * r * 0.78)}`; }).join(" ")} stroke={pick(T, INK, T.gold)} strokeWidth="2.5" /><line x1={x} y1={y} x2={x} y2={y - r * 0.62} stroke={pick(T, INK, T.text)} strokeWidth="3.5" strokeLinecap="round" transform={`rotate(${f1(t * 6)} ${x} ${y})`} /><line x1={x} y1={y} x2={x + r * 0.42} y2={y + r * 0.16} stroke={pick(T, INK, T.text)} strokeWidth="4" strokeLinecap="round" /></g>;
// water with bands of light that slide
export const Water = ({ T, k, t, y, h, c = "water" }) => { const a = hue(T, c, 0.6), b = hue(T, "waterD", 0.75); return <g><defs><linearGradient id={k + "wa"} gradientUnits="userSpaceOnUse" x1="0" y1={y} x2="0" y2={y + h}><stop offset="0" stopColor={isLight(T) ? mix(a, "#fff6dc", 0.4) : mix(a, T.glow, 0.24)} /><stop offset="1" stopColor={isLight(T) ? b : mix(b, T.sky[2], 0.3)} /></linearGradient></defs><rect x={-80} y={y} width={W + 160} height={h} fill={`url(#${k}wa)`} />{[0, 1, 2].map((j) => <path key={j} d={seq(9, (i) => { const x = ((R(k, "wx" + j + i) * 1300 + t * (10 + j * 8) * (j % 2 ? 1 : -1)) % 1300 + 1300) % 1300 - 110, yy = y + 10 + ((i + j * 0.33) / 9) * (h - 16), l = 24 + ((yy - y) / h) * 70; return `M${f1(x)} ${f1(yy)} Q${f1(x + l / 2)} ${f1(yy - 5)} ${f1(x + l)} ${f1(yy)}`; }).join(" ")} fill="none" stroke={isLight(T) ? "#ffffff" : T.text} strokeWidth={2.5 + j * 0.4} strokeLinecap="round" opacity={pick(T, 0.6, 0.22) - j * 0.05} />)}</g>; };
export const Pine = ({ x, y = G, s = 1, T, d = 0.85, t = 0, i = 0, snow = false }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${f1(Math.sin(t * 0.8 + i) * 0.7)})`}><rect x={-8} y={-30} width={16} height={32} fill={hue(T, "trunk", d)} /><path d="M0 -24 l-62 0 l44 -76 l-28 0 l40 -72 l-24 0 l30 -72 l30 72 l-24 0 l40 72 l-28 0 l44 76 Z" fill={hue(T, "leafD", d)} /><path d="M0 -24 l62 0 l-44 -76 l28 0 l-40 -72 l24 0 l-30 -72 Z" fill={hue(T, "leaf", d)} opacity="0.55" />{snow && <path d="M0 -244 l-16 38 q16 8 32 0 Z M-34 -134 q34 20 68 0 l-14 -26 q-20 10 -40 0 Z M-52 -50 q52 26 104 0 l-16 -28 q-36 16 -72 0 Z" fill={pick(T, "#ffffff", T.text)} opacity={pick(T, 0.95, 0.75)} />}</g>;
export const Boat = ({ x, y, s, T, t, i = 0, sail = true }) => <g transform={`translate(${x} ${f1(y + Math.sin(t * 1.7 + i) * 5)}) rotate(${f1(Math.sin(t * 1.4 + i) * 2.6)}) scale(${s})`}><path d="M-92 36 Q0 48 96 36 L70 44 L-66 44 Z" fill="#ffffff" opacity={pick(T, 0.5, 0.12)} />{sail && <><path d={box(-3, -146, 6, 146)} fill={hue(T, "woodD", 0.8)} /><path d="M8 -140 Q74 -84 80 -14 L8 -14 Z" fill={hue(T, "white", 0.72)} /><path d="M8 -90 Q60 -74 72 -52 L78 -32 Q50 -44 8 -46 Z" fill={hue(T, "red", 0.72)} opacity={pick(T, 0.9, 0.5)} /><path d="M-8 -120 Q-48 -70 -58 -14 L-8 -14 Z" fill={hue(T, "cream", 0.72)} /></>}<path d="M-92 0 Q0 12 96 -4 Q82 34 56 38 L-54 38 Q-82 34 -92 0 Z" fill={hue(T, "wood", 0.78)} /><path d="M-92 0 Q0 12 96 -4 L93 6 Q0 22 -88 10 Z" fill={hue(T, "red", 0.78)} /></g>;
export const Minaret = ({ x, y, h, w = 32, T, d }) => {
  const c = hue(T, "cream", d), dk = shadeC(T, c, 0.18), lt = lightC(T, c, 0.4), u = w / 32, g = isLight(T) ? mix(T.gold, HUES.gold, 0.4) : T.gold;
  return <g transform={`translate(${x} ${y}) scale(${u} 1)`}><path d={`M-17 0 L-15 ${-h * 0.62} L15 ${-h * 0.62} L17 0 Z M-11 ${-h * 0.6} L-10 ${-h * 0.86} L10 ${-h * 0.86} L11 ${-h * 0.6} Z`} fill={c} /><path d={`M-17 0 L-15 ${-h * 0.62} L-5 ${-h * 0.62} L-6 0 Z M-11 ${-h * 0.6} L-10 ${-h * 0.86} L-3 ${-h * 0.86} L-3 ${-h * 0.6} Z`} fill={dk} opacity="0.8" /><path d={box(-24, -h * 0.64, 48, 11) + box(-17, -h * 0.87, 34, 9) + box(-22, -h * 0.34, 44, 9)} fill={lt} /><path d={box(-19, -h * 0.625, 38, 9) + box(-13, -h * 0.85, 26, 7) + box(-18, -h * 0.325, 36, 8)} fill={dk} /><path d={`M-10 ${-h * 0.87} Q-11 ${-h * 0.93} 0 ${-h * 0.97} Q11 ${-h * 0.93} 10 ${-h * 0.87} Z`} fill={lt} /><rect x={-1.6} y={-h * 1.03} width={3.2} height={h * 0.065} fill={g} /></g>;
};
