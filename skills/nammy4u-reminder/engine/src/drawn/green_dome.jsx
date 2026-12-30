// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «green_dome» (القبة الخضراء).
import React from "react";
import { archPath, box, f1, octa, seq } from "../shapes.js";
import { isLight, pick } from "../colours.js";
import { Bush, Glow, Palm, Puff } from "../nature-kit.jsx";
import { grow, Gulls, hero, Line, own } from "../motif-kit.jsx";
import { arches, Kubba, Sky, stone, Tower } from "../mosque-kit.jsx";

const GreenDome = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), S = stone(T, "#e6d9bf", 0.55), p = grow(t, 0, 1.4), green = own(T, "#3f9160", 0.35), grey = own(T, "#a9b3ab", 0.2), dark = own(T, "#6f6a5c", 0.15);
  return (
    <g>
      <Sky T={T} k={k} t={t} sun={null} /><Glow id={k + "g"} color={pick(T, "#ffe2a0", T.gold)} cx={640} cy={430} r={500} o={pick(T, 0.95, 0.46)} />
      <Puff T={T} x={420 + t * 8} y={250} s={1.15} /><Puff T={T} x={950 - t * 6} y={340} s={1.2} /><Gulls T={T} k={k} t={t} n={6} y={200} spread={230} s={1.35} />
      <g transform={`translate(0 ${f1((1 - p) * 120)})`} opacity={p}>
        <Tower x={222} y={946} s={0.9} T={T} k={k} t={t} />
        <path d={box(404, 640, 170, 80)} fill={S.a} /><Kubba x={446} y={646} s={0.42} c={grey} T={T} ribs={0} /><path d={box(806, 650, 190, 80)} fill={S.a} /><Kubba x={890} y={656} s={0.5} c={grey} T={T} ribs={0} />
        <path d={box(528, 578, 264, 130)} fill={S.a} /><path d={box(528, 578, 60, 130)} fill={S.dk} opacity="0.5" /><path d={box(518, 568, 284, 14) + box(518, 632, 284, 10)} fill={S.lt} /><path d={arches(7, 552, 36, 21, 628, 604, 590)} fill={S.gl} opacity={S.glO} />
        <Kubba x={660} y={564} s={1.36} sy={1.44} c={green} T={T} ribs={9} round g={L ? "#d9b95e" : T.gold} />
        <path d={box(330, 700, 750, 330)} fill={S.a} /><path d={box(320, 690, 770, 16)} fill={S.lt} /><path d={seq(29, (i) => `M${332 + i * 26} 690 L${332 + i * 26} 674 Q${342 + i * 26} 660 ${352 + i * 26} 674 L${352 + i * 26} 690 Z`).join(" ")} fill={S.lt} /><path d={box(330, 706, 750, 26)} fill={S.tile} /><path d={seq(24, (i) => octa(346 + i * 31.6, 719, 9)).join(" ")} fill={S.gold} />
        {seq(6, (i) => { const x = 392 + i * 124; return <g key={i}><path d={archPath(x - 46, x + 46, 1040, 838, 770) + " Z"} fill={S.gl} opacity={S.glO * (L ? 0.75 : 0.6)} /><Line d={archPath(x - 46, x + 46, 1040, 838, 770)} c={S.lt} w={18} /><path d={archPath(x - 46, x + 46, 1040, 838, 770)} fill="none" stroke={dark} strokeWidth="18" strokeDasharray="15 15" opacity="0.8" /></g>; })}
      </g>
      <path d="M-90 958 L1170 958 L1170 1130 L-90 1130 Z" fill={S.a} /><path d={box(-90, 950, 1260, 12)} fill={S.lt} /><Line d="M-90 1000 L1170 1000 M200 962 L120 1130 M420 962 L390 1130 M640 962 L650 1130 M860 962 L920 1130" c={S.dk} w={3} o={0.6} />
      <Palm x={92} y={966} s={0.86} T={H} d={0.62} t={t} /><Palm x={372} y={968} s={0.7} T={H} d={0.62} t={t} i={2} /><Palm x={1016} y={968} s={0.8} T={H} d={0.62} t={t} i={4} /><Bush x={300} y={968} s={0.7} T={H} d={0.62} /><Bush x={950} y={968} s={0.7} T={H} d={0.62} />
    </g>
  );
};

export default GreenDome;
