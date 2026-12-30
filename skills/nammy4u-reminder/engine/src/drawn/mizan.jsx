// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «mizan» (ميزان).
import React from "react";
import { blobs, box, deg, f1, octa, seq } from "../shapes.js";
import { mix, pick } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Foot, grow, Halo, Line, lit, metal, Motes, own, Table } from "../motif-kit.jsx";

// swings that die away: 1 at first, 0 at rest
const settle = (t, f = 5, z = 1.6) => (t <= 0 ? 1 : Math.exp(-t * z) * Math.cos(t * f));
const Mizan = ({ t, T, k }) => {
  const M = metal(T), px = 540, py = 300, th = 12.5 * (1 - settle(t - 0.7, 3.1, 0.95)) * (t > 0.7 ? 1 : 0) + Math.sin(t * 0.9) * 0.5, r = deg(th), arm = 292, E = (q) => [px + q * arm * Math.cos(r) - 26 * Math.sin(r), py + q * arm * Math.sin(r) + 26 * Math.cos(r)], sway = (q) => Math.sin(t * 1.9 + q) * 1.6 + settle(t - 0.7, 3.1, 0.95) * (t > 0.7 ? q * 3 : 0), a = grow(t, 0.9, 1.2), st = own(T, "#8d8478", 0.2), sd = own(T, "#6b6359", 0.15);
  const pan = (q) => { const [x, y] = E(q); return (
    <g key={q} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(sway(q))})`}>
      <Line d="M0 0 L-104 262 M0 0 L104 262 M0 0 L0 250" c={M.d} w={4} />
      {q > 0 ? <g><Glow id={k + "hl"} color={pick(T, "#ffd97c", "#ffe2a0")} cx={0} cy={214} r={190} o={0.9 * a} /><path d={seq(12, (i) => { const b = deg(i * 30 + t * 6), c = Math.cos(b), s = Math.sin(b); return `M${f1(c * 66 - s * 4)} ${f1(214 + s * 66 + c * 4)} L${f1(c * 104)} ${f1(214 + s * 104)} L${f1(c * 66 + s * 4)} ${f1(214 + s * 66 - c * 4)} Z`; }).join(" ")} fill={pick(T, "#f2c14e", T.gold)} opacity={f1(a * 9) / 10} /><path d={octa(0, 214, 52, t * 0.12)} fill={M.a} /><path d={octa(0, 214, 40, t * 0.12)} fill={mix("#ffe9a8", "#fffbe6", 0.5 + 0.5 * Math.sin(t * 1.8))} /><path d={octa(0, 214, 17, t * 0.12)} fill={M.a} /></g> : <g><path d="M-58 262 Q-66 224 -34 216 Q-6 210 0 238 L2 262 Z" fill={st} /><path d="M-6 262 Q-12 226 22 222 Q56 222 56 262 Z" fill={sd} /><path d="M-30 222 Q-22 190 8 194 Q32 200 24 226 Q-6 234 -30 222 Z" fill={lit(st, 0.18)} /></g>}
      <path d="M-116 262 L116 262 C108 316 54 336 0 336 C-54 336 -108 316 -116 262 Z" fill={M.a} /><path d="M-116 262 C-108 316 -54 336 0 336 C-44 326 -76 306 -82 262 Z" fill={M.d} opacity="0.6" /><path d="M62 318 C90 304 104 288 108 268 L96 268 C92 290 80 304 62 318 Z" fill={M.l} opacity="0.85" /><path d="M-122 256 L122 256 L122 270 L-122 270 Z" fill={M.l} /><path d={seq(7, (i) => octa(-72 + i * 24, 293 + (1 - ((i - 3) / 3) ** 2) * 10, 8)).join(" ")} fill={M.d} /><circle cx={0} cy={0} r={12} fill="none" stroke={M.a} strokeWidth="6" />
    </g>
  ); };
  return (
    <g>
      <Halo T={T} k={k} y={500} r={560} /><Table T={T} y={836} /><Foot x={546} y={896} rx={196} ry={18} o={0.24} />
      <path d="M390 894 L690 894 L672 866 L408 866 Z" fill={own(T, "#7a4326", 0.3)} /><path d="M432 866 L648 866 C620 836 582 838 572 806 L508 806 C498 838 460 836 432 866 Z" fill={M.a} /><path d="M432 866 L500 866 C510 842 528 836 528 806 L508 806 C498 838 460 836 432 866 Z" fill={M.d} opacity="0.6" />
      <path d={`M524 810 L531 ${py + 10} L549 ${py + 10} L556 810 Z`} fill={M.a} /><path d={`M524 810 L531 ${py + 10} L537 ${py + 10} L534 810 Z`} fill={M.d} opacity="0.6" /><path d={blobs([[540, 640, 30, 20], [540, 460, 25, 17]])} fill={M.a} /><path d={[[540, 640, 34], [540, 460, 29]].map(([x, y, w]) => box(x - w, y - 24, w * 2, 6) + " " + box(x - w, y + 18, w * 2, 6)).join(" ")} fill={M.l} />
      <g transform={`rotate(${f1(th)} ${px} ${py})`}><path d={`M${px - arm} ${py + 26} C${px - 190} ${py - 44} ${px - 90} ${py - 30} ${px} ${py - 14} C${px + 90} ${py - 30} ${px + 190} ${py - 44} ${px + arm} ${py + 26} C${px + 190} ${py - 14} ${px + 90} ${py + 6} ${px} ${py + 16} C${px - 90} ${py + 6} ${px - 190} ${py - 14} ${px - arm} ${py + 26} Z`} fill={M.a} /><Line d={`M${px - arm + 24} ${py + 6} C${px - 190} ${py - 38} ${px - 90} ${py - 24} ${px} ${py - 9} C${px + 90} ${py - 24} ${px + 190} ${py - 38} ${px + arm - 24} ${py + 6}`} c={M.l} w={4} /><path d={blobs([[px - arm, py + 26, 13], [px + arm, py + 26, 13]])} fill={M.d} /></g>
      <circle cx={px} cy={py} r={36} fill={M.d} /><circle cx={px} cy={py} r={29} fill={M.a} /><path d={octa(px, py, 21)} fill={M.l} />{pan(-1)}{pan(1)}
      <Motes T={T} k={k} t={t} x={800} y={760} w={260} h={440} n={14} o={0.8 * a} />
    </g>
  );
};

export default Mizan;
