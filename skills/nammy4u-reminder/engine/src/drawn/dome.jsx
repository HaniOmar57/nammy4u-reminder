// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «dome» (قبة ومآذن).
import React from "react";
import { box, f1, octa, seq } from "../shapes.js";
import { hue, isLight, pick } from "../colours.js";
import { Bush, Cypress, Glow, Puff } from "../nature-kit.jsx";
import { grow, Gulls, hero } from "../motif-kit.jsx";
import { arches, garden, Kubba, Sky, stone, Tower } from "../mosque-kit.jsx";

const DomeShot = ({ t, T, k }) => {
  const S = stone(T), H = hero(T), L = isLight(T), p = grow(t, 0, 1.3), dome = L ? hue(T, "teal", 0.62) : S.tile;
  return (
    <g>
      <Sky T={T} k={k} t={t} sun={[846, 236]} /><Glow id={k + "g"} color={pick(T, "#ffe2a0", T.gold)} cx={540} cy={430} r={470} o={pick(T, 0.7, 0.32)} />
      <Puff T={T} x={190 + t * 8} y={330} s={1.3} /><Puff T={T} x={930 - t * 6} y={420} s={1} /><Gulls T={T} k={k} t={t} n={4} y={210} spread={130} s={1.3} />
      <g transform={`translate(0 ${f1((1 - p) * 110)})`} opacity={p}>
        <Tower x={134} y={960} s={0.86} T={T} k={k + "a"} t={t} /><Tower x={946} y={960} s={0.86} T={T} k={k + "b"} t={t} />
        <path d={box(232, 640, 616, 360)} fill={S.a} /><path d={box(232, 640, 130, 360)} fill={S.dk} opacity="0.5" />
        {[318, 762].map((x) => <g key={x}><path d={box(x - 66, 604, 132, 40)} fill={S.a} /><path d={box(x - 72, 598, 144, 10)} fill={S.lt} /><Kubba x={x} y={600} s={0.62} c={dome} T={T} ribs={5} /></g>)}
        <path d={box(372, 540, 336, 104)} fill={S.a} /><path d={box(372, 540, 70, 104)} fill={S.dk} opacity="0.5" /><path d={arches(7, 399, 47, 26, 630, 588, 570)} fill={S.gl} opacity={S.glO} /><path d={box(362, 530, 356, 14)} fill={S.lt} />
        <Kubba x={540} y={528} s={1.74} c={dome} T={T} ribs={9} />
        <path d={box(222, 634, 636, 16)} fill={S.lt} /><path d={box(232, 650, 616, 34)} fill={S.tile} /><path d={seq(19, (i) => octa(249 + i * 32.3, 667, 11)).join(" ")} fill={S.gold} />
        <path d={arches(5, 312, 114, 94, 1000, 800, 728)} fill={S.lt} /><path d={arches(5, 312, 114, 74, 1000, 802, 742)} fill={S.gl} opacity={S.glO} /><path d={arches(5, 312, 114, 74, 1000, 802, 742)} fill={L ? "#ffffff" : "#000000"} opacity={L ? 0.08 : 0.12} />
      </g>
      {garden(T, k, t)}{[[60, 0.5], [236, 0.42], [846, 0.42], [1024, 0.5]].map(([x, s], i) => <Cypress key={i} x={x} y={962} s={s} T={H} d={0.62} t={t} i={i} />)}<Bush x={330} y={962} s={0.8} T={H} d={0.6} /><Bush x={748} y={962} s={0.8} T={H} d={0.6} />
    </g>
  );
};

export default DomeShot;
