// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «calendar» (تقويم).
import React from "react";
import { box, clamp01, ease, f1, octa, seq } from "../shapes.js";
import { mix } from "../colours.js";
import { arNum, dim, Halo, Line, lit, metal, Motes, own } from "../motif-kit.jsx";

const Calendar = ({ t, T, k }) => {
  const M = metal(T), per = 0.95, n = Math.floor(Math.max(0, t - 0.35) / per), f = (Math.max(0, t - 0.35) % per) / per, day = Math.max(1, 30 - n), paper = own(T, "#fffaf0", 0.55), red = own(T, "#c2503f", 0.55), teal = own(T, "#3f8a82", 0.5), ink = mix(paper, "#2c4a3c", 0.9), wood = own(T, "#9a6034", 0.3), sway = Math.sin(t * 1.2) * 0.8;
  const page = (num) => <g><path d="M300 372 L780 372 L780 846 Q780 858 768 858 L312 858 Q300 858 300 846 Z" fill={paper} /><path d="M300 372 L330 372 L330 858 L312 858 Q300 858 300 846 Z" fill="#7a5a36" opacity="0.08" /><path d="M326 400 L754 400 L754 832 L326 832 Z" fill="none" stroke={mix(paper, M.a, 0.6)} strokeWidth="4" /><path d={octa(340, 414, 13) + " " + octa(740, 414, 13) + " " + octa(340, 818, 13) + " " + octa(740, 818, 13)} fill={teal} /><text x={540} y={720} textAnchor="middle" fontSize="300" fontWeight="700" fontFamily="Cairo, sans-serif" fill={ink}>{arNum(num)}</text><Line d="M470 786 L610 786" c={red} w={7} o={0.8} /></g>;
  const fly = (q, i) => { const e = q * q; return { transform: `translate(${f1((i % 2 ? -1 : 1) * (q * 190 + e * 250))} ${f1(-50 * Math.sin(q * 3.1) + e * 720)}) rotate(${f1((i % 2 ? -1 : 1) * (q * 16 + e * 52))} 540 380) scale(1 ${f1((1 - 0.32 * Math.sin(q * 3.14)) * 100) / 100})`, opacity: f1(Math.min(1, (1 - q) * 3) * 10) / 10 }; };
  return (
    <g>
      <Halo T={T} k={k} y={560} r={560} />
      <g transform={`rotate(${f1(sway)} 540 190)`}>
        <circle cx={540} cy={186} r={13} fill={M.d} /><Line d="M540 190 L372 300 M540 190 L708 300" c={M.d} w={6} /><path d="M286 316 L794 316 L794 876 L286 876 Z" fill="#000000" opacity="0.14" transform="translate(12 16)" /><path d="M280 296 L800 296 L800 884 L280 884 Z" fill={wood} /><path d="M280 296 L292 296 L292 884 L280 884 Z M280 872 L800 872 L800 884 L280 884 Z" fill={dim(wood, 0.3)} />
        {day > 2 && <path d="M306 380 L786 380 L786 864 L306 864 Z" fill={dim(paper, 0.16)} />}{page(Math.max(1, day - 1))}
        {day > 1 && t > 0.35 && f > 0 ? <g {...fly(ease(clamp01((f - 0.18) / 0.82)) * 0.999, n)}>{page(day)}</g> : page(day)}
        <path d="M300 306 L780 306 L780 392 L300 392 Z" fill={red} /><path d="M300 306 L380 306 L380 392 L300 392 Z" fill={dim(red, 0.25)} opacity="0.7" /><path d="M300 306 L780 306 L780 314 L300 314 Z" fill={lit(red, 0.3)} /><path d={seq(7, (i) => octa(360 + i * 60, 352, 17)).join(" ")} fill={own(T, "#f7dc93", 0.6)} />
        {[372, 456, 540, 624, 708].map((x) => <g key={x}><path d={box(x - 9, 278, 18, 50)} fill={M.d} /><path d={box(x - 9, 278, 7, 50)} fill={M.l} /></g>)}
      </g>
      <Motes T={T} k={k} t={t} y={860} w={760} h={620} n={14} o={0.5} />
    </g>
  );
};

export default Calendar;
