// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «misbah» (مصباح زيت).
import React from "react";
import { archPath, blobs, box, ease, f1, seq, twinkle } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Foot, grow, Halo, Line, metal, own } from "../motif-kit.jsx";

const Misbah = ({ t, T, k }) => {
  const L = isLight(T), M = metal(T), p = grow(t, 0, 1), on = ease((t - 0.5) / 1.1), fl = on * (0.9 + 0.1 * Math.sin(t * 5.1) * Math.sin(t * 3.3)), st = own(T, "#ddc69a", 0.1), stD = own(T, "#b99e6e", 0.08), stL = own(T, "#f3e4c2", 0.14), leaf = own(T, "#7a9150", 0.35);
  const sway = Math.sin(t * 5.6) * 4;
  return (
    <g opacity={p}>
      <Halo T={T} k={k} y={540} r={560} o={0.6 + 0.4 * fl} />
      <path d={archPath(218, 862, 1190, 520, 132) + " Z"} fill={st} /><Line d={archPath(222, 858, 1190, 520, 138)} c={stL} w={9} />
      <path d={archPath(262, 818, 1190, 520, 184)} fill="none" stroke={stD} strokeWidth="74" strokeDasharray="4 62" opacity="0.8" />
      <defs><radialGradient id={k + "nr"} gradientUnits="userSpaceOnUse" cx="540" cy="600" r="420"><stop offset="0" stopColor={mix(own(T, "#7a4a2a", 0.1), "#f0b45c", 0.75 * fl)} /><stop offset="0.5" stopColor={mix(own(T, "#6b3f25", 0.1), "#b8722f", 0.5 * fl)} /><stop offset="1" stopColor={own(T, "#4a2c1c", 0.08)} /></radialGradient></defs>
      <path d={archPath(306, 774, 940, 530, 234) + " Z"} fill={`url(#${k}nr)`} /><Line d={archPath(306, 774, 940, 530, 234)} c={M.a} w={8} />
      <path d={seq(14, (i) => { const g = i * 25.7 + t * 4, P = (q, r) => `${f1(540 + Math.cos((q * Math.PI) / 180) * r)} ${f1(610 + Math.sin((q * Math.PI) / 180) * r)}`; return `M${P(g - 2, 122)} L${P(g - 3.4, 218)} L${P(g + 3.4, 218)} L${P(g + 2, 122)} Z`; }).join(" ")} fill="#ffe9ae" opacity={0.3 * fl} />
      <path d="M268 940 L812 940 L836 972 L244 972 Z" fill={stL} /><path d={box(244, 972, 592, 46)} fill={stD} />
      <Foot x={540} y={944} rx={120} ry={12} o={0.25} />
      <path d="M470 940 Q474 916 512 906 Q526 880 520 838 L560 838 Q554 880 568 906 Q606 916 610 940 Z" fill={M.a} /><path d="M470 940 Q474 916 512 906 Q526 880 520 838 L532 838 Q536 884 526 912 Q500 922 496 940 Z" fill={M.d} opacity="0.6" /><path d="M446 786 Q540 756 634 786 Q622 842 560 848 L520 848 Q458 842 446 786 Z" fill={M.a} /><path d="M446 786 Q458 842 520 848 L536 848 Q486 828 478 780 Z" fill={M.d} opacity="0.55" /><Line d="M452 792 Q540 820 628 792" c={M.l} w={5} /><path d={blobs([[500, 822, 6], [540, 828, 6], [580, 822, 6]])} fill={M.l} />
      <Glow id={k + "f"} color="#ffe7a0" cx={540} cy={626} r={300} o={0.9 * fl} />
      <path d="M480 780 C420 736 412 640 456 582 C478 552 492 528 494 496 L586 496 C588 528 602 552 624 582 C668 640 660 736 600 780 Z" fill="#fff3cf" opacity={L ? 0.5 : 0.28} /><path d="M488 772 C434 730 428 648 468 594 Q450 690 500 772 Z" fill="#ffffff" opacity="0.6" /><path d="M596 560 C634 606 642 668 622 716 Q626 632 584 566 Z" fill="#ffffff" opacity="0.4" /><path d="M480 780 C420 736 412 640 456 582 C478 552 492 528 494 496 L586 496 C588 528 602 552 624 582 C668 640 660 736 600 780 Z" fill="none" stroke={M.l} strokeWidth="4" opacity="0.9" /><path d="M486 484 L594 484 L588 500 L492 500 Z" fill={M.a} />
      {fl > 0 && <g transform={`translate(540 758) scale(${f1((0.85 + 0.15 * fl) * 100) / 100} ${f1(fl * 100) / 100})`}><path d={`M0 0 C-44 -30 -36 -84 ${f1(sway)} -156 C36 -84 44 -30 0 0 Z`} fill="#ff9f3a" /><path d={`M0 -2 C-28 -24 -22 -66 ${f1(sway * 0.6)} -114 C22 -66 28 -24 0 -2 Z`} fill="#ffd45e" /><path d="M0 -4 C-14 -18 -10 -42 0 -66 C10 -42 14 -18 0 -4 Z" fill="#fffbe0" /></g>}
      {[-1, 1].map((q) => <g key={q} transform={`translate(${540 + q * 208} 940) scale(${q} 1) rotate(${f1(Math.sin(t + q) * 1.4)})`}><Line d="M0 0 Q-6 -60 26 -136" c={own(T, "trunk", 0.2)} w={5} />{seq(7, (i) => <path key={i} d="M0 0 C12 -12 11 -40 0 -56 C-11 -40 -12 -12 0 0 Z" transform={`translate(${f1(-3 + i * i * 0.6)} ${-16 - i * 18}) rotate(${i % 2 ? 58 : -46})`} fill={i % 2 ? leaf : own(T, "#a3b477", 0.35)} />)}</g>)}
      <path d={seq(6, (i) => { const a = (i * Math.PI) / 3 + 0.4; return twinkle(540 + Math.cos(a) * 176, 520 + Math.sin(a) * 130, 6 + 9 * Math.abs(Math.sin(t * 1.4 + i * 1.7))); }).join(" ")} fill="#fff3c8" opacity={fl} />
    </g>
  );
};

export default Misbah;
