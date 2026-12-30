// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «lattice» (شبكة نجوم).
import React from "react";
import { f1, octa, seq } from "../shapes.js";
import { mix } from "../colours.js";
import { at, grow, Halo, Line, o1, own, pop } from "../motif-kit.jsx";
import { tile } from "../pattern-kit.jsx";

// a wall of star tiles, light running over it
const WALLS = "M176 960 L176 470 C176 280 420 236 540 100 C660 236 904 280 904 470 L904 960 Z", TILES = seq(9, (r) => seq(7, (c) => [540 + (c - 3) * 142 + (r % 2 ? 71 : 0), 118 + r * 123, c + r, (c * 2 + r) % 3])).flat().filter(([x]) => x > 120 && x < 960);
const LINKS = TILES.map(([x, y]) => [[142, 0], [71, 123], [-71, 123]].map(([a, b]) => { const l = Math.hypot(a, b), u = 50 / l; return `M${f1(x + a * u)} ${f1(y + b * u)} L${f1(x + a * (1 - u))} ${f1(y + b * (1 - u))}`; }).join(" ")).join(" "), BUDS = TILES.map(([x, y]) => octa(x, y + 82, 14) + " " + octa(x + 71, y + 41, 14)).join(" ");
const Lattice = ({ t, T, k }) => {
  const C = tile(T), col = [C.cream, C.gold, C.sea], stone = own(T, "#f1dfb6", 0.35);
  return (
    <g>
      <Halo T={T} k={k} y={520} r={640} /><defs><clipPath id={k + "lc"}><path d={WALLS} /></clipPath></defs>
      <path d={WALLS} fill={C.deep} />
      <g clipPath={`url(#${k}lc)`}>
        <Line d={LINKS} c={C.teal} w={12} o={o1(grow(t, 0.2, 0.8))} /><path d={BUDS} fill={C.brick} opacity={o1(grow(t, 0.4, 0.8))} />
        {TILES.map(([x, y, d, q], i) => { const s = pop(t, 0.1 + (d - 1) * 0.07, 0.6), v = Math.max(0, Math.sin(t * 2 - d * 0.5)) ** 3, c = mix(col[q], "#fffbe0", 0.75 * v); return s > 0 && <g key={i} transform={at(x, y, s * (1 + 0.05 * v))}><path d={octa(0, 0, 60)} fill={C.a} /><path d={octa(0, 0, 53)} fill={c} /><path d={octa(0, 0, 31)} fill={q === 0 ? C.teal : q === 1 ? C.brick : C.navy} /><path d={octa(0, 0, 15)} fill={C.l} /></g>; })}
      </g>
      <Line d={WALLS} c={C.d} w={44} /><Line d={WALLS} c={stone} w={36} /><path d={WALLS} fill="none" stroke={C.brick} strokeWidth="10" strokeDasharray="12 22" /><Line d="M150 966 L150 462 C150 256 402 216 540 58 C678 216 930 256 930 462 L930 966 Z" c={C.a} w={7} />
    </g>
  );
};

export default Lattice;
