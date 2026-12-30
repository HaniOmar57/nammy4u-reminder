// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «cemetery» (مقبرة).
import React from "react";
import { blobs, seq, W } from "../shapes.js";
import { hue, INK, lightC, shadeC } from "../colours.js";
import { Bush, Cypress, G, Hills } from "../nature-kit.jsx";
import { Floor, sky } from "../place-kit.jsx";

const Cemetery = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { moon: { x: 760, y: 220, r: 56 }, glow: 0.35 })}
    <Hills T={T} y={880} amp={26} d={0.2} k={k} /><Hills T={T} y={960} amp={14} d={0.46} k={k} seed={2} c="hillD" />
    {[[560, 0.72], [630, 0.9], [1010, 0.94], [940, 0.7], [40, 0.8]].map(([x, s], i) => <Cypress key={i} x={x} y={G - 78} s={s} T={T} d={0.6} t={t} i={i} />)}
    <g transform={`translate(210 ${G - 80})`} fill={hue(T, "trunk", 0.8)}>
      <path d="M-16 0 Q-8 -20 -8 -170 L-70 -270 L-60 -278 L-2 -200 L0 -300 L10 -300 L12 -210 L70 -300 L80 -292 L16 -170 Q14 -20 18 0 Z" />
      <path d="M-50 -236 L-110 -260 M60 -250 L120 -290 M2 -280 L-30 -340 M-86 -250 L-100 -288 M92 -272 L98 -312" fill="none" stroke={hue(T, "trunk", 0.8)} strokeWidth="8" strokeLinecap="round" />
    </g>
    <rect x={-80} y={G - 92} width={W + 160} height={18} fill={hue(T, "stone", 0.62)} /><rect x={-80} y={G - 96} width={W + 160} height={7} fill={lightC(T, hue(T, "stone", 0.62), 0.35)} />
    <rect x={-80} y={G - 74} width={W + 160} height={96} fill={hue(T, "grassD", 0.62)} />
    {seq(11, (i) => { const back = i < 6, x = back ? 90 + i * 176 : 170 + (i - 6) * 190, y = back ? G - 46 : G + 8, s = back ? 0.66 : 1, st = hue(T, "stone", back ? 0.6 : 0.72), e = hue(T, "earth", back ? 0.62 : 0.74); return (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <ellipse cx={0} cy={4} rx={78} ry={10} fill="#000000" opacity="0.14" />
        <path d="M30 0 L30 -58 Q30 -84 50 -86 Q70 -84 70 -58 L70 0 Z" fill={st} /><path d="M30 0 L30 -58 Q30 -84 50 -86 Q40 -80 40 -58 L40 0 Z" fill={INK} opacity="0.18" /><path d="M34 -60 Q36 -80 50 -81 Q64 -80 66 -60" fill="none" stroke={lightC(T, st, 0.5)} strokeWidth="3" />
        <path d="M-72 4 Q-66 -20 -34 -25 Q4 -32 32 -22 Q56 -14 60 4 Z" fill={e} /><path d="M-58 -8 Q-34 -25 4 -26 Q30 -24 42 -14 Q6 -20 -58 -8 Z" fill={lightC(T, e, 0.3)} />
        <path d={blobs([[-64, 2, 10, 7], [-42, 5, 10, 6], [-20, 6, 10, 6], [2, 6, 10, 6], [24, 6, 10, 6], [46, 4, 10, 6]])} fill={shadeC(T, st, 0.12)} />
      </g>); })}
    <Floor T={T} k={k} t={t} y={G + 20} d={0.85} kind="plain" />
    <Bush x={480} y={G - 66} s={0.6} T={T} d={0.7} /><Bush x={900} y={G - 66} s={0.7} T={T} d={0.7} /><Bush x={60} y={G + 14} s={0.8} T={T} />
  </g>
);

export default { C: Cemetery };
