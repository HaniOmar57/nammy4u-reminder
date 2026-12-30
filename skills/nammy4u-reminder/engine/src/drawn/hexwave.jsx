// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «hexwave» (خلايا سداسية).
import React from "react";
import { octa, seq } from "../shapes.js";
import { mix } from "../colours.js";
import { at, dim, grow, Halo, o1, P, pop } from "../motif-kit.jsx";
import { shape, tile } from "../pattern-kit.jsx";

// cells: one is lit, then its neighbours, then theirs
const HEXES = seq(5, (j) => { if (!j) return [[0, 0]]; const dir = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]], out = []; let q = 0, r = -j; dir.forEach(([a, b]) => { for (let i = 0; i < j; i++) { out.push([q, r]); q += a; r += b; } }); return out; }).map((l) => l.map(([q, r]) => [94 * (q + r / 2), 81.5 * r]));
const hexes = (l, s) => l.map(([x, y]) => shape(seq(6, (i) => { const [u, v] = P(s, i * 60); return [x + u, y + v]; }))).join(" ");
const HEXI = HEXES.map((l) => ({ base: hexes(l, 50), top: hexes(l, 47), in: hexes(l, 33), hi: l.map(([x, y]) => { const p = (r, a) => { const [u, v] = P(r, a); return [x + u, y + v]; }; return shape([p(47, 0), p(47, 60), p(33, 60), p(33, 0)]); }).join(" "), star: l.map(([x, y]) => octa(x, y, 15)).join(" ") }));
const Hexwave = ({ t, T, k }) => {
  const C = tile(T), col = [C.gold, mix(C.gold, C.brick, 0.55), C.rose, C.sea, C.teal], off = mix(C.cream, C.sand, 0.55);
  return (
    <g>
      <Halo T={T} k={k} y={520} r={620} />
      <g transform={at(540, 520, 0.94 + 0.06 * pop(t, 0, 0.8), 0)}>
        {[4, 3, 2, 1, 0].map((j) => { const s = grow(t, j * 0.07, 0.5), v = pop(t, 0.35 + j * 0.42, 0.6), w = t > 0.35 + j * 0.42 ? Math.max(0, Math.sin(t * 2.6 - j * 0.95)) ** 2 : 0, c = mix(off, col[j], v), g = HEXI[j]; return <g key={j} opacity={o1(s)}><path d={g.base} fill={C.d} opacity="0.55" transform="translate(0 7)" /><path d={g.base} fill={C.a} /><path d={g.top} fill={mix(c, "#fff6d8", 0.5 * w)} /><path d={g.hi} fill="#ffffff" opacity="0.22" /><path d={g.in} fill={mix(dim(c, 0.12), "#fff6d8", 0.6 * w)} /><path d={g.star} fill={mix(j > 2 ? C.cream : C.l, c, 0.75 * (1 - v))} /></g>; })}
        <path d={octa(0, 0, 27 + 3 * Math.sin(t * 2.6))} fill={C.l} />
      </g>
    </g>
  );
};

export default Hexwave;
