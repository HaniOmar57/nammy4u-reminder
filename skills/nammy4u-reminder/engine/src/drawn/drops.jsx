// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «drops» (مطر من نور).
import React from "react";
import { R } from "../random.js";
import { f1, seq } from "../shapes.js";
import { hue, isLight, mix } from "../colours.js";
import { Glow, Puff } from "../nature-kit.jsx";
import { at, DROP, grow, Wash } from "../motif-kit.jsx";

const Drops = ({ t, T, k }) => {
  const L = isLight(T), p = grow(t, 0, 0.8), blue = L ? "#79b4c6" : mix(T.text, "#8fc7da", 0.45), gold = L ? "#ecb544" : T.gold, sea = 930;
  const fall = (i, n) => { const sp = 300 + R(k, "s" + i) * 170, y = 250 + ((R(k, "y" + i) * 760 + t * sp) % (sea - 240)), s = 0.5 + R(k, "z" + i) * 0.62; return [70 + ((i + R(k, "x" + i)) / n) * 940, y, s]; };
  const drops = seq(30, (i) => fall(i, 30)), g = (q) => drops.filter((_, i) => (i % 3 === 0) === q);
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={420} y2={1060} c="#d3e4e6" o={0.8} />}
      <Glow id={k + "g"} color={L ? "#ffe6a6" : T.gold} cx={540} cy={300} r={520} o={L ? 0.75 : 0.32} />
      <rect x={-90} y={sea - 10} width={1260} height={260} fill={hue(T, "water", 0.45)} opacity="0.75" />
      {seq(8, (i) => { const per = 1.5 + R(k, "rp" + i), ph = ((t + R(k, "ro" + i) * per) % per) / per, x = 90 + R(k, "rx" + i) * 900, y = sea + 18 + R(k, "ry" + i) * 90; return <ellipse key={i} cx={f1(x)} cy={f1(y)} rx={f1(12 + ph * 100)} ry={f1((12 + ph * 100) * 0.2)} fill="none" stroke={L ? "#ffffff" : T.text} strokeWidth="3" opacity={f1((1 - ph) * 7) / 10} />; })}
      {[[false, blue], [true, gold]].map(([q, c]) => <g key={c} fill={c} opacity={p}>{g(q).map(([x, y, s], i) => <path key={i} d={DROP} transform={at(x, y, s)} />)}</g>)}
      <g fill="#ffffff" opacity={0.6 * p}>{drops.map(([x, y, s], i) => <ellipse key={i} cx={f1(x + 5 * s)} cy={f1(y + 11 * s)} rx={f1(3.4 * s)} ry={f1(6 * s)} />)}</g>
      <Puff T={T} x={250 + Math.sin(t * 0.3) * 16} y={240} s={2} o={0.98} c={L ? "#ffffff" : undefined} /><Puff T={T} x={820 - Math.sin(t * 0.26) * 16} y={228} s={2.2} o={0.98} /><Puff T={T} x={540 + Math.sin(t * 0.2) * 12} y={190} s={2.1} o={0.98} />
    </g>
  );
};

export default Drops;
