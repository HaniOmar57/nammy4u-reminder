// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «orbit» (مدارات).
import React from "react";
import { blobs, f1, seq } from "../shapes.js";
import { isLight } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { at, blade, grow, Line, Night, o1, P, pop, pt, StarField } from "../motif-kit.jsx";
import { all } from "../pattern-kit.jsx";

// worlds round a sun
const WORLDS = [[132, 15, 1.35, "#d9a07a", 0.4], [204, 23, 0.86, "#5f9fb8", 2.1], [284, 35, 0.55, "#dba45c", 4.2], [364, 27, 0.38, "#9fb7c9", 5.5]];
const Orbit = ({ t, T, k }) => (
  <Night T={T} k={k} t={t}>{(N) => {
    const L = isLight(T), sc = L ? 1 : 1.16, tilt = -14, flat = 0.4, p = grow(t, 0.1, 1.2), pos = (r, a) => [Math.cos(a) * r, Math.sin(a) * r * flat];
    const arcTo = (r, a0, a1) => "M" + seq(13, (i) => pt(pos(r, a0 + ((a1 - a0) * i) / 12))).join(" L");
    const world = ([r, s, v, c, a0], i) => { const a = a0 - t * v, [x, y] = pos(r, a), z = 0.86 + 0.14 * Math.sin(a), q = s * z * pop(t, 0.25 + i * 0.15, 0.7), out = (Math.atan2(y, x) * 180) / Math.PI; return { back: Math.sin(a) < 0, el: q > 0 && <g key={i}><Line d={arcTo(r, a + 0.12, a + 0.95)} c={c} w={5} o={0.4} /><Line d={arcTo(r, a + 0.1, a + 0.45)} c={c} w={8} o={0.45} /><g transform={at(x, y, 1, -tilt)}>{i === 3 && <Line d={`M${f1(-q * 1.9)} ${f1(q * 0.35)} A${f1(q * 1.95)} ${f1(q * 0.62)} -12 0 1 ${f1(q * 1.9)} ${f1(-q * 0.4)}`} c="#e6d3a4" w={6} />}<circle cx={0} cy={0} r={f1(q)} fill={c} />{i === 1 && <path d={blobs([[-q * 0.3, -q * 0.3, q * 0.42, q * 0.3], [q * 0.35, q * 0.3, q * 0.36, q * 0.28]])} fill="#8fbf7a" />}{i === 2 && <Line d={[-0.4, 0, 0.42].map((h) => `M${f1(-q * Math.sqrt(1 - h * h) * 0.94)} ${f1(q * h)} L${f1(q * Math.sqrt(1 - h * h) * 0.94)} ${f1(q * h)}`).join(" ")} c="#a9673a" w={5} o={0.6} />}</g><g transform={at(x, y, 1, out)}><path d={`M0 ${f1(-q)} A${f1(q)} ${f1(q)} 0 0 1 0 ${f1(q)} A${f1(q * 1.3)} ${f1(q * 1.3)} 0 0 0 0 ${f1(-q)} Z`} fill="#071226" opacity="0.5" /></g>{i === 3 && <g transform={at(x, y, 1, -tilt)}><Line d={`M${f1(-q * 1.9)} ${f1(q * 0.35)} A${f1(q * 1.95)} ${f1(q * 0.62)} -12 0 0 ${f1(q * 1.9)} ${f1(-q * 0.4)}`} c="#f3e3b8" w={6} /></g>}</g> }; }, W = WORLDS.map(world);
    return (
      <g>
        <StarField T={N} k={k} t={t} n={84} big={8} y0={L ? 170 : 40} y1={L ? 950 : 1040} /><Glow id={k + "g"} color={N.gold} cx={540} cy={560} r={360} o={0.6 * p} />
        <g transform={at(540, 560, sc, tilt)}>
          {WORLDS.map(([r], i) => <ellipse key={i} cx={0} cy={0} rx={f1(r * p)} ry={f1(r * flat * p)} fill="none" stroke={N.soft} strokeWidth="2.6" opacity="0.5" />)}
          {W.filter((w) => w.back).map((w) => w.el)}
          <Glow id={k + "s"} color="#ffe39a" cx={0} cy={0} r={150} o={0.95} /><path d={all(16, (a, i) => blade(...P(56, a), a, i % 2 ? 34 + 5 * Math.sin(t * 3 + i) : 24, 9), t * 12)} fill="#ffd36b" opacity={o1(p)} /><circle cx={0} cy={0} r={f1(62 * p)} fill="#f7b53f" /><circle cx={5} cy={-5} r={f1(50 * p)} fill="#ffd46e" /><circle cx={12} cy={-14} r={f1(28 * p)} fill="#fff0b8" opacity="0.9" />
          {W.filter((w) => !w.back).map((w) => w.el)}
        </g>
      </g>
    );
  }}</Night>
);

export default Orbit;
