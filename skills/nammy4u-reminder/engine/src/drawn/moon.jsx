// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «moon» (بدر).
import React from "react";
import { R } from "../random.js";
import { blobs, f1, seq } from "../shapes.js";
import { hue } from "../colours.js";
import { Glow, Puff } from "../nature-kit.jsx";
import { grow, Line, Night, StarField } from "../motif-kit.jsx";

const Moon = ({ t, T, k }) => (
  <Night T={T} k={k} t={t}>{(N) => {
    const p = grow(t, 0, 1.6), y = 500 - 60 * p, r = 168, sea = 800;
    return (
      <g>
        <StarField T={N} k={k} t={t} n={56} big={6} y1={740} />
        <Glow id={k + "g"} color={N.glow} cx={540} cy={y} r={470} o={0.7 * p} /><Glow id={k + "g2"} color={N.text} cx={540} cy={y} r={270} o={0.5 * p} />
        <defs>
          <radialGradient id={k + "m"} gradientUnits="userSpaceOnUse" cx={580} cy={y - 40} r={r * 1.5}><stop offset="0" stopColor="#fffbea" /><stop offset="0.6" stopColor="#f6e6ba" /><stop offset="1" stopColor="#d9b877" /></radialGradient>
          <linearGradient id={k + "s"} gradientUnits="userSpaceOnUse" x1="0" y1={sea} x2="0" y2="1080"><stop offset="0" stopColor={hue(N, "water", 0.2)} /><stop offset="1" stopColor={hue(N, "waterD", 0.9)} /></linearGradient>
        </defs>
        <circle cx={540} cy={y} r={r} fill={`url(#${k}m)`} />
        <path d={blobs([[478, y - 42, 44, 34], [520, y - 78, 30, 22], [462, y + 34, 32, 40], [590, y + 58, 40, 28], [628, y - 30, 24, 32], [548, y + 108, 26, 14], [566, y - 14, 18, 14]])} fill="#c9a869" opacity="0.32" />
        <path d={blobs([[498, y - 34, 13], [604, y + 48, 11], [470, y + 50, 9], [634, y - 66, 8], [560, y + 100, 7], [540, y - 118, 8]])} fill="#b8935a" opacity="0.35" />
        <g opacity="0.8"><Puff T={N} x={300 + t * 14} y={y + 118} s={1.5} o={0.75} /></g><g opacity="0.7"><Puff T={N} x={830 - t * 9} y={y - 92} s={1.15} o={0.65} /></g>
        <rect x={-90} y={sea} width={1260} height={400} fill={`url(#${k}s)`} />
        <path d={seq(17, (i) => { const q = i / 16, Y = sea + 8 + q * q * 250 + q * 14, w = (26 + q * 120) * (0.6 + 0.4 * Math.sin(i * 2.3 + t * 1.5)), h = 2 + q * 5, x = 540 + Math.sin(i * 1.9 + t * 0.9) * (6 + q * 20); return `M${f1(x - w)} ${f1(Y)} Q${f1(x)} ${f1(Y - h)} ${f1(x + w)} ${f1(Y)} Q${f1(x)} ${f1(Y + h)} ${f1(x - w)} ${f1(Y)} Z`; }).join(" ")} fill="#fbedc2" opacity="0.62" />
        <Line d={seq(12, (i) => { const x = R(k, "wx" + i) * 1080, Y = sea + 26 + R(k, "wy" + i) * 190; return `M${f1(x + Math.sin(t + i) * 8)} ${f1(Y)} q18 -7 36 0`; }).join(" ")} c={N.soft} w={2.4} o={0.35} />
      </g>
    );
  }}</Night>
);

export default Moon;
