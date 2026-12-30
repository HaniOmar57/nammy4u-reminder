// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «night_road» (طريق سريع بالليل).
import React from "react";
import { blobs, box, f1, seq } from "../shapes.js";
import { hue, isLight, mix, pick } from "../colours.js";
import { BOT, G, Hills } from "../nature-kit.jsx";
import { Shade, Sign, sky, tone } from "../place-kit.jsx";
import { Layer, row, tower } from "../town-kit.jsx";

const NightRoad = ({ t, T, k }) => {
  const L = isLight(T);
  const car = (q, x, y, c, i) => { const s = 0.05 + q * 0.72; return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)})`}><path d="M-52 0 L-56 -40 Q-54 -52 -42 -54 L-32 -86 Q-28 -92 -20 -92 L20 -92 Q28 -92 32 -86 L42 -54 Q54 -52 56 -40 L52 0 Z" fill={c[0]} /><path d="M-32 -56 L-24 -82 L24 -82 L32 -56 Z" fill={L ? hue(T, "glass", 0.7) : mix(c[0], T.sky[2], 0.5)} /><path d={box(-50, -4, 18, 12) + box(32, -4, 18, 12)} fill="#2d2927" /><path d={blobs([[-40, -34, 10, 8], [40, -34, 10, 8]])} fill={c[1]} /></g>; };
  return (
    <g>
      {sky(T, k, t, { moon: { x: 820, y: 180, r: 40, crescent: true }, horizon: 760, stars: 70, sun: { x: 540, y: 640, r: 84 } })}
      <Layer T={T} items={row(tower, { x0: 290, x1: 790, y: 764, d: L ? 0.34 : 0.15, T, k: k + "c", t, minW: 34, maxW: 62, minH: 60, maxH: 170, lit: 0.4, gap: 2 })} />
      <Hills T={T} y={770} amp={14} d={0.6} k={k} c="hillD" />
      <path d={`M509 760 L571 760 L1400 ${BOT} L-320 ${BOT} Z`} fill={hue(T, "curb", 0.72)} /><path d={`M515 760 L565 760 L1300 ${BOT} L-220 ${BOT} Z`} fill={L ? hue(T, "road", 0.74) : tone(T, 0.75)} />
      {seq(9, (i) => { const q = (i / 9 + t * 0.25) % 1, y = 760 + q * q * 1050, hw = 2 + q * 14; return <rect key={i} x={540 - hw} y={f1(y)} width={hw * 2} height={8 + q * 90} fill={L ? "#fffaf0" : T.text} opacity={L ? 0.85 : 0.55} />; })}
      {seq(5, (i) => { const q = 1 - ((i / 5 + t * 0.12) % 1); return car(q, 545 + q * 330 + 6, 764 + q * q * 700, L ? [hue(T, ["teal", "white", "gold", "navy", "red"][i], 0.75), "#d9463a"] : [tone(T, 1), "#ff5a4a"], "r" + i); })}
      {seq(5, (i) => { const q = (i / 5 + t * 0.14) % 1; return car(q, 535 - q * 360 - 6, 764 + q * q * 700, L ? [hue(T, ["red", "navy", "cream", "teal", "plum"][i], 0.75), "#fff3cc"] : [tone(T, 1), T.gold], i); })}
      <Shade T={T} k={k} from={G + pick(T, 60, 30)} />
      <Sign x={950} T={T} />
    </g>
  );
};

export default { C: NightRoad };
