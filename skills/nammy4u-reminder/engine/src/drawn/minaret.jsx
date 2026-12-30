// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «minaret» (مئذنة).
import React from "react";
import { f1 } from "../shapes.js";
import { Bush, Hills, MosqueSil, Palm, Puff } from "../nature-kit.jsx";
import { grow, Gulls, Halo, hero } from "../motif-kit.jsx";
import { garden, Sky, Tower } from "../mosque-kit.jsx";

const Minaret = ({ t, T, k }) => {
  const H = hero(T), p = grow(t, 0, 1.4);
  return (
    <g>
      <Sky T={T} k={k} t={t} sun={[836, 330]} /><Halo T={T} k={k} y={330} r={420} o={0.7} />
      <Puff T={T} x={240 + t * 8} y={390} s={1.4} /><Puff T={T} x={880 - t * 7} y={520} s={1.2} /><Hills T={T} y={870} amp={24} d={0.2} k={k + "h"} seed={0.9} c="hill" />
      {[[210, 0.5, 0.34], [900, 0.46, 0.3]].map(([x, s, d], i) => <MosqueSil key={i} x={x} y={930} s={s * 0.82} d={d} T={T} k={k + "m" + i} t={t} />)}
      <g transform={`translate(0 ${f1((1 - p) * 160)})`} opacity={p}><Tower x={540} y={966} s={0.94} T={T} k={k} t={t} /></g>
      {garden(T, k, t)}<Palm x={300} y={966} s={0.8} T={H} d={0.62} t={t} /><Palm x={388} y={970} s={0.56} T={H} d={0.6} t={t} i={2} /><Palm x={770} y={968} s={0.72} T={H} d={0.62} t={t} i={4} /><Bush x={660} y={968} s={0.9} T={H} d={0.62} /><Bush x={440} y={970} s={0.8} T={H} d={0.62} />
      <Gulls T={T} k={k} t={t} n={7} y={200} spread={330} s={1.4} />
    </g>
  );
};

export default Minaret;
