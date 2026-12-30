// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «star» (نجمة ثمانية).
import React from "react";
import { R } from "../random.js";
import { clamp01, octa, seq, twinkle } from "../shapes.js";
import { pick } from "../colours.js";
import { at, Beams, blade, dim, grow, Halo, Line, o1, P, pop } from "../motif-kit.jsx";
import { all, Band, ring, rose, tile, weave } from "../pattern-kit.jsx";

const S8 = weave(8, 2, 408, 40), S8R = rose(8, 74, 112, 168, 208, 226), S8X = { tips: all(8, (a) => blade(...P(306, a), a, 62, 20)), out: all(16, (a, i) => blade(...P(i % 2 ? 350 : 432, a), a, i % 2 ? 104 : 52, i % 2 ? 26 : 17)), dots: ring(8, 300, 13, 22.5) };
const Star = ({ t, T, k }) => {
  const C = tile(T), p = clamp01((t - 0.15) / 1.4), q = grow(t, 0.9, 0.9), g = 0.5 + 0.5 * Math.sin(t * 2.1);
  return (
    <g>
      <Halo T={T} k={k} y={520} r={640} /><Beams T={T} x={540} y={520} r1={440} r2={600} n={16} step={22.5} a0={t * 3} o={0.55 * grow(t, 0.8, 1)} t={t} />
      <g transform={at(540, 520, 0.94 + 0.06 * pop(t, 0, 1), t * 3)}>
        <g transform={at(0, 0, 0.8 + 0.2 * pop(t, 1.2, 0.8))} opacity={o1(grow(t, 1.2, 0.4))}><path d={S8X.out} fill={C.gold} /></g>
        <path d={octa(0, 0, 408)} fill={C.teal} opacity={o1(q)} /><path d={S8X.tips} fill={C.l} opacity={o1(q)} /><circle cx={0} cy={0} r={266} fill={C.deep} opacity={o1(q)} />
        <Band g={S8} w={40} c={C.cream} e={C.d} mid={C.a} p={p} />
        <circle cx={0} cy={0} r={244} fill={C.navy} stroke={C.a} strokeWidth="8" opacity={o1(q)} />
        <g transform={at(0, 0, pop(t, 1, 0.9), -t * 5)}><path d={S8R.kites} fill={C.gold} /><path d={S8R.kitL} fill={dim(C.gold, 0.2)} /><path d={S8R.petals} fill={C.cream} /><path d={S8R.petL} fill={dim(C.cream, 0.15)} /><path d={S8R.vein} fill={C.sea} /><Line d={S8R.kites + " " + S8R.petals} c={C.a} w={4} /><path d={S8R.star} fill={C.brick} /><path d={S8R.starL} fill={dim(C.brick, 0.2)} /><Line d={S8R.star} c={C.a} w={4} /></g>
        <path d={octa(0, 0, 46 + 4 * g)} fill={C.a} /><path d={octa(0, 0, 32 + 3 * g)} fill={C.l} />
      </g>
      {seq(9, (i) => { const u = (t * 0.55 + R(k, "s" + i)) % 1, [x, y] = P(300 + R(k, "r" + i) * 230, R(k, "a" + i) * 360); return <path key={i} d={twinkle(540 + x, 520 + y, 24 * Math.sin(Math.PI * u))} fill={pick(T, "#fffdf0", T.text)} opacity={o1(Math.sin(Math.PI * u) * grow(t, 1, 1))} />; })}
    </g>
  );
};

export default Star;
