// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «park» (حديقة).
import React from "react";
import { R } from "../random.js";
import { blobs, box, seq, W } from "../shapes.js";
import { hue, lightC } from "../colours.js";
import { Cypress, G, Tree } from "../nature-kit.jsx";
import { Floor, Flowers, sky, Things } from "../place-kit.jsx";
import { Lamp, Layer, row, tower } from "../town-kit.jsx";
import plant from "../props/plant.jsx";

const Park = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { stars: 30 })}
    <Layer T={T} items={row(tower, { d: 0.14, T, k: k + "a", t, minW: 100, maxW: 160, minH: 260, maxH: 480, lit: 0.2, gap: 40 })} />
    <path d={blobs(seq(20, (i) => [i * 60 - 20, 940 + R(k, "h" + i) * 24, 44 + R(k, "g" + i) * 26, 40]))} fill={hue(T, "leafD", 0.42)} />
    {[[80, 1.2, 0.7], [330, 0.9, 0.58], [760, 1.04, 0.62], [1000, 1.26, 0.74]].map(([x, s, d], i) => <Tree key={i} x={x} y={G - 40} s={s} T={T} d={d} t={t} i={i} />)}
    <Cypress x={196} y={G - 40} s={0.8} T={T} d={0.6} t={t} /><Cypress x={888} y={G - 40} s={0.72} T={T} d={0.6} t={t} i={3} />
    <rect x={-80} y={G - 52} width={W + 160} height={60} fill={hue(T, "grassD", 0.66)} />
    <path d={`M430 ${G - 52} Q520 ${G - 30} 400 ${G + 6} L700 ${G + 6} Q600 ${G - 30} 500 ${G - 52} Z`} fill={hue(T, "sand", 0.7)} />
    <g><path d={box(574, G - 112, 8, 112) + box(738, G - 112, 8, 112)} fill={hue(T, "iron", 0.75)} /><path d={box(560, G - 72, 200, 9) + box(560, G - 98, 200, 8) + box(560, G - 114, 200, 8)} fill={hue(T, "wood", 0.76)} /><path d={box(560, G - 72, 200, 3) + box(560, G - 98, 200, 3) + box(560, G - 114, 200, 3)} fill={lightC(T, hue(T, "wood", 0.76), 0.4)} /></g>
    <Lamp x={480} h={320} T={T} k={k + "l"} t={t} />
    <Floor T={T} k={k} t={t} kind="grass" />
    <Flowers k={k} T={T} n={34} />
    <Things of={{ plant }} list={[{ what: "plant", x: 220 }, { what: "plant", x: 930 }]} t={t} T={T} k={k + "th"} />
  </g>
);

export default { C: Park };
