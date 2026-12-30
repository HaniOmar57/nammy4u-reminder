// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «cup» (كأس ماء).
import React from "react";
import { R } from "../random.js";
import { blobs, ease, f1, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { at, DROP, Halo, Line, lit, ob, own, Table } from "../motif-kit.jsx";

const Cup = ({ t, T, k }) => {
  const L = isLight(T), fill = ease((t - 0.2) / 2.4), top = 370, bot = 838, W0 = (y) => 128 - ((y - top) / (bot - top)) * 34, lv = 806 - 336 * fill, wl = Math.sin(t * 2.4) * 3, w = W0(lv) - 9, water = L ? "#8fc9d8" : mix(ob(T, "#9bd3e4", -0.3), "#9bd3e4", 0.3), waterD = L ? "#5fa7bd" : mix(ob(T, "#5fa7bd", -0.2), "#5fa7bd", 0.25), rim = L ? "#ffffff" : T.text, line = L ? "#7fa9b5" : mix(T.text, T.sky[2], 0.35);
  const P = (y, q) => f1(540 + q * W0(y)), wall = `M${P(top, -1)} ${top} L${P(bot, -1)} ${bot - 16} Q${P(bot, -1)} ${bot + 8} ${540 - 66} ${bot + 12} L${540 + 66} ${bot + 12} Q${P(bot, 1)} ${bot + 8} ${P(bot, 1)} ${bot - 16} L${P(top, 1)} ${top} Z`;
  return (
    <g>
      <Halo T={T} k={k} y={520} r={500} /><Table T={T} y={812} />
      <ellipse cx={590} cy={852} rx={200} ry={24} fill="#000000" opacity="0.15" />
      <g transform="translate(330 846)"><Line d="M-20 6 Q40 -22 96 -46" c={own(T, "#5c8043", 0.3)} w={6} />{[[0, -4, -38, 74, 24], [6, 0, 118, 70, 22], [44, -22, -20, 82, 26], [52, -24, 104, 74, 24], [88, -42, 26, 84, 26], [84, -42, 82, 70, 22]].map(([x, y, a, l, b], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d={`M0 0 C${b} ${-l * 0.25} ${b * 0.85} ${-l * 0.72} 0 ${-l} C${-b * 0.85} ${-l * 0.72} ${-b} ${-l * 0.25} 0 0 Z`} fill={own(T, i % 2 ? "#7fa95a" : "#5f8d47", 0.35)} /><Line d={`M0 0 L0 ${-l * 0.86} M0 ${-l * 0.34} l${b * 0.5} -12 M0 ${-l * 0.34} l${-b * 0.5} -12 M0 ${-l * 0.58} l${b * 0.42} -11 M0 ${-l * 0.58} l${-b * 0.42} -11`} c={own(T, "#3f6a38", 0.3)} w={2} o={0.7} /></g>)}</g>
      <path d={wall} fill={rim} opacity={L ? 0.5 : 0.1} />
      <path d={`M${f1(540 - w)} ${f1(lv)} L${P(bot, -0.9)} ${bot - 18} Q${P(bot, -0.88)} ${bot - 8} ${540 - 62} ${bot - 6} L${540 + 62} ${bot - 6} Q${P(bot, 0.88)} ${bot - 8} ${P(bot, 0.9)} ${bot - 18} L${f1(540 + w)} ${f1(lv)} Z`} fill={water} opacity="0.92" /><path d={`M${f1(540 - w)} ${f1(lv)} L${P(bot, -0.9)} ${bot - 18} Q${P(bot, -0.88)} ${bot - 8} ${540 - 62} ${bot - 6} L${540 - 34} ${bot - 6} L${f1(540 - w * 0.56)} ${f1(lv)} Z`} fill={waterD} opacity="0.5" />
      <ellipse cx={540} cy={f1(lv)} rx={f1(w)} ry={17} fill={lit(water, 0.45)} />{[0, 1].map((i) => { const ph = (t * 0.8 + i * 0.5) % 1; return <ellipse key={i} cx={540} cy={f1(lv)} rx={f1(8 + ph * (w - 12))} ry={f1(2 + ph * 13)} fill="none" stroke="#ffffff" strokeWidth="3" opacity={f1((1 - ph) * 8) / 10} />; })}
      <path d={blobs(seq(14, (i) => { const u = (R(k, "b" + i) + t * 0.28) % 1; return [540 + (R(k, "bx" + i) - 0.5) * 150, bot - 24 - u * Math.max(10, bot - 40 - lv), 2.5 + R(k, "br" + i) * 4]; }))} fill="#ffffff" opacity="0.55" />
      <path d={`M${P(top + 26, -0.84)} ${top + 26} L${P(bot - 60, -0.8)} ${bot - 60} L${P(bot - 60, -0.66)} ${bot - 64} L${P(top + 26, -0.66)} ${top + 26} Z M${P(top + 40, 0.8)} ${top + 40} L${P(bot - 160, 0.78)} ${bot - 160} L${P(bot - 160, 0.71)} ${bot - 160} L${P(top + 40, 0.72)} ${top + 40} Z`} fill="#ffffff" opacity={L ? 0.65 : 0.3} />
      <path d={wall} fill="none" stroke={line} strokeWidth="5" strokeLinejoin="round" opacity="0.85" /><ellipse cx={540} cy={top} rx={128} ry={21} fill="none" stroke={line} strokeWidth="5" /><Line d={`M${540 - 118} ${top + 6} Q540 ${top + 32} ${540 + 118} ${top + 6}`} c="#ffffff" w={3} o={0.7} />
      {seq(4, (i) => { const u = (t * 0.8 + i / 4) % 1, y = 190 + u * u * (lv - 200); return <path key={i} d={DROP} transform={at(540, y, 0.72)} fill={water} opacity={f1(Math.min(1, u * 6) * 10) / 10} />; })}
      {seq(6, (i) => { const u = (t * 0.8 + i * 0.03) % 1, a = -0.9 + i * 0.36, r = u * 74; return u < 0.45 && <circle key={i} cx={f1(540 + Math.sin(a) * r)} cy={f1(lv - 10 - Math.sin((u / 0.45) * Math.PI) * (44 + (i % 3) * 12))} r={4.4} fill={water} />; })}
    </g>
  );
};

export default Cup;
