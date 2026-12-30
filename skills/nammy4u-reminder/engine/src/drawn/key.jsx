// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «key» (مفتاح وقفل).
import React from "react";
import { blobs, deg, ease, f1, octa, seq, twinkle } from "../shapes.js";
import { pick } from "../colours.js";
import { Beams, grow, Halo, metal, Motes, own, pop } from "../motif-kit.jsx";

const Key = ({ t, T, k }) => {
  const M = metal(T), inn2 = ease((t - 0.35) / 0.75), turn = ease((t - 1.2) / 0.6), open = pop(t, 1.85, 0.6), up = Math.max(0, open), fr = grow(t, 1.9, 0.8), steel = own(T, "#aeb7bb", 0.35), sd = own(T, "#77828a", 0.25), sl = own(T, "#e4eaec", 0.5), body = own(T, "#c98a2e", 0.55), ky = (1 - inn2) * 230, c = Math.cos(turn * Math.PI), sx = Math.abs(c) < 0.1 ? 0.1 * (c < 0 ? -1 : 1) : c, sh = t > 1.85 ? 0 : t > 1.1 ? Math.sin(t * 46) * 1.6 * (1 - turn) : 0;
  return (
    <g>
      <Halo T={T} k={k} y={480} r={420 + 180 * fr} o={0.6 + 0.4 * fr} /><Beams T={T} x={540} y={480} r1={250 + 40 * fr} r2={250 + 210 * fr} n={16} step={22.5} o={0.75 * fr} t={t} />
      <g transform={`translate(${f1(sh)} 0)`}>
        <g transform={`translate(0 ${f1(-74 * up)}) rotate(${f1(7 * up)} 632 470)`}><path d="M448 404 L448 300 C448 180 632 180 632 300 L632 520" fill="none" stroke={sd} strokeWidth="44" /><path d="M448 404 L448 300 C448 180 632 180 632 300 L632 520" fill="none" stroke={steel} strokeWidth="34" /><path d="M458 396 L458 302 C458 204 600 190 618 280" fill="none" stroke={sl} strokeWidth="8" strokeLinecap="round" /></g>
        <g transform={`translate(540 ${f1(ky)}) scale(${f1(sx * 100) / 100} 1)`}><path d="M-13 520 L13 520 L13 756 L-13 756 Z" fill={M.a} /><path d="M-13 520 L-4 520 L-4 756 L-13 756 Z" fill={M.d} opacity="0.6" /><path d="M13 530 L52 530 L52 552 L36 552 L36 566 L52 566 L52 590 L13 590 Z" fill={M.a} /><path d="M-22 700 L22 700 L22 712 L-22 712 Z M-26 740 L26 740 L26 756 L-26 756 Z" fill={M.l} />
          <path d={`${octa(0, 806, 66)} M34 806 A34 34 0 1 0 -34 806 A34 34 0 1 0 34 806 Z`} fillRule="evenodd" fill={M.a} /><circle cx={0} cy={806} r={36} fill="none" stroke={M.l} strokeWidth="5" /><path d={octa(0, 806, 22)} fill={M.a} /><path d={blobs(seq(8, (i) => [Math.sin(i * 0.785) * 50, 806 - Math.cos(i * 0.785) * 50, 4.5]))} fill={M.l} /></g>
        <path d="M388 398 Q388 374 412 374 L668 374 Q692 374 692 398 L692 560 Q692 640 612 640 L468 640 Q388 640 388 560 Z" fill={body} /><path d="M388 398 Q388 374 412 374 L456 374 L456 640 Q388 636 388 560 Z" fill={M.d} opacity="0.5" /><path d="M640 380 Q680 384 680 402 L680 560 Q680 610 646 626 Q662 590 662 540 L662 404 Q660 388 640 380 Z" fill={M.l} opacity="0.7" />
        <path d="M388 412 L692 412 L692 426 L388 426 Z" fill={M.l} /><path d={octa(540, 524, 78)} fill={M.d} /><path d={octa(540, 524, 66)} fill={body} /><path d={octa(540, 524, 54)} fill={own(T, "#3f8a82", 0.4)} /><path d={octa(540, 524, 30)} fill={M.l} /><path d={octa(540, 524, 13)} fill={M.d} /><path d={blobs([[416, 400, 7], [664, 400, 7], [424, 590, 7], [656, 590, 7]])} fill={M.l} /><path d="M516 632 L564 632 L564 646 L516 646 Z" fill={M.d} />
      </g>
      <path d={seq(9, (i) => { const a = deg(-80 + i * 20 + 270 - 80), q = grow(t, 1.95 + (i % 3) * 0.1, 0.9), x = 540 + Math.cos(a + 1.2) * (170 + 190 * q), y = 430 + Math.sin(a + 1.2) * (130 + 170 * q); return twinkle(x, y, 17 * q * (0.5 + 0.5 * Math.abs(Math.sin(t * 2 + i)))); }).join(" ")} fill={pick(T, "#fff8dc", T.text)} />
      <Motes T={T} k={k} t={t} y={800} w={640} h={620} n={20} o={0.8 * fr} />
    </g>
  );
};

export default Key;
