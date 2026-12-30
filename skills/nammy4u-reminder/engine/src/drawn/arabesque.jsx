// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «arabesque» (أرابيسك).
import React from "react";
import { clamp01, f1, seq } from "../shapes.js";
import { at, blade, grow, halfBlade, Halo, Line, petal, pop, pt } from "../motif-kit.jsx";
import { Plate, SIX, tile } from "../pattern-kit.jsx";

// arabesque: scrolls growing out of one stem
const SCROLLS = [[172, 192, 166, 0.25], [150, -88, 144, 0.75], [104, -286, 98, 1.2]].flatMap(([x, y, r, w]) => [1, -1].map((d) => {
  const at0 = (u) => { const a = (d > 0 ? Math.PI : 0) + d * u * 2.62 * Math.PI, q = r * (1 - 0.8 * u); return [d * x + Math.cos(a) * q, y + Math.sin(a) * q, a]; };
  const leaves = seq(9, (j) => { const u = 0.06 + j * 0.092, [px, py, a] = at0(u), s = j % 2 ? -0.8 : 1, vx = Math.cos(a) * s - d * Math.sin(a) * 0.75, vy = Math.sin(a) * s + d * Math.cos(a) * 0.75; return [px, py, (Math.atan2(vx, -vy) * 180) / Math.PI, r * (0.4 - 0.022 * j) * (j % 2 ? 0.62 : 1), u]; });
  return { d, w, r, line: "M" + seq(45, (i) => pt(at0(i / 44))).join(" L"), end: at0(1), leaves };
}));
const Arabesque = ({ t, T, k }) => {
  const C = tile(T), stem = grow(t, 0.1, 1.6), beads = SIX.beads;
  return (
    <g>
      <Halo T={T} k={k} y={520} r={600} />
      <g transform={at(540, 520, pop(t, 0, 0.8))}>
        <Plate T={T} c={C.deep} rim={C.cream} beads={beads} /><circle cx={0} cy={0} r={400} fill="none" stroke={C.teal} strokeWidth="5" />
        <Line d="M0 398 C-10 250 10 120 0 0 C-8 -130 6 -240 0 -330" c={C.a} w={13} p={stem} />
        {SCROLLS.map((s, i) => { const p = clamp01((t - s.w) / 1.5), sw = s.d * Math.sin(t * 1.1 + i) * 0.8; return p > 0 && <g key={i} transform={`rotate(${f1(sw)})`}><Line d={s.line} c={C.a} w={9} p={p} />{[0, 1].map((h) => <path key={h} d={s.leaves.filter((_, j) => j % 2 === h).map(([x, y, a, l, u]) => { const q = pop(p, u * 0.85, 0.18); return q > 0 ? blade(x, y, a, l * q, l * 0.36 * q) : ""; }).join(" ")} fill={h ? C.sand : C.sea} />)}<path d={s.leaves.map(([x, y, a, l, u]) => { const q = pop(p, u * 0.85, 0.18); return q > 0 ? halfBlade(x, y, a, l * q, l * 0.36 * q) : ""; }).join(" ")} fill="#123a3c" opacity="0.24" />
          <g transform={at(s.end[0], s.end[1], pop(p, 0.82, 0.18) * (s.r / 150), t * 10 * s.d)}><path d={seq(7, (j) => petal(0, 0, (j * 360) / 7, 50, 17)).join(" ")} fill={i % 2 ? C.brick : C.brick} /><path d={seq(7, (j) => petal(0, 0, (j * 360) / 7 + 25, 32, 11)).join(" ")} fill={C.rose} /><circle cx={0} cy={0} r={12} fill={C.l} /></g></g>; })}
        <g transform={at(0, -318, pop(t, 1.5, 0.7), Math.sin(t * 1.2) * 2)}><path d={[-64, -32, 0, 32, 64].map((a) => blade(0, 6, a, 78 - Math.abs(a) * 0.3, 19)).join(" ")} fill={C.cream} /><path d={[-64, -32, 0, 32, 64].map((a) => halfBlade(0, 6, a, 78 - Math.abs(a) * 0.3, 19)).join(" ")} fill={C.sand} /><circle cx={0} cy={6} r={12} fill={C.a} /></g>
        <g transform={at(0, 372, pop(t, 0.2, 0.7))}><path d={[-70, -35, 35, 70].map((a) => blade(0, 0, a, 70, 18)).join(" ")} fill={C.sea} /><circle cx={0} cy={0} r={11} fill={C.a} /></g>
      </g>
    </g>
  );
};

export default Arabesque;
