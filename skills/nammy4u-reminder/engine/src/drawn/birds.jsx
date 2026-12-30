// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «birds» (سرب طيور).
import React from "react";
import { isLight, pick } from "../colours.js";
import { Glow, Hills, Moon, Puff, Sun, Tree } from "../nature-kit.jsx";
import { at, Bird, grow, hero, own, StarField, Wash } from "../motif-kit.jsx";

const flock = [[0, 0, 1.15, 0], [-150, 62, 0.92, 1.1], [-138, -74, 0.88, 2], [-290, 120, 0.78, 2.7], [-282, -132, 0.76, 0.6], [-404, 30, 0.7, 3.4], [-420, 176, 0.62, 4.1]];
const Birds = ({ t, T, k }) => {
  const L = isLight(T), go = grow(t, 0, 2.2), H = hero(T);
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={520} y2={1080} c="#cfe3e4" o={0.9} />}<Glow id={k + "g"} color={pick(T, "#ffe09a", T.gold)} cx={820} cy={330} r={460} o={pick(T, 0.95, 0.46)} />{L ? <Sun x={836} y={306} r={78} T={T} k={k} /> : <Moon x={836} y={306} r={64} T={T} k={k} />}{!L && <StarField T={T} k={k} t={t} n={36} big={5} y1={600} />}
      <Puff T={T} x={196 + t * 7} y={270} s={1.45} /><Puff T={T} x={900 - t * 5} y={560} s={1.5} /><Puff T={T} x={300 + t * 9} y={690} s={1.2} />
      <Hills T={T} y={840} amp={44} d={0.14} k={k + "a"} seed={0.4} c="hillD" /><Hills T={T} y={900} amp={24} d={0.4} k={k + "b"} seed={1.7} c="hill" />{[[110, 902, 0.42], [196, 912, 0.34], [960, 906, 0.44], [1030, 914, 0.36], [880, 918, 0.3]].map(([x, y, s], i) => <Tree key={i} x={x} y={y} s={s} T={H} d={0.46} t={t} i={i} />)}
      {flock.map(([x, y, s, ph], i) => { const f = Math.sin(t * (6.4 + (i % 3) * 0.6) + ph), glide = Math.sin(t * 0.9 + ph * 1.3) > 0.62 ? 0.25 : 1; return <g key={i} transform={at(700 + x * 0.92 - (1 - go) * (520 + i * 60) + t * 9 + Math.sin(t * 0.7 + ph) * 12, 468 + y + (1 - go) * 150 + Math.sin(t * 1.1 + ph) * 16 - f * 7, s, -9 + Math.sin(t * 0.9 + ph) * 4)}><Bird T={T} f={f * glide} c={own(T, i % 3 === 2 ? "#e9f0f2" : "#fffaf0", 0.6)} c2={own(T, i % 3 === 1 ? "#c5ad86" : "#9dbccb", 0.5)} /></g>; })}
    </g>
  );
};

export default Birds;
