// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «girih» (نجمة متشابكة).
import React from "react";
import { clamp01, octa, seq } from "../shapes.js";
import { mix } from "../colours.js";
import { at, dim, grow, Halo, Line, o1, P, pop } from "../motif-kit.jsx";
import { all, Band, Plate, ring, rose, shape, tile, weave } from "../pattern-kit.jsx";

const G10 = weave(10, 3, 398, 30), G10R = rose(10, 62, 92, 122, 148, 160), GIRIH = { kite: all(10, (a) => shape([P(330, a), P(262, a + 10), P(224, a), P(262, a - 10)])), stars: all(10, (a) => { const [x, y] = P(367, a + 18); return shape(seq(10, (i) => { const [u, v] = P(i % 2 ? 17 : 38, a + 18 + i * 36); return [x + u, y + v]; })); }), beads: ring(40, 432, 8) };
const Girih = ({ t, T, k }) => {
  const C = tile(T), p = clamp01((t - 0.2) / 1.7), q = grow(t, 1.3, 0.9), run = (i) => 0.5 + 0.5 * Math.sin(t * 2.2 - i);
  return (
    <g>
      <Halo T={T} k={k} y={520} r={600} />
      <g transform={at(540, 520, pop(t, 0, 0.8), t * 2.2)}>
        <Plate T={T} c={C.navy} rim={C.cream} beads={GIRIH.beads} />
        <path d={G10.line} fill={C.teal} opacity={o1(q)} /><path d={GIRIH.stars} fill={mix(C.gold, C.l, 0.5 * run(0))} opacity={o1(q)} /><path d={GIRIH.kite} fill={C.brick} opacity={o1(q)} />
        <circle cx={0} cy={0} r={172} fill={C.deep} opacity={o1(q)} />
        <Band g={G10} w={30} c={C.cream} e={C.d} mid={C.a} p={p} />
        <g transform={at(0, 0, pop(t, 1.2, 0.8), -t * 5)}><path d={G10R.kites} fill={C.gold} /><path d={G10R.petals} fill={C.cream} /><path d={G10R.petL} fill={dim(C.cream, 0.15)} /><Line d={G10R.petals} c={C.a} w={3.4} /><path d={G10R.star} fill={C.brick} /><Line d={G10R.star} c={C.a} w={3.4} /><path d={octa(0, 0, 34)} fill={C.l} /></g>
      </g>
    </g>
  );
};

export default Girih;
