// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «coins» (عملات).
import React from "react";
import { R } from "../random.js";
import { clamp01, f1, octa, seq, twinkle } from "../shapes.js";
import { pick } from "../colours.js";
import { Beams, Foot, grow, Halo, Line, metal, Motes, own, pop, Table } from "../motif-kit.jsx";

const Coin = ({ T, w = 86, h = 23, th = 22, top = true }) => {
  const M = metal(T), g = own(T, "#e8b440", 0.6), gd = own(T, "#b87d22", 0.5), gl = own(T, "#ffe8a0", 0.7);
  return <g><path d={`M${-w} 0 A${w} ${h} 0 0 0 ${w} 0 L${w} ${-th} A${w} ${h} 0 0 1 ${-w} ${-th} Z`} fill={gd} /><path d={`M${w * 0.2} ${h * 0.98} A${w} ${h} 0 0 0 ${w} 0 L${w} ${-th} A${w} ${h} 0 0 1 ${w * 0.2} ${h * 0.98 - th} Z`} fill={g} opacity="0.55" /><Line d={seq(13, (i) => { const q = -0.94 + i * 0.157, y = Math.sqrt(1 - q * q) * h; return `M${f1(q * w)} ${f1(y - 3)} L${f1(q * w)} ${f1(y - th + 3)}`; }).join(" ")} c={M.d} w={2} o={0.5} /><ellipse cx={0} cy={-th} rx={w} ry={h} fill={g} />{top && <g><ellipse cx={0} cy={-th} rx={w * 0.82} ry={h * 0.8} fill="none" stroke={gd} strokeWidth="3" /><path d={octa(0, 0, 40)} transform={`translate(0 ${-th}) scale(1 ${f1((h / w) * 100) / 100})`} fill={gl} /></g>}<Line d={`M${-w * 0.98} ${-th + 3} A${w} ${h} 0 0 0 ${w * 0.98} ${-th + 3}`} c={gl} w={2.6} o={0.7} /></g>;
};
const Coins = ({ t, T, k }) => {
  const g = own(T, "#e8b440", 0.6), gd = own(T, "#b87d22", 0.5), gl = own(T, "#ffe8a0", 0.7), bag = own(T, "#9a5a3a", 0.3), bagD = own(T, "#6f3d26", 0.25), bagL = own(T, "#c48258", 0.3);
  const stacks = [[470, 838, 4, 0.1], [668, 858, 7, 0.35], [872, 846, 5, 0.75]], u = Math.max(0, t - 2) % 2.6, fall = clamp01(u / 0.75), flip = Math.cos(u * 11) * (fall < 1 ? 1 : 0), ty = 858 - 7 * 23 - 23;
  return (
    <g>
      <Halo T={T} k={k} x={600} y={560} r={520} /><Beams T={T} x={668} y={620} r1={190} r2={400} n={11} a0={-75} step={15} o={0.42 * grow(t, 0.8, 1)} t={t} /><Table T={T} y={800} />
      <Foot x={236} y={874} rx={170} ry={20} o={0.22} />
      <path d="M150 640 C126 700 72 760 84 830 Q92 876 236 878 Q384 876 392 830 C404 760 346 700 322 640 Z" fill={bag} /><path d="M150 640 C126 700 72 760 84 830 Q92 876 200 878 C128 846 142 720 206 640 Z" fill={bagD} opacity="0.6" /><path d="M322 700 C366 750 376 800 352 842 C360 790 344 740 306 696 Z" fill={bagL} opacity="0.7" />
      <path d="M142 578 Q188 560 236 574 Q286 558 330 578 Q318 616 326 644 Q236 664 146 644 Q154 612 142 578 Z" fill={bag} /><path d="M142 578 Q188 560 236 574 Q286 558 330 578 Q322 596 236 598 Q150 596 142 578 Z" fill={bagD} /><path d={`M140 640 Q236 668 332 640 L330 656 Q236 684 142 656 Z`} fill={metal(T).a} /><Line d="M300 654 Q330 690 318 734 M296 656 Q302 700 288 740" c={metal(T).a} w={7} /><Line d="M190 700 Q178 760 186 830 M236 706 L236 850 M284 700 Q296 760 290 830" c={bagD} w={4} o={0.55} />
      {seq(3, (i) => <g key={i} transform={`translate(${190 + i * 46} ${580 - (i % 2) * 10}) rotate(${-24 + i * 24})`}><ellipse rx={34} ry={36} fill={gd} /><ellipse cx={3} cy={-2} rx={31} ry={34} fill={g} /><path d={octa(3, -2, 16)} fill={gl} /></g>)}
      {stacks.map(([x, y, n, t0], j) => <g key={j}><Foot x={x + 6} y={y + 6} rx={100} ry={25} o={0.18 * grow(t, t0, 0.4)} />{seq(n, (i) => { const q = pop(t, t0 + i * 0.14, 0.5), dx = (R(k, "c" + j + i) - 0.5) * 12; return t > t0 + i * 0.14 && <g key={i} transform={`translate(${f1(x + dx)} ${f1(y - i * 23 - (1 - Math.min(1, q)) * 130)})`}><Coin T={T} top={i === n - 1} /></g>; })}</g>)}
      {t > 2 && (fall < 1 ? <g transform={`translate(668 ${f1(170 + (ty - 190) * fall * fall)})`}><g transform={`scale(1 ${f1(Math.max(0.12, Math.abs(flip)) * 100) / 100})`}><circle r={82} fill={gd} /><circle r={75} fill={g} /><circle r={60} fill="none" stroke={gd} strokeWidth="4" /><path d={octa(0, 0, 40)} fill={gl} /></g></g> : <g transform={`translate(668 ${f1(ty + 23 - 23 - Math.abs(Math.sin((u - 0.75) * 9)) * 26 * Math.exp(-(u - 0.75) * 5))})`} opacity={u > 2.2 ? f1((2.6 - u) * 25) / 10 : 1}><Coin T={T} /></g>)}
      <path d={[[600, 560, 15], [908, 660, 13], [452, 700, 12], [770, 610, 10]].map(([x, y, r], i) => twinkle(x, y, r * (0.45 + 0.55 * Math.abs(Math.sin(t * 1.6 + i * 1.4))))).join(" ")} fill={pick(T, "#fffdf0", T.text)} />
      <Motes T={T} k={k} t={t} x={660} y={780} w={620} h={560} n={18} />
    </g>
  );
};

export default Coins;
