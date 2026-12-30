// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «village» (قرية).
import React from "react";
import { R } from "../random.js";
import { blobs, box, seq, W } from "../shapes.js";
import { hue } from "../colours.js";
import { Cypress, G, Hills, Tree } from "../nature-kit.jsx";
import { Floor, sky, Things } from "../place-kit.jsx";
import { gableHouse, Layer, Smoke } from "../town-kit.jsx";
import crate from "../props/crate.jsx";
import sacks from "../props/sacks.jsx";

const Village = ({ t, T, k }) => (
  <g>
    {sky(T, k, t)}
    <Hills T={T} y={830} amp={56} d={0.14} k={k} />
    <Hills T={T} y={940} amp={36} d={0.38} k={k} seed={2} />
    <path d={blobs(seq(16, (i) => [R(k, "hx" + i) * W, 905 + R(k, "hy" + i) * 60, 10 + R(k, "hr" + i) * 12]))} fill={hue(T, "leafD", 0.42)} />
    <Cypress x={300} y={G - 44} s={0.74} T={T} d={0.6} t={t} /><Cypress x={352} y={G - 44} s={0.56} T={T} d={0.6} t={t} i={2} />
    <Layer T={T} items={[gableHouse({ x: 110, w: 180, h: 140, y: G - 40, d: 0.72, T, k: k + "1", t }), gableHouse({ x: 640, w: 200, h: 150, y: G - 40, d: 0.72, T, k: k + "2", t })]} />
    {[[50, 0.78], [450, 0.86], [560, 0.66], [930, 0.98]].map(([x, s], i) => <Tree key={i} x={x} y={G - 40} s={s} T={T} d={0.72} t={t} i={i} />)}
    <rect x={-80} y={G - 42} width={W + 160} height={46} fill={hue(T, "grassD", 0.7)} />
    <path d={`M170 ${G - 42} Q190 ${G - 14} 120 ${G + 4} L210 ${G + 4} Q236 ${G - 16} 212 ${G - 42} Z M720 ${G - 42} Q730 ${G - 14} 690 ${G + 4} L790 ${G + 4} Q780 ${G - 16} 762 ${G - 42} Z`} fill={hue(T, "earth", 0.7)} />
    <path d={seq(24, (i) => `M${-20 + i * 48} ${G + 2} L${-20 + i * 48} ${G - 66} L${-14 + i * 48} ${G - 74} L${-8 + i * 48} ${G - 66} L${-8 + i * 48} ${G + 2} Z`).join(" ") + box(-40, G - 56, W + 80, 8) + box(-40, G - 26, W + 80, 8)} fill={hue(T, "white", 0.86)} />
    <Floor T={T} k={k} t={t} kind="grass" />
    <Smoke x={250} y={G - 266} t={t} T={T} /><Smoke x={792} y={G - 280} t={t + 1.3} T={T} />
    <Things of={{ crate, sacks }} list={[{ what: "crate", x: 990 }, { what: "sacks", x: 80 }]} t={t} T={T} k={k + "th"} />
  </g>
);

export default { C: Village };
