// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «rosette6» (وردة سداسية).
import React from "react";
import { f1, octa } from "../shapes.js";
import { mix } from "../colours.js";
import { at, dim, grow, Halo, Line, o1, P, pop } from "../motif-kit.jsx";
import { ARC, lens, Plate, SIX, tile } from "../pattern-kit.jsx";

const Rosette6 = ({ t, T, k }) => {
  const C = tile(T), grout = mix(C.a, C.l, 0.35), b = 1 + 0.01 * Math.sin(t * 1.5), q = pop(t, 0.25, 0.9), u = (t * 1.6) % 6, i = Math.floor(u);
  return (
    <g>
      <Halo T={T} k={k} y={520} r={600} />
      <g transform={at(540, 520, pop(t, 0, 0.8), t * 2.6)}>
        <Plate T={T} c={C.teal} rim={C.cream} beads={SIX.beads} />
        <g transform={at(0, 0, pop(t, 0.8, 0.8))}><path d={SIX.far} fill={C.sea} /><path d={SIX.mid} fill={C.l} /></g>
        <g transform={at(0, 0, pop(t, 0.55, 0.8))}><path d={SIX.rim} fill={C.gold} /><path d={SIX.rimL} fill={dim(C.gold, 0.2)} /><Line d={SIX.rim} c={grout} w={5} /></g>
        <g transform={at(0, 0, q * b)}><path d={SIX.pet} fill={C.cream} /><path d={SIX.petL} fill={dim(C.cream, 0.13)} /><path d={SIX.vein} fill={C.sea} opacity="0.75" /><Line d={SIX.pet} c={grout} w={5} /></g>
        <g opacity={o1(grow(t, 1.1, 0.7))}><path d={SIX.buds} fill={C.sand} /><path d={SIX.eyes} fill={C.brick} /></g>
        <circle cx={0} cy={0} r={34} fill={C.a} /><path d={octa(0, 0, 26)} fill={C.l} />
        {t > 1.4 && <path d={lens([0, 0], P(ARC, i * 60))} fill="#fffbe8" opacity={f1(Math.sin(Math.PI * (u - i)) * 4) / 10} />}
      </g>
    </g>
  );
};

export default Rosette6;
