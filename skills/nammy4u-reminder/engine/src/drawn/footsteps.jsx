// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «footsteps» (آثار أقدام).
import React from "react";
import { blobs, f1, seq } from "../shapes.js";
import { hue, isLight, mix, pick } from "../colours.js";
import { Bush, Glow, Moon, Palm, Puff, Sun } from "../nature-kit.jsx";
import { dim, Gulls, hero, Line, lit, Motes, pop, StarField, Wash } from "../motif-kit.jsx";

const FOOT = "M-15 20 C-25 2 -23 -28 -8 -36 C10 -42 23 -26 20 -4 C18 10 14 18 14 30 C14 48 8 60 -2 60 C-14 60 -18 46 -15 20 Z";
const Footsteps = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), sand = L ? hue(H, "sand", 0.5) : mix(hue(H, "sand", 0.5), "#8f7a58", 0.34), sd = L ? hue(H, "sandD", 0.6) : mix(hue(H, "sandD", 0.6), "#5f5138", 0.34), sl = lit(sand, pick(T, 0.45, 0.2)), n = 9;
  const spot = (i) => { const u = i / (n - 1), y = 960 - 330 * Math.pow(u, 0.72), s = 1.55 - 1.24 * Math.pow(u, 0.72), x = 420 + Math.sin(u * 3.4) * 190 + u * 60 + (i % 2 ? 1 : -1) * 54 * s; return [x, y, s, 14 + Math.cos(u * 3.4) * 26]; };
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={560} y2={1000} c="#cfe3e6" o={0.7} />}{!L && <StarField T={T} k={k} t={t} n={46} big={6} y1={560} />}<Glow id={k + "g"} color={pick(T, "#ffd287", T.gold)} cx={640} cy={560} r={560} o={pick(T, 1, 0.5)} />{L ? <Sun x={640} y={520} r={88} T={T} k={k} /> : <Moon x={640} y={470} r={66} T={T} k={k} />}<Puff T={T} x={220 + t * 6} y={300} s={1.3} /><Puff T={T} x={900 - t * 4} y={250} s={1} />
      <path d="M-90 640 C120 560 280 560 420 610 C560 660 700 640 830 590 C940 552 1060 560 1170 600 L1170 1300 L-90 1300 Z" fill={mix(sand, pick(T, "#f3d6a0", T.sky[2]), 0.45)} /><path d="M830 590 C940 552 1060 560 1170 600 L1170 760 C1060 700 940 660 830 590 Z" fill={sd} opacity="0.45" /><path d="M420 610 C280 560 120 560 -90 640 L-90 740 C120 660 300 650 420 610 Z" fill={sd} opacity="0.35" />
      <path d="M-90 760 C140 680 420 640 640 636 C840 632 1020 690 1170 740 L1170 1300 L-90 1300 Z" fill={sand} /><path d="M-90 760 C140 680 420 640 640 636 C500 690 260 740 -90 900 Z" fill={sl} opacity="0.7" /><path d="M1170 740 C1020 690 840 632 640 636 C800 690 980 780 1170 960 Z" fill={sd} opacity="0.35" /><Line d="M60 1010 Q220 960 400 990 M700 930 Q840 900 990 940 M640 1040 Q800 1000 960 1040 M80 880 Q180 850 280 866 M860 830 Q940 812 1010 830" c={sd} w={4} o={0.45} />
      <Palm x={132} y={742} s={0.86} T={H} d={0.6} t={t} /><Palm x={214} y={726} s={0.6} T={H} d={0.55} t={t} i={2} /><Bush x={960} y={724} s={0.62} T={H} d={0.5} />
      {seq(n, (i) => { const [x, y, s, r] = spot(i), o = pop(t, 0.35 + i * 0.3, 0.35), q = i % 2 ? 1 : -1, z = 0.66; return o > 0 && <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(s * 100) / 100} ${f1(s * z * 100) / 100}) rotate(${f1(r)}) scale(${q} 1)`} opacity={f1(Math.min(1, o) * 10) / 10}><g transform="translate(3 6)"><path d={FOOT + " " + blobs([[-11, -50, 8, 10], [3, -55, 7, 9], [14, -51, 6, 8], [23, -43, 5.5, 7], [29, -33, 5, 6]])} fill={sl} opacity="0.9" /></g><path d={FOOT + " " + blobs([[-11, -50, 8, 10], [3, -55, 7, 9], [14, -51, 6, 8], [23, -43, 5.5, 7], [29, -33, 5, 6]])} fill={dim(sd, 0.22)} opacity="0.85" /></g>; })}
      <Gulls T={T} k={k} t={t} n={3} y={330} spread={130} s={1.15} /><Motes T={T} k={k} t={t} y={900} w={1000} h={300} n={16} o={0.5} />
    </g>
  );
};

export default Footsteps;
