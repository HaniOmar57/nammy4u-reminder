// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «stars» (نجوم وشهاب).
import React from "react";
import { R, random } from "../random.js";
import { blobs, deg, easeOut, f1, seq, twinkle } from "../shapes.js";
import { Hills, Palm } from "../nature-kit.jsx";
import { grow, Night, StarField } from "../motif-kit.jsx";

// a falling star every few seconds
const Meteor = ({ T, k, t, every = 3.4, first = 0.9 }) => {
  const u = (t - first) / every, i = Math.floor(u), f = ((u % 1) * every) / 0.75;
  if (u < 0 || f > 1) return null;
  const x0 = 300 + random(k + "m" + i) * 560, y0 = 190 + random(k + "n" + i) * 160, l = 420 * easeOut(f), a = 150, tail = Math.max(0, l - 210), P = (q) => [x0 + Math.cos(deg(a)) * q, y0 + Math.sin(deg(a)) * q], [ax, ay] = P(tail), [bx, by] = P(l), o = Math.sin(Math.PI * f);
  return <g><defs><linearGradient id={k + "mt"} gradientUnits="userSpaceOnUse" x1={f1(ax)} y1={f1(ay)} x2={f1(bx)} y2={f1(by)}><stop offset="0" stopColor={T.text} stopOpacity="0" /><stop offset="1" stopColor={T.text} stopOpacity={f1(o * 10) / 10} /></linearGradient></defs><path d={`M${f1(ax)} ${f1(ay)} L${f1(bx)} ${f1(by)}`} stroke={`url(#${k}mt)`} strokeWidth="5" strokeLinecap="round" fill="none" /><path d={twinkle(bx, by, 17)} fill={T.text} opacity={f1(o * 10) / 10} /></g>;
};
const Stars = ({ t, T, k }) => (
  <Night T={T} k={k} t={t}>{(N) => (
    <g>
      <defs><linearGradient id={k + "mw"} gradientUnits="userSpaceOnUse" x1="420" y1="250" x2="620" y2="640"><stop offset="0" stopColor={N.soft} stopOpacity="0" /><stop offset="0.5" stopColor={N.soft} stopOpacity="0.26" /><stop offset="1" stopColor={N.soft} stopOpacity="0" /></linearGradient></defs>
      <rect x={-90} y={-60} width={1260} height={1000} fill={`url(#${k}mw)`} />
      <path d={blobs(seq(90, (i) => { const u = R(k, "u" + i), v = (R(k, "v" + i) + R(k, "w" + i) - 1) * 150; return [80 + u * 960 + v * 0.45, 690 - u * 470 + v, 0.8 + R(k, "z" + i) * 1.6]; }))} fill={N.text} opacity="0.6" />
      <StarField T={N} k={k} t={t} n={120} big={15} y1={800} o={grow(t, 0, 1.2)} />
      <Meteor T={N} k={k} t={t} />
      <Hills T={N} y={862} amp={40} d={0.4} k={k + "a"} seed={1.1} c="sandD" />
      <Hills T={N} y={914} amp={26} d={0.75} k={k + "b"} seed={3.1} c="sandD" />
      <Palm x={372} y={908} s={0.72} T={N} d={0.85} t={t} dates={false} /><Palm x={452} y={916} s={0.5} T={N} d={0.8} t={t} i={2} dates={false} />
    </g>
  )}</Night>
);

export default Stars;
