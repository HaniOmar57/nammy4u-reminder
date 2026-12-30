// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «rope» (حبل من نور).
import React from "react";
import { f1, seq } from "../shapes.js";
import { pick } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Beams, dim, Line, lit, Motes, own, pop } from "../motif-kit.jsx";

// a hand closed round the rope, its arm coming in from the left
const Grip = ({ T, skin, cloth, cuff }) => { const s = own(T, skin, 0.5), sd = dim(s, 0.2), sl = lit(s, 0.22), c = own(T, cloth, 0.4), cd = dim(c, 0.2); return (
  <g>
    <path d="M-560 -66 L-118 -47 L-118 47 L-560 78 Z" fill={c} /><path d="M-560 78 L-118 47 L-118 14 L-560 34 Z" fill={cd} opacity="0.8" /><Line d="M-430 -44 Q-330 -20 -250 -34 M-470 20 Q-360 34 -240 16" c={cd} w={5} o={0.6} /><path d="M-132 -52 Q-112 -56 -106 -48 L-104 48 Q-112 58 -132 52 Z" fill={own(T, cuff, 0.4)} />
    <path d="M-108 -34 C-80 -38 -58 -48 -30 -54 L22 -54 L26 50 L-30 54 C-60 50 -82 40 -108 34 Z" fill={s} /><path d="M-108 34 C-82 40 -60 50 -30 54 L26 50 L24 30 C-20 36 -70 26 -108 12 Z" fill={sd} opacity="0.55" />
    {[-42, -15, 12, 38].map((y, i) => <g key={i}><path d={`M-16 ${y - 13} L${30 - Math.abs(i - 1.4) * 4} ${y - 13} Q${48 - Math.abs(i - 1.4) * 4} ${y - 13} ${48 - Math.abs(i - 1.4) * 4} ${y} Q${48 - Math.abs(i - 1.4) * 4} ${y + 13} ${30 - Math.abs(i - 1.4) * 4} ${y + 13} L-16 ${y + 13} Z`} fill={s} /><Line d={`M-14 ${y + 13} L${30 - Math.abs(i - 1.4) * 4} ${y + 13}`} c={sd} w={3.4} /><Line d={`M4 ${y - 6} L${28 - Math.abs(i - 1.4) * 4} ${y - 6}`} c={sl} w={4} o={0.8} /></g>)}
    <path d="M-62 -46 C-44 -68 -10 -76 14 -70 C28 -66 26 -50 12 -50 C-6 -50 -22 -44 -36 -32 Z" fill={s} /><Line d="M-36 -32 C-22 -44 -6 -50 12 -50" c={sd} w={3.4} />
  </g>
); };
const HANDS4 = [[372, 1, "#d8a47c", "#fbf6ea", "#e2d6bb"], [506, -1, "#8a5a3c", "#2f6d64", "#24544d"], [640, 1, "#c48a62", "#38546e", "#2a4055"], [774, -1, "#e6b98f", "#a9764a", "#875a34"]];
const Rope = ({ t, T, k }) => {
  const r1 = own(T, "#d9a441", 0.6), rd = own(T, "#9a6526", 0.45), rl = own(T, "#fbe3a0", 0.65), sway = (y) => Math.sin(t * 1.1 + y / 340) * 7, pull = Math.sin(t * 2.2) * 5, Y = (i) => -60 + i * 40, n = 30;
  return (
    <g>
      <Glow id={k + "g"} color={pick(T, "#ffdf95", T.gold)} cx={540} cy={40} r={640} o={pick(T, 1, 0.55)} /><Beams T={T} x={540} y={-60} r1={180} r2={860} n={9} a0={132} step={12} o={0.55} t={t} w={2.4} />
      <path d={`M${seq(n, (i) => `${f1(518 + sway(Y(i)))} ${f1(Y(i) + pull)}`).join(" L")} L${seq(n, (i) => `${f1(562 + sway(Y(n - 1 - i)))} ${f1(Y(n - 1 - i) + pull)}`).join(" L")} Z`} fill={r1} />
      <Line d={seq(n, (i) => { const y = Y(i) + pull, x = 540 + sway(Y(i)); return `M${f1(x - 21)} ${f1(y + 20)} C${f1(x - 8)} ${f1(y + 16)} ${f1(x + 8)} ${f1(y - 4)} ${f1(x + 21)} ${f1(y - 12)}`; }).join(" ")} c={rd} w={6} /><Line d={seq(n, (i) => { const y = Y(i) + pull, x = 540 + sway(Y(i)); return `M${f1(x - 13)} ${f1(y + 6)} C${f1(x - 4)} ${f1(y + 2)} ${f1(x + 4)} ${f1(y - 10)} ${f1(x + 14)} ${f1(y - 18)}`; }).join(" ")} c={rl} w={5} o={0.8} />
      <Glow id={k + "rg"} color={pick(T, "#fff3c8", "#ffe9b0")} cx={540} cy={70} r={260} o={0.9} />
      {HANDS4.map(([y, q, skin, c, f], i) => { const go = pop(t, 0.35 + i * 0.32, 0.6); return <g key={i} transform={`translate(${f1(540 + sway(y) - q * (1 - go) * 560)} ${f1(y + pull * (0.6 + i * 0.12))}) scale(${q} 1) rotate(${f1(-9 + (i % 2) * 5 + Math.sin(t * 1.3 + i) * 1.2)})`}><Grip T={T} skin={skin} cloth={c} cuff={f} /></g>; })}
      <Motes T={T} k={k} t={t} y={860} w={420} h={840} n={26} v={-36} o={0.8} />
    </g>
  );
};

export default Rope;
