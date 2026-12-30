// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «olive» (غصن زيتون).
import React from "react";
import { f1, seq } from "../shapes.js";
import { hue, isLight, lightC } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { at, grow, hero, Leaf2, Line, ob, pop } from "../motif-kit.jsx";

const Olive = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), P = (u) => { const v = 1 - u; return [v * v * 190 + 2 * v * u * 500 + u * u * 900, v * v * 850 + 2 * v * u * 640 + u * u * 250]; }, ang = (u) => { const [a, b] = P(Math.max(0, u - 0.02)), [c, d] = P(Math.min(1, u + 0.02)); return (Math.atan2(c - a, b - d) * 180) / Math.PI; };
  const p = grow(t, 0, 1.6), sw = Math.sin(t * 0.8) * 1.3, g1 = hue(H, "#7a9150", 0.55), g2 = hue(H, "#a3b477", 0.5), sv = hue(H, "#cbd3b0", 0.45), wood = hue(H, "trunk", 0.6);
  return (
    <g>
      <Glow id={k + "g"} color={L ? "#ffe6a6" : T.gold} cx={600} cy={500} r={500} o={L ? 0.9 : 0.4} />
      <g transform={`rotate(${f1(sw)} 190 850)`}>
        <Line d={"M" + seq(16, (i) => P(i / 15).map(f1).join(" ")).join(" L")} c={wood} w={15} p={p} /><Line d={"M" + seq(16, (i) => { const [x, y] = P(i / 15); return `${f1(x + 2)} ${f1(y - 4)}`; }).join(" L")} c={lightC(H, wood, 0.45)} w={4} o={0.8} p={p} />
        {seq(10, (i) => { const u = 0.1 + i * 0.092, [x, y] = P(u), a = ang(u), o = pop(t, 0.25 + i * 0.13, 0.7), l = 158 - i * 5, q = Math.sin(t * 1.1 + i) * 3; return o > 0 && <g key={i} transform={at(x, y, o, q)}><Leaf2 x={0} y={0} a={a - 52} l={l} w={24} c={i % 2 ? g1 : g2} c2={i % 2 ? g2 : sv} /><Leaf2 x={0} y={0} a={a + 50} l={l * 0.94} w={23} c={i % 2 ? sv : g1} c2={i % 2 ? g2 : g2} /></g>; })}
        <g transform={at(...P(1), pop(t, 1.5, 0.7), 0)}><Leaf2 x={0} y={0} a={ang(1)} l={118} w={20} c={g1} c2={g2} /></g>
        {[[0.2, 1, 0], [0.31, -1, 1], [0.43, 1, 0], [0.55, -1, 0], [0.64, 1, 1], [0.77, -1, 0], [0.86, 1, 0]].map(([u, q, dark], i) => { const [x, y] = P(u), o = pop(t, 1 + i * 0.14, 0.7), c = L ? (dark ? "#5b4560" : "#76883c") : ob(T, dark ? "#7a5f86" : "#97a94e", -0.3), sx = Math.sin(t * 1.3 + i) * 5; return o > 0 && <g key={i} transform={at(x, y, o, sx)}><Line d={`M0 0 Q${q * 6} 16 ${q * 8} 30`} c={wood} w={4} /><g transform={`translate(${q * 9} 58) rotate(${q * 8})`}><ellipse rx={23} ry={31} fill={c} /><path d="M-10 -27 C-28 -14 -27 18 -8 29 C-14 8 -16 -10 -10 -27 Z" fill="#2e1f14" opacity="0.2" /><ellipse cx={8} cy={-11} rx={5} ry={9} fill="#ffffff" opacity="0.45" /></g></g>; })}
      </g>
    </g>
  );
};

export default Olive;
