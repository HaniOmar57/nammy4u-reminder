// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: places from inside: the room, its windows and its furniture.
import React from "react";
import { R } from "./random.js";
import { archPath, blobs, box, f1, octa, seq, W } from "./shapes.js";
import { hue, HUES, INK, inn, isLight, lightC, mix, pick, shadeC } from "./colours.js";
import { BOT, G, Glow, Puff, TOP } from "./nature-kit.jsx";
import { Shade } from "./place-kit.jsx";

export const any = (k, s, list) => list[Math.floor(R(k, s) * list.length) % list.length];
// a room seen from inside: back wall, side walls, ceiling and a floor in perspective
// c = the colour of the walls, dado = the lower part of the back wall, f = the floor (names from HUES or a colour)
const FLOOR_HUE = { wood: "wood", tiles: "stone", carpet: "wine", rug: "wood", plain: "stoneD" };
export const Room = ({ T, k, back = 880, x0 = 170, x1 = 910, ceil = 40, floor = "wood", c = "plaster", dado = null, f = null, trim = "wood", frieze = true, sun = 0.62 }) => {
  const L = isLight(T);
  const vx = 540, vy = (ceil + back) / 2 + 40;
  const at = (px, py, yy) => { const s = (yy - vy) / (py - vy); return vx + (px - vx) * s; };
  const atX = (px, py, xx) => { const s = (xx - vx) / (px - vx); return vy + (py - vy) * s; };
  const bw = inn(T, c, 0.1), sw = shadeC(T, bw, L ? 0.12 : 0.3), cw = L ? mix(bw, "#ffffff", 0.18) : shadeC(T, bw, 0.55), fw = inn(T, (floor !== "rug" && f) || FLOOR_HUE[floor], L ? 0.2 : 0.62);
  const tr = inn(T, trim, 0.4), dd = dado ? inn(T, dado, 0.2) : shadeC(T, bw, 0.08), dk = shadeC(T, fw, L ? 0.3 : 0.5);
  const lines = [];
  if (floor === "wood" || floor === "tiles") {
    let v = "", odd = "";
    const n = floor === "wood" ? 14 : 12;
    const X = (i, yy) => f1(at(x0 + ((x1 - x0) * i) / n, back, yy));
    for (let i = -8; i <= n + 8; i++) v += `M${X(i, back)} ${back} L${X(i, BOT)} ${BOT} `;
    if (floor === "wood") {
      // boards of two shades, with a joint here and there
      for (let i = -8; i < n + 8; i += 2) odd += `M${X(i, back)} ${back} L${X(i + 1, back)} ${back} L${X(i + 1, BOT)} ${BOT} L${X(i, BOT)} ${BOT} Z `;
      for (let i = -8; i < n + 8; i++) { const yy = back + 20 + ((i + 8) * 97) % 330; v += `M${X(i, yy)} ${yy} L${X(i + 1, yy)} ${yy} `; }
    } else for (let j = 0; j < 8; j++) {
      const a = back + j * j * 13 + j * 8, b = back + (j + 1) * (j + 1) * 13 + (j + 1) * 8;
      v += `M-80 ${a} L${W + 80} ${a} `;
      for (let i = -8; i < n + 8; i++) if ((i + j) % 2 === 0) odd += `M${X(i, a)} ${a} L${X(i + 1, a)} ${a} L${X(i + 1, b)} ${b} L${X(i, b)} ${b} Z `;
    }
    lines.push(<path key="od" d={odd} fill={L ? "#ffffff" : T.text} opacity={L ? 0.16 : 0.035} />, <path key="v" d={v} fill="none" stroke={L ? dk : T.line} strokeWidth="1.8" opacity={L ? 0.5 : 0.13} />);
  }
  if (floor === "carpet") {
    // rows of a prayer carpet: every cell narrows toward the wall, so it lies flat
    const n = 12, X = (i, yy) => at(x0 + ((x1 - x0) * i) / n, back, yy), Y = (j) => back + j * 26 + j * j * 8;
    let arch = "", rim = "", band = "", lane = "";
    for (let j = 0; j < 8; j++) {
      const a = Y(j), e = Y(j + 1), h = e - a;
      band += box(-80, a, W + 160, 2 + j * 0.8) + " ";
      for (let i = -8; i < n + 8; i++) {
        const l = X(i, e), w = X(i + 1, e) - l;
        if (l > W + 60 || l + w < -60) continue;
        const q = (u, v) => { const yy = a + h * v, z = X(i, yy); return `${f1(z + (X(i + 1, yy) - z) * u)} ${f1(yy)}`; };
        arch += `M${q(0.2, 0.92)} L${q(0.2, 0.5)} Q${q(0.24, 0.3)} ${q(0.5, 0.16)} Q${q(0.76, 0.3)} ${q(0.8, 0.5)} L${q(0.8, 0.92)} Z `;
        rim += `M${q(0.12, 0.96)} L${q(0.12, 0.46)} Q${q(0.18, 0.2)} ${q(0.5, 0.06)} Q${q(0.82, 0.2)} ${q(0.88, 0.46)} L${q(0.88, 0.96)} `;
      }
    }
    for (let i = -8; i <= n + 8; i++) lane += `M${f1(X(i, back))} ${back} L${f1(X(i, BOT))} ${BOT} `;
    const g2 = L ? mix(HUES.gold, fw, 0.45) : mix(fw, T.gold, 0.3);
    lines.push(
      <path key="n" d={arch} fill={L ? mix(fw, INK, 0.16) : mix(fw, T.deep, 0.35)} />,
      <path key="r" d={rim} fill="none" stroke={g2} strokeWidth="2" opacity={L ? 0.55 : 0.6} />,
      <path key="l" d={lane} fill="none" stroke={g2} strokeWidth="1.6" opacity="0.3" />,
      <path key="b" d={band} fill={g2} opacity={L ? 0.75 : 0.7} />,
    );
  }
  if (floor === "rug") {
    // one wide woven rug over the boards, seen in perspective
    const quad = (u, v0, v1) => { const p = (uu, yy) => `${f1(at(540 + uu * (x1 - x0) * 0.5, back, yy))} ${f1(yy)}`; return `M${p(-u, v0)} L${p(u, v0)} L${p(u, v1)} L${p(-u, v1)} Z`; };
    const y0 = back + 22, y1 = back + 400, wv = inn(T, f || "wine", 0.15), gd = L ? mix(HUES.gold, wv, 0.12) : mix(wv, T.gold, 0.5), navy = inn(T, "navy", 0.35);
    let teeth = "", dia = "";
    for (let i = 0; i < 23; i++) { const u0 = -0.94 + i * 0.0818, p = (uu, yy) => `${f1(at(540 + uu * (x1 - x0) * 0.5, back, yy))} ${f1(yy)}`; teeth += `M${p(u0, y0 + 24)} L${p(u0 + 0.04, y0 + 12)} L${p(u0 + 0.08, y0 + 24)} Z `; }
    for (let j = 0; j < 4; j++) for (const sg of [-1, 1]) { const ya = y0 + 34 + j * j * 13 + j * 34, yb = ya + 24 + j * 13, ym = (ya + yb) / 2, p = (uu, yy) => `${f1(at(540 + sg * uu * (x1 - x0) * 0.5, back, yy))} ${f1(yy)}`; dia += `M${p(0.83, ya)} L${p(0.87, ym)} L${p(0.83, yb)} L${p(0.79, ym)} Z `; }
    lines.push(
      <path key="v" d={Array.from({ length: 27 }, (_, i) => { const X = (yy) => f1(at(x0 + ((x1 - x0) * (i - 6)) / 14, back, yy)); return `M${X(back)} ${back} L${X(BOT)} ${BOT}`; }).join(" ")} fill="none" stroke={dk} strokeWidth="1.8" opacity="0.5" />,
      <path key="r0" d={quad(1, y0 + 5, y1 + 8)} fill={L ? INK : T.deep} opacity="0.2" />, <path key="r1" d={quad(0.98, y0, y1)} fill={wv} />, <path key="r2" d={quad(0.95, y0 + 5, y1 - 14)} fill={gd} />, <path key="r3" d={quad(0.935, y0 + 8, y1 - 20)} fill={navy} />,
      <path key="r4" d={quad(0.75, y0 + 28, y1 - 60)} fill={gd} />, <path key="r5" d={quad(0.735, y0 + 31, y1 - 66)} fill={lightC(T, wv, 0.06)} />, <path key="te" d={teeth} fill={gd} opacity="0.9" />, <path key="di" d={dia} fill={gd} opacity="0.9" />,
    );
  }
  const px = 540 + (sun - 0.5) * (x1 - x0);
  return (
    <g>
      <defs>
        <radialGradient id={k + "rw"} gradientUnits="userSpaceOnUse" cx={px} cy={ceil + (back - ceil) * 0.45} r={620}>
          <stop offset="0" stopColor={L ? "#fff6dc" : T.gold} stopOpacity={L ? 0.6 : 0.16} />
          <stop offset="1" stopColor={L ? "#fff6dc" : T.gold} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={k + "rl"} gradientUnits="userSpaceOnUse" x1={-80} y1="0" x2={x0} y2="0"><stop offset="0" stopColor={L ? INK : T.deep} stopOpacity={L ? 0.2 : 0.7} /><stop offset="1" stopColor={L ? INK : T.deep} stopOpacity="0" /></linearGradient>
        <linearGradient id={k + "rr"} gradientUnits="userSpaceOnUse" x1={W + 80} y1="0" x2={x1} y2="0"><stop offset="0" stopColor={L ? INK : T.deep} stopOpacity={L ? 0.14 : 0.7} /><stop offset="1" stopColor={L ? INK : T.deep} stopOpacity="0" /></linearGradient>
      </defs>
      <rect x={-80} y={TOP - 40} width={W + 160} height={BOT - TOP + 80} fill={fw} />
      <path d={`M-80 ${atX(x0, ceil, -80)} L${x0} ${ceil} L${x1} ${ceil} L${W + 80} ${atX(x1, ceil, W + 80)} L${W + 80} ${TOP - 40} L-80 ${TOP - 40} Z`} fill={cw} />
      {[0.12, 0.42, 0.72].map((q, i) => { const yy = TOP + (ceil - TOP) * q; return <g key={"bm" + i}><rect x={-80} y={yy} width={W + 160} height={12 + i * 4} fill={tr} opacity={L ? 0.75 : 1} /><rect x={-80} y={yy + 12 + i * 4} width={W + 160} height={5} fill={L ? INK : T.deep} opacity="0.12" /></g>; })}
      <path d={`M-80 ${atX(x0, ceil, -80)} L${x0} ${ceil} L${x0} ${back} L-80 ${atX(x0, back, -80)} Z`} fill={sw} />
      <path d={`M${W + 80} ${atX(x1, ceil, W + 80)} L${x1} ${ceil} L${x1} ${back} L${W + 80} ${atX(x1, back, W + 80)} Z`} fill={sw} />
      <path d={`M-80 ${atX(x0, ceil, -80)} L${x0} ${ceil} L${x0} ${back} L-80 ${atX(x0, back, -80)} Z`} fill={`url(#${k}rl)`} />
      <path d={`M${W + 80} ${atX(x1, ceil, W + 80)} L${x1} ${ceil} L${x1} ${back} L${W + 80} ${atX(x1, back, W + 80)} Z`} fill={`url(#${k}rr)`} />
      <rect x={x0} y={ceil} width={x1 - x0} height={back - ceil} fill={bw} />
      <rect x={x0} y={back - 150} width={x1 - x0} height={150} fill={dd} />
      <path d={`M${x0} ${back - 150} L${x0} ${back} L-80 ${atX(x0, back, -80)} L-80 ${atX(x0, back - 150, -80)} Z M${x1} ${back - 150} L${x1} ${back} L${W + 80} ${atX(x1, back, W + 80)} L${W + 80} ${atX(x1, back - 150, W + 80)} Z`} fill={shadeC(T, dd, L ? 0.12 : 0.3)} />
      <rect x={x0} y={back - 156} width={x1 - x0} height={9} fill={L ? mix(tr, "#ffffff", 0.12) : mix(bw, T.gold, 0.34)} />
      {frieze && <><rect x={x0} y={ceil + 34} width={x1 - x0} height={38} fill={L ? mix(bw, HUES.gold, 0.4) : mix(bw, T.gold, 0.14)} /><path d={Array.from({ length: Math.floor((x1 - x0) / 46) }, (_, i) => octa(x0 + 23 + i * 46, ceil + 53, 12)).join(" ")} fill={L ? mix(T.gold, "#8a4f1e", 0.25) : mix(bw, T.gold, 0.5)} opacity={L ? 0.75 : 1} /></>}
      <rect x={x0} y={ceil} width={x1 - x0} height={back - ceil} fill={`url(#${k}rw)`} />
      <rect x={x0} y={ceil} width={x1 - x0} height={12} fill={L ? INK : T.deep} opacity="0.12" />
      <rect x={x0} y={back - 18} width={x1 - x0} height={18} fill={L ? tr : shadeC(T, tr, 0.3)} />
      <path d={`M${x0} ${back} L${x1} ${back} L${at(x1, back, BOT)} ${BOT} L${at(x0, back, BOT)} ${BOT} Z M${x0} ${back} L-80 ${atX(x0, back, -80)} L-80 ${BOT} L${at(x0, back, BOT)} ${BOT} Z M${x1} ${back} L${W + 80} ${atX(x1, back, W + 80)} L${W + 80} ${BOT} L${at(x1, back, BOT)} ${BOT} Z`} fill={fw} />
      <defs><clipPath id={k + "rf"}><path d={`M${x0} ${back} L${x1} ${back} L${W + 80} ${atX(x1, back, W + 80)} L${W + 80} ${BOT} L-80 ${BOT} L-80 ${atX(x0, back, -80)} Z`} /></clipPath></defs>
      <g clipPath={`url(#${k}rf)`}>{lines}</g>
      <rect x={x0} y={back} width={x1 - x0} height={10} fill={L ? INK : T.deep} opacity={L ? 0.14 : 0.35} />
      <Shade T={T} k={k + "r"} from={G + (L ? 50 : 20)} />
    </g>
  );
};
// a beam of light from a window onto the floor
export const Shaft = ({ T, k, pts, o = 0.22 }) => {
  const c = isLight(T) ? "#fff1c4" : T.gold;
  return (
    <g>
      <defs>
        <linearGradient id={k + "lb"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c} stopOpacity={isLight(T) ? Math.min(0.75, o * 3) : o} />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={"M" + pts.map((p) => p.join(" ")).join(" L") + " Z"} fill={`url(#${k}lb)`} />
    </g>
  );
};
// a window with the world outside it: day and a hill in the light themes, a moon and lit houses at night
export const Window = ({ x, y, w, h, T, k, t = 0, arch = 0, frame = "wood", cols = 2, rows = 1, view = "hills", orb = [0.68, 0.3], sill = true, shine = true }) => {
  const L = isLight(T), fr = inn(T, frame, 0.35), d = arch ? archPath(x, x + w, y + h, y + arch, y) + " Z" : box(x, y, w, h), hy = y + h * 0.72, S = Math.min(w, h);
  const ox = x + w * orb[0], oy = y + h * orb[1];
  const inside = [];
  if (view === "town") {
    const n = Math.max(4, Math.round(w / 46)), far = [], near = [], lit = [];
    for (let i = 0; i < n; i++) { const bw = w / n, a = h * (0.3 + R(k, "a" + i) * 0.4), b = h * (0.16 + R(k, "b" + i) * 0.28); far.push(box(x + i * bw - bw * 0.3, y + h - a, bw * 0.8, a)); near.push(box(x + i * bw + 2, y + h - b, bw - 6, b)); for (let j = 0; j < 4; j++) if (R(k, i + "l" + j) > 0.45 && b > 34 + j * 16) lit.push(box(x + i * bw + 8 + (j % 2) * bw * 0.36, y + h - b + 12 + Math.floor(j / 2) * 24, bw * 0.2, 11)); }
    inside.push(<path key="f" d={far.join(" ")} fill={hue(T, "stone", 0.3)} />, <path key="n" d={near.join(" ")} fill={hue(T, "rose", 0.6)} />, <path key="l" d={lit.join(" ")} fill={L ? hue(T, "glass", 0.7) : T.gold} opacity={L ? 0.9 : 0.85} />);
  } else {
    inside.push(<path key="h1" d={`M${x - 10} ${y + h + 6} L${x - 10} ${f1(hy)} Q${f1(x + w * 0.3)} ${f1(hy - h * 0.13)} ${f1(x + w * 0.6)} ${f1(hy + h * 0.02)} T${x + w + 10} ${f1(hy - h * 0.05)} L${x + w + 10} ${y + h + 6} Z`} fill={hue(T, "hill", 0.42)} />);
    inside.push(<path key="tr" d={blobs([[x + w * 0.16, hy + h * 0.02, S * 0.08], [x + w * 0.24, hy + h * 0.05, S * 0.1], [x + w * 0.9, hy + h * 0.03, S * 0.1]])} fill={hue(T, "leafD", 0.5)} />);
    inside.push(<path key="h2" d={`M${x - 10} ${y + h + 6} L${x - 10} ${f1(hy + h * 0.13)} Q${f1(x + w * 0.45)} ${f1(hy + h * 0.02)} ${x + w + 10} ${f1(hy + h * 0.15)} L${x + w + 10} ${y + h + 6} Z`} fill={hue(T, "hillD", 0.62)} />);
  }
  const bars = [];
  for (let i = 1; i < cols; i++) bars.push(`M${f1(x + (w * i) / cols)} ${y} L${f1(x + (w * i) / cols)} ${y + h}`);
  for (let i = 1; i < rows; i++) bars.push(`M${x} ${f1(y + (h * i) / rows)} L${x + w} ${f1(y + (h * i) / rows)}`);
  return (
    <g>
      <defs>
        <linearGradient id={k + "wv"} gradientUnits="userSpaceOnUse" x1="0" y1={y} x2="0" y2={y + h * 0.8}><stop offset="0" stopColor={L ? mix(HUES.sky, T.sky[1], 0.1) : T.sky[1]} /><stop offset="1" stopColor={L ? "#fbf1d3" : mix(T.sky[2], T.glow, 0.3)} /></linearGradient>
        <clipPath id={k + "wc"}><path d={d} /></clipPath>
      </defs>
      <g clipPath={`url(#${k}wc)`}>
        <path d={d} fill={`url(#${k}wv)`} />
        {!L && <path d={blobs(Array.from({ length: 9 }, (_, i) => [x + R(k, "x" + i) * w, y + R(k, "y" + i) * h * 0.6, 1.6]))} fill={T.text} opacity={0.65 + 0.2 * Math.sin(t * 1.4)} />}
        {L ? <><circle cx={ox} cy={oy} r={S * 0.19} fill="#ffe7ab" opacity="0.6" /><circle cx={ox} cy={oy} r={S * 0.12} fill="#fbcf73" /></> : <><circle cx={ox} cy={oy} r={S * 0.2} fill={T.glow} opacity="0.3" /><circle cx={ox} cy={oy} r={S * 0.11} fill={mix(T.text, T.gold, 0.2)} /></>}
        {L && <Puff T={T} x={x + ((w * 0.15 + t * 5) % (w * 1.3)) - w * 0.1} y={y + h * 0.36} s={S / 420} />}
        {inside}
        {shine && <path d={`M${f1(x + w * 0.1)} ${y + h} L${f1(x + w * 0.52)} ${y} L${f1(x + w * 0.64)} ${y} L${f1(x + w * 0.22)} ${y + h} Z M${f1(x + w * 0.28)} ${y + h} L${f1(x + w * 0.7)} ${y} L${f1(x + w * 0.73)} ${y} L${f1(x + w * 0.31)} ${y + h} Z`} fill="#ffffff" opacity={L ? 0.24 : 0.05} />}
      </g>
      {bars.length > 0 && <path d={bars.join(" ")} fill="none" stroke={fr} strokeWidth="7" />}
      <path d={d} fill="none" stroke={shadeC(T, fr, 0.25)} strokeWidth="17" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={fr} strokeWidth="11" strokeLinejoin="round" />
      {sill && <><rect x={x - 22} y={y + h + 4} width={w + 44} height={14} rx={4} fill={L ? mix(fr, "#ffffff", 0.2) : mix(fr, T.gold, 0.2)} /><rect x={x - 14} y={y + h + 18} width={w + 28} height={7} fill={L ? INK : T.deep} opacity="0.18" /></>}
    </g>
  );
};
// a pair of curtains on a rod around a window
export const Curtains = ({ x, y, w, h, T, k, t = 0, c = "red" }) => {
  const a = inn(T, c, 0.25), b = shadeC(T, a, 0.2), sw = Math.sin(t * 0.9) * 3, half = (s) => {
    const X = (q) => f1(x + w / 2 + s * (w / 2 + 34 - q));
    return <g key={s}><path d={`M${X(-8)} ${y} L${X(78)} ${y} Q${X(74 + sw)} ${y + h * 0.42} ${X(34)} ${y + h * 0.62} Q${X(52 + sw)} ${y + h * 0.84} ${X(56 + sw)} ${y + h} L${X(-10)} ${y + h} Z`} fill={a} /><path d={`M${X(16)} ${y} Q${X(20)} ${y + h * 0.4} ${X(8)} ${y + h * 0.62} L${X(10)} ${y + h} M${X(38)} ${y} Q${X(40)} ${y + h * 0.4} ${X(20)} ${y + h * 0.62} L${X(28)} ${y + h} M${X(60)} ${y} Q${X(58)} ${y + h * 0.36} ${X(32)} ${y + h * 0.58}`} fill="none" stroke={b} strokeWidth="5" strokeLinecap="round" opacity="0.8" /><path d={`M${X(-6)} ${y + h * 0.59} L${X(38)} ${y + h * 0.61}`} stroke={isLight(T) ? HUES.gold : T.gold} strokeWidth="8" strokeLinecap="round" opacity={isLight(T) ? 1 : 0.6} /></g>;
  };
  return <g>{half(1)}{half(-1)}<rect x={x - 56} y={y - 10} width={w + 112} height={11} rx={5} fill={inn(T, "woodD", 0.3)} /><path d={blobs([[x - 58, y - 5, 10], [x + w + 58, y - 5, 10]])} fill={isLight(T) ? HUES.gold : mix(T.gold, T.deep, 0.35)} /></g>;
};
// a row of books standing on a shelf whose top is y
export const Books = ({ x, y, w, T, k, h = 60 }) => {
  const list = [["red", []], ["green", []], ["navy", []], ["gold", []], ["wood", []], ["cream", []]], bands = [];
  let q = x, i = 0;
  while (q < x + w - 10) { const bw = 13 + R(k, "w" + i) * 12, bh = h * (0.68 + R(k, "h" + i) * 0.32); if (R(k, "g" + i) > 0.07) { list[Math.floor(R(k, "c" + i) * 6)][1].push(box(q, y - bh, bw - 1.5, bh)); bands.push(box(q, y - bh * 0.82, bw - 1.5, 3), box(q, y - bh * 0.24, bw - 1.5, 3)); } q += bw; i++; }
  return <g>{list.map(([c, d]) => d.length > 0 && <path key={c} d={d.join(" ")} fill={inn(T, c, 0.35)} />)}<path d={bands.join(" ")} fill={isLight(T) ? "#fff3cf" : T.gold} opacity={isLight(T) ? 0.55 : 0.4} /></g>;
};
export const Steam = ({ xs, y, t, T, h = 120, o = 0.5 }) => <g>{xs.map((x, i) => { const ph = (t * 0.45 + i / xs.length) % 1; return <path key={i} d={`M${x} ${f1(y - ph * h)} q10 -14 0 -28 q-10 -14 0 -28`} fill="none" stroke={pick(T, "#ffffff", T.text)} strokeWidth="3.5" strokeLinecap="round" opacity={Math.sin(ph * Math.PI) * o} />; })}</g>;
// a glass mosque lamp on chains, swinging a little
export const HangLamp = ({ x, l, t, T, k, i = 0, s = 1, from = -100 }) => {
  const L = isLight(T), br = L ? "#c9963f" : mix(T.gold, T.deep, 0.25);
  return (
    <g transform={`rotate(${(Math.sin(t + i) * 1.8).toFixed(2)} ${x} ${from})`}>
      <line x1={x} y1={from} x2={x} y2={l - 26 * s} stroke={L ? "#8a6a3a" : T.line} strokeWidth="2.5" />
      <Glow id={k} color={L ? "#ffdf94" : T.gold} cx={x} cy={l + 40 * s} r={120 * s} o={L ? 0.6 : 0.5} />
      <g transform={`translate(${x} ${l}) scale(${s})`}>
        <path d="M0 -28 L-20 2 M0 -28 L20 2 M0 -28 L0 2" stroke={br} strokeWidth="2.5" />
        <path d="M-22 0 L22 0 L13 20 C40 32 40 64 16 76 L12 86 L-12 86 L-16 76 C-40 64 -40 32 -13 20 Z" fill={L ? "#ffe9b5" : T.gold} />
        <path d="M-22 0 L22 0 L19 7 L-19 7 Z M-33 44 Q0 54 33 44 L33 53 Q0 63 -33 53 Z M-17 76 L17 76 L12 88 L-12 88 Z" fill={br} />
        <path d={octa(0, 36, 8)} fill={br} opacity="0.8" />
      </g>
    </g>
  );
};
// a table seen from the front: a thick top with light on its edge, legs and a shadow
export const Desk = ({ x, y, w, h, T, c = "wood", th = 16 }) => { const a = inn(T, c, 0.3), b = shadeC(T, a, 0.3); return <g><rect x={x + 4} y={y + h - 4} width={w - 8} height={9} rx={4} fill="#000000" opacity="0.14" /><path d={box(x + 12, y + th, 13, h - th) + box(x + w - 25, y + th, 13, h - th) + box(x + 12, y + th, w - 24, 16)} fill={b} /><rect x={x} y={y} width={w} height={th} rx={4} fill={a} /><rect x={x + 4} y={y} width={w - 8} height={4} rx={2} fill={lightC(T, a, 0.35)} /></g>; };
// a round or oval rug with a woven border
export const Rug = ({ cx, cy, rx, ry, T, c = "wine", c2 = "gold" }) => { const a = inn(T, c, 0.2); return <g><ellipse cx={cx} cy={cy + 4} rx={rx + 4} ry={ry + 3} fill="#000000" opacity="0.12" /><ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={a} /><ellipse cx={cx} cy={cy} rx={rx * 0.93} ry={ry * 0.88} fill="none" stroke={inn(T, c2, 0.15)} strokeWidth="5" /><ellipse cx={cx} cy={cy} rx={rx * 0.82} ry={ry * 0.72} fill="none" stroke={inn(T, c2, 0.15)} strokeWidth="4" strokeDasharray="16 12" /><ellipse cx={cx} cy={cy} rx={rx * 0.6} ry={ry * 0.5} fill={lightC(T, a, 0.12)} /><path d={seq(5, (i) => { const x = cx + (i - 2) * rx * 0.22, r = ry * 0.26; return `M${f1(x - r * 2.2)} ${cy} L${f1(x)} ${f1(cy - r)} L${f1(x + r * 2.2)} ${cy} L${f1(x)} ${f1(cy + r)} Z`; }).join(" ")} fill={inn(T, c2, 0.15)} /></g>; };
// a framed eight-pointed star on the wall
export const Star = ({ x, y, r, T, c = "teal" }) => <g><circle cx={x + 3} cy={y + 6} r={r + 4} fill="#000000" opacity="0.12" /><circle cx={x} cy={y} r={r} fill={inn(T, c, 0.3)} /><circle cx={x} cy={y} r={r * 0.92} fill="none" stroke={pick(T, HUES.gold, T.gold)} strokeWidth="5" /><path d={octa(x, y, r * 0.6)} fill={pick(T, HUES.gold, T.gold)} /><path d={octa(x, y, r * 0.34, Math.PI / 8)} fill={inn(T, c, 0.3)} /></g>;
export const Cushion = ({ x, y, w = 74, h = 56, c, T, a = 0 }) => { const q = inn(T, c, 0.2); return <g transform={`rotate(${a} ${x + w / 2} ${y + h / 2})`}><rect x={x} y={y} width={w} height={h} rx={16} fill={q} /><path d={`M${x + 8} ${y + h * 0.3} Q${x + w * 0.5} ${y + h * 0.16} ${x + w - 8} ${y + h * 0.3}`} fill="none" stroke={lightC(T, q, 0.4)} strokeWidth="4" strokeLinecap="round" opacity="0.7" /><path d={`M${x + w * 0.5} ${y + h * 0.36} l8 9 l-8 9 l-8 -9 Z`} fill={lightC(T, q, 0.45)} /></g>; };
