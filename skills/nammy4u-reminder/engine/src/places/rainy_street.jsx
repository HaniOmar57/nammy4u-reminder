// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «rainy_street» (شارع ممطر).
import React from "react";
import { R } from "../random.js";
import { blobs, f1, seq, W } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { G, Mist, Puff, TOP } from "../nature-kit.jsx";
import { Cool, Floor, sky, Things, tone } from "../place-kit.jsx";
import { arabHouse, Lamp, Layer, row, tower } from "../town-kit.jsx";
import crate from "../props/crate.jsx";
import plant from "../props/plant.jsx";

const RainyStreet = ({ t, T, k }) => {
  const L = isLight(T);
  return (
    <g>
      {sky(T, k, t, { moon: false, sun: false, stars: 0, glow: 0.3, clouds: 0 })}
      <Cool T={T} k={k} c="#b3c3c8" o={0.9} />
      {[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={0.98}><Puff T={T} x={40 + i * 260 + Math.sin(t * 0.3 + i) * 20} y={150 + (i % 2) * 70} s={1.9 + (i % 3) * 0.3} o={L ? 0.95 : 1} c={i % 2 ? "#dfe5e4" : "#cbd5d6"} c2={i % 2 ? "#b4c2c6" : "#a3b3b9"} /></g>)}
      <Layer T={T} items={row(tower, { d: 0.12, T, k: k + "a", t, minW: 110, maxW: 170, minH: 380, maxH: 560, lit: 0.14, gap: 40 })} />
      <Layer T={T} items={row(arabHouse, { d: 0.7, T, k: k + "b", t, minW: 220, maxW: 300, minH: 320, maxH: 460, lit: 0.55, gap: 0, door: true })} />
      <Mist T={T} k={k + "rn"} y={420} h={(G - 420) * 1.6} c={L ? "#9fb4bb" : undefined} o={0.42} />
      <Lamp x={780} h={330} T={T} k={k + "l"} t={t} />
      <Floor T={T} k={k} t={t} kind="street" />
      <path d={blobs([[300, G + 128, 130, 15], [660, G + 158, 170, 18], [960, G + 118, 100, 12]])} fill={L ? "#a9c6cd" : mix(tone(T, 0.6), T.glow, 0.25)} opacity={L ? 0.85 : 0.5} />
      <path d={`M774 ${G + 146} L826 ${G + 146} L816 ${G + 176} L784 ${G + 176} Z`} fill={L ? "#fff3cc" : T.gold} opacity="0.5" />
      {[[300, G + 128], [640, G + 158], [960, G + 118]].map(([x, y], i) => { const ph = (t * 0.8 + i * 0.4) % 1; return <ellipse key={i} cx={x} cy={y} rx={12 + ph * 60} ry={(12 + ph * 60) * 0.14} fill="none" stroke={L ? "#ffffff" : T.soft} strokeWidth="2.4" opacity={1 - ph} />; })}
      <path d={seq(90, (i) => { const y = TOP + ((R(k, "y" + i) * 1300 + t * 900) % 1300), x = R(k, "x" + i) * (W + 60); return `M${f1(x)} ${f1(y)} L${f1(x - 8)} ${f1(y + 52)}`; }).join(" ")} fill="none" stroke={L ? "#ffffff" : T.soft} strokeWidth="2.2" strokeLinecap="round" opacity={L ? 0.7 : 0.4} />
      <Things of={{ crate, plant }} list={[{ what: "plant", x: 110 }, { what: "crate", x: 990 }]} t={t} T={T} k={k + "th"} />
    </g>
  );
};

export default { C: RainyStreet };
