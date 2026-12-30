// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «ripple» (دوائر تتسع).
import React from "react";
import { R, random } from "../random.js";
import { blobs, f1, octa, seq } from "../shapes.js";
import { at, blade, dim, Halo, Line, lit, o1, own, P, petal, pop, rib } from "../motif-kit.jsx";
import { tile } from "../pattern-kit.jsx";

// rings on the water of a courtyard pool
const POOL = octa(0, 0, 392), PETALS = seq(14, (i) => [130 + ((i * 0.618) % 1) * 190, i * 137.5 + random("pa" + i) * 20, random("pt" + i) * 360, i % 4 === 3]);
const EDGE = seq(16, (i) => P(i % 2 ? 433 * 0.7654 : 433, i * 22.5)), POOLB = EDGE.map((p, i) => { const q = EDGE[(i + 1) % 16]; return (i % 2 ? "" : octa(p[0], p[1], 13)) + " " + [0.36, 0.68].map((u) => { const v = i % 2 ? 1 - u : u; return octa(p[0] + (q[0] - p[0]) * v, p[1] + (q[1] - p[1]) * v, 9); }).join(" "); }).join(" ");
const Ripple = ({ t, T, k }) => {
  const C = tile(T), stone = own(T, "#ecdcb8", 0.35), water = own(T, "#4f9fae", 0.4), deep = own(T, "#2b7486", 0.35), per = 1.7, u = (t % per) / per, rings = seq(5, (i) => { const n = Math.floor(t / per) - i, r = (t - n * per) * 150 + 12; return n >= 0 && r < 470 ? r : 0; });
  return (
    <g>
      <Halo T={T} k={k} y={520} r={620} />
      <g transform={at(540, 520, 0.92 + 0.08 * pop(t, 0, 0.8))} opacity={o1(t * 3)}>
        <defs><clipPath id={k + "pc"}><path d={POOL} /></clipPath><radialGradient id={k + "pw"} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="400"><stop offset="0" stopColor={lit(water, 0.32)} /><stop offset="1" stopColor={deep} /></radialGradient></defs>
        <path d={octa(0, 0, 476)} fill="#000000" opacity="0.1" transform="translate(8 14)" /><path d={octa(0, 0, 476)} fill={dim(stone, 0.24)} transform="translate(0 7)" /><path d={octa(0, 0, 476)} fill={stone} /><path d={octa(0, 0, 454)} fill={C.teal} /><path d={POOLB} fill={C.l} /><path d={octa(0, 0, 412)} fill={stone} /><path d={octa(0, 0, 396)} fill={dim(stone, 0.36)} />
        <path d={POOL} fill={`url(#${k}pw)`} />
        <g clipPath={`url(#${k}pc)`}>
          <Line d={seq(12, (i) => { const [x, y] = P(110 + R(k, "wr" + i) * 230, R(k, "wa" + i) * 360), s = Math.sin(t * 0.9 + i) * 9; return `M${f1(x - 26 + s)} ${f1(y)} q13 -9 26 0 t26 0`; }).join(" ")} c="#ffffff" w={4} o={0.3} />
          {rings.map((r, i) => r > 0 && <g key={i} opacity={o1(1.05 - r / 440)}><circle cx={0} cy={0} r={f1(r + 9)} fill="none" stroke={dim(deep, 0.25)} strokeWidth="9" opacity="0.35" /><circle cx={0} cy={0} r={f1(r)} fill="none" stroke="#f3fbf8" strokeWidth={f1(9 - r * 0.012)} opacity="0.85" />{r > 46 && <circle cx={0} cy={0} r={f1(r - 32)} fill="none" stroke="#f3fbf8" strokeWidth="4" opacity="0.45" />}</g>)}
          {PETALS.map(([r, a, s, leaf], i) => { const w = rings.reduce((m, q) => (q ? m + Math.exp(-(((q - r) / 34) ** 2)) : m), 0), [x, y] = P(r + 12 * w + Math.sin(t * 0.6 + i) * 6, a + t * 1.6); return <g key={i} transform={at(x, y, 1 + 0.12 * w, s + Math.sin(t * 0.8 + i) * 10 + t * 4)}><path d={petal(0, 26, 0, leaf ? 62 : 48, leaf ? 13 : 19)} fill="#0f3d49" opacity="0.2" transform="translate(4 8)" /><path d={leaf ? blade(0, 30, 0, 60, 15) : petal(0, 26, 0, 48, 19)} fill={leaf ? C.leaf : i % 3 ? own(T, "#e58f86", 0.55) : C.cream} /><path d={rib(0, 24, 0, 40)} stroke="#ffffff" strokeWidth="2.6" fill="none" opacity="0.45" /></g>; })}
        </g>
        {u < 0.42 && <path d={blobs(seq(9, (i) => { const [x, y] = P(16 + u * 230, i * 40 + Math.floor(t / per) * 17); return [x, y - Math.sin((u / 0.42) * Math.PI) * 26, 7 * (1 - u * 2) + 1.5]; }))} fill="#f3fbf8" opacity="0.95" />}
        <circle cx={0} cy={0} r={f1(13 + 9 * (1 - u))} fill="#f3fbf8" opacity="0.9" />
      </g>
    </g>
  );
};

export default Ripple;
