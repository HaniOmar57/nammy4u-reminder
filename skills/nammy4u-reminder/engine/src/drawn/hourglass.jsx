// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «hourglass» (ساعة رملية).
import React from "react";
import { R } from "../random.js";
import { blobs, box, f1, octa, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { dim, Foot, Halo, Line, lit, metal, Motes, own, Table } from "../motif-kit.jsx";

const GLASS_T = "M-124 -296 C-126 -150 -22 -118 -11 0 L11 0 C22 -118 126 -150 124 -296 Z", GLASS_B = "M-11 0 C-22 118 -126 150 -124 296 L124 296 C126 150 22 118 11 0 Z";
const Hourglass = ({ t, T, k }) => {
  const L = isLight(T), M = metal(T), wood = own(T, "#9a6034", 0.35), wd = dim(wood, 0.34), wl = lit(wood, 0.3), sand = own(T, "#e2a94a", 0.6), sd = own(T, "#b87d2c", 0.5), sl = own(T, "#f8dc94", 0.6), u = Math.min(0.94, 0.1 + t * 0.055), lv = -250 + 214 * Math.pow(u, 0.62), h = 34 + 176 * Math.pow(u, 0.7), glass = L ? "#ffffff" : T.text, line = L ? "#b9a582" : mix(T.text, T.sky[2], 0.3), cy = 512;
  const mound = "M-140 296 " + seq(21, (i) => { const x = -130 + i * 13; return `L${x} ${f1(292 - h * Math.exp(-((x / (46 + h * 0.42)) ** 2)))}`; }).join(" ") + " L140 296 Z";
  const post = (x, c, d) => <g key={x}><path d={`M${x - 9} -300 L${x + 9} -300 L${x + 9} 300 L${x - 9} 300 Z`} fill={c} /><path d={`M${x - 9} -300 L${x - 3} -300 L${x - 3} 300 L${x - 9} 300 Z`} fill={d} opacity="0.6" /><path d={blobs([[x, -210, 15, 20], [x, 0, 17, 26], [x, 210, 15, 20]])} fill={c} /><path d={[-236, -184, -30, 30, 184, 236].map((y) => box(x - 14, y - 3, 28, 6)).join(" ")} fill={M.a} /></g>;
  return (
    <g>
      <Halo T={T} k={k} y={480} r={540} /><Table T={T} y={806} /><Foot x={552} y={862} rx={214} ry={20} o={0.24} />
      <defs><clipPath id={k + "gt"}><path d={GLASS_T} /></clipPath><clipPath id={k + "gb"}><path d={GLASS_B} /></clipPath></defs>
      <g transform={`translate(540 ${cy})`}>
        {post(-108, wd, dim(wd, 0.3))}{post(108, wd, dim(wd, 0.3))}
        <path d={GLASS_T + " " + GLASS_B} fill={glass} opacity={L ? 0.62 : 0.12} />
        <g clipPath={`url(#${k}gt)`}><path d={`M-140 ${f1(lv)} Q0 ${f1(lv + 34 + 20 * u)} 140 ${f1(lv)} L140 10 L-140 10 Z`} fill={sand} /><path d={`M-140 ${f1(lv)} Q0 ${f1(lv + 34 + 20 * u)} 140 ${f1(lv)} L140 ${f1(lv + 12)} Q0 ${f1(lv + 48 + 20 * u)} -140 ${f1(lv + 12)} Z`} fill={sl} /><path d={`M-140 ${f1(lv)} L-46 ${f1(lv + 20)} L-10 10 L-140 10 Z`} fill={sd} opacity="0.4" /></g>
        <g clipPath={`url(#${k}gb)`}><Line d={`M0 -4 L0 ${f1(292 - h)}`} c={sand} w={8} /><path d={`M0 -4 L0 ${f1(292 - h)}`} fill="none" stroke={sl} strokeWidth="3" strokeDasharray="10 14" strokeDashoffset={f1(-t * 260)} /><path d={mound} fill={sand} /><path d={`M-140 296 L-120 292 Q-40 ${f1(292 - h * 0.7)} -4 ${f1(292 - h)} Q-30 ${f1(292 - h * 0.4)} -20 296 Z`} fill={sd} opacity="0.4" /><path d={blobs(seq(12, (i) => { const q = (t * 1.4 + i / 12) % 1, a = (i % 2 ? 1 : -1) * (0.3 + R(k, "g" + i) * 0.7); return [a * q * (40 + h * 0.4), 288 - h + q * q * h * 0.75 - Math.sin(q * 3.1) * 8, 3]; }))} fill={sl} /></g>
        <path d={GLASS_T + " " + GLASS_B} fill="none" stroke={line} strokeWidth="5" strokeLinejoin="round" /><path d="M96 -270 C94 -190 62 -150 34 -112 L46 -112 C78 -152 108 -190 110 -270 Z M52 128 C88 156 100 200 102 262 L112 262 C110 196 96 152 62 126 Z" fill="#ffffff" opacity={L ? 0.85 : 0.3} /><path d="M-106 -262 C-104 -204 -86 -174 -66 -148" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" opacity={L ? 0.7 : 0.25} />
        {post(-166, wood, wd)}{post(166, wood, wd)}
        {[[-336, -1], [296, 1]].map(([y, q]) => <g key={y}><path d={`M-198 ${y} L198 ${y} L198 ${y + 40} L-198 ${y + 40} Z`} fill={wood} /><path d={`M-198 ${y} L-120 ${y} L-120 ${y + 40} L-198 ${y + 40} Z`} fill={wd} opacity="0.55" /><path d={`M-198 ${y} L198 ${y} L198 ${y + 8} L-198 ${y + 8} Z`} fill={wl} /><path d={seq(9, (i) => octa(-160 + i * 40, y + 23, 10)).join(" ")} fill={M.a} /><path d={q < 0 ? `M-176 ${y} Q-168 ${y - 22} -140 ${y - 22} L140 ${y - 22} Q168 ${y - 22} 176 ${y} Z` : `M-214 ${y + 40} L214 ${y + 40} L206 ${y + 60} L-206 ${y + 60} Z`} fill={wd} /></g>)}
      </g>
      <Motes T={T} k={k} t={t} y={800} w={640} h={620} n={18} o={0.7} />
    </g>
  );
};

export default Hourglass;
