// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «mandala» (بتلات تتفتح).
import React from "react";
import { blobs, f1, seq } from "../shapes.js";
import { mix } from "../colours.js";
import { at, blade, dim, halfBlade, Halo, Line, P, pop, rib } from "../motif-kit.jsx";
import { all, tile } from "../pattern-kit.jsx";

// petals opening, ring after ring
const LOTUS = [[32, 262, 170, 47, 0], [24, 196, 172, 52, 7.5], [16, 132, 170, 58, 0], [12, 80, 146, 56, 15], [8, 30, 118, 50, 0]].map(([n, r, l, w, a]) => ({ full: all(n, (q) => blade(...P(r, q), q, l, w), a), half: all(n, (q) => halfBlade(...P(r, q), q, l, w), a), rib: all(n, (q) => rib(...P(r, q), q, l * 0.92), a), dots: blobs(seq(n, (i) => [...P(r + l * 0.66, a + (i * 360) / n), w * 0.11])) }));
const Mandala = ({ t, T, k }) => {
  const C = tile(T), col = [C.cream, C.teal, C.sand, C.brick, C.cream];
  return (
    <g>
      <Halo T={T} k={k} y={520} r={620} />
      <g transform={at(540, 520)}>
        <circle cx={0} cy={0} r={f1(446 * pop(t, 0.9, 0.9))} fill={C.gold} /><circle cx={0} cy={0} r={f1(438 * pop(t, 0.9, 0.9))} fill={C.deep} />
        {LOTUS.map((g, j) => { const s = pop(t, (4 - j) * 0.26, 0.9), c = col[j], b = 1 + 0.014 * Math.sin(t * 1.7 + j * 0.8); return s > 0 && <g key={j} transform={at(0, 0, s * b, (j % 2 ? -1 : 1) * t * (2.2 + j * 1.1))}><path d={g.full} fill={c} /><path d={g.half} fill={dim(c, 0.18)} /><Line d={g.full} c={C.a} w={3.4} o={0.95} /><Line d={g.rib} c={mix(c, C.a, 0.6)} w={2.6} o={0.8} /><path d={g.dots} fill={j === 3 ? C.l : C.a} /></g>; })}
        <circle cx={0} cy={0} r={40} fill={C.a} /><circle cx={0} cy={0} r={32} fill={C.l} /><path d={blobs([[0, 0, 7], ...seq(8, (i) => [...P(19, i * 45), 5])])} fill={C.d} />
      </g>
    </g>
  );
};

export default Mandala;
