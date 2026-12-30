// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «boat» (سفينة).
import React from "react";
import { blobs, f1 } from "../shapes.js";
import { hue, isLight, lightC } from "../colours.js";
import { Moon, Puff, Sun } from "../nature-kit.jsx";
import { crest, grow, Gulls, hero, Line, ob, Wash, water, wave } from "../motif-kit.jsx";

const Boat = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), y = 690, r = Math.sin(t * 1.1) * 4.5, dy = Math.sin(t * 1.1 + 0.8) * 13, x = 520 + 40 * grow(t, 0, 3), w1 = hue(H, "wood", 0.62), w2 = hue(H, "woodD", 0.66), sail = L ? "#fdf6e6" : ob(T, "#f6e8c8", -0.1), str = L ? "#c4603c" : ob(T, "#c4603c", -0.3);
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={650} c="#d3e4e6" o={0.85} />}
      {L ? <Sun x={800} y={330} r={62} T={T} k={k} /> : <Moon x={800} y={320} r={56} T={T} k={k} />}
      <Puff T={T} x={250 + t * 9} y={330} s={1.35} /><Puff T={T} x={900 - t * 6} y={440} s={1} /><Gulls T={T} k={k} t={t} n={4} y={290} spread={140} s={1.25} />
      <path d={wave(y - 60, 12, 120, t * 0.7)} fill={water(T, 0.15)} /><path d={wave(y - 6, 18, 150, t * 0.9 + 1)} fill={water(T, 0.35)} /><Line d={crest(y - 6, 18, 150, t * 0.9 + 1)} c={L ? "#ffffff" : T.text} w={4} o={L ? 0.6 : 0.25} />
      <g transform={`translate(${f1(x)} ${f1(y + 44 + dy)}) rotate(${f1(r)})`}>
        <path d="M-8 -30 L-3 -452 L5 -452 L10 -30 Z" fill={w2} />
        <path d={`M8 -440 C${f1(150 + Math.sin(t * 1.3) * 10)} -360 ${f1(196 + Math.sin(t * 1.3) * 12)} -200 178 -86 Q96 -66 12 -74 Z`} fill={sail} /><path d={`M8 -330 Q${f1(104 + Math.sin(t * 1.3) * 8)} -320 ${f1(148 + Math.sin(t * 1.3) * 10)} -290 L${f1(170 + Math.sin(t * 1.3) * 11)} -220 Q104 -246 10 -250 Z`} fill={str} /><path d="M8 -440 C60 -360 70 -190 60 -72 L12 -74 Z" fill="#2e1f14" opacity="0.1" />
        <path d={`M-10 -418 C${f1(-96 - Math.sin(t * 1.3) * 7)} -330 -148 -190 -150 -92 Q-80 -72 -12 -76 Z`} fill={sail} /><path d="M-10 -418 C-40 -330 -52 -190 -48 -74 L-12 -76 Z" fill="#2e1f14" opacity="0.1" />
        <Line d="M1 -452 L-214 -52 M1 -452 L236 -60" c={w2} w={3} o={0.8} /><path d={`M4 -452 L4 -492 Q${f1(38 + Math.sin(t * 5) * 6)} -494 62 ${f1(-478 + Math.sin(t * 5) * 6)} Q34 -470 4 -462 Z`} fill={str} />
        <path d="M-246 -62 Q-120 -30 0 -30 Q130 -30 262 -76 Q236 30 172 58 L-150 58 Q-218 30 -246 -62 Z" fill={w1} /><path d="M-236 -26 Q-216 32 -150 58 L172 58 Q222 36 246 -30 Q120 14 0 14 Q-120 14 -236 -26 Z" fill={w2} /><Line d="M-246 -62 Q-120 -30 0 -30 Q130 -30 262 -76" c={lightC(H, w1, 0.5)} w={8} /><Line d="M-226 -20 Q-110 12 0 12 Q120 12 238 -24" c={str} w={7} /><path d={blobs([-120, -60, 0, 60, 120].map((q) => [q, -7 + Math.abs(q) * -0.05, 7]))} fill={lightC(H, w1, 0.5)} />
      </g>
      {[[y + 78, 20, 140, 1.15, 0.6], [y + 168, 26, 170, 1.35, 0.85]].map(([Y, a, l, v, u], i) => <g key={i}><path d={wave(Y, a, l, t * v + i * 2 + 2)} fill={water(T, u)} opacity="0.93" /><Line d={crest(Y, a, l, t * v + i * 2 + 2)} c={L ? "#ffffff" : T.text} w={5} o={L ? 0.7 : 0.3} /></g>)}
    </g>
  );
};

export default Boat;
