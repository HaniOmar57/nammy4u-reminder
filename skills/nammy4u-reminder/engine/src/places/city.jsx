// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «city» (مدينة).
import React from "react";
import { box } from "../shapes.js";
import { hue, pick } from "../colours.js";
import { G, Tree } from "../nature-kit.jsx";
import { Floor, sky, Things, tone } from "../place-kit.jsx";
import { arabHouse, Lamp, Layer, row, tower } from "../town-kit.jsx";
import bench from "../props/bench.jsx";
import plant from "../props/plant.jsx";

const City = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { stars: 20, moon: { x: 860, y: 120, r: 38 } })}
    <Layer T={T} items={row(tower, { d: 0.14, T, k: k + "a", t, minW: 90, maxW: 150, minH: 420, maxH: 760, lit: 0.2, gap: 10 })} />
    <Layer T={T} items={row(tower, { d: 0.5, T, k: k + "b", t, minW: 130, maxW: 190, minH: 300, maxH: 520, lit: 0.32, gap: 26 })} />
    {[[330, 0.62], [560, 0.7], [820, 0.6]].map(([x, s], i) => <Tree key={i} x={x} y={G} s={s} T={T} d={0.66} t={t} i={i} />)}
    <Layer T={T} items={[arabHouse({ x: -40, w: 260, h: 380, d: 0.86, T, k: k + "c1", t, lit: 0.5, door: true }), arabHouse({ x: 860, w: 260, h: 340, d: 0.86, T, k: k + "c2", t, lit: 0.5, door: true })]} />
    <Lamp x={300} h={320} T={T} k={k + "l1"} t={t} /><Lamp x={760} h={320} T={T} k={k + "l2"} t={t} i={1} />
    <Floor T={T} k={k} t={t} kind="street" />
    <g><path d={box(1000, G - 380, 12, 380)} fill={pick(T, hue(T, "iron", 0.7), tone(T, 0.9))} /><rect x={980} y={G - 470} width={52} height={120} rx={10} fill={pick(T, "#3f3b38", tone(T, 0.95))} />{["#d9463a", "#e8b43a", "#3fae5f"].map((c, i) => <circle key={i} cx={1006} cy={G - 446 + i * 36} r={12} fill={c} opacity={Math.floor(t / 2.5) % 3 === i ? 1 : 0.25} />)}</g>
    <Things of={{ bench, plant }} list={[{ what: "bench", x: 600 }, { what: "plant", x: 430 }, { what: "plant", x: 880 }]} t={t} T={T} k={k + "th"} />
  </g>
);

export default { C: City };
