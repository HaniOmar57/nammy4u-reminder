// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «lanterns» (فوانيس).
import React from "react";
import { R } from "../random.js";
import { blobs, f1, octa, seq } from "../shapes.js";
import { isLight, mix, pick } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { bite, grow, Halo, Line, metal, own, pop } from "../motif-kit.jsx";
import { GLASS } from "../mosque-kit.jsx";

// a lantern of coloured glass hanging by its ring from (0, 0), 290 long at s = 1
const Lantern = ({ T, k, t, c, s = 1, i = 0 }) => {
  const M = metal(T), L = isLight(T), fl = 0.86 + 0.14 * Math.sin(t * 2.1 + i * 1.7), g = own(T, c, 0.6), hot = mix(g, "#fff0bd", L ? 0.55 : 0.45);
  return (
    <g transform={`scale(${s})`}>
      <circle cx={0} cy={11} r={11} fill="none" stroke={M.d} strokeWidth="5" />
      <path d="M-50 74 Q-46 36 0 22 Q46 36 50 74 Z" fill={M.a} /><path d="M-50 74 Q-46 36 0 22 Q-20 44 -20 74 Z" fill={M.d} opacity="0.5" /><path d="M10 28 Q36 42 38 68 L26 68 Q24 44 10 28 Z" fill={M.l} opacity="0.8" /><path d={blobs([[-28, 62, 4], [0, 54, 5], [28, 62, 4]])} fill={hot} />
      <path d="M-50 86 L-72 132 L-60 222 L-38 240 L38 240 L60 222 L72 132 L50 86 Z" fill={g} /><path d="M-22 86 L-30 134 L-26 222 L-16 240 L16 240 L26 222 L30 134 L22 86 Z" fill={hot} opacity={f1(fl * 10) / 10} /><path d="M-50 86 L-72 132 L-60 222 L-38 240 L-28 240 L-42 222 L-50 132 L-36 86 Z" fill="#2e1f14" opacity="0.16" />
      <Line d="M-22 86 L-30 134 L-26 222 L-16 240 M22 86 L30 134 L26 222 L16 240 M-72 132 L72 132 M-60 222 L60 222" c={M.d} w={4.6} /><path d={octa(0, 178, 23)} fill="#fff6d8" stroke={M.d} strokeWidth="3.4" /><path d={octa(0, 178, 10)} fill={g} /><path d={octa(-46, 178, 11) + " " + octa(46, 178, 11)} fill="#fff6d8" opacity="0.8" />
      <path d="M-56 74 L56 74 L52 88 L-52 88 Z M-42 238 L42 238 L30 260 L-30 260 Z M-12 260 L12 260 L0 292 Z" fill={M.a} /><Line d="M-54 77 L54 77 M-38 243 L38 243" c={M.l} w={3} />
    </g>
  );
};
const HANG = [[164, 236, 0.95, 3], [908, 196, 0.88, 4], [326, 470, 1.18, 1], [786, 432, 1.14, 2], [548, 250, 1.62, 0]];
const Lanterns = ({ t, T, k }) => {
  const L = isLight(T), gold = pick(T, "#dcaa48", T.gold);
  return (
    <g>
      <Halo T={T} k={k} y={470} r={560} o={0.7} />
      {seq(9, (i) => { const x = 60 + i * 120, len = 150 + R(k, "q" + i) * 330, r = 10 + R(k, "r" + i) * 9, sw = Math.sin(t * 1.1 + i * 2) * 3; return <g key={i} transform={`rotate(${f1(sw)} ${x} -60)`} opacity={grow(t, i * 0.06, 0.8)}><Line d={`M${x} -80 L${x} ${f1(len)}`} c={gold} w={2} o={0.55} />{i % 3 === 1 ? <path d={bite(17, 14, -6, -4)} transform={`translate(${x} ${f1(len + 14)})`} fill={gold} /> : <path d={octa(x, len + r, r)} fill={gold} />}</g>; })}
      {HANG.map(([x, y, s, c], i) => <Glow key={"g" + i} id={k + "l" + i} color={L ? mix(GLASS[c], "#ffd982", 0.72) : mix(T.gold, GLASS[c], 0.25)} cx={x} cy={y + 158 * s} r={205 * s} o={(L ? 0.75 : 0.55) * grow(t, 0.4 + i * 0.13, 0.9) * (0.9 + 0.1 * Math.sin(t * 2.1 + i * 1.7))} />)}
      {HANG.map(([x, y, s, c], i) => { const dr = pop(t, 0.1 + i * 0.13, 1.1), sw = Math.sin(t * 1.05 + i * 1.6) * (4.4 - s); return <g key={i} transform={`translate(0 ${f1((dr - 1) * 520)}) rotate(${f1(sw)} ${x} -120)`}><Line d={`M${x} -120 L${x} ${y}`} c={metal(T).d} w={4} /><g transform={`translate(${x} ${y})`}><Lantern T={T} k={k} t={t} c={GLASS[c]} s={s} i={i} /></g></g>; })}
    </g>
  );
};

export default Lanterns;
