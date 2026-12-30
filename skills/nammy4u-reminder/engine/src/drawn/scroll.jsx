// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «scroll» (مخطوطة).
import React from "react";
import { random } from "../random.js";
import { blobs, ease, f1, octa, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { at, grow, Halo, Line, metal, Motes, own, pop } from "../motif-kit.jsx";

const WORDS = seq(9, (r) => { let x = 756, d = ""; for (let i = 0; x > 350 && i < 9; i++) { const l = 26 + random("sc" + r + i) * 62, e = Math.max(330 + (r === 8 ? 150 : 0), x - l); if (x - e > 8) d += `M${f1(x)} ${326 + r * 47} L${f1(e)} ${326 + r * 47} `; x = e - 17; } return d; });
const Scroll = ({ t, T, k }) => {
  const L = isLight(T), p = ease((t - 0.2) / 1.7), h = 40 + 520 * p, y0 = 240, paper = own(T, "#f8e8c4", 0.55), dk = own(T, "#dcbc84", 0.45), M = metal(T), wood = own(T, "wood", 0.3), woodD = own(T, "woodD", 0.25);
  const rod = (y, q) => <g transform={`translate(0 ${f1(y)})`}><path d="M232 -21 L848 -21 Q858 0 848 21 L232 21 Q222 0 232 -21 Z" fill={wood} /><path d="M232 -21 L848 -21 Q852 -14 853 -8 L227 -8 Q228 -14 232 -21 Z" fill="#ffffff" opacity="0.2" /><path d="M227 8 L853 8 Q852 14 848 21 L232 21 Q228 14 227 8 Z" fill={woodD} opacity="0.7" />{[-1, 1].map((s) => <g key={s} transform={`translate(${540 + s * 322} 0) scale(${s} 1)`}><path d="M-22 -25 L-6 -25 L-6 25 L-22 25 Z" fill={M.a} /><path d="M-6 -15 L18 -15 L18 15 L-6 15 Z" fill={woodD} /><circle cx={30} cy={0} r={19} fill={M.a} /><circle cx={35} cy={-6} r={6} fill={M.l} /></g>)}{q}</g>;
  return (
    <g>
      <Halo T={T} k={k} y={500} r={540} />
      <path d={`M272 ${y0 + 14} L808 ${y0 + 14} L812 ${f1(y0 + h + 20)} L276 ${f1(y0 + h + 20)} Z`} fill="#000000" opacity="0.12" />
      <path d={`M268 ${y0} L812 ${y0} Q806 ${f1(y0 + h * 0.3)} 813 ${f1(y0 + h * 0.55)} Q818 ${f1(y0 + h * 0.8)} 810 ${f1(y0 + h)} L270 ${f1(y0 + h)} Q264 ${f1(y0 + h * 0.75)} 269 ${f1(y0 + h * 0.5)} Q275 ${f1(y0 + h * 0.25)} 268 ${y0} Z`} fill={paper} />
      <path d={`M268 ${y0} L812 ${y0} L811 ${y0 + 44} L269 ${y0 + 44} Z M269 ${f1(y0 + h - 46)} L811 ${f1(y0 + h - 46)} L810 ${f1(y0 + h)} L270 ${f1(y0 + h)} Z`} fill={dk} opacity="0.6" /><path d={`M268 ${y0} L292 ${y0} L290 ${f1(y0 + h)} L270 ${f1(y0 + h)} Q264 ${f1(y0 + h * 0.75)} 269 ${f1(y0 + h * 0.5)} Q275 ${f1(y0 + h * 0.25)} 268 ${y0} Z`} fill={dk} opacity="0.55" />
      {WORDS.map((d, i) => { const q = grow(t, 0.75 + i * 0.13, 0.6); return 326 + i * 47 < y0 + h - 44 && <Line key={i} d={d} c={mix(paper, "#5a4028", 0.62)} w={7} o={q} />; })}
      {p > 0.9 && <g transform={at(540, y0 + h - 2, pop(t, 1.75, 0.7))}><path d="M-22 10 L-40 122 L-16 104 L0 126 L2 20 Z" fill={own(T, "#8d2f26", 0.45)} /><path d="M22 10 L40 122 L16 104 L0 126 L-2 20 Z" fill={own(T, "#b5402f", 0.45)} /></g>}
      {rod(y0, null)}{rod(y0 + h, null)}
      {p > 0.9 && <g transform={at(540, y0 + h - 2, pop(t, 1.75, 0.7))}><path d={blobs(seq(12, (i) => [Math.cos(i * 0.5236) * 38, Math.sin(i * 0.5236) * 38, 14]))} fill={own(T, "#b5402f", 0.5)} /><circle r={42} fill={own(T, "#b5402f", 0.5)} /><circle r={31} fill={own(T, "#93301f", 0.45)} /><path d={octa(0, 0, 22)} fill={own(T, "#dc7a5c", 0.5)} /></g>}
      <Motes T={T} k={k} t={t} y={820} w={760} h={600} n={20} o={0.6} />
    </g>
  );
};

export default Scroll;
