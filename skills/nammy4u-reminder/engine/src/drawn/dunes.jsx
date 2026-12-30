// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «dunes» (كثبان).
import React from "react";
import { R } from "../random.js";
import { blobs, f1, seq } from "../shapes.js";
import { hue, isLight, lightC, shadeC } from "../colours.js";
import { Moon, Palm, Puff, Sun } from "../nature-kit.jsx";
import { grow, Gulls, Line, Wash } from "../motif-kit.jsx";

const Dunes = ({ t, T, k }) => {
  const L = isLight(T);
  // a dune: its crest runs down to the viewer; the side to the sun is lit
  const dune = (key, xl, xr, yb, px, py, qx, d) => {
    const c = hue(T, "sand", d), h = yb - py, crestD = `C${px + 40} ${f1(py + h * 0.36)} ${qx - 70} ${f1(py + h * 0.62)} ${qx} ${yb + 90}`;
    return <g key={key}><path d={`M${xl} ${yb} C${f1(xl + (px - xl) * 0.45)} ${yb} ${f1(px - (px - xl) * 0.24)} ${py} ${px} ${py} C${f1(px + (xr - px) * 0.3)} ${f1(py + h * 0.1)} ${f1(px + (xr - px) * 0.6)} ${yb} ${xr} ${yb} L${xr} 1300 L${xl} 1300 Z`} fill={c} /><path d={`M${px} ${py} C${f1(px - (px - xl) * 0.24)} ${py} ${f1(xl + (px - xl) * 0.45)} ${yb} ${xl} ${yb} L${xl} 1300 L${qx} 1300 L${qx} ${yb + 90} C${qx - 70} ${f1(py + h * 0.62)} ${px + 40} ${f1(py + h * 0.36)} ${px} ${py} Z`} fill={shadeC(T, c, L ? 0.2 : 0.3)} /><Line d={`M${px} ${py} ${crestD}`} c={lightC(T, c, 0.55)} w={3} o={0.7} /></g>;
  };
  const p = grow(t, 0, 1.4);
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={600} y2={1080} c="#fbe0b8" o={0.85} />}
      {L ? <Sun x={690} y={400 - 50 * p} r={74} T={T} k={k} /> : <Moon x={690} y={350} r={64} T={T} k={k} />}
      {L && <Puff T={T} x={250 + t * 8} y={300} s={1.2} />}<Gulls T={T} k={k} t={t} n={3} y={330} spread={100} s={1.2} />
      <g transform={`translate(0 ${f1((1 - p) * 120)})`} opacity={p}>
        {dune("a", -90, 640, 690, 250, 560, 330, 0.16)}{dune("b", 250, 1300, 800, 860, 590, 780, 0.2)}
        {dune("c", 120, 1180, 820, 620, 640, 560, 0.42)}
        <Palm x={900} y={824} s={0.62} T={T} d={0.55} t={t} dates={false} /><Palm x={965} y={834} s={0.46} T={T} d={0.52} t={t} i={2} dates={false} />
        {dune("d", -300, 860, 930, 220, 740, 420, 0.62)}{dune("e", 380, 1500, 1000, 980, 850, 760, 0.74)}
        <Line d={seq(9, (i) => `M${620 + i * 24} ${890 + i * 15} q50 -14 110 0 t110 0 t110 0`).join(" ")} c={shadeC(T, hue(T, "sand", 0.74), 0.28)} w={2.4} o={0.4} />
      </g>
      <path d={blobs(seq(26, (i) => { const u = (R(k, "gx" + i) + t * (0.1 + R(k, "gs" + i) * 0.1)) % 1; return [120 + u * 1000, 760 - Math.sin(u * 3) * 90 + R(k, "gy" + i) * 90, 1.4 + R(k, "gr" + i) * 1.8]; }))} fill={L ? "#fff6df" : T.gold} opacity="0.7" />
    </g>
  );
};

export default Dunes;
