// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «mountain_village» (قرية على جبل).
import React from "react";
import { Hills, Mist, Peaks } from "../nature-kit.jsx";
import { Floor, Pine, sky } from "../place-kit.jsx";
import { gableHouse, Layer, Smoke } from "../town-kit.jsx";

const MountainVillage = ({ t, T, k }) => (
  <g>
    {sky(T, k, t)}
    <Peaks T={T} y={860} d={0.12} pts={[[-60, 240], [90, 380], [300, 300], [440, 470], [700, 330], [860, 440], [1120, 280]]} />
    <Peaks T={T} y={900} d={0.34} pts={[[-40, 220], [180, 440], [380, 250], [580, 560], [790, 300], [960, 410], [1130, 220]]} />
    <Mist T={T} k={k + "mm"} y={740 + Math.sin(t * 0.3) * 8} h={200} o={0.75} />
    <Hills T={T} y={920} amp={64} d={0.5} k={k} c="hillD" /><Hills T={T} y={1000} amp={26} d={0.66} k={k} seed={1.8} c="grassD" />
    {[[250, 0.4], [420, 0.44], [500, 0.36], [640, 0.42], [820, 0.44], [1010, 0.5]].map(([x, s], i) => <Pine key={"p" + i} x={x} y={930 + (i % 3) * 16} s={s} T={T} d={0.6} t={t} i={i} />)}
    <Layer T={T} items={[[100, 900, 120], [310, 950, 116], [690, 940, 122], [880, 890, 116]].map(([x, y, w], i) => gableHouse({ x, w, h: w * 0.72, y, d: 0.7, T, k: k + i, t }))} />
    {[[40, 1.1], [980, 1.2], [200, 0.78]].map(([x, s], i) => <Pine key={i} x={x} s={s} T={T} t={t} i={i + 3} />)}
    <Floor T={T} k={k} t={t} kind="grass" />
    <Smoke x={196} y={770} t={t} T={T} /><Smoke x={972} y={760} t={t + 2} T={T} />
  </g>
);

export default { C: MountainVillage };
