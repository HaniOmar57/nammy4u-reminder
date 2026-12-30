// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «moonphases» (أطوار القمر).
import React from "react";
import { blobs, f1, octa, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { at, Night, P, pop, StarField } from "../motif-kit.jsx";

// the moon through its month
// the lit part of a moon of radius r at phase p (0 new, 0.5 full, 1 new again): it grows from the right
const litMoon = (r, p) => { const w = p <= 0.5, q = w ? p : 1 - p, c = Math.cos(2 * Math.PI * q), e = f1(Math.max(0.1, Math.abs(c) * r)); return `M0 ${-r} A${r} ${r} 0 0 ${w ? 1 : 0} 0 ${r} A${e} ${r} 0 0 ${(c > 0) === w ? 0 : 1} 0 ${-r} Z`; };
const Lune = ({ r, p, c = "#fff0c9" }) => <g><circle cx={0} cy={0} r={r} fill="#31486b" /><circle cx={0} cy={0} r={r} fill="none" stroke="#5d7899" strokeWidth={f1(Math.max(1.6, r * 0.024))} opacity="0.8" />{p > 0.015 && p < 0.985 && <path d={litMoon(r, p)} fill={c} />}<path d={blobs([[-r * 0.3, -r * 0.34, r * 0.2], [r * 0.24, -r * 0.1, r * 0.14], [-r * 0.12, r * 0.3, r * 0.17], [r * 0.42, r * 0.34, r * 0.1], [r * 0.12, -r * 0.58, r * 0.09], [-r * 0.56, r * 0.08, r * 0.1]])} fill="#a98a4c" opacity="0.26" /></g>;
const Moonphases = ({ t, T, k }) => (
  <Night T={T} k={k} t={t}>{(N) => {
    const L = isLight(T), R1 = L ? 296 : 366, r1 = L ? 42 : 52, u = (0.1 + t * 0.105) % 1, cur = Math.round(u * 8) % 8, big = L ? 132 : 164, full = 1 - Math.abs(u - 0.5) * 2;
    return (
      <g>
        <StarField T={N} k={k} t={t} n={76} big={8} y0={L ? 170 : 40} y1={L ? 950 : 1030} /><Glow id={k + "g"} color="#ffe9b0" cx={540} cy={560} r={big * 2} o={0.2 + 0.55 * full} />
        <g transform="translate(540 560)">
          <circle cx={0} cy={0} r={R1} fill="none" stroke={N.gold} strokeWidth="3.4" strokeDasharray="3 15" strokeLinecap="round" opacity="0.8" />
          {seq(8, (i) => { const [x, y] = P(R1, 90 - i * 45), s = pop(t, 0.2 + i * 0.12, 0.6), on = i === cur; return s > 0 && <g key={i} transform={at(x, y, s * (on ? 1.22 : 1))}><circle cx={0} cy={0} r={r1 + 11} fill={mix(N.sky[1], "#0b1a33", 0.4)} />{on && <circle cx={0} cy={0} r={r1 + 17} fill={N.gold} opacity="0.34" />}{on && <circle cx={0} cy={0} r={r1 + 9} fill="none" stroke={N.gold} strokeWidth="5" />}<Lune r={r1} p={i / 8} /></g>; })}
          <path d={octa(...P(R1 - r1 - 34, 90 - u * 360), 13)} fill={N.gold} />
          <g transform={at(0, 0, pop(t, 0, 0.9), -12)}><Lune r={big} p={u} c="#fff3d2" /></g>
        </g>
      </g>
    );
  }}</Night>
);

export default Moonphases;
