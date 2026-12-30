// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «aqsa» (قبة الصخرة).
import React from "react";
import { box, f1, octa, seq, twinkle } from "../shapes.js";
import { isLight, pick } from "../colours.js";
import { Cypress, Glow, Hills, Puff, Tree } from "../nature-kit.jsx";
import { grow, Gulls, hero, Line, own } from "../motif-kit.jsx";
import { arches, Kubba, roundSlice, Sky, stone } from "../mosque-kit.jsx";

const Aqsa = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), S = stone(T, "white", 0.55), p = grow(t, 0, 1.4), blue = own(T, "#3f7fa8", 0.25), blueD = own(T, "#285a80", 0.2), teal = own(T, "#5fa79f", 0.25), gold = own(T, "#e4ae3e", 0.6), goldD = own(T, "#b07a22", 0.45), gl = L ? own(T, "#24425c") : T.gold;
  // a wall of the octagon between x0 and x1, whose outer side is dy lower at the top and higher at the foot
  const face = (x0, x1, d0, d1, n, key, door) => {
    const top = (x) => 612 + d0 + ((x - x0) / (x1 - x0)) * (d1 - d0), foot = (x) => 916 - (d0 + ((x - x0) / (x1 - x0)) * (d1 - d0)) * 0.55, yy = (x, u) => top(x) + (foot(x) - top(x)) * u, q = (u0, u1, a = x0, b = x1) => `M${a} ${f1(yy(a, u0))} L${b} ${f1(yy(b, u0))} L${b} ${f1(yy(b, u1))} L${a} ${f1(yy(a, u1))} Z`, g = (x1 - x0) / n;
    const arc = (i, m, u0, u1) => { const a = x0 + i * g + g * m, b = x0 + (i + 1) * g - g * m, c = (a + b) / 2, w = b - a; return `M${f1(a)} ${f1(yy(a, u1))} L${f1(a)} ${f1(yy(a, u0) + w * 0.62)} Q${f1(a)} ${f1(yy(a, u0) + w * 0.16)} ${f1(c)} ${f1(yy(c, u0))} Q${f1(b)} ${f1(yy(b, u0) + w * 0.16)} ${f1(b)} ${f1(yy(b, u0) + w * 0.62)} L${f1(b)} ${f1(yy(b, u1))} Z`; };
    return (
      <g key={key}>
        <path d={q(0, 1)} fill={S.a} /><path d={q(0.1, 0.6)} fill={blue} /><path d={q(0, 0.12)} fill={blueD} /><path d={q(0.12, 0.15) + " " + q(0.58, 0.62)} fill={gold} /><path d={seq(n * 2, (i) => octa(x0 + (i + 0.5) * (g / 2), yy(x0 + (i + 0.5) * (g / 2), 0.06), Math.min(9, g * 0.19))).join(" ")} fill={S.lt} />
        <path d={seq(n, (i) => arc(i, 0.1, 0.2, door === i ? 1 : 0.94)).join(" ")} fill={S.lt} /><path d={seq(n, (i) => arc(i, 0.17, 0.225, 0.6)).join(" ")} fill={teal} /><path d={seq(n, (i) => arc(i, 0.24, 0.27, 0.6)).join(" ")} fill={gl} opacity={L ? 0.9 : 0.75} /><path d={seq(n, (i) => q(0.68, 0.92, x0 + i * g + g * 0.2, x0 + (i + 1) * g - g * 0.2)).join(" ")} fill={S.dk} opacity="0.5" />
        {door != null && <g><path d={arc(door, 0.02, 0.32, 1)} fill={S.lt} /><path d={arc(door, 0.14, 0.4, 1)} fill={own(T, "#6b4a2c", 0.2)} /></g>}
      </g>
    );
  };
  return (
    <g>
      <Sky T={T} k={k} t={t} sun={null} /><Glow id={k + "g"} color={pick(T, "#ffdf95", T.gold)} cx={540} cy={420} r={500} o={pick(T, 0.95, 0.5)} />
      <Puff T={T} x={180 + t * 8} y={330} s={1.3} /><Puff T={T} x={920 - t * 6} y={290} s={1.05} /><Gulls T={T} k={k} t={t} n={7} y={200} spread={260} s={1.35} />
      <Hills T={T} y={850} amp={20} d={0.2} k={k + "a"} seed={0.7} c="hillD" />{[[64, 0.62], [134, 0.5], [946, 0.5], [1016, 0.62]].map(([x, s], i) => <Cypress key={i} x={x} y={922} s={s} T={H} d={0.5} t={t} i={i} />)}
      <g transform={`translate(0 ${f1((1 - p) * 120)})`} opacity={p}>
        {face(178, 330, 20, 0, 4, "l")}<path d="M178 632 L330 612 L330 916 L178 905 Z" fill={L ? "#2e1f14" : "#000000"} opacity="0.16" />{face(750, 902, 0, 20, 4, "r")}{face(330, 750, 0, 0, 7, "m", 3)}
        <path d="M172 626 L330 604 L750 604 L908 626 L908 638 L750 616 L330 616 L172 638 Z" fill={S.lt} />
        <path d={box(396, 506, 288, 100)} fill={blue} /><path d={box(396, 506, 60, 100)} fill={blueD} opacity="0.7" /><path d={arches(8, 418, 34.8, 25, 596, 552, 532)} fill={teal} /><path d={arches(8, 418, 34.8, 16, 596, 554, 539)} fill={gl} opacity={L ? 0.9 : 0.75} /><path d={box(390, 500, 300, 16) + box(390, 598, 300, 8)} fill={gold} />
        <Kubba x={540} y={502} s={1.5} sy={1.6} c={gold} T={T} ribs={11} g={goldD} round /><path d={roundSlice(0.42, 0.62)} transform="translate(540 502) scale(1.5 1.6)" fill="#fff6d0" opacity={0.35 + 0.2 * Math.sin(t * 1.2)} /><path d={twinkle(606, 330, 15 + 9 * Math.sin(t * 2.1))} fill="#fffbe4" />
      </g>
      <path d="M120 916 L960 916 L1000 942 L80 942 Z" fill={S.lt} /><path d="M80 942 L1000 942 L1000 962 L80 962 Z" fill={S.dk} /><path d="M40 962 L1040 962 L1170 1130 L-90 1130 Z" fill={S.a} /><Line d="M20 994 L1060 994 M-20 1034 L1100 1034 M540 962 L540 1130 M360 962 L290 1130 M720 962 L790 1130 M190 962 L70 1130 M890 962 L1010 1130" c={S.dk} w={3} o={0.7} />
      <Tree x={150} y={960} s={0.5} T={H} d={0.62} t={t} c={["olives", "olives", "leafL"]} /><Tree x={934} y={960} s={0.54} T={H} d={0.62} t={t} i={2} c={["olives", "olives", "leafL"]} />
    </g>
  );
};

export default Aqsa;
