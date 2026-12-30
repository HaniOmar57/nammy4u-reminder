// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «qibla» (بوصلة القبلة).
import React from "react";
import { box, deg, f1, octa, seq } from "../shapes.js";
import { isLight } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { dim, Foot, grow, Halo, Line, metal, own } from "../motif-kit.jsx";

const KAABA_S = "M0 -30 L27 -20 L27 14 L0 26 L-27 14 L-27 -20 Z";
const Qibla = ({ t, T, k }) => {
  const L = isLight(T), M = metal(T), dial = own(T, "#fffaf0", 0.5), teal = own(T, "#3f8a82", 0.45), td = dim(teal, 0.35), red = own(T, "#c2503f", 0.55), cx = 540, cy = 540, a = t < 0.3 ? 118 : 118 * Math.exp(-(t - 0.3) * 0.95) * Math.cos((t - 0.3) * 4.2) + Math.sin(t * 1.7) * 0.8, lock = grow(t, 3.1, 0.8) * 0.75 + 0.25, g = 0.6 + 0.4 * Math.sin(t * 2.4);
  return (
    <g>
      <Halo T={T} k={k} y={520} r={560} /><Foot x={548} y={908} rx={250} ry={16} o={0.14} />
      <circle cx={cx} cy={148} r={36} fill="none" stroke={M.d} strokeWidth="15" /><circle cx={cx} cy={148} r={36} fill="none" stroke={M.a} strokeWidth="9" /><path d={box(cx - 26, 176, 52, 34)} fill={M.d} />
      <circle cx={cx} cy={cy} r={352} fill={M.a} /><path d={`M${cx} ${cy - 352} A352 352 0 0 0 ${cx} ${cy + 352} A392 392 0 0 1 ${cx} ${cy - 352} Z`} fill={M.d} opacity="0.6" /><path d="M726 262 A340 340 0 0 1 874 640 A400 400 0 0 0 726 262 Z" fill={M.l} opacity="0.85" /><circle cx={cx} cy={cy} r={314} fill={M.d} /><circle cx={cx} cy={cy} r={306} fill={teal} />
      <path d={seq(24, (i) => octa(cx + Math.sin(deg(i * 15)) * 286, cy - Math.cos(deg(i * 15)) * 286, i % 6 ? 9 : 13)).join(" ")} fill={M.l} /><circle cx={cx} cy={cy} r={264} fill={M.a} /><circle cx={cx} cy={cy} r={257} fill={dial} />
      <Line d={seq(72, (i) => { const q = deg(i * 5), r0 = i % 6 ? 238 : 226; return `M${f1(cx + Math.sin(q) * r0)} ${f1(cy - Math.cos(q) * r0)} L${f1(cx + Math.sin(q) * 249)} ${f1(cy - Math.cos(q) * 249)}`; }).join(" ")} c={own(T, "#7a5a36", 0.3)} w={3} o={0.7} />
      <path d={octa(cx, cy, 196)} fill={teal} opacity="0.2" /><path d={octa(cx, cy, 158)} fill={dial} /><path d={octa(cx, cy, 158)} fill="none" stroke={M.a} strokeWidth="4" /><path d={octa(cx, cy, 108)} fill={M.a} opacity="0.3" /><path d={octa(cx, cy, 74)} fill={dial} />
      <Glow id={k + "kg"} color="#ffdf8e" cx={cx} cy={330} r={150} o={lock * (0.6 + 0.4 * g)} /><g transform={`translate(${cx} 336) scale(1.35)`}><path d={KAABA_S} fill="#1a1815" /><path d="M0 -30 L27 -20 L0 -8 L-27 -20 Z" fill="#3a362e" /><path d="M-27 -11 L0 1 L27 -11 L27 -5 L0 7 L-27 -5 Z" fill={own(T, "#e4b04a", 0.75)} /><path d="M7 12 L15 8.6 L15 19.4 L7 23 Z" fill={own(T, "#e4b04a", 0.75)} /></g>
      <g transform={`rotate(${f1(a)} ${cx} ${cy})`}><path d={`M${cx} ${cy - 158} L${cx + 26} ${cy} L${cx} ${cy + 16} L${cx - 26} ${cy} Z`} fill="#000000" opacity="0.16" transform="translate(8 10)" /><path d={`M${cx} ${cy - 158} L${cx + 26} ${cy} L${cx - 26} ${cy} Z`} fill={red} /><path d={`M${cx} ${cy - 158} L${cx} ${cy} L${cx - 26} ${cy} Z`} fill={dim(red, 0.25)} /><path d={`M${cx} ${cy + 158} L${cx + 26} ${cy} L${cx - 26} ${cy} Z`} fill={own(T, "#cfd8dc", 0.45)} /><path d={`M${cx} ${cy + 158} L${cx} ${cy} L${cx - 26} ${cy} Z`} fill={own(T, "#8f9ba1", 0.35)} /></g>
      <circle cx={cx} cy={cy} r={25} fill={M.d} /><circle cx={cx} cy={cy} r={18} fill={M.a} /><circle cx={cx + 5} cy={cy - 5} r={6} fill={M.l} />
      <path d={`M${cx - 178} ${cy - 178} A252 252 0 0 1 ${cx + 60} ${cy - 244} A300 300 0 0 0 ${cx - 178} ${cy - 178} Z`} fill="#ffffff" opacity={L ? 0.75 : 0.25} />
    </g>
  );
};

export default Qibla;
