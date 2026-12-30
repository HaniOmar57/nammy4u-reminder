// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «eid» (زينة العيد).
import React from "react";
import { R } from "../random.js";
import { box, deg, f1, octa, seq } from "../shapes.js";
import { mix, pick } from "../colours.js";
import { at, Beams, bite, dim, Foot, grow, Halo, Lantern, Line, lit, metal, own, petal, pop, Table } from "../motif-kit.jsx";

const EIDC = ["#3f8a82", "#d9a43e", "#cf5647", "#4f7fae", "#8a6aa8"];
const Eid = ({ t, T, k }) => {
  const M = metal(T), p = pop(t, 0.1, 1), str = (y0, sag, ph) => (u) => [-40 + u * 1160, y0 + sag * 4 * u * (1 - u) + Math.sin(t * 1.2 + ph + u * 5) * 4], s1 = str(110, 120, 0), s2 = str(60, 210, 2), line = pick(T, "#a98c5e", T.soft);
  const gift = (x, y, w, h, c, r) => { const a = own(T, c, 0.4), d = dim(a, 0.22), q = pop(t, 0.7 + x / 1400, 0.7); return q > 0 && <g key={x} transform={at(x, y, q)}><Foot x={4} y={2} rx={w * 0.62} ry={9} /><path d={box(-w / 2, -h, w, h)} fill={a} /><path d={box(-w / 2, -h, w * 0.26, h)} fill={d} opacity="0.7" /><path d={box(-w / 2 - 8, -h - 22, w + 16, 28)} fill={lit(a, 0.14)} /><path d={box(-11, -h - 22, 22, h + 22)} fill={own(T, r, 0.5)} /><path d={`M0 ${-h - 22} C-46 ${-h - 74} -66 ${-h - 34} 0 ${-h - 22} C46 ${-h - 74} 66 ${-h - 34} 0 ${-h - 22} Z`} fill={own(T, r, 0.5)} /><circle cx={0} cy={-h - 26} r={9} fill={dim(own(T, r, 0.5), 0.2)} /></g>; };
  return (
    <g>
      <Halo T={T} k={k} y={480} r={560} /><Beams T={T} x={540} y={480} r1={270} r2={440} n={18} step={20} o={0.45 * grow(t, 0.5, 1)} t={t} />
      <Line d={"M" + seq(25, (i) => s2(i / 24).map(f1).join(" ")).join(" L")} c={line} w={3.4} /><Line d={"M" + seq(25, (i) => s1(i / 24).map(f1).join(" ")).join(" L")} c={line} w={3.4} />
      {seq(17, (i) => { const [x, y] = s2((i + 0.5) / 17), a = 0.55 + 0.45 * Math.sin(t * 2.6 + i * 2.1); return <g key={i}><circle cx={f1(x)} cy={f1(y + 15)} r={17} fill="#ffdf8e" opacity={f1(a * 3.4) / 10} /><path d={`M${f1(x - 6)} ${f1(y)} L${f1(x + 6)} ${f1(y)} L${f1(x + 6)} ${f1(y + 7)} L${f1(x - 6)} ${f1(y + 7)} Z`} fill={M.d} /><circle cx={f1(x)} cy={f1(y + 15)} r={9} fill={mix("#f2b84b", "#fff6d4", a)} /></g>; })}
      {seq(13, (i) => { const [x, y] = s1((i + 0.5) / 13), o = pop(t, 0.1 + i * 0.05, 0.6), c = own(T, EIDC[i % 5], 0.45); return o > 0 && <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(Math.sin(t * 1.7 + i) * 5)}) scale(1 ${f1(Math.max(0, o) * 100) / 100})`}><path d="M-34 0 L34 0 L0 74 Z" fill={c} /><path d="M-34 0 L-8 0 L0 74 Z" fill={dim(c, 0.2)} opacity="0.6" /><path d={octa(0, 22, 11)} fill={lit(c, 0.7)} /></g>; })}
      <g transform={at(540, 512, p, Math.sin(t * 0.8) * 2.4)}><path d={bite(214, 184, 62, -34)} fill={M.a} /><path d={bite(198, 188, 58, -34)} fill={M.l} opacity="0.75" /><path d={seq(7, (i) => { const a = deg(110 + i * 24); return octa(Math.cos(a) * 176, Math.sin(a) * 176, 11 - Math.abs(i - 3) * 1.1); }).join(" ")} fill={M.d} /><g transform={`translate(27 -210) rotate(${f1(-3 + Math.sin(t * 1.5) * 5)})`}><Line d="M0 0 L0 160" c={M.d} w={3.4} /><path d={octa(0, 206, 48)} fill={M.a} /><path d={octa(0, 206, 36)} fill={mix("#ffe9a8", "#fffbe6", 0.5 + 0.5 * Math.sin(t * 2))} /><path d={octa(0, 206, 15)} fill={M.a} /></g></g>
      {[[186, 190, 1.5, 0], [894, 190, 1.5, 1]].map(([x, y, s, i]) => <g key={i} transform={`rotate(${f1(Math.sin(t * 1.1 + i * 2) * 3)} ${x} ${y})`}><Line d={`M${x} ${y - 4} L${x} ${y + 120}`} c={M.d} w={4} /><Lantern x={x} y={y + 156} s={s} T={T} k={k} t={t} i={i} /></g>)}
      <Table T={T} y={832} />{gift(196, 880, 156, 118, "#3f8a82", "#f7dc93")}{gift(334, 896, 106, 82, "#cf5647", "#fbf3e2")}
      <g transform="translate(792 880)"><Foot x={4} y={6} rx={176} ry={15} o={0.2} /><path d="M-172 -34 Q-150 4 -76 6 L76 6 Q150 4 172 -34 Z" fill={own(T, "#fdf8ec", 0.4)} /><path d="M-172 -34 Q-150 4 -76 6 L-30 6 Q-110 -4 -124 -34 Z" fill="#7a5a36" opacity="0.16" /><ellipse cx={0} cy={-34} rx={172} ry={22} fill={own(T, "#fdf8ec", 0.4)} stroke={own(T, "#3f8a82", 0.4)} strokeWidth="6" />{[[-104, -44], [-46, -38], [14, -40], [74, -42], [122, -46], [-76, -78], [-16, -76], [44, -78], [94, -80], [-46, -112], [14, -112], [64, -114], [8, -146]].map(([x, y], i) => { const o = pop(t, 0.9 + i * 0.05, 0.5), c = own(T, i % 3 === 1 ? "#f3dfb2" : "#d9a263", 0.45); return o > 0 && <g key={i} transform={at(x, y, o)}><ellipse cx={0} cy={0} rx={34} ry={21} fill={c} /><path d="M-34 0 A34 21 0 0 0 34 0 A36 27 0 0 1 -34 0 Z" fill={dim(c, 0.24)} opacity="0.7" /><path d={seq(6, (q) => petal(0, -3, q * 60, 14, 5)).join(" ")} fill={dim(c, 0.3)} opacity="0.75" /><circle cx={0} cy={-3} r={4} fill={own(T, "#7a4326", 0.4)} /></g>; })}</g>
      {seq(26, (i) => { const u = (t * (0.1 + R(k, "cv" + i) * 0.09) + R(k, "cu" + i)) % 1, x = 60 + R(k, "cx" + i) * 960 + Math.sin(t * 1.4 + i) * 22, y = 160 + u * 700, f = Math.cos(t * (2.4 + (i % 3)) + i); return <path key={i} d="M-9 -6 L9 -6 L9 6 L-9 6 Z" transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(i * 40 + t * 60)}) scale(1 ${f1(Math.max(0.15, Math.abs(f)) * 100) / 100})`} fill={own(T, EIDC[i % 5], 0.5)} opacity={f1(Math.min(1, u * 8, (1 - u) * 6) * 10) / 10} />; })}
    </g>
  );
};

export default Eid;
