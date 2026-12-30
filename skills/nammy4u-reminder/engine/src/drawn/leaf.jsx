// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «leaf» (ورقة تسقط).
import React from "react";
import { R } from "../random.js";
import { clamp01, f1, seq } from "../shapes.js";
import { hue, isLight, lightC, mix } from "../colours.js";
import { Glow, Hills } from "../nature-kit.jsx";
import { at, blade, dim, halfBlade, hero, Line, lit, ob, pop } from "../motif-kit.jsx";

const AUT = ["#cf7f33", "#dfae48", "#b0592f", "#9aa254", "#c9693a"];
const Autumn = ({ x, y, s, r, c, o = 1 }) => <g transform={at(x, y, s, r)} opacity={o}><path d={blade(0, 0, 0, 104, 36)} fill={c} /><path d={halfBlade(0, 0, 0, 104, 36)} fill={lit(c, 0.2)} opacity="0.8" /><Line d="M0 22 L0 -88 M0 -26 L16 -42 M0 -26 L-16 -42 M0 -50 L14 -66 M0 -50 L-14 -66" c={dim(c, 0.32)} w={3} /></g>;
const Leaf = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), col = (i) => (L ? AUT[i % 5] : mix(ob(T, AUT[i % 5], -0.3), AUT[i % 5], 0.3)), w = hue(H, "trunk", 0.62), u = clamp01((t - 0.5) / 4.2), e = u * u * (3 - 2 * u) * 0.4 + u * 0.6, fx = 560 + Math.sin(u * 8.6) * 120 * (0.4 + u * 0.6) + u * 50, fy = 310 + e * 612, fr = 180 + Math.cos(u * 8.6) * 58 * (1 - u * 0.2) + (u >= 1 ? 0 : 0);
  return (
    <g>
      <Glow id={k + "g"} color={L ? "#ffdf9a" : T.gold} cx={600} cy={430} r={500} o={L ? 0.9 : 0.38} />
      <Hills T={T} y={944} amp={14} d={0.4} k={k + "h"} seed={1.3} c="earth" />
      {seq(11, (i) => <Autumn key={i} x={120 + i * 84 + R(k, "gx" + i) * 40} y={968 + R(k, "gy" + i) * 46} s={0.5 + R(k, "gs" + i) * 0.25} r={R(k, "gr" + i) * 360} c={col(i)} />)}
      <g transform={`rotate(${f1(Math.sin(t * 0.9) * 0.8)} -40 250)`}>
        <path d="M-60 216 Q180 236 330 262 Q470 286 650 262 Q700 254 760 226 L764 234 Q704 268 652 278 Q560 296 470 296 Q520 330 600 352 L598 362 Q500 346 440 300 Q360 296 300 290 Q150 268 -60 268 Z" fill={w} /><path d="M-60 216 Q180 236 330 262 Q470 286 650 262 Q700 254 760 226 Q690 262 560 280 Q420 292 300 270 Q140 244 -60 232 Z" fill={lightC(H, w, 0.35)} opacity="0.7" />
        {[[150, 262, 168, 1], [250, 280, 196, 0.92], [350, 292, 160, 1.05], [450, 300, 190, 0.86], [600, 360, 172, 0.9], [690, 264, 188, 1], [764, 230, 128, 0.84], [420, 276, 22, 0.7], [230, 244, 340, 0.74]].map(([x, y, a, s], i) => <Autumn key={i} x={x} y={y} s={s * pop(t, 0.08 * i, 0.7)} r={a + Math.sin(t * 1.4 + i * 1.3) * 6} c={col(i + 2)} />)}
      </g>
      <ellipse cx={f1(fx)} cy={966} rx={f1(50 * u + 6)} ry={f1(7 * u + 1)} fill="#000000" opacity={f1(u * 2) / 10} />
      <Autumn x={fx} y={fy} s={1.32} r={fr} c={col(0)} />
    </g>
  );
};

export default Leaf;
