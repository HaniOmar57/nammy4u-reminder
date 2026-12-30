// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «palm» (نخلة).
import React from "react";
import { f1 } from "../shapes.js";
import { isLight } from "../colours.js";
import { Glow, Hills, Palm as KPalm, Moon, Puff, Sun } from "../nature-kit.jsx";
import { grow, Gulls, hero, pop, Tufts, Wash } from "../motif-kit.jsx";

const Palm = ({ t, T, k }) => {
  const p = pop(t, 0, 1.4), L = isLight(T), H = hero(T);
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={640} y2={1080} c="#fbe3bd" o={0.75} />}
      {L ? <Sun x={790} y={350} r={64} T={T} k={k} /> : <Moon x={790} y={330} r={58} T={T} k={k} />}
      <Glow id={k + "g"} color={L ? "#ffe6a6" : T.gold} cx={540} cy={330} r={430} o={L ? 0.7 : 0.28} />
      {L && <Puff T={T} x={220 + t * 8} y={330} s={1.1} />}<Gulls T={T} k={k} t={t} n={3} y={300} spread={120} s={1.2} />
      <Hills T={T} y={856} amp={34} d={0.2} k={k + "a"} seed={0.7} c="sand" />
      <KPalm x={170} y={890} s={0.66} T={T} d={0.4} t={t} i={3} dates={false} /><KPalm x={248} y={900} s={0.48} T={T} d={0.38} t={t} i={1} dates={false} /><KPalm x={930} y={894} s={0.56} T={T} d={0.4} t={t} i={5} dates={false} />
      <Hills T={T} y={930} amp={18} d={0.5} k={k + "b"} seed={1.9} c="sand" />
      <ellipse cx={560} cy={944} rx={150 * grow(t, 0.2, 1)} ry={15} fill="#000000" opacity="0.16" />
      <g transform={`translate(540 940) scale(${f1(p * 1000) / 1000} ${f1(p * 1000) / 1000})`}><KPalm x={0} y={0} s={2.06} T={H} d={0.62} t={t} /></g>
      <Tufts T={T} k={k + "t"} t={t} y={950} n={7} x0={440} x1={690} d={0.7} h={42} />
    </g>
  );
};

export default Palm;
