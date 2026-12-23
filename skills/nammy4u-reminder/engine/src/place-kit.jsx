// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place kit. Shared pieces for every place: depth tones (far = hazy, near = dark),
// a full sky, a floor that runs under the words, rooms in perspective, buildings, trees, lamps.
// Box: x 0..1080; the frame runs from y = TOP (top of the video) to y = BOT (bottom). People stand on y = G.
import React from "react";
import { random } from "remotion";
import { clamp01, octa } from "./shapes.js";
import { W, Glow, archPath } from "./common.jsx";

export const G = 1066, TOP = -110, BOT = 1810;
const hx = (c) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const mix = (a, b, f) => { const A = hx(a), B = hx(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(f)).toString(16).padStart(2, "0")).join(""); };
export const lum = (c) => { const [r, g, b] = hx(c); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };
export const isLight = (T) => lum(T.sky[1]) > 0.55;
// d = 0 far and hazy, d = 1 nearest and darkest
export const tone = (T, d) => (isLight(T) ? mix(T.sky[2], T.text, 0.1 + 0.55 * d) : mix(T.sky[2], T.deep, 0.32 + 0.68 * d));
// a surface lit a little (walls of a room, the face of a building)
export const wall = (T, d) => (isLight(T) ? mix(T.sky[1], T.text, 0.06 + 0.3 * d) : mix(T.sky[1], T.deep, 0.15 + 0.6 * d));
export const litO = (k, i, t) => 0.72 + 0.28 * Math.sin(t * (0.5 + random(k + "w" + i)) + i * 2.1);
const R = (k, s) => random(k + s);

// ---- sky ----
export const Moon = ({ x, y, r, T, k, crescent = false }) => (
  <g>
    <Glow id={k + "mg"} color={T.glow} cx={x} cy={y} r={r * 5} o={0.5} />
    <Glow id={k + "mg2"} color={T.text} cx={x} cy={y} r={r * 2} o={0.25} />
    {crescent ? (
      <>
        <defs><mask id={k + "mm"}><circle cx={x} cy={y} r={r} fill="#fff" /><circle cx={x + r * 0.42} cy={y - r * 0.18} r={r * 0.86} fill="#000" /></mask></defs>
        <circle cx={x} cy={y} r={r} fill={isLight(T) ? mix(T.gold, "#fff3c4", 0.5) : mix(T.text, T.gold, 0.35)} mask={`url(#${k}mm)`} />
      </>
    ) : (
      <>
        <circle cx={x} cy={y} r={r} fill={isLight(T) ? mix(T.gold, "#fff3c4", 0.65) : mix(T.text, T.gold, 0.2)} />
        <circle cx={x - r * 0.3} cy={y - r * 0.15} r={r * 0.22} fill={T.soft} opacity="0.18" />
        <circle cx={x + r * 0.28} cy={y + r * 0.3} r={r * 0.15} fill={T.soft} opacity="0.15" />
      </>
    )}
  </g>
);
export const Sun = ({ x, y, r, T, k }) => (
  <g>
    <Glow id={k + "sg"} color={T.gold} cx={x} cy={y} r={r * 6} o={0.45} />
    <circle cx={x} cy={y} r={r} fill={isLight(T) ? mix(T.gold, "#fff3c4", 0.6) : mix(T.gold, T.text, 0.35)} />
  </g>
);
export const SkyFill = ({ T, k, t = 0, stars = 40, moon = null, sun = null, glow = 0.5, horizon = G }) => {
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
      {L && Array.from({ length: 3 }, (_, i) => {
        const x = ((R(k, "cx" + i) * 1400 + t * (8 + i * 4)) % 1500) - 260, y = TOP + 120 + i * 110 + R(k, "cy" + i) * 60, s = 0.7 + R(k, "cs" + i) * 0.6;
        return <g key={"cl" + i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(2)})`} fill="#ffffff" opacity="0.55"><ellipse cx={0} cy={0} rx={90} ry={26} /><ellipse cx={-40} cy={-14} rx={46} ry={30} /><ellipse cx={26} cy={-22} rx={54} ry={36} /></g>;
      })}
      {L && Array.from({ length: 4 }, (_, i) => {
        const x = ((R(k, "bx" + i) * 900 + t * 40) % 1300) - 100, y = TOP + 260 + R(k, "by" + i) * 200 + Math.sin(t * 0.8 + i) * 12, f = Math.sin(t * 9 + i * 2) * 7;
        return <path key={"bd" + i} d={`M${(x - 14).toFixed(1)} ${(y - f).toFixed(1)} Q${(x - 6).toFixed(1)} ${(y - 6).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} Q${(x + 6).toFixed(1)} ${(y - 6).toFixed(1)} ${(x + 14).toFixed(1)} ${(y - f).toFixed(1)}`} fill="none" stroke={T.text} strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />;
      })}
      {moon && <Moon {...moon} T={T} k={k + "mo"} />}
      {sun && <Sun {...sun} T={T} k={k + "su"} />}
    </g>
  );
};

// ---- the floor under the people and the words ----
export const Shade = ({ T, k, from = G + 10 }) => (
  <g>
    <defs>
      <linearGradient id={k + "sh"} gradientUnits="userSpaceOnUse" x1="0" y1={from} x2="0" y2={from + 360}>
        <stop offset="0" stopColor={T.deep} stopOpacity="0" />
        <stop offset="1" stopColor={T.deep} stopOpacity={isLight(T) ? 0.7 : 0.9} />
      </linearGradient>
    </defs>
    <rect x={-80} y={from} width={W + 160} height={BOT - from + 40} fill={`url(#${k}sh)`} />
  </g>
);
export const Floor = ({ T, k, t = 0, y = G, kind = "plain", d = 0.82 }) => {
  const c = tone(T, d), L = isLight(T);
  const ex = [];
  if (kind === "street") {
    ex.push(<rect key="cb" x={-80} y={y} width={W + 160} height={22} fill={mix(c, T.text, L ? 0.15 : 0.12)} />);
    for (let i = 0; i < 9; i++) ex.push(<rect key={"ln" + i} x={i * 150 - 40} y={y + 150} width={80} height={8} fill={T.text} opacity="0.12" />);
  }
  if (kind === "tiles" || kind === "wood") {
    const vpY = y - 520;
    for (let i = -14; i <= 14; i++) ex.push(<line key={"v" + i} x1={540 + i * 40} y1={y} x2={540 + i * 40 * ((y + 360 - vpY) / (y - vpY))} y2={y + 360} stroke={T.line} strokeWidth="1.4" opacity={kind === "wood" ? 0.1 : 0.16} />);
    if (kind === "tiles") for (let j = 0; j < 7; j++) { const yy = y + 12 * j + j * j * 6; ex.push(<line key={"h" + j} x1={-80} y1={yy} x2={W + 80} y2={yy} stroke={T.line} strokeWidth="1.2" opacity="0.15" />); }
  }
  if (kind === "sand") for (let i = 0; i < 7; i++) ex.push(<path key={"sd" + i} d={`M-40 ${y + 26 + i * 34} Q ${270 + i * 30} ${y + 10 + i * 34} 540 ${y + 28 + i * 34} T 1120 ${y + 22 + i * 34}`} fill="none" stroke={T.line} strokeWidth="1.5" opacity="0.12" />);
  if (kind === "grass") for (let i = 0; i < 70; i++) { const x = R(k, "gx" + i) * W, h = 10 + R(k, "gh" + i) * 22, sw = Math.sin(t * 1.3 + i) * 4; ex.push(<path key={"g" + i} d={`M${x - 4} ${y + 2} Q${x + sw} ${y - h * 0.6} ${x + sw * 1.6} ${y - h} Q${x + 2} ${y - h * 0.5} ${x + 5} ${y + 2} Z`} fill={c} />); }
  if (kind === "snow") ex.push(<path key="sn" d={`M-80 ${y + 4} Q 200 ${y - 14} 460 ${y + 2} T 1160 ${y - 4} L1160 ${y + 60} L-80 ${y + 60} Z`} fill={T.text} opacity="0.85" />);
  if (kind === "planks") for (let i = 0; i < 6; i++) ex.push(<line key={"pk" + i} x1={-80} y1={y + 18 + i * 26 + i * i * 3} x2={W + 80} y2={y + 18 + i * 26 + i * i * 3} stroke={T.line} strokeWidth="1.5" opacity="0.14" />);
  return (
    <g>
      <rect x={-80} y={y} width={W + 160} height={BOT - y + 40} fill={c} />
      <line x1={-80} y1={y} x2={W + 80} y2={y} stroke={T.line} strokeWidth="2" opacity="0.28" />
      <rect x={-80} y={y} width={W + 160} height={16} fill={T.deep} opacity={L ? 0.08 : 0.2} />
      {ex}
      {kind !== "snow" && kind !== "grass" && Array.from({ length: 28 }, (_, i) => {
        const yy = y + 24 + Math.pow(R(k, "py" + i), 1.4) * 300, s = 0.6 + (yy - y) / 200;
        return <ellipse key={"pb" + i} cx={R(k, "px" + i) * W} cy={yy} rx={5 * s} ry={2.6 * s} fill={mix(c, T.text, L ? 0.18 : 0.1)} opacity="0.5" />;
      })}
      <Shade T={T} k={k + "f"} from={y + 30} />
    </g>
  );
};

// ---- a room seen from inside: back wall, side walls, ceiling and a floor in perspective ----
export const Room = ({ T, k, back = 880, x0 = 170, x1 = 910, ceil = 40, floor = "wood", d = 0.35 }) => {
  const vx = 540, vy = (ceil + back) / 2 + 40;
  const at = (px, py, yy) => { const s = (yy - vy) / (py - vy); return vx + (px - vx) * s; };
  const atX = (px, py, xx) => { const s = (xx - vx) / (px - vx); return vy + (py - vy) * s; };
  const bw = wall(T, d), sw = wall(T, d + 0.25), cw = wall(T, d + 0.4), fw = tone(T, 0.72);
  const lines = [];
  if (floor === "wood" || floor === "tiles") for (let i = 0; i <= 12; i++) { const px = x0 + ((x1 - x0) * i) / 12; lines.push(<line key={"f" + i} x1={px} y1={back} x2={at(px, back, BOT)} y2={BOT} stroke={T.line} strokeWidth="1.3" opacity="0.12" />); }
  if (floor === "tiles") for (let j = 1; j < 7; j++) { const yy = back + j * j * 16; lines.push(<line key={"t" + j} x1={-80} y1={yy} x2={W + 80} y2={yy} stroke={T.line} strokeWidth="1.2" opacity="0.12" />); }
  if (floor === "carpet") for (let j = 0; j < 7; j++) { const yy = back + 24 + j * 34 + j * j * 6; lines.push(<line key={"c" + j} x1={-80} y1={yy} x2={W + 80} y2={yy} stroke={T.gold} strokeWidth={3 + j * 0.6} opacity="0.22" />); }
  return (
    <g>
      <rect x={-80} y={TOP - 40} width={W + 160} height={BOT - TOP + 80} fill={fw} />
      <path d={`M-80 ${atX(x0, ceil, -80)} L${x0} ${ceil} L${x1} ${ceil} L${W + 80} ${atX(x1, ceil, W + 80)} L${W + 80} ${TOP - 40} L-80 ${TOP - 40} Z`} fill={cw} />
      <path d={`M-80 ${atX(x0, ceil, -80)} L${x0} ${ceil} L${x0} ${back} L-80 ${atX(x0, back, -80)} Z`} fill={sw} />
      <path d={`M${W + 80} ${atX(x1, ceil, W + 80)} L${x1} ${ceil} L${x1} ${back} L${W + 80} ${atX(x1, back, W + 80)} Z`} fill={sw} />
      <rect x={x0} y={ceil} width={x1 - x0} height={back - ceil} fill={bw} />
      <rect x={x0} y={back - 150} width={x1 - x0} height={150} fill={mix(bw, T.text, 0.05)} />
      <rect x={x0} y={back - 154} width={x1 - x0} height={6} fill={mix(bw, T.gold, 0.3)} />
      <rect x={x0} y={ceil + 36} width={x1 - x0} height={34} fill={mix(bw, T.gold, 0.14)} />
      {Array.from({ length: Math.floor((x1 - x0) / 46) }, (_, i) => <path key={"fz" + i} d={octa(x0 + 23 + i * 46, ceil + 53, 11)} fill={mix(bw, T.gold, 0.45)} />)}
      {[0.25, 0.5, 0.75].map((f, i) => { const yy = TOP + (ceil - TOP) * f; return <rect key={"bm" + i} x={-80} y={yy} width={W + 160} height={10 + i * 4} fill={mix(cw, T.text, 0.07)} />; })}
      <rect x={x0} y={back - 16} width={x1 - x0} height={16} fill={sw} />
      <path d={`M${x0} ${back} L${x1} ${back} L${at(x1, back, BOT)} ${BOT} L${at(x0, back, BOT)} ${BOT} Z`} fill={fw} />
      {lines}
      <line x1={x0} y1={back} x2={x1} y2={back} stroke={T.line} strokeWidth="2" opacity="0.3" />
      <Shade T={T} k={k + "r"} from={G + 20} />
    </g>
  );
};
// a beam of light from a window onto the floor
export const Shaft = ({ T, k, pts, o = 0.22 }) => (
  <g>
    <defs>
      <linearGradient id={k + "lb"} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={T.gold} stopOpacity={o} />
        <stop offset="1" stopColor={T.gold} stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d={"M" + pts.map((p) => p.join(" ")).join(" L") + " Z"} fill={`url(#${k}lb)`} />
  </g>
);

// lit windows glow: draw the lit rects through this once
export const LitGlow = ({ k, children }) => (
  <g>
    <defs><filter id={k + "lg"} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter></defs>
    <g filter={`url(#${k}lg)`} opacity="0.85">{children}</g>
    {children}
  </g>
);

// ---- buildings. Each returns [body, lit] so lit windows can glow above every layer ----
// a flat-roofed house of the region: parapet, water tank, an air cooler, arched or screened windows, a balcony
export const arabHouse = ({ x, w, h, y = G, d, T, k, t, lit = 0.45, door = false }) => {
  const c = tone(T, d), top = y - h, off = mix(c, T.sky[1], 0.2), L = isLight(T);
  const body = [], glow = [];
  body.push(<rect key="b" x={x} y={top} width={w} height={h} fill={c} />);
  body.push(<rect key="p" x={x - 5} y={top - 14} width={w + 10} height={16} fill={c} />);
  if (R(k, "tank") > 0.35 && w > 120) { const tx = x + 20 + R(k, "tx") * (w - 90); body.push(<g key="tank" fill={c}><rect x={tx} y={top - 70} width={56} height={44} rx={6} /><rect x={tx + 6} y={top - 28} width={5} height={16} /><rect x={tx + 45} y={top - 28} width={5} height={16} /></g>); }
  if (R(k, "dish") > 0.6) { const dx = x + w - 50; body.push(<path key="dish" d={`M${dx} ${top - 14} L${dx + 6} ${top - 40} M${dx - 14} ${top - 52} Q${dx + 8} ${top - 30} ${dx + 26} ${top - 54}`} stroke={c} strokeWidth="6" fill="none" />); }
  const rows = Math.max(1, Math.floor((h - (door ? 120 : 40)) / 120)), cols = Math.max(1, Math.floor(w / 92));
  const gap = w / cols;
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const wx = x + gap * q + gap / 2 - 16, wy = top + 36 + r * 120, on = R(k, "on" + r + q) < lit, arched = R(k, "ar") > 0.5;
    const d2 = arched ? `M${wx} ${wy + 52} L${wx} ${wy + 14} Q${wx + 16} ${wy - 6} ${wx + 32} ${wy + 14} L${wx + 32} ${wy + 52} Z` : `M${wx} ${wy} h32 v52 h-32 Z`;
    if (on) glow.push(<path key={"w" + r + q} d={d2} fill={T.gold} opacity={litO(k, r * 9 + q, t)} />);
    else body.push(<path key={"w" + r + q} d={d2} fill={L ? mix(c, T.text, 0.3) : off} />);
    body.push(<rect key={"s" + r + q} x={wx - 5} y={wy + 52} width={42} height={5} fill={mix(c, T.text, 0.08)} />);
    if (R(k, "ac" + r + q) > 0.82) body.push(<rect key={"ac" + r + q} x={wx + 40} y={wy + 20} width={26} height={22} fill={mix(c, T.text, 0.06)} />);
  }
  if (R(k, "bal") > 0.55 && rows > 1) { const by = top + 36 + 120 + 58; body.push(<g key="bal"><rect x={x + gap / 2 - 40} y={by} width={80} height={6} fill={mix(c, T.text, 0.1)} />{[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={x + gap / 2 - 38 + j * 15} y={by - 26} width={3} height={26} fill={mix(c, T.text, 0.1)} />)}<rect x={x + gap / 2 - 40} y={by - 28} width={80} height={4} fill={mix(c, T.text, 0.1)} /></g>); }
  if (door) { const dx = x + w / 2 - 28; body.push(<path key="door" d={archPath(dx, dx + 56, y, y - 80, y - 110) + " Z"} fill={mix(c, "#000000", 0.35)} />); }
  return [<g key={k + "b"}>{body}</g>, <g key={k + "l"}>{glow}</g>];
};
// an old mud-brick house: rounded corners, small deep windows, beam ends under the roof
export const mudHouse = ({ x, w, h, y = G, d, T, k, t, lit = 0.5 }) => {
  const c = tone(T, d), top = y - h, body = [], glow = [];
  body.push(<path key="b" d={`M${x} ${y} L${x} ${top + 10} Q${x} ${top} ${x + 10} ${top} L${x + w - 10} ${top} Q${x + w} ${top} ${x + w} ${top + 10} L${x + w} ${y} Z`} fill={c} />);
  for (let j = 0; j < Math.floor(w / 26); j++) body.push(<rect key={"cr" + j} x={x + 6 + j * 26} y={top - 12} width={14} height={14} rx={3} fill={c} />);
  body.push(<rect key="sd" x={x + w * 0.86} y={top + 4} width={w * 0.14} height={y - top - 4} fill="#000" opacity="0.07" />);
  body.push(<rect key="pp" x={x} y={top + 6} width={w} height={6} fill={mix(c, T.text, 0.08)} />);
  for (let j = 0; j < 6; j++) { const sx = x + 12 + R(k, "sx" + j) * (w - 60), sy = top + 70 + R(k, "sy" + j) * (h - 110); body.push(<path key={"st" + j} d={`M${sx.toFixed(1)} ${sy.toFixed(1)} l${(18 + R(k, "sl" + j) * 26).toFixed(1)} 0`} stroke={mix(c, T.text, 0.12)} strokeWidth="3" strokeLinecap="round" />); }
  if (w > 150 && h > 220) {
    const dw = 46, dh = 96, dx = x + 20 + R(k, "dx") * (w - dw - 40), dc = mix(c, isLight(T) ? "#6d4c2f" : "#000000", 0.45);
    body.push(<path key="dr" d={`M${dx} ${y} L${dx} ${y - dh + dw / 2} A${dw / 2} ${dw / 2} 0 0 1 ${dx + dw} ${y - dh + dw / 2} L${dx + dw} ${y} Z`} fill={dc} />);
    body.push(<path key="df" d={`M${dx + dw / 2} ${y - dh} L${dx + dw / 2} ${y}`} stroke={mix(dc, "#000", 0.25)} strokeWidth="2" />);
    body.push(<rect key="dt" x={dx - 6} y={y - 6} width={dw + 12} height={6} fill={mix(c, T.text, 0.15)} />);
  }
  for (let j = 0; j < Math.floor(w / 46); j++) body.push(<rect key={"bm" + j} x={x + 14 + j * 46} y={top + 22} width={10} height={6} fill={mix(c, T.text, 0.12)} />);
  const n = Math.max(1, Math.floor(w / 90));
  for (let j = 0; j < n; j++) { const wx = x + (w / n) * j + w / n / 2 - 12, wy = top + 50 + (R(k, "wy" + j) > 0.5 ? 60 : 0); const on = R(k, "on" + j) < lit; body.push(<rect key={"sl" + j} x={wx - 5} y={wy + 30} width={34} height={5} fill={mix(c, T.text, 0.15)} />); const r = <rect key={"w" + j} x={wx} y={wy} width={24} height={30} rx={2} fill={on ? T.gold : mix(c, "#000000", 0.3)} opacity={on ? litO(k, j, t) : 1} />; (on ? glow : body).push(r); }
  return [<g key={k + "b"}>{body}</g>, <g key={k + "l"}>{glow}</g>];
};
// a tower of flats: a grid of small windows, a few lit, a crown band and roof things
export const tower = ({ x, w, h, y = G, d, T, k, t, lit = 0.3 }) => {
  const c = tone(T, d), top = y - h, off = mix(c, T.sky[1], 0.18), body = [], glow = [];
  body.push(<rect key="b" x={x} y={top} width={w} height={h} fill={c} />);
  body.push(<rect key="cr" x={x - 4} y={top} width={w + 8} height={10} fill={mix(c, T.text, 0.06)} />);
  if (R(k, "ant") > 0.5) body.push(<rect key="an" x={x + w * 0.7} y={top - 60} width={4} height={60} fill={c} />);
  const cols = Math.max(2, Math.floor((w - 16) / 26)), rows = Math.floor((h - 40) / 38), cw = (w - 16) / cols;
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const on = R(k, r + "-" + q) < lit, rc = <rect key={r + "-" + q} x={x + 8 + q * cw + cw * 0.2} y={top + 24 + r * 38} width={cw * 0.6} height={20} fill={on ? T.gold : off} opacity={on ? litO(k, r * 31 + q, t) : 0.9} />;
    (on ? glow : body).push(rc);
  }
  return [<g key={k + "b"}>{body}</g>, <g key={k + "l"}>{glow}</g>];
};
// a house with a pitched roof (villages, snow)
export const gableHouse = ({ x, w, h, y = G, d, T, k, t, lit = 0.6, snow = false }) => {
  const c = tone(T, d), top = y - h, rh = w * 0.42, body = [], glow = [];
  body.push(<rect key="b" x={x} y={top} width={w} height={h} fill={c} />);
  body.push(<path key="r" d={`M${x - 16} ${top + 4} L${x + w / 2} ${top - rh} L${x + w + 16} ${top + 4} Z`} fill={mix(c, "#000000", 0.15)} />);
  body.push(<rect key="ch" x={x + w * 0.7} y={top - rh * 0.8} width={20} height={rh * 0.5} fill={c} />);
  if (snow) body.push(<path key="sn" d={`M${x - 18} ${top + 4} L${x + w / 2} ${top - rh - 4} L${x + w + 18} ${top + 4} L${x + w + 4} ${top + 10} Q${x + w * 0.75} ${top - rh * 0.4} ${x + w / 2} ${top - rh + 12} Q${x + w * 0.25} ${top - rh * 0.4} ${x - 4} ${top + 10} Z`} fill={T.text} opacity="0.9" />);
  [[0.18, 0], [0.62, 1]].forEach(([fx, j]) => { const on = R(k, "on" + j) < lit, r = <g key={"w" + j}><rect x={x + w * fx} y={top + 30} width={w * 0.2} height={w * 0.22} fill={on ? T.gold : mix(c, "#000000", 0.3)} opacity={on ? litO(k, j, t) : 1} /></g>; (on ? glow : body).push(r); body.push(<path key={"f" + j} d={`M${x + w * fx + w * 0.1} ${top + 30} v${w * 0.22} M${x + w * fx} ${top + 30 + w * 0.11} h${w * 0.2}`} stroke={c} strokeWidth="3" />); });
  body.push(<rect key="dr" x={x + w * 0.42} y={y - h * 0.45} width={w * 0.16} height={h * 0.45} fill={mix(c, "#000000", 0.35)} />);
  return [<g key={k + "b"}>{body}</g>, <g key={k + "l"}>{glow}</g>];
};
// a mosque: dome on a drum, arched windows, two minarets with balconies, crescent finials
export const MosqueSil = ({ x, y = G, s = 1, fill, T, k, t, lit = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g fill={fill}>
      <rect x={-200} y={-200} width={400} height={200} />
      <rect x={-130} y={-250} width={260} height={52} />
      <path d="M-120 -248 C-120 -350 -40 -380 0 -440 C40 -380 120 -350 120 -248 Z" />
      <rect x={-3} y={-480} width={6} height={44} />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * 250} 0)`}>
          <rect x={-18} y={-520} width={36} height={520} />
          <rect x={-28} y={-400} width={56} height={14} /><rect x={-26} y={-520} width={52} height={12} />
          <path d="M-18 -520 L0 -590 L18 -520 Z" /><rect x={-2} y={-620} width={4} height={32} />
        </g>
      ))}
    </g>
    <path d="M-10 -482 a10 10 0 1 0 14 -10 a7 7 0 1 1 -14 10" fill={T.gold} />
    {lit && [-1, 1].map((sd) => <path key={sd} d="M-10 -628 a10 10 0 1 0 14 -10 a7 7 0 1 1 -14 10" transform={`translate(${sd * 250} 0)`} fill={T.gold} />)}
    {lit && [-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={archPath(i * 52 - 14, i * 52 + 14, -40, -110, -130) + " Z"} fill={T.gold} opacity={0.55 + 0.3 * Math.sin(t * 1.2 + i)} />)}
    {lit && [-1, 0, 1].map((i) => <path key={"d" + i} d={archPath(i * 70 - 12, i * 70 + 12, -258, -300, -316) + " Z"} fill={T.gold} opacity="0.7" />)}
  </g>
);

// ---- nature and street things ----
export const Palm = ({ x, y = G, s = 1, fill, t, i = 0, dates = true }) => {
  const sw = Math.sin(t * 0.9 + i) * 3;
  const fr = [];
  for (let j = 0; j < 11; j++) {
    const a = -170 + j * 34 + sw, r = 150, A = (a * Math.PI) / 180, droop = 40 + Math.abs(Math.cos(A)) * 50;
    const ex = Math.cos(A) * r, ey = Math.sin(A) * r * 0.55 + droop;
    fr.push(<path key={j} d={`M0 0 Q${ex * 0.5} ${ey * 0.2 - 50} ${ex} ${ey} Q${ex * 0.55} ${ey * 0.2 - 30} 0 6 Z`} />);
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
      <path d={`M-12 0 Q-22 -160 ${sw * 2} -330 L${16 + sw * 2} -330 Q-2 -160 12 0 Z`} />
      <g transform={`translate(${2 + sw * 2} -330)`}>{fr}{dates && <g><circle cx={-12} cy={22} r={10} /><circle cx={6} cy={26} r={10} /><circle cx={-2} cy={38} r={9} /></g>}</g>
    </g>
  );
};
export const Tree = ({ x, y = G, s = 1, fill, t, i = 0 }) => {
  const sw = Math.sin(t * 0.8 + i) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
      <path d="M-10 0 L-7 -120 L-40 -170 L-34 -176 L-4 -138 L-2 -200 L6 -200 L8 -140 L38 -180 L44 -172 L10 -118 L12 0 Z" />
      <g transform={`rotate(${sw} 0 -220)`}>
        <circle cx={0} cy={-250} r={78} /><circle cx={-62} cy={-206} r={56} /><circle cx={64} cy={-204} r={58} />
        <circle cx={-30} cy={-300} r={52} /><circle cx={36} cy={-296} r={54} /><circle cx={0} cy={-190} r={50} />
      </g>
    </g>
  );
};
export const Lamp = ({ x, y = G, h = 300, T, fill, k, t, i = 0, cone = true }) => (
  <g>
    {cone && <Shaft T={T} k={k + "lc"} pts={[[x + 34, y - h + 30], [x + 50, y - h + 30], [x + 150, y], [x - 60, y]]} o={0.2} />}
    <Glow id={k + "lp"} color={T.gold} cx={x + 42} cy={y - h + 30} r={110} o={0.65 + 0.08 * Math.sin(t * 3 + i)} />
    <g fill={fill}>
      <path d={`M${x - 7} ${y} L${x - 4} ${y - h} L${x + 4} ${y - h} L${x + 7} ${y} Z`} />
      <path d={`M${x} ${y - h + 4} Q${x + 10} ${y - h - 24} ${x + 42} ${y - h - 10}`} fill="none" stroke={fill} strokeWidth="6" />
      <rect x={x - 14} y={y - 14} width={28} height={14} />
    </g>
    <path d={`M${x + 30} ${y - h + 10} L${x + 54} ${y - h + 10} L${x + 48} ${y - h + 34} L${x + 36} ${y - h + 34} Z`} fill={T.gold} />
  </g>
);
export const Wires = ({ x0, x1, y, sag = 40, T, n = 3 }) => Array.from({ length: n }, (_, j) => <path key={j} d={`M${x0} ${y + j * 10} Q${(x0 + x1) / 2} ${y + sag + j * 14} ${x1} ${y + j * 10}`} fill="none" stroke={T.deep} strokeWidth="2" opacity="0.8" />);
export const Car = ({ x, y = G, s = 1, fill, T, dir = 1, lights = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    {lights && <Glow id={"cl" + x} color={T.gold} cx={150} cy={-40} r={90} o={0.5} />}
    <path d="M-150 -18 L-150 -52 Q-148 -66 -120 -70 L-80 -72 L-40 -112 L60 -112 L100 -74 L140 -68 Q156 -64 156 -48 L156 -18 Z" fill={fill} />
    <path d="M-34 -104 L-4 -104 L-4 -76 L-66 -76 Z M6 -104 L54 -104 L84 -76 L6 -76 Z" fill={mix(fill, T.sky[1], 0.35)} />
    <circle cx={-90} cy={-18} r={26} fill={fill} /><circle cx={96} cy={-18} r={26} fill={fill} />
    <circle cx={-90} cy={-18} r={10} fill={mix(fill, T.text, 0.2)} /><circle cx={96} cy={-18} r={10} fill={mix(fill, T.text, 0.2)} />
    {lights && <rect x={146} y={-58} width={10} height={12} fill={T.gold} />}
  </g>
);
export const Hills = ({ T, y, amp = 60, d = 0.1, k, seed = 0 }) => {
  let p = `M-80 ${BOT} L-80 ${y}`;
  for (let x = -80; x <= W + 80; x += 60) p += ` L${x} ${y - Math.sin(x / 210 + seed) * amp - Math.sin(x / 90 + seed * 2) * amp * 0.25}`;
  return <path d={p + ` L${W + 80} ${BOT} Z`} fill={tone(T, d)} />;
};
export const Peaks = ({ T, y, d = 0.08, pts, snow = true }) => (
  <g>
    <path d={`M-80 ${y} ` + pts.map(([x, h]) => `L${x} ${y - h}`).join(" ") + ` L${W + 80} ${y} L${W + 80} ${BOT} L-80 ${BOT} Z`} fill={tone(T, d)} />
    {snow && pts.map(([x, h], i) => h > 260 && <path key={i} d={`M${x - 40} ${y - h + 60} L${x} ${y - h} L${x + 40} ${y - h + 60} L${x + 18} ${y - h + 48} L${x} ${y - h + 66} L${x - 16} ${y - h + 46} Z`} fill={T.text} opacity="0.7" />)}
  </g>
);
