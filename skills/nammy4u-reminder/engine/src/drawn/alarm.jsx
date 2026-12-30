// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «alarm» (منبّه الفجر).
import React from "react";
import { random } from "../random.js";
import { blobs, box, deg, f1, seq, twinkle } from "../shapes.js";
import { mix, pick } from "../colours.js";
import { Foot, grow, Halo, Line, lit, metal, own, pop, Table } from "../motif-kit.jsx";

// the dawn alarm rings with the first light behind it
const Alarm = ({ t, T, k }) => {
  const M = metal(T), c = own(T, "#3f8a82", 0.5), d = own(T, "#2a5f59", 0.4), l = own(T, "#7fbcb2", 0.5), face = own(T, "#fbf3df", 0.66), ink = own(T, "#4a3323", 0.35), p = pop(t, 0, 0.8), on = t > 0.9 && (t - 0.9) % 2.6 < 1.6, sh = on ? Math.sin(t * 52) : 0, w = on ? Math.min(1, ((t - 0.9) % 2.6) * 5) : 0, up = grow(t, 0.6, 3);
  const N = { a: "#16294a", b: "#3a5b86", c: "#f0a46a", d: "#ffe0a0" }, wy = 90, b = 852;
  const A = `M210 ${b} L210 400 C210 270 370 170 540 ${wy} C710 170 870 270 870 400 L870 ${b} Z`, fr = own(T, "#a2663a", 0.32);
  return (
    <g>
      <Halo T={T} k={k} y={500} r={560} o={0.8} />
      <defs><linearGradient id={k + "dw"} gradientUnits="userSpaceOnUse" x1="0" y1={wy} x2="0" y2={b}><stop offset="0" stopColor={N.a} /><stop offset="0.5" stopColor={mix(N.b, "#8a86a8", 0.4 * up)} /><stop offset="0.82" stopColor={mix(N.b, N.c, 0.35 + 0.65 * up)} /><stop offset="1" stopColor={mix(N.c, N.d, up)} /></linearGradient><clipPath id={k + "dc"}><path d={A} /></clipPath></defs>
      <path d={A} fill={`url(#${k}dw)`} />
      <g clipPath={`url(#${k}dc)`}><path d={seq(16, (i) => twinkle(240 + ((i * 0.618 + random(k + "x" + i) * 0.1) % 1) * 600, 170 + random(k + "y" + i) * 270, 5 + random(k + "r" + i) * 9)).join(" ")} fill="#fff6d8" opacity={f1((0.9 - 0.45 * up) * 10) / 10} /><path d={`M200 ${b} L200 770 Q300 720 400 762 T620 748 T880 766 L880 ${b} Z`} fill={mix(N.a, "#6b5a70", 0.4)} /></g>
      <Line d={`M210 ${b} L210 400 C210 270 370 170 540 ${wy} C710 170 870 270 870 400 L870 ${b}`} c={fr} w={26} /><Line d={`M226 ${b} L226 404 C226 284 380 186 540 ${wy + 20}`} c={lit(fr, 0.25)} w={5} o={0.7} />
      <Table T={T} y={852} c="#a2663a" /><Foot x={546} y={904} rx={190} ry={17} o={0.28} />
      {on && [-1, 1].map((q) => seq(3, (i) => <Line key={q + "" + i} d={`M${540 + q * (206 + i * 36)} ${400 - i * 14} Q${540 + q * (240 + i * 42)} ${450 - i * 4} ${540 + q * (222 + i * 40)} ${506 + i * 10}`} c={pick(T, "#ffe3a0", T.gold)} w={9 - i * 2} o={f1(w * (0.95 - i * 0.25) * 10) / 10} />))}
      <g transform={`translate(${f1(540 + sh * 3 * w)} 898) rotate(${f1(sh * 1.8 * w)}) scale(${f1(p * 1000) / 1000})`}>
        <Line d="M-112 -70 L-146 -8 M112 -70 L146 -8" c={M.d} w={24} /><Line d="M0 -404 L0 -446" c={M.d} w={12} /><path d={blobs([[sh * 16 * w, -452, 17]])} fill={M.a} />
        {[-1, 1].map((q) => <g key={q} transform={`translate(${q * 100} -392) rotate(${q * 32})`}><path d="M-66 12 C-66 -62 66 -62 66 12 Z" fill={M.a} /><path d="M-66 12 C-66 -40 -30 -46 -18 -42 C-40 -24 -44 -6 -42 12 Z" fill={M.d} opacity="0.6" /><Line d="M24 -34 Q46 -24 50 -2" c={M.l} w={7} /><path d={box(-72, 8, 144, 12)} fill={M.d} /></g>)}
        <circle cy={-208} r={186} fill={d} /><circle cy={-208} r={178} fill={c} /><Line d="M104 -350 A176 176 0 0 1 172 -226" c={l} w={10} /><circle cy={-208} r={146} fill={M.d} /><circle cy={-208} r={138} fill={face} />
        <path d={seq(12, (i) => { const a = deg(i * 30), r0 = i % 3 ? 118 : 108, s = i % 3 ? 3 : 5, x = Math.sin(a), y = -Math.cos(a); return `M${f1(x * r0 - y * s)} ${f1(-208 + y * r0 + x * s)} L${f1(x * 128 - y * s)} ${f1(-208 + y * 128 + x * s)} L${f1(x * 128 + y * s)} ${f1(-208 + y * 128 - x * s)} L${f1(x * r0 + y * s)} ${f1(-208 + y * r0 - x * s)} Z`; }).join(" ")} fill={ink} />
        <Line d={`M0 -208 L${f1(Math.sin(deg(143)) * 66)} ${f1(-208 - Math.cos(deg(143)) * 66)}`} c={ink} w={13} /><Line d={`M0 -208 L${f1(Math.sin(deg(276 + t * 0.4)) * 98)} ${f1(-208 - Math.cos(deg(276 + t * 0.4)) * 98)}`} c={ink} w={8} /><circle cy={-208} r={12} fill={M.a} />
      </g>
    </g>
  );
};

export default Alarm;
