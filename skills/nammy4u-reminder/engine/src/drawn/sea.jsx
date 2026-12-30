// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «sea» (بحر).
import React from "react";
import { R } from "../random.js";
import { f1, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Glow, Puff } from "../nature-kit.jsx";
import { crest, grow, Gulls, Line, Wash, water, wave } from "../motif-kit.jsx";

const Sea = ({ t, T, k }) => {
  const L = isLight(T), hz = 540, y = hz - 40 - 40 * grow(t, 0, 2.4);
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={hz} c="#fbe3bd" o={0.8} />}
      <Glow id={k + "g"} color={L ? "#ffd07a" : T.gold} cx={540} cy={y} r={440} o={0.7} />
      <circle cx={540} cy={y} r={112} fill={L ? "#f4b745" : mix(T.gold, T.text, 0.3)} /><circle cx={540} cy={y} r={140} fill={L ? "#ffd98a" : T.gold} opacity="0.3" />
      <Puff T={T} x={230 + t * 8} y={330} s={1.3} /><Puff T={T} x={860 - t * 6} y={270} s={1.05} /><Gulls T={T} k={k} t={t} n={5} y={330} spread={130} s={1.35} />
      <defs><linearGradient id={k + "s"} gradientUnits="userSpaceOnUse" x1="0" y1={hz} x2="0" y2="860"><stop offset="0" stopColor={mix(water(T, 0), L ? "#fff3d6" : T.gold, L ? 0.28 : 0.1)} /><stop offset="1" stopColor={water(T, 0.5)} /></linearGradient></defs>
      <rect x={-90} y={hz} width={1260} height={700} fill={`url(#${k}s)`} />
      <path d={seq(15, (i) => { const q = i / 14, Y = hz + 8 + q * q * 230 + q * 14, w = (40 + q * 120) * (0.6 + 0.4 * Math.sin(i * 2.3 + t * 1.6)), h = 2 + q * 6, x = 540 + Math.sin(i * 1.9 + t * 0.9) * (5 + q * 18); return `M${f1(x - w)} ${f1(Y)} Q${f1(x)} ${f1(Y - h)} ${f1(x + w)} ${f1(Y)} Q${f1(x)} ${f1(Y + h)} ${f1(x - w)} ${f1(Y)} Z`; }).join(" ")} fill={L ? "#fff1c4" : mix(T.text, T.gold, 0.4)} opacity={L ? 0.9 : 0.6} />
      {[[660, 12, 92, 0.8, 0.3], [742, 18, 118, 1.05, 0.52], [838, 26, 150, 1.3, 0.76], [950, 32, 180, 1.5, 1]].map(([Y, a, l, v, u], i) => <g key={i}><path d={wave(Y, a, l, t * v + i * 2)} fill={water(T, u)} opacity="0.94" /><Line d={crest(Y + 1, a, l, t * v + i * 2)} c={L ? "#ffffff" : T.text} w={4 + i} o={L ? 0.75 : 0.35} /><Line d={seq(5, (j) => { const x = 80 + j * 220 + R(k, "f" + i + j) * 90; return `M${f1(x + Math.sin(t * v + j) * 14)} ${f1(Y + 34 + (j % 2) * 16)} q26 -10 52 0`; }).join(" ")} c={L ? "#ffffff" : T.text} w={3} o={L ? 0.45 : 0.18} /></g>)}
    </g>
  );
};

export default Sea;
