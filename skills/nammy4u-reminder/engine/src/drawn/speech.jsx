// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «speech» (كلمة طيبة).
import React from "react";
import { f1, seq } from "../shapes.js";
import { hue } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { around, at, blade, dim, grow, halfBlade, Halo, hero, Line, lit, metal, Motes, own, petal, pop, rib } from "../motif-kit.jsx";

// the good word: a talk from which branches and flowers grow. Lines, no letters
const Speech = ({ t, T, k }) => {
  const H = hero(T), c = own(T, "#fbf3df", 0.62), d = own(T, "#dcc79d", 0.42), M = metal(T), p = pop(t, 0, 0.8), ld = hue(H, "leafD", 0.6), lf = hue(H, "leaf", 0.6), fl = [own(T, "#e2857a", 0.5), own(T, "#e9b949", 0.55), own(T, "#f3ead2", 0.55)];
  const B = "M330 250 L750 250 Q850 250 850 350 L850 560 Q850 660 750 660 L560 660 C530 720 470 780 392 806 C424 760 432 710 428 660 L330 660 Q230 660 230 560 L230 350 Q230 250 330 250 Z";
  const stem = (q) => { const pt = (u) => [540 + q * (150 + 230 * Math.sin(u * 2.35)), 262 - 170 * u + 330 * u * u * u]; return { d: "M" + seq(16, (i) => pt((i + 1) / 16).map(f1).join(" ")).join(" L"), pt }; };
  return (
    <g>
      <Halo T={T} k={k} y={470} r={540} />
      {[-1, 1].map((q) => { const s = stem(q); return <g key={q}><Line d={s.d} c={ld} w={9} p={grow(t, 0.5, 1.5)} />{seq(11, (i) => { const u = 0.12 + i * 0.082, [x, y] = s.pt(u), [x2, y2] = s.pt(u + 0.02), a = (Math.atan2(x2 - x, -(y2 - y)) * 180) / Math.PI + (i % 2 ? 58 : -58), g = pop(t, 0.7 + i * 0.1, 0.6), L0 = 66 - i * 2; return <g key={i} transform={at(x, y, g, a + Math.sin(t * 1.1 + i) * 3)}><path d={blade(0, 0, 0, L0, 17)} fill={i % 2 ? lf : ld} /><path d={halfBlade(0, 0, 0, L0, 17)} fill={lit(i % 2 ? lf : ld, 0.16)} /><Line d={rib(0, 0, 0, L0)} c={dim(ld, 0.2)} w={2} o={0.6} /></g>; })}
        {[0.3, 0.62, 0.95].map((u, i) => { const [x, y] = s.pt(u), g = pop(t, 1.3 + i * 0.25, 0.8), n = 6; return <g key={"f" + i} transform={at(x, y, g * (1.1 - i * 0.1), t * 4 + i * 30)}><path d={around(n, 0, 0, 0, 0, (a, b, r) => petal(0, 0, r, 40, 17)).join(" ")} fill={fl[(i + (q > 0 ? 1 : 0)) % 3]} /><circle r={11} fill={M.d} /><circle r={7} fill={M.l} /></g>; })}</g>; })}
      <g transform={`translate(540 660) scale(${f1(p * 1000) / 1000}) translate(-540 -660)`}>
        <path d={B} fill={M.d} transform="translate(0 12)" opacity="0.5" /><path d={B} fill={c} stroke={M.a} strokeWidth="10" /><path d="M256 560 L256 350 Q256 300 290 282 Q276 420 300 560 Q312 620 360 634 L330 634 Q256 634 256 560 Z" fill={d} opacity="0.55" />
        <Glow id={k + "bg"} color="#ffe39a" cx={540} cy={440} r={260} o={0.75 + 0.1 * Math.sin(t * 1.6)} />
        {[[400, 700, 372], [340, 740, 448], [380, 700, 524]].map(([a, b, y], i) => <Line key={i} d={`M${b} ${y} L${a} ${y}`} c={i === 1 ? M.a : own(T, "#b99a68", 0.4)} w={i === 1 ? 20 : 16} p={grow(t, 0.5 + i * 0.35, 0.7)} />)}
      </g>
      <Motes T={T} k={k} t={t} y={760} w={760} h={680} n={24} />
    </g>
  );
};

export default Speech;
