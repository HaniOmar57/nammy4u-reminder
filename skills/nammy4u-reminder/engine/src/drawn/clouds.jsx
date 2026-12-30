// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «clouds» (غيوم).
import React from "react";
import { f1, seq } from "../shapes.js";
import { isLight } from "../colours.js";
import { Moon, Puff, Sun } from "../nature-kit.jsx";
import { grow, Gulls, StarField, Wash } from "../motif-kit.jsx";

const Clouds = ({ t, T, k }) => {
  const L = isLight(T), p = grow(t, 0, 1.2), y = 480 - 50 * p;
  return (
    <g>
      {L && <Wash k={k} y0={90} y1={520} y2={1060} c="#cfe3e4" o={0.85} />}
      <g opacity={p}>{L ? <Sun x={560} y={y} r={104} T={T} k={k} /> : <Moon x={560} y={y} r={92} T={T} k={k} />}</g>
      {!L && <StarField T={T} k={k} t={t} n={50} big={7} y1={620} />}
      {L && <path d={seq(12, (i) => { const a = i * 30 + t * 4, r1 = 150, r2 = 330, P = (q, r) => `${f1(560 + Math.cos((q * Math.PI) / 180) * r)} ${f1(y + Math.sin((q * Math.PI) / 180) * r)}`; return `M${P(a - 2.5, r1)} L${P(a - 5, r2)} L${P(a + 5, r2)} L${P(a + 2.5, r1)} Z`; }).join(" ")} fill="#ffe3a3" opacity={0.55 * p} />}
      {[[250, 330, 1.35, 9], [880, 280, 1.2, -7], [930, 610, 1.9, -11], [170, 640, 2, 10], [620, 660, 2.5, 6], [380, 800, 1.7, -8], [840, 850, 1.4, 7]].map(([x, Y, s, v], i) => <Puff key={i} T={T} x={x + t * v + (1 - grow(t, i * 0.1, 1.1)) * (i % 2 ? 240 : -240)} y={Y + Math.sin(t * 0.5 + i) * 6} s={s} o={L ? 0.97 : 0.95} />)}
      <Gulls T={T} k={k} t={t} n={4} y={250} spread={200} s={1.25} />
    </g>
  );
};

export default Clouds;
