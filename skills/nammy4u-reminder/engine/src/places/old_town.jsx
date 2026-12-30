// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «old_town» (حارة قديمة).
import React from "react";
import { f1, seq } from "../shapes.js";
import { hue, pick } from "../colours.js";
import { G, Hills, MosqueSil, Palm } from "../nature-kit.jsx";
import { Floor, sky } from "../place-kit.jsx";
import { Bunting, Lamp, Layer, mudHouse, row } from "../town-kit.jsx";

const OldTown = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { moon: { x: 300, y: 150, r: 40, crescent: true } })}
    <Hills T={T} y={G - 250} amp={50} d={0.16} k={k + "hl"} c="sandD" />
    <MosqueSil x={680} y={G - 150} s={0.66} d={pick(T, 0.36, 0.12)} T={T} k={k + "m"} t={t} lit={false} />
    {[[330, 0.66], [560, 0.58], [150, 0.5], [850, 0.62]].map(([x, s], i) => <Palm key={"op" + i} x={x} y={G - 90} s={s} T={T} d={0.45} t={t} i={i} />)}
    <Layer T={T} items={row(mudHouse, { d: 0.42, T, k: k + "a", t, minH: 220, maxH: 330, lit: 0.35, y: G - 60 })} />
    <Layer T={T} items={row(mudHouse, { d: 0.66, T, k: k + "b", t, minW: 180, maxW: 280, minH: 200, maxH: 290, lit: 0.55, y: G - 10 })} />
    <Layer T={T} items={[mudHouse({ x: -40, w: 230, h: 560, d: 0.9, T, k: k + "c1", t, lit: 0.6 }), mudHouse({ x: 880, w: 240, h: 520, d: 0.9, T, k: k + "c2", t, lit: 0.6 })]} />
    <Lamp x={196} h={330} T={T} k={k + "l"} t={t} />
    <path d={`M888 ${G - 306} L1090 ${G - 306} L1090 ${G - 246} L856 ${G - 258} Z`} fill={hue(T, "green", 0.8)} />
    <path d={[0, 2, 4].map((i) => `M${900 + i * 38} ${G - 306} L${922 + i * 38} ${G - 306} L${896 + i * 46} ${f1(G - 256 + i * 2.4)} L${870 + i * 46} ${f1(G - 257 + i * 2.4)} Z`).join(" ")} fill={hue(T, "cream", 0.75)} />
    <path d={seq(6, (i) => `M${856 + i * 40} ${f1(G - 258 + i * 2.2)} q20 26 40 2 Z`).join(" ")} fill={hue(T, "green", 0.8)} />
    <path d={`M868 ${G - 258} L868 ${G}`} stroke={hue(T, "woodD", 0.8)} strokeWidth="8" />
    <Bunting x0={-20} x1={250} y={G - 340} sag={44} n={6} t={t} T={T} />
    <Floor T={T} k={k} t={t} kind="sand" />
  </g>
);

export default { C: OldTown };
