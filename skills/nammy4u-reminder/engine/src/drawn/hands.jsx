// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «hands» (كفّا دعاء).
import React from "react";
import { f1, seq, twinkle } from "../shapes.js";
import { isLight, pick } from "../colours.js";
import { grow, Halo, Line, Motes, own } from "../motif-kit.jsx";

// hands raised in du'a, palms up: one hand, thumb to the right; the other is its mirror
const FING = (l, w) => `M${-w / 2} 14 C${f1(-w * 0.56)} ${f1(-l * 0.3)} ${f1(-w * 0.46)} ${f1(-l * 0.66)} ${f1(-w * 0.43)} ${f1(-l + w * 0.43)} A${f1(w * 0.43)} ${f1(w * 0.43)} 0 0 1 ${f1(w * 0.43)} ${f1(-l + w * 0.43)} C${f1(w * 0.46)} ${f1(-l * 0.66)} ${f1(w * 0.56)} ${f1(-l * 0.3)} ${w / 2} 14 Z`;
const DIGITS = [[-60, -142, -7, 106, 34], [-25, -156, -3, 142, 37], [13, -160, 0.5, 154, 38], [51, -152, 5, 134, 37]];
const PALM_D = "M-40 34 C-46 -10 -76 -54 -80 -108 C-82 -136 -80 -150 -76 -158 Q-40 -176 8 -176 Q48 -174 70 -160 C78 -138 78 -118 84 -98 C92 -70 60 -26 44 34 Z";
const Hand = ({ T, sk, dk, lt, lift }) => (
  <g>
    <g transform="translate(60 -64) rotate(31)"><path d={FING(134, 45)} fill={sk} stroke={dk} strokeWidth="2.6" strokeOpacity="0.55" /><path d="M-8 -128 Q4 -134 12 -122 L13 -104 Q2 -112 -9 -106 Z" fill={lt} opacity="0.6" /><Line d="M-15 -66 Q0 -60 16 -68" c={dk} w={2.4} o={0.55} /></g>
    {DIGITS.map(([x, y, a, l, w], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${f1(a + lift * (i - 1.5) * 1.1)})`}><path d={FING(l, w)} fill={sk} stroke={dk} strokeWidth="2.6" strokeOpacity="0.55" /><path d={`M${-w * 0.3} ${-l * 0.8} Q0 ${-l * 1.06} ${w * 0.3} ${-l * 0.8} Q0 ${-l * 0.68} ${-w * 0.3} ${-l * 0.8} Z`} fill={lt} opacity="0.55" /><Line d={`M${-w * 0.36} ${-l * 0.36} Q0 ${-l * 0.32} ${w * 0.36} ${-l * 0.36} M${-w * 0.33} ${-l * 0.63} Q0 ${-l * 0.59} ${w * 0.33} ${-l * 0.63}`} c={dk} w={2.4} o={0.55} /></g>)}
    <path d={PALM_D} fill={sk} /><path d="M44 34 C60 -26 92 -70 84 -98 C74 -112 48 -104 30 -76 C12 -46 14 -6 20 34 Z" fill={lt} opacity="0.5" /><path d="M-40 34 C-46 -10 -76 -54 -80 -108 C-66 -96 -50 -60 -34 -36 C-24 -16 -20 8 -18 34 Z" fill={dk} opacity="0.22" />
    <Line d="M-74 -118 Q-22 -98 22 -122 Q42 -134 50 -150 M-72 -88 Q-10 -82 46 -112 M60 -112 Q8 -92 12 -8" c={dk} w={3} o={0.6} />
  </g>
);
const Hands = ({ t, T, k }) => {
  const L = isLight(T), p = grow(t, 0, 1.5), br = Math.sin(t * 1.1), sk = own(T, "#d9a47a", 0.4), dk = own(T, "#9c6440", 0.3), lt = own(T, "#f2cba6", 0.45), cloth = own(T, "#fbf6ea", 0.35), clothD = own(T, "#d5c9ae", 0.3), hem = own(T, "#3f7a5c", 0.35);
  return (
    <g>
      <Halo T={T} k={k} y={330} r={520} /><path d={seq(9, (i) => { const g = -52 + i * 13 + Math.sin(t * 0.4 + i) * 1.6, P = (q, r) => `${f1(540 + Math.sin((q * Math.PI) / 180) * r)} ${f1(120 + Math.cos((q * Math.PI) / 180) * r)}`; return `M${P(g - 0.8, 60)} L${P(g - 2.6, 560)} L${P(g + 2.6, 560)} L${P(g + 0.8, 60)} Z`; }).join(" ")} fill={pick(T, "#fff0c4", T.gold)} opacity={pick(T, 0.62, 0.1) * p} />
      <g transform={`translate(540 ${f1(796 + (1 - p) * 190 + br * 5)})`} opacity={p}>
        {[-1, 1].map((q) => <g key={q} transform={`translate(${f1(q * (116 + (1 - p) * 70 + br * 2))} 0) rotate(${f1(q * (3.5 + br * 0.7))}) scale(${q * 1.36} 1.36)`}>
          <Hand T={T} sk={sk} dk={dk} lt={lt} lift={1 + br * 0.4} />
          <path d="M-56 22 Q0 44 60 18 L74 60 Q92 200 132 330 L-104 330 Q-72 190 -62 66 Z" fill={cloth} /><path d="M-56 22 Q-40 30 -24 32 Q-34 190 -44 330 L-104 330 Q-72 190 -62 66 Z" fill={clothD} opacity="0.75" /><path d="M-56 22 Q0 44 60 18 L64 34 Q0 60 -58 38 Z" fill={hem} /><Line d="M-6 70 Q4 190 -4 330 M36 62 Q58 180 84 330" c={clothD} w={4} o={0.8} />
        </g>)}
      </g>
      <Motes T={T} k={k} t={t} y={620} w={420} h={470} n={30} v={-52} c={pick(T, "#efb23f", T.gold)} r={5} />
      <path d={seq(5, (i) => twinkle(400 + i * 70, 250 + (i % 2) * 90 + Math.sin(t + i) * 10, 9 + 7 * Math.abs(Math.sin(t * 1.3 + i * 1.4)))).join(" ")} fill={pick(T, "#ffffff", T.text)} opacity="0.9" />
    </g>
  );
};

export default Hands;
