// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «candle» (شمعة).
import React from "react";
import { f1 } from "../shapes.js";
import { pick } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Beams, Foot, grow, Halo, Line, lit, metal, Motes, own, Table } from "../motif-kit.jsx";

const Flame = ({ x, y, s = 1, t, i = 0 }) => { const w = Math.sin(t * 5.6 + i) * 5 + Math.sin(t * 9.1 + i * 2) * 2, h = 1 + Math.sin(t * 6.7 + i * 3) * 0.05; return <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s} ${f1(s * h * 100) / 100})`}><path d={`M0 0 C-40 -26 -34 -78 ${f1(w)} -150 C34 -78 40 -26 0 0 Z`} fill="#ff9f3a" /><path d={`M0 -2 C-26 -22 -20 -62 ${f1(w * 0.6)} -110 C20 -62 26 -22 0 -2 Z`} fill="#ffd45e" /><path d="M0 -4 C-13 -17 -9 -40 0 -62 C9 -40 13 -17 0 -4 Z" fill="#fffbe0" /></g>; };
const Candle = ({ t, T, k }) => {
  const M = metal(T), wax = own(T, "#fbf0d6", 0.5), sh = own(T, "#d9c199", 0.4), fl = grow(t, 0.4, 0.8) * (0.92 + 0.08 * Math.sin(t * 5.3) * Math.sin(t * 3.7)), y = 436 + Math.min(60, t * 5);
  return (
    <g>
      <Halo T={T} k={k} y={380} r={540} o={0.35 + 0.65 * fl} /><Beams T={T} x={540} y={y - 70} r1={130} r2={310} n={12} t={t} o={0.5 * fl} /><Table T={T} y={832} />
      <Foot x={548} y={882} rx={230} ry={24} o={0.22} />
      <path d="M340 838 Q360 884 470 888 L610 888 Q720 884 740 838 Z" fill={M.a} /><path d="M340 838 Q360 884 470 888 L520 888 Q420 876 404 838 Z" fill={M.d} opacity="0.55" /><ellipse cx={540} cy={838} rx={200} ry={27} fill={M.a} /><ellipse cx={540} cy={841} rx={172} ry={20} fill={M.d} /><Line d="M342 842 A200 27 0 0 0 738 842" c={M.l} w={4} /><path d="M726 846 C806 818 826 884 764 890 C742 890 730 880 722 868" fill="none" stroke={M.a} strokeWidth="15" strokeLinecap="round" />
      <path d={`M472 ${f1(y)} L468 832 Q540 856 612 832 L608 ${f1(y)} Z`} fill={wax} /><path d={`M472 ${f1(y)} L468 832 Q486 840 506 843 L504 ${f1(y)} Z`} fill={sh} opacity="0.75" /><path d={`M584 ${f1(y + 8)} L586 838 Q600 836 612 832 L608 ${f1(y)} Z`} fill="#ffffff" opacity={pick(T, 0.6, 0.16)} />
      <path d={`M472 ${f1(y)} L472 ${f1(y + 96)} Q482 ${f1(y + 118)} 492 ${f1(y + 92)} L493 ${f1(y + 42)} Q503 ${f1(y + 30)} 512 ${f1(y + 46)} L512 ${f1(y + 156)} Q522 ${f1(y + 178)} 532 ${f1(y + 152)} L533 ${f1(y + 38)} Q550 ${f1(y + 24)} 566 ${f1(y + 40)} L567 ${f1(y + 72)} Q576 ${f1(y + 90)} 585 ${f1(y + 68)} L586 ${f1(y + 32)} Q598 ${f1(y + 26)} 608 ${f1(y + 36)} L608 ${f1(y)} Z`} fill={lit(wax, 0.4)} />
      <ellipse cx={540} cy={f1(y)} rx={68} ry={15} fill={lit(wax, 0.55)} /><ellipse cx={540} cy={f1(y + 1)} rx={46} ry={9} fill="#ffcf7a" opacity={0.75 * fl} /><Line d={`M540 ${f1(y)} Q538 ${f1(y - 16)} 541 ${f1(y - 30)}`} c="#4a3323" w={6} />
      <Glow id={k + "f"} color="#ffe7a0" cx={540} cy={y - 80} r={190} o={0.9 * fl} />{fl > 0.02 && <Flame x={541} y={y - 20} s={1.06 * Math.min(1, fl * 1.05)} t={t} />}
      <Motes T={T} k={k} t={t} y={y + 60} w={360} h={360} n={14} />
    </g>
  );
};

export default Candle;
