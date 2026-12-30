// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «dates» (تمر وماء).
import React from "react";
import { f1, octa, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Glow, Hills, MosqueSil, Palm } from "../nature-kit.jsx";
import { at, bite, Foot, grow, Line, lit, Motes, Night, ob, own, pop, StarField, Table } from "../motif-kit.jsx";

const DATES = [[-128, 0, 14], [-74, 6, -8], [-20, 8, 10], [36, 8, -12], [90, 5, 8], [136, -2, -20], [-100, -32, -16], [-46, -30, 12], [10, -30, -6], [64, -32, 16], [112, -32, -10], [-70, -62, 10], [-16, -62, -14], [40, -62, 8], [86, -60, -18], [-36, -90, -8], [20, -92, 12], [-6, -116, -20]];
const Date1 = ({ T, i }) => { const c = own(T, ["#7d4220", "#96562b", "#6a3519"][i % 3], 0.45); return <g><ellipse rx={36} ry={20} fill={c} /><path d="M-34 -6 C-26 18 26 20 35 4 C28 26 -26 24 -34 -6 Z" fill="#2a1208" opacity="0.28" /><path d="M-22 -9 Q0 -18 22 -10 Q2 -11 -22 -9 Z" fill="#ffdcae" opacity="0.7" /><Line d="M-24 4 Q0 9 24 3 M-14 -3 Q6 0 20 -3" c="#2a1208" w={2} o={0.3} /><path d="M-38 -5 L-31 -7 L-31 5 L-38 4 Z" fill={own(T, "#d9b06a", 0.4)} /></g>; };
const Dates = ({ t, T, k }) => {
  const L = isLight(T), plate = own(T, "#fbf6ea", 0.35), blue = own(T, "#3f7ea6", 0.35), wat = L ? "#a5d3de" : mix(ob(T, "#9bd3e4", -0.3), "#9bd3e4", 0.25), line = L ? "#7fa9b5" : mix(T.text, T.sky[2], 0.35);
  return (
    <g>
      <Night T={T} k={k} t={t} r={272} cy={410}>{(N) => (
        <g>
          <StarField T={N} k={k} t={t} n={56} big={7} y0={130} y1={640} /><Glow id={k + "cg"} color={N.gold} cx={600} cy={300} r={230} o={0.4} /><g transform={at(600, 306 - 26 * grow(t, 0, 2), 0.52, Math.sin(t * 0.5) * 3)}><path d={bite(150, 131, -42, -20)} fill={N.gold} /></g>
          <Hills T={N} y={634} amp={12} d={0.4} k={k + "h"} seed={0.6} c="hillD" /><MosqueSil x={470} y={644} s={0.36} d={0.55} T={N} k={k + "ms"} t={t} /><Palm x={650} y={650} s={0.42} T={N} d={0.75} t={t} /><Palm x={694} y={652} s={0.32} T={N} d={0.7} t={t} i={2} />
        </g>
      )}</Night>
      <Table T={T} y={782} />
      <Foot x={452} y={868} rx={262} ry={26} o={0.2} />
      <path d="M196 796 Q214 862 340 872 L560 872 Q686 862 704 796 Z" fill={plate} /><path d="M196 796 Q214 862 340 872 L400 872 Q262 858 250 796 Z" fill="#7a5a36" opacity="0.18" /><path d={seq(15, (i) => { const x = 232 + i * 31.4, y = 824 + (1 - ((i - 7) / 7) ** 2) * 18; return octa(x, y, 11); }).join(" ")} fill={blue} />
      <ellipse cx={450} cy={796} rx={256} ry={32} fill={plate} stroke={blue} strokeWidth="6" /><ellipse cx={450} cy={799} rx={226} ry={24} fill="#7a5a36" opacity="0.2" />
      {DATES.map(([x, y, a], i) => { const o = pop(t, 0.35 + i * 0.05, 0.6); return o > 0 && <g key={i} transform={`translate(${450 + x} ${f1(790 + y - (1 - Math.min(1, o)) * 90)}) rotate(${a}) scale(${f1(Math.min(1.1, o) * 100) / 100})`}><Date1 T={T} i={i} /></g>; })}
      <g transform="translate(856 872)"><Foot x={6} y={0} rx={92} ry={13} o={0.18} /><path d="M-72 -238 L-56 -14 Q-54 0 -38 2 L38 2 Q54 0 56 -14 L72 -238 Z" fill="#ffffff" opacity={L ? 0.5 : 0.1} /><path d="M-64 -184 L-52 -14 Q-50 -4 -38 -3 L38 -3 Q50 -4 52 -14 L64 -184 Z" fill={wat} opacity="0.92" /><ellipse cx={0} cy={-184} rx={64} ry={11} fill={lit(wat, 0.5)} /><path d="M-56 -220 L-44 -30 L-32 -30 L-40 -220 Z" fill="#ffffff" opacity={L ? 0.7 : 0.35} /><path d="M-72 -238 L-56 -14 Q-54 0 -38 2 L38 2 Q54 0 56 -14 L72 -238" fill="none" stroke={line} strokeWidth="4.4" strokeLinejoin="round" /><ellipse cx={0} cy={-238} rx={72} ry={12} fill="none" stroke={line} strokeWidth="4.4" /></g>
      <Motes T={T} k={k} t={t} y={780} w={640} h={380} n={16} o={0.7} />
    </g>
  );
};

export default Dates;
