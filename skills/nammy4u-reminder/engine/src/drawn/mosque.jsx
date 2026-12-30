// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «mosque» (جامع).
import React from "react";
import { R } from "../random.js";
import { blobs, box, f1, seq } from "../shapes.js";
import { isLight, pick, shadeC } from "../colours.js";
import { Bush, Cypress, Glow, Hills, MosqueSil, Palm, Puff, Tree } from "../nature-kit.jsx";
import { grow, Gulls, hero, Line, own } from "../motif-kit.jsx";
import { Sky, stone } from "../mosque-kit.jsx";

const Mosque = ({ t, T, k }) => {
  const H = hero(T), L = isLight(T), p = grow(t, 0, 1.4), way = own(T, "#ead9b4", 0.12), S = stone(T);
  return (
    <g>
      <Sky T={T} k={k} t={t} sun={[846, 268]} /><Glow id={k + "g"} color={pick(T, "#ffe2a0", T.gold)} cx={540} cy={560} r={520} o={pick(T, 0.75, 0.4)} />
      <Puff T={T} x={196 + t * 8} y={300} s={1.35} /><Puff T={T} x={900 - t * 6} y={440} s={1.1} /><Gulls T={T} k={k} t={t} n={6} y={210} spread={190} s={1.35} />
      <Hills T={T} y={800} amp={30} d={0.18} k={k + "a"} seed={0.8} c="hillD" />{seq(6, (i) => <Tree key={i} x={30 + i * 200 + (i > 2 ? 40 : 0)} y={826 + (i % 2) * 8} s={0.34} T={T} d={0.38} t={t} i={i} />)}
      <g transform={`translate(0 ${f1((1 - p) * 120)})`} opacity={p}><MosqueSil x={540} y={856} s={1.12} d={0.48} T={H} k={k} t={t} /><path d={box(272, 850, 536, 16)} fill={S.lt} /><path d={box(252, 864, 576, 18)} fill={S.dk} /></g>
      <Hills T={T} y={900} amp={8} d={0.6} k={k + "b"} seed={1.7} c="grass" />
      <path d="M476 880 L604 880 Q640 980 760 1130 L320 1130 Q440 980 476 880 Z" fill={way} /><Line d="M462 916 L618 916 M444 958 L636 958 M418 1006 L662 1006 M540 882 L540 1130" c={shadeC(H, way, 0.22)} w={3} o={0.5} />
      {[[190, 0.62], [890, 0.62], [404, 0.4], [676, 0.4]].map(([x, s], i) => <Cypress key={i} x={x} y={900 + (i < 2 ? 14 : 2)} s={s} T={H} d={0.6} t={t} i={i} />)}<Palm x={92} y={930} s={0.98} T={H} d={0.66} t={t} /><Palm x={994} y={930} s={1.02} T={H} d={0.66} t={t} i={3} /><Bush x={250} y={934} s={0.9} T={H} d={0.62} /><Bush x={836} y={934} s={0.9} T={H} d={0.62} /><Bush x={344} y={940} s={0.62} T={H} d={0.6} /><Bush x={744} y={940} s={0.62} T={H} d={0.6} />
      <path d={blobs(seq(18, (i) => [i < 9 ? 130 + R(k, "fx" + i) * 260 : 690 + R(k, "fx" + i) * 260, 936 + R(k, "fy" + i) * 50, 5 + R(k, "fr" + i) * 3]))} fill={own(T, "#e59a86", 0.3)} />
    </g>
  );
};

export default Mosque;
