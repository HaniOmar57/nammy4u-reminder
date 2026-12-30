// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the parts of a mosque: dome, minaret, arches.
import React from "react";
import { archPath, blobs, box, f1, octa, seq } from "./shapes.js";
import { hue, isLight, mix, shadeC } from "./colours.js";
import { Glow, Hills, Moon, Sun } from "./nature-kit.jsx";
import { at, bite, hero, Line, own, StarField, Tufts, Wash } from "./motif-kit.jsx";

const halfDome = (q) => `C${f1(8 * q)} -160 ${f1(24 * q)} -150 ${f1(50 * q)} -134 C${f1(96 * q)} -106 ${f1(122 * q)} -56 ${f1(100 * q)} 0`;
const roundHalf = (q) => `C${f1(10 * q)} -160 ${f1(66 * q)} -142 ${f1(88 * q)} -94 C${f1(101 * q)} -64 ${f1(103 * q)} -30 ${f1(100 * q)} 0`;
export const roundSlice = (a, b) => `M0 -170 ${roundHalf(b)} L${f1(100 * a)} 0 C${f1(103 * a)} -30 ${f1(101 * a)} -64 ${f1(88 * a)} -94 C${f1(66 * a)} -142 ${f1(10 * a)} -160 0 -170 Z`;
const slice = (a, b) => `M0 -178 ${halfDome(b)} L${f1(100 * a)} 0 C${f1(122 * a)} -56 ${f1(96 * a)} -106 ${f1(50 * a)} -134 C${f1(24 * a)} -150 ${f1(8 * a)} -160 0 -178 Z`;
const HORN = bite(17, 13.5, 0, -8);
const Finial = ({ x = 0, y = 0, s = 1, c }) => <g transform={at(x, y, s)} fill={c}><path d={"M-3 4 L-2 -40 L2 -40 L3 4 Z " + blobs([[0, -6, 9, 7], [0, -22, 6, 5]])} /><path d={HORN} transform="translate(0 -54)" /></g>;
// a dome 200 wide and 178 high, its base on (x, y)
export const Kubba = ({ x, y, s = 1, sy, c, T, ribs = 7, g, band = true, round = false }) => {
  const cut = round ? roundSlice : slice, half = round ? (q) => `M0 -170 ${roundHalf(q)}` : (q) => `M0 -178 ${halfDome(q)}`;
  const L = isLight(T), gold = g || (L ? "#d9a43e" : T.gold), dk = L ? "#2e1f14" : T.deep;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s} ${sy || s})`}>
      <path d={cut(-1, 1)} fill={c} /><path d={cut(-1, -0.52)} fill={dk} opacity={L ? 0.2 : 0.4} /><path d={cut(-0.52, -0.1)} fill={dk} opacity={L ? 0.08 : 0.18} /><path d={cut(0.36, 0.72)} fill="#ffffff" opacity={L ? 0.24 : 0.09} />
      {ribs > 0 && <Line d={seq(ribs, (i) => half(-0.86 + (1.72 * i) / (ribs - 1))).join(" ")} c={gold} w={2} o={0.6} />}
      {band && <g><path d={box(-105, -7, 210, 15)} fill={gold} /><path d={seq(14, (i) => `M${-98 + i * 15.1} 4 L${-91 + i * 15.1} -4 L${-84 + i * 15.1} 4 Z`).join(" ")} fill={dk} opacity="0.35" /></g>}
      <Finial y={-172} c={gold} s={0.9} />
    </g>
  );
};
export const stone = (T, c = "cream", d = 0.5) => { const H = hero(T), L = isLight(T), a = hue(H, c, d); return { a, dk: shadeC(H, a, L ? 0.17 : 0.34), lt: L ? mix(a, "#ffffff", 0.5) : mix(a, T.text, 0.14), gl: L ? hue(T, "navy", 0.62) : T.gold, glO: L ? 0.85 : 0.75, gold: L ? "#d9a43e" : T.gold, tile: L ? hue(T, "teal", 0.66) : mix(hue(H, "teal", 0.5), T.gold, 0.08) }; };
export const ark = (x1, x2, yb, ys, ya) => archPath(x1, x2, yb, ys, ya).replace(/-?\d+\.\d+/g, (v) => f1(+v)) + " Z";
export const arches = (n, x0, gap, w, yb, ys, ya) => seq(n, (i) => ark(x0 + i * gap - w / 2, x0 + i * gap + w / 2, yb, ys, ya)).join(" ");
export const garden = (T, k, t, d = 0.62) => <g><Hills T={T} y={948} amp={12} d={d} k={k + "gd"} seed={1.3} c="grass" /><Tufts T={T} k={k + "gt"} t={t} y={964} n={18} d={d + 0.1} h={32} /></g>;
export const Sky = ({ T, k, t, sun = [800, 300], to = 940, c = "#cfe3e4" }) => {
  const L = isLight(T);
  return <g>{L && <Wash k={k + "sky"} y0={60} y1={560} y2={to + 140} c={c} o={0.85} />}{!L && <StarField T={T} k={k + "sf"} t={t} n={44} big={6} y1={640} />}{sun && (L ? <Sun x={sun[0]} y={sun[1]} r={58} T={T} k={k} /> : <Moon x={sun[0]} y={sun[1]} r={50} T={T} k={k} />)}</g>;
};
// a tall minaret, its foot on (x, y), 900 high at s = 1
export const Tower = ({ x, y, s = 1, T, k, t }) => {
  const S = stone(T), L = isLight(T), rail = (w, y0, h, n) => <g><path d={box(-w, y0 - h, w * 2, h)} fill={S.a} /><path d={arches(n, -w + w / n, (w * 2) / n, (w * 1.25) / n, y0 - 4, y0 - h * 0.55, y0 - h * 0.86)} fill={S.dk} opacity="0.75" /><path d={box(-w - 5, y0 - h - 7, w * 2 + 10, 9) + box(-w - 8, y0 - 2, w * 2 + 16, 12)} fill={S.lt} /></g>;
  const corbel = (w0, w1, y0, h) => <g><path d={`M${-w0} ${y0} L${-w1} ${y0 - h} L${w1} ${y0 - h} L${w0} ${y0} Z`} fill={S.dk} /><path d={arches(7, -w1 + w1 / 7, (w1 * 2) / 7, (w1 * 1.6) / 7, y0 - 2, y0 - h * 0.5, y0 - h * 0.9)} fill={S.a} /></g>;
  const shade = (w, y0, y1) => <path d={box(-w, y1, w * 0.62, y0 - y1)} fill={S.dk} opacity="0.55" />;
  return (
    <g transform={at(x, y, s)}>
      <path d={box(-88, -160, 176, 160) + box(-98, -14, 196, 14)} fill={S.a} />{shade(88, 0, -160)}<path d={box(-96, -172, 192, 14)} fill={S.lt} /><path d={archPath(-34, 34, 0, -72, -112) + " Z"} fill={own(T, "woodD", 0.1)} /><Line d={archPath(-42, 42, 0, -74, -122)} c={S.gold} w={4} />
      <path d="M-66 -172 L-60 -452 L60 -452 L66 -172 Z" fill={S.a} /><path d="M-66 -172 L-60 -452 L-24 -452 L-26 -172 Z" fill={S.dk} opacity="0.55" />
      <path d={archPath(-32, 32, -196, -352, -396) + " Z"} fill={S.lt} opacity="0.7" /><path d={archPath(-22, 22, -204, -350, -382) + " Z"} fill={S.tile} opacity="0.75" /><path d={seq(4, (i) => octa(0, -232 - i * 38, 12)).join(" ")} fill={S.gold} />
      <path d={box(-61, -446, 122, 26)} fill={S.tile} /><path d={seq(7, (i) => octa(-51 + i * 17, -433, 7)).join(" ")} fill={S.gold} />
      {corbel(60, 92, -452, 44)}<path d="M-46 -496 L-43 -676 L43 -676 L46 -496 Z" fill={S.a} />{shade(45, -496, -676)}<path d={arches(1, 0, 1, 30, -500, -574, -596) + " " + arches(2, -28, 56, 14, -560, -588, -602)} fill={S.gl} opacity={S.glO} /><path d={box(-44, -650, 88, 18)} fill={S.tile} /><path d={seq(5, (i) => octa(-34 + i * 17, -641, 6)).join(" ")} fill={S.gold} />{rail(92, -496, 42, 9)}
      {corbel(43, 66, -676, 32)}<path d={box(-30, -802, 60, 94)} fill={S.a} />{shade(30, -708, -802)}<path d={arches(3, -19, 19, 12, -716, -768, -782)} fill={S.gl} opacity={S.glO} />{rail(66, -708, 32, 7)}<path d={box(-35, -808, 70, 9)} fill={S.lt} />
      <Kubba x={0} y={-808} s={0.34} sy={0.42} c={S.tile} T={T} ribs={0} band={false} />
      {!L && <Glow id={k + "tw"} color={T.gold} cx={0} cy={-740} r={150} o={0.28 + 0.06 * Math.sin(t * 1.3)} />}
    </g>
  );
};
export const GLASS = ["#2f8f87", "#d9853b", "#b5402f", "#4b78a8", "#7a9a3c"];
