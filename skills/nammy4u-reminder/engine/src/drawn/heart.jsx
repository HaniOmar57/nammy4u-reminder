// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «heart» (قلب).
import React from "react";
import { f1, octa, seq } from "../shapes.js";
import { hue } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { at, Beams, blade, grow, Halo, hero, Line, metal, Motes, own, petal, pop } from "../motif-kit.jsx";

const HEART = "M0 92 C-28 62 -148 -6 -148 -92 C-148 -160 -98 -190 -58 -186 C-28 -183 -8 -162 0 -138 C8 -162 28 -183 58 -186 C98 -190 148 -160 148 -92 C148 -6 28 62 0 92 Z";
const Heart = ({ t, T, k }) => {
  const c = own(T, "#cf5647", 0.62), cd = own(T, "#96322b", 0.5), cl = own(T, "#ef8d78", 0.6), u = (t * 1.05) % 1, beat = Math.exp(-((u - 0.12) ** 2) / 0.0022) + 0.6 * Math.exp(-((u - 0.32) ** 2) / 0.003), p = pop(t, 0, 0.9), s = p * (1.62 + 0.075 * beat), H = hero(T), a = grow(t, 0.7, 1.2), M = metal(T);
  return (
    <g>
      <Halo T={T} k={k} y={500} r={540} /><Beams T={T} x={540} y={490} r1={300} r2={450} n={16} step={22.5} o={0.5 * a} t={t} />
      {[0, 1].map((i) => { const q = (t * 0.42 + i * 0.5) % 1; return <path key={i} d={HEART} transform={`translate(540 566) scale(${f1((1.66 + q * 0.95) * 1000) / 1000})`} fill="none" stroke={cl} strokeWidth={f1(6 - q * 4)} opacity={f1((1 - q) * a * 6) / 10} />; })}
      {[-1, 1].map((q) => <g key={q} transform={`translate(540 900) scale(${q} 1) rotate(${f1(Math.sin(t * 0.9 + q) * 0.8)})`}><Line d="M16 0 C120 -8 246 -70 300 -210 C330 -290 326 -350 308 -410" c={hue(H, "leafD", 0.6)} w={8} p={a} />{seq(12, (i) => { const v = 0.12 + i * 0.075, x = 16 + 292 * Math.pow(v, 0.8) + Math.sin(v * 3.1) * 26, y = -410 * Math.pow(v, 1.7) - 6, o = pop(t, 0.8 + i * 0.07, 0.6), side = i % 2 ? 1 : -1; return o > 0 && <g key={i}><path d={blade(x, y, 62 - v * 62 + side * 50, 66 * o, 16 * o)} fill={hue(H, i % 3 ? "leaf" : "leafL", 0.6)} /></g>; })}{[[150, -66, 1], [262, -196, 1.15], [322, -340, 0.95]].map(([x, y, z], i) => { const o = pop(t, 1.3 + i * 0.2, 0.7); return o > 0 && <g key={i} transform={at(x, y, o * z, i * 20)}><path d={seq(5, (j) => petal(0, 0, j * 72, 32, 15)).join(" ")} fill={own(T, i % 2 ? "#fbf3e2" : "#f0a08c", 0.5)} /><circle r={9} fill={M.a} /></g>; })}</g>)}
      <g transform={`translate(540 566) scale(${f1(Math.max(0, s) * 1000) / 1000})`}><path d={HEART} fill={c} /><path d="M0 92 C-28 62 -148 -6 -148 -92 C-148 -160 -98 -190 -58 -186 C-118 -164 -128 -96 -96 -42 C-68 2 -20 48 0 92 Z" fill={cd} opacity="0.55" /><path d="M66 -168 C104 -172 130 -146 131 -104 C131 -82 122 -60 108 -40 C116 -74 116 -128 66 -168 Z" fill={cl} /><Glow id={k + "in"} color="#ffe7a8" cx={0} cy={-62} r={112} o={0.72 + 0.28 * beat} /><path d={octa(0, -62, 38, t * 0.15)} fill="#fff3cf" /><path d={octa(0, -62, 38, t * 0.15)} fill="none" stroke={M.a} strokeWidth="3" /><path d={octa(0, -62, 15, t * 0.15)} fill={M.a} /></g>
      <Motes T={T} k={k} t={t} y={760} w={560} h={560} n={20} />
    </g>
  );
};

export default Heart;
