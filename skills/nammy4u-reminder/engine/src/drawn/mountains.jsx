// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «mountains» (جبال).
import React from "react";
import { f1 } from "../shapes.js";
import { isLight } from "../colours.js";
import { Hills, Mist, Moon, Peaks, Puff, Sun } from "../nature-kit.jsx";
import { grow, Gulls, Pine, Wash } from "../motif-kit.jsx";

const Mountains = ({ t, T, k }) => {
  const L = isLight(T), rise = (i) => { const p = grow(t, i * 0.22, 1.3); return { transform: `translate(0 ${f1((1 - p) * 190)})`, opacity: p }; };
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={620} y2={1080} c="#d5e5e6" o={0.85} />}
      {L ? <Sun x={770} y={360 - 40 * grow(t, 0, 2)} r={58} T={T} k={k} /> : <Moon x={770} y={320} r={52} T={T} k={k} />}
      {L && <Puff T={T} x={250 + t * 9} y={330} s={1.2} />}<Gulls T={T} k={k} t={t} n={3} y={330} spread={120} s={1.2} />
      <g {...rise(0)}><Peaks T={T} y={800} d={0.24} pts={[[60, 290], [270, 420], [500, 330], [740, 470], [960, 340], [1120, 260]]} /></g>
      <Mist T={T} k={k + "m1"} y={600} h={260} o={0.85} />
      <g {...rise(1)}><Peaks T={T} y={890} d={0.46} pts={[[-30, 250], [170, 330], [400, 460], [620, 290], [850, 370], [1080, 280]]} /></g>
      <Mist T={T} k={k + "m2"} y={740} h={210} o={0.8} />
      <g {...rise(2)}>
        <Hills T={T} y={900} amp={34} d={0.5} k={k + "a"} seed={1} c="hillD" />
        {[[70, 915, 0.62], [150, 930, 0.44], [240, 912, 0.52], [700, 925, 0.5], [790, 905, 0.7], [890, 915, 0.5], [990, 900, 0.66]].map(([x, y, s], i) => <Pine key={i} x={x} y={y} s={s} T={T} d={0.62} t={t} i={i} />)}
        <Hills T={T} y={968} amp={18} d={0.7} k={k + "b"} seed={3} c="hill" />
      </g>
    </g>
  );
};

export default Mountains;
