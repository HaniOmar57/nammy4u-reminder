// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «plain» (سهل مفتوح).
import React from "react";
import { R } from "../random.js";
import { blobs, seq } from "../shapes.js";
import { hue } from "../colours.js";
import { G, Hills, Tree } from "../nature-kit.jsx";
import { Floor, Flowers, sky } from "../place-kit.jsx";

const Plain = ({ t, T, k }) => (
  <g>
    {sky(T, k, t)}
    <Hills T={T} y={880} amp={44} d={0.16} k={k} seed={1} /><Hills T={T} y={950} amp={26} d={0.4} k={k} c="hillD" /><Hills T={T} y={1010} amp={14} d={0.6} k={k} seed={2.6} c="grass" />
    <Tree x={820} y={1000} s={0.72} T={T} d={0.66} t={t} />
    <path d={blobs(seq(9, (i) => [60 + i * 128 + R(k, "b" + i) * 40, 1000 + R(k, "c" + i) * 20, 12 + R(k, "d" + i) * 10]))} fill={hue(T, "leafD", 0.55)} />
    <Floor T={T} k={k} t={t} kind="grass" />
    <Flowers k={k} T={T} />
    <g><path d={blobs([[240, G + 34, 48, 20], [292, G + 40, 28, 13], [760, G + 84, 38, 16]])} fill={hue(T, "stoneD", 0.75)} /><path d={blobs([[248, G + 28, 34, 12], [296, G + 36, 18, 7], [766, G + 79, 26, 9]])} fill={hue(T, "stone", 0.72)} /></g>
  </g>
);

export default { C: Plain };
