// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «letter» (رسالة).
import React from "react";
import { blobs, ease, f1, octa, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Beams, Foot, grow, Halo, Line, lit, Motes, own, pop } from "../motif-kit.jsx";

const Letter = ({ t, T, k }) => {
  const L = isLight(T), p = pop(t, 0, 0.9), op = ease((t - 0.8) / 0.7), up = ease((t - 1.35) / 1.1), body = own(T, "#ecd3a2", 0.35), fold = own(T, "#dcbd84", 0.3), inn2 = own(T, "#c9a468", 0.25), paper = own(T, "#fffaf0", 0.55), ink = mix(paper, "#5d4630", 0.5), seal = own(T, "#b5402f", 0.5), bob = Math.sin(t * 1.2) * 6;
  const fy = 590 - 196 * (2 * op - 1);
  return (
    <g>
      <Halo T={T} k={k} y={500} r={520} o={0.6 + 0.4 * up} /><Beams T={T} x={540} y={600} r1={210} r2={470} n={9} a0={-72} step={18} o={0.5 * up} t={t} />
      <Foot y={920} rx={270} ry={20} o={0.12} />
      <g transform={`translate(540 ${f1(720 + bob)}) scale(${f1(p * 1000) / 1000}) translate(-540 -720)`}>
        <path d="M262 590 L818 590 L818 876 Q818 890 804 890 L276 890 Q262 890 262 876 Z" fill={inn2} />
        {op > 0.5 && <path d={`M262 592 L540 ${f1(fy)} L818 592 Z`} fill={fold} />}
        <g transform={`translate(0 ${f1((1 - up) * 262)})`}><path d="M306 330 L774 330 L774 860 L306 860 Z" fill={paper} /><path d="M306 330 L330 330 L330 860 L306 860 Z" fill="#7a5a36" opacity="0.08" /><path d={octa(540, 372, 17)} fill={own(T, "#d9a43e", 0.5)} /><Line d="M500 372 L420 372 M580 372 L660 372" c={own(T, "#d9a43e", 0.5)} w={3} />{seq(6, (i) => { const q = grow(t, 1.9 + i * 0.16, 0.6), x1 = i === 5 ? 520 : 356; return <Line key={i} d={`M730 ${420 + i * 32} L${x1 + 190} ${420 + i * 32} M${x1 + 170} ${420 + i * 32} L${x1} ${420 + i * 32}`} c={ink} w={6} o={q * 0.85} />; })}</g>
        <path d="M262 592 L482 748 Q540 780 598 748 L818 592 L818 876 Q818 890 804 890 L276 890 Q262 890 262 876 Z" fill={body} /><path d="M268 886 L500 726 Q540 700 580 726 L812 886 Q808 890 804 890 L276 890 Q271 890 268 886 Z" fill={fold} /><Line d="M264 594 L482 748 M816 594 L598 748 M270 884 L500 726 Q540 700 580 726 L810 884" c={own(T, "#b98f52", 0.3)} w={3} o={0.7} />
        {op <= 0.5 && <path d={`M262 590 L540 ${f1(fy)} L818 590 Z`} fill={fold} stroke={own(T, "#b98f52", 0.3)} strokeWidth="3" />}
        {op < 0.12 && <g transform="translate(540 776)"><path d={blobs(seq(10, (i) => [Math.cos(i * 0.628) * 34, Math.sin(i * 0.628) * 34, 13]))} fill={seal} /><circle r={37} fill={seal} /><path d={octa(0, 0, 21)} fill={lit(seal, 0.3)} /></g>}
      </g>
      <Motes T={T} k={k} t={t} y={700} w={620} h={480} n={18} o={0.75 * up} />
    </g>
  );
};

export default Letter;
