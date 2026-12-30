// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «snowy_town» (بلدة ثلجية).
import React from "react";
import { R } from "../random.js";
import { blobs, seq, W } from "../shapes.js";
import { isLight, pick } from "../colours.js";
import { G, Glow, Hills, TOP } from "../nature-kit.jsx";
import { Cool, Floor, Pine, sky } from "../place-kit.jsx";
import { gableHouse, Lamp, Layer, Smoke } from "../town-kit.jsx";

const SnowyTown = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { moon: false, sun: false, stars: 10, clouds: 2 })}
    <Cool T={T} k={k} />
    <Hills T={T} y={840} amp={46} d={0.2} k={k} c={pick(T, "#dfe7e6", "hill")} /><Hills T={T} y={930} amp={26} d={0.45} k={k} seed={2} c={pick(T, "#eaf0ee", "hill")} />
    {[[20, 0.8], [270, 0.9], [550, 0.8], [790, 0.92], [1060, 0.84]].map(([x, s], i) => <Pine key={"p" + i} x={x} y={G - 20} s={s} T={T} d={0.6} t={t} i={i} snow />)}
    <Layer T={T} items={[[40, 200, 170], [290, 230, 210], [570, 200, 160], [810, 230, 200]].map(([x, w, h], i) => gableHouse({ x, w, h, y: G - 6, d: 0.72, T, k: k + i, t, lit: 0.85, snow: true }))} />
    {isLight(T) && <Glow id={k + "wm"} color="#ffd98a" cx={540} cy={G - 90} r={420} o={0.3} />}
    <Lamp x={530} h={300} T={T} k={k + "sl"} t={t} />
    <Floor T={T} k={k} t={t} kind="snow" />
    <Smoke x={186} y={G - 260} t={t} T={T} /><Smoke x={712} y={G - 250} t={t + 1.5} T={T} />
    <path d={blobs(seq(80, (i) => { const y = TOP + ((R(k, "y" + i) * 1300 + t * (40 + R(k, "s" + i) * 60)) % 1300); return [R(k, "x" + i) * W + Math.sin(t + i) * 16, y, 2 + R(k, "r" + i) * 4.5]; }))} fill={pick(T, "#ffffff", T.text)} opacity={pick(T, 0.95, 0.8)} />
  </g>
);

export default { C: SnowyTown };
