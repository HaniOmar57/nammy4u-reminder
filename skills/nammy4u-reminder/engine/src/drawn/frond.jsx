// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «frond» (جريدة نخل تُشق نصفين).
import React from "react";
import { R } from "../random.js";
import { ease, f1, seq } from "../shapes.js";
import { hue } from "../colours.js";
import { Beams, blade, dim, halfBlade, Halo, hero, Line, lit, Motes, o1, own, pop, pt, rib } from "../motif-kit.jsx";

// a green palm branch split along its length
const RIBAT = (u) => [Math.sin(u * 2.2) * 46, -u * 800], FROND = [-1, 1].map((q) => {
  const L = seq(24, (i) => { const u = 0.17 + i * 0.0345, [x, y] = RIBAT(u), l = 262 * Math.pow(Math.sin(Math.PI * (0.2 + 0.74 * ((u - 0.17) / 0.8))), 0.8) + 30, a = q * (66 - 46 * ((u - 0.17) / 0.8)) + 3; return [x + q * 3, y, a, l, 9 + l * 0.032]; });
  const w = (u) => 15 * (1 - u * 0.86), edge = seq(21, (i) => { const [x, y] = RIBAT(i / 20); return [x + q * w(i / 20), y]; }), mid = seq(21, (i) => RIBAT(1 - i / 20));
  return { q, full: L.map((l) => blade(...l)).join(" "), half: L.map((l) => halfBlade(...l)).join(" "), rib: L.map(([x, y, a, l]) => rib(x, y, a, l)).join(" "), stem: "M" + [...edge, ...mid].map(pt).join(" L") + " Z", cut: "M" + seq(21, (i) => pt(RIBAT(i / 20))).join(" L") };
});
const Frond = ({ t, T, k }) => {
  const H = hero(T), p = pop(t, 0.05, 1), cut = ease((t - 1.25) / 1.3), tug = t > 0.95 && t < 1.4 ? Math.sin((t - 0.95) * 38) * 1.1 : 0, g1 = hue(H, "#6d9c4c", 0.5), g2 = hue(H, "#8db863", 0.45), wood = own(T, "#a9b25e", 0.4), pale = own(T, "#f4ecc0", 0.55);
  return (
    <g>
      <Halo T={T} k={k} y={560} r={600} /><Beams T={T} x={540} y={560} r1={330} r2={520} n={18} step={20} o={0.6 * cut} t={t} />
      {FROND.map((f) => { const sw = Math.sin(t * 1.1 + f.q) * 1.2; return <g key={f.q} transform={`translate(${f1(540 + f.q * cut * 118)} ${f1(1000 + cut * 6)}) rotate(${f1(f.q * cut * 11 + sw + tug)}) scale(${p.toFixed(3)})`}><path d={f.full} fill={g2} /><path d={f.half} fill={g1} /><Line d={f.rib} c={lit(g2, 0.4)} w={2.6} o={0.55} /><path d={f.stem} fill={f.q < 0 ? dim(wood, 0.2) : wood} />{cut > 0 && <Line d={f.cut} c={pale} w={f1(8 * Math.min(1, cut * 4))} />}</g>; })}
      {cut > 0 && cut < 1 && seq(12, (i) => { const u = R(k, "u" + i), [x, y] = RIBAT(u), v = cut * 1.2; return <path key={i} d="M-7 -2 L8 -4 L6 3 L-8 4 Z" transform={`translate(${f1(540 + x + (R(k, "x" + i) - 0.5) * 210 * v)} ${f1(1000 + y - 60 * v + 210 * v * v)}) rotate(${f1(i * 60 + t * 200)})`} fill={i % 2 ? pale : wood} opacity={o1((1 - cut) * 2)} />; })}
      <Motes T={T} k={k} t={t} y={900} w={640} h={700} n={18} o={0.75 * (0.4 + 0.6 * cut)} />
    </g>
  );
};

export default Frond;
