// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «lightning» (عاصفة وبرق).
import React from "react";
import { R } from "../random.js";
import { f1, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Glow, Hills, Puff } from "../nature-kit.jsx";
import { Line, Pine, Wash } from "../motif-kit.jsx";

const BOLT = "M596 268 L468 556 L560 548 L430 900 L700 486 L604 494 L716 268 Z", TWIGS = "M520 440 L420 500 L396 590 M560 548 L650 620 L640 700 M486 748 L396 790";
const Lightning = ({ t, T, k }) => {
  const L = isLight(T), u = (t + 1.1) % 2.6, fl = u < 0.12 ? u / 0.12 : u < 0.22 ? 0.45 : u < 0.3 ? 1 : Math.max(0, 1 - (u - 0.3) / 0.9), on = Math.max(0.28, fl), sky = L ? "#5d6f83" : T.sky[2], cl = (a, b) => (L ? { c: a, c2: b } : {});
  return (
    <g>
      {L && <Wash k={k} y0={20} y1={420} y2={1090} c={sky} o={0.96} />}
      <Glow id={k + "g"} color="#ffe9a6" cx={580} cy={420} r={560} o={0.7 * on} />
      <path d={BOLT} fill="none" stroke="#ffe08a" strokeWidth="34" strokeOpacity={f1(1 + on * 4) / 10} strokeLinejoin="round" /><path d={BOLT} fill={mix("#f0c24e", "#fff3c4", fl)} /><path d="M596 268 L468 556 L560 548 L520 660 L640 470 L560 478 L660 268 Z" fill={mix("#f7d982", "#ffffff", fl)} /><Line d={TWIGS} c="#fff0bd" w={8} o={f1(fl * 9) / 10} />
      <path d={seq(56, (i) => { const x = R(k, "x" + i) * 1140, y = 240 + ((R(k, "y" + i) * 800 + t * (760 + R(k, "s" + i) * 240)) % 800); return `M${f1(x)} ${f1(y)} l-15 48`; }).join(" ")} fill="none" stroke={L ? "#dfeaf0" : T.soft} strokeWidth="3.4" strokeLinecap="round" opacity={L ? 0.55 : 0.4} />
      <Puff T={T} x={180 + Math.sin(t * 0.4) * 16} y={250} s={2.3} o={1} {...cl("#8796a6", "#6a7a8b")} /><Puff T={T} x={900 - Math.sin(t * 0.36) * 16} y={262} s={2.4} o={1} {...cl("#7f8f9f", "#627285")} /><Puff T={T} x={540 + Math.sin(t * 0.3) * 20} y={218} s={2.9} o={1} {...cl("#a3b0bc", "#7b8b9b")} /><Puff T={T} x={340} y={160} s={2.4} o={1} {...cl("#b7c1ca", "#8f9dab")} /><Puff T={T} x={760} y={150} s={2.5} o={1} {...cl("#adb9c3", "#8593a2")} />
      <Hills T={T} y={960} amp={26} d={0.6} k={k + "h"} seed={1.4} c={L ? "#6f8074" : "hillD"} />
      {[[130, 966, 0.62], [220, 976, 0.44], [890, 962, 0.7], [980, 972, 0.5]].map(([x, y, s], i) => <Pine key={i} x={x} y={y} s={s} T={T} d={0.8} t={t * 2.4} i={i} />)}
    </g>
  );
};

export default Lightning;
