// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «flowers» (ورود).
import React from "react";
import { blobs, clamp01, f1, seq } from "../shapes.js";
import { hue, isLight, mix } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { at, blade, dim, grow, hero, Line, lit, Mound, ob, petal, pop, rib } from "../motif-kit.jsx";

const FLOWERS = [["#e2857a", 540, 392, 128, 0, 9], ["#efc14e", 322, 520, 92, 1, 8], ["#a88cc6", 760, 510, 98, 2, 8], ["#fbf3e2", 424, 660, 72, 3, 9], ["#df9bb2", 668, 668, 76, 4, 8]];
const Flowers = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), g1 = hue(H, "leafD", 0.6), g2 = hue(H, "leaf", 0.6);
  return (
    <g>
      <Glow id={k + "g"} color={L ? "#ffe6a6" : T.gold} cx={540} cy={470} r={500} o={L ? 0.8 : 0.28} />
      <Mound T={T} k={k} t={t} y={922} c="grass" d={0.55} />
      {FLOWERS.map(([c, x, y, r, i, n]) => {
        const s = grow(t, i * 0.16, 1.1), o = pop(t, 0.7 + i * 0.18, 1), sw = Math.sin(t * 0.9 + i * 1.4) * 2.2, fx = 540 + (x - 540) * 0.42, my = (y + 940) / 2, col = L ? mix(c, "#efe3c9", 0.06) : mix(ob(T, c, -0.3), c, 0.25), dk = dim(col, 0.17), lt = lit(col, 0.35), hr = r * 0.27;
        return (
          <g key={c} transform={`rotate(${f1(sw)} ${f1(fx)} 940)`}>
            <Line d={`M${f1(fx)} 946 Q${f1(fx + (x - fx) * 0.12)} ${f1(my)} ${x} ${y}`} c={g1} w={9} p={s} />
            {s > 0.55 && <path d={[[-1, 0.42], [1, 0.58]].map(([q, u]) => { const X = fx + (x - fx) * u * u * 0.95, Y = 946 + (y - 946) * u; return blade(X, Y, q * 58, r * 0.95 * clamp01((s - 0.55) * 3), r * 0.2); }).join(" ")} fill={g2} />}
            <g transform={at(x, y, o, sw * 2)}>
              <path d={seq(n, (j) => petal(0, 0, (j + 0.5) * (360 / n), r, r * 0.3)).join(" ")} fill={dk} /><path d={seq(n, (j) => petal(0, 0, j * (360 / n), r * 0.94, r * 0.3)).join(" ")} fill={col} />
              <Line d={seq(n, (j) => rib(0, 0, j * (360 / n), r * 0.7)).join(" ")} c={dk} w={2.4} o={0.55} /><path d={seq(n, (j) => petal(0, 0, j * (360 / n) + 6, r * 0.62, r * 0.12)).join(" ")} fill={lt} opacity="0.55" />
              <circle r={hr} fill={L ? "#e2a93c" : T.gold} /><circle r={hr * 0.62} fill="#a86a24" /><path d={blobs(seq(10, (j) => [Math.cos(j * 0.628) * hr * 0.8, Math.sin(j * 0.628) * hr * 0.8, r * 0.03]))} fill="#fff1c4" />
            </g>
          </g>
        );
      })}
      {seq(2, (i) => { const a = t * 0.5 + i * 3.1, x = (i ? 236 : 846) + Math.cos(a) * 96, y = 330 + Math.sin(a * 1.7) * 90 - i * 40, w = 0.35 + 0.65 * Math.abs(Math.sin(t * 9 + i)), c = i ? "#e9a04a" : "#7fb0c4"; return <g key={i} transform={at(x, y, 1, Math.sin(a) * 24)}><path d={[-1, 1].map((q) => blade(0, 2, q * 52, 34 * w + 6, 14) + " " + blade(0, 2, q * 118, 24 * w + 5, 10)).join(" ")} fill={L ? c : ob(T, c)} /><Line d="M0 -10 L0 14" c={L ? "#4a3323" : T.text} w={4} /></g>; })}
    </g>
  );
};

export default Flowers;
