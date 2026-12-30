// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «arch» (محراب).
import React from "react";
import { archPath, blobs, box, f1, octa, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { grow, Halo, Line, metal, own } from "../motif-kit.jsx";
import { arches } from "../mosque-kit.jsx";

// a mosque lamp of glass hanging by chains from (0, 0)
const GlassLamp = ({ T, k, t, s = 1 }) => {
  const M = metal(T), L = isLight(T), fl = 0.85 + 0.15 * Math.sin(t * 5.3) * Math.sin(t * 3.1);
  return (
    <g transform={`scale(${s})`}>
      <Glow id={k + "gl"} color={L ? "#ffd982" : T.gold} cx={0} cy={170} r={230} o={0.75 * fl} />
      <Line d="M0 0 L-42 74 M0 0 L42 74 M0 0 L0 74" c={M.d} w={3.4} />
      <path d="M-50 70 Q-32 104 -31 124 C-80 146 -84 214 -32 240 L-22 254 L22 254 L32 240 C84 214 80 146 31 124 Q32 104 50 70 Z" fill={L ? "#fff0c4" : mix(T.gold, "#fff3d0", 0.55)} /><path d="M-50 70 Q-32 104 -31 124 C-80 146 -84 214 -32 240 L-22 254 L-8 254 C-46 214 -46 156 -12 124 Q-14 100 -20 70 Z" fill="#a8702a" opacity="0.18" />
      <path d="M-33 116 L33 116 L31 128 L-31 128 Z M-66 172 Q0 190 66 172 L66 192 Q0 210 -66 192 Z" fill={own(T, "#2f7f7a", 0.5)} /><path d={blobs([[-40, 188, 5], [-14, 193, 5], [14, 193, 5], [40, 188, 5]])} fill={M.l} />
      <path d={`M0 ${f1(150 - 16 * fl)} C12 158 14 168 0 176 C-14 168 -12 158 0 ${f1(150 - 16 * fl)} Z`} fill="#ff9d3c" /><path d="M-54 64 L54 64 L50 74 L-50 74 Z M-26 254 L26 254 L34 270 L-34 270 Z" fill={M.a} /><Line d="M-52 66 L52 66" c={M.l} w={3} /><path d="M-7 270 L7 270 L0 292 Z" fill={M.a} />
    </g>
  );
};
const STARS_TOP = seq(14, (i) => octa(196 + i * 52.9, 136, 17)).join(" ") + " " + seq(17, (i) => octa(196, 189 + i * 53, 17) + " " + octa(884, 189 + i * 53, 17)).join(" ");
const LATTICE = seq(9, (i) => seq(7, (j) => octa(324 + i * 54 + (j % 2) * 27, 548 + j * 46, 25)).join(" ")).join(" ");
const Arch = ({ t, T, k }) => {
  const L = isLight(T), p = grow(t, 0, 1.1), teal = own(T, "#3b8a84", 0.3), deep = own(T, "#1f5a5c", 0.2), cream = own(T, "#fbf1da", 0.22), wall = own(T, "#efe0bf", 0.1), wine = own(T, "#b4573a", 0.35), gold = L ? "#dcaa48" : T.gold, sw = Math.sin(t * 0.9) * 3.4;
  return (
    <g transform={`translate(540 600) scale(${f1((0.94 + 0.06 * p) * 1000) / 1000}) translate(-540 -600)`} opacity={p}>
      <Halo T={T} k={k} y={520} r={560} o={0.8} />
      <path d={box(170, 110, 740, 1080)} fill={wall} /><path d="M170 110 L910 110 L910 1190 L858 1190 L858 162 L222 162 L222 1190 L170 1190 Z" fill={teal} /><path d={STARS_TOP} fill={gold} /><Line d="M172 1190 L172 112 L908 112 L908 1190 M222 1190 L222 162 L858 162 L858 1190" c={gold} w={4} />
      <path d="M222 162 L858 162 L858 520 L222 520 Z" fill={deep} /><Line d={[-1, 1].map((q) => { const X = (v) => f1(540 + q * v); return `M${X(296)} 500 Q${X(300)} 380 ${X(262)} 330 M${X(284)} 420 q${q * -34} -6 ${q * -38} -36 M${X(120)} 190 Q${X(180)} 184 ${X(200)} 214 M${X(150)} 186 q${q * 6} 26 ${q * 34} 26`; }).join(" ")} c={gold} w={4} o={0.7} />
      {[318, 762].map((x) => <g key={x}><circle cx={x} cy={262} r={62} fill={teal} stroke={gold} strokeWidth="5" /><path d={octa(x, 262, 48)} fill="none" stroke={gold} strokeWidth="4" /><path d={octa(x, 262, 27)} fill={cream} /><circle cx={x} cy={262} r={9} fill={wine} /></g>)}
      <defs><clipPath id={k + "nc"}><path d={archPath(322, 758, 1190, 520, 262) + " Z"} /></clipPath><linearGradient id={k + "ng"} gradientUnits="userSpaceOnUse" x1="0" y1="262" x2="0" y2="1000"><stop offset="0" stopColor={own(T, "#17484b", 0.15)} /><stop offset="0.5" stopColor={own(T, "#2f7f7a", 0.2)} /><stop offset="1" stopColor={own(T, "#5aa39a", 0.2)} /></linearGradient></defs>
      <path d={archPath(322, 758, 1190, 520, 262) + " Z"} fill={`url(#${k}ng)`} />
      <g clipPath={`url(#${k}nc)`}>
        {seq(5, (i) => { const y = 344 + i * 44, n = 5 + i * 2; return <g key={i}><path d={arches(n, 540 - ((n - 1) * 46) / 2, 46, 45, y + 44, y + 16, y - 6)} fill={i % 2 ? teal : own(T, "#79b3a6", 0.25)} /><path d={arches(n, 540 - ((n - 1) * 46) / 2, 46, 26, y + 44, y + 24, y + 8)} fill={deep} opacity="0.7" /></g>; })}
        <path d={box(300, 560, 480, 12)} fill={gold} /><path d={LATTICE} fill="none" stroke={cream} strokeWidth="2.4" opacity="0.42" /><path d={box(300, 858, 480, 340)} fill={cream} /><path d={box(300, 850, 480, 12)} fill={gold} /><path d={arches(3, 400, 140, 104, 1190, 960, 896)} fill={own(T, "#dcc79d", 0.15)} />
      </g>
      <Line d={archPath(300, 780, 1190, 520, 236)} c={cream} w={46} /><path d={archPath(300, 780, 1190, 520, 236)} fill="none" stroke={wine} strokeWidth="46" strokeDasharray="38 38" /><Line d={archPath(275, 805, 1190, 520, 208) + " " + archPath(324, 756, 1190, 520, 264)} c={gold} w={5} />
      {[250, 830].map((x) => <g key={x}><path d={box(x - 20, 560, 40, 640)} fill={cream} /><path d={box(x - 20, 560, 13, 640)} fill="#2e1f14" opacity="0.14" /><path d={`M${x - 20} 566 L${x - 32} 520 L${x + 32} 520 L${x + 20} 566 Z`} fill={gold} /><Line d={`M${x - 26} 544 L${x + 26} 544 M${x - 20} 584 L${x + 20} 584`} c={own(T, "#9a6526", 0.3)} w={4} /></g>)}
      <g transform={`translate(540 262) rotate(${f1(sw)})`}><Line d="M0 0 L0 190" c={metal(T).d} w={4} /><g transform="translate(0 186)"><GlassLamp T={T} k={k} t={t} s={0.92} /></g></g>
    </g>
  );
};

export default Arch;
