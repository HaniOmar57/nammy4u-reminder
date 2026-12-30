// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «rays» (نور نازل).
import React from "react";
import { R } from "../random.js";
import { blobs, f1, seq } from "../shapes.js";
import { isLight } from "../colours.js";
import { Glow, Hills, Puff } from "../nature-kit.jsx";
import { grow } from "../motif-kit.jsx";

const Rays = ({ t, T, k }) => {
  const L = isLight(T), c = L ? "#ffdc8c" : T.gold, p = grow(t, 0, 1.6);
  return (
    <g>
      <defs><linearGradient id={k + "b"} gradientUnits="userSpaceOnUse" x1="0" y1="120" x2="0" y2="1000"><stop offset="0" stopColor={c} stopOpacity={L ? 0.95 : 0.6} /><stop offset="1" stopColor={c} stopOpacity="0" /></linearGradient></defs>
      <Glow id={k + "g"} color={L ? "#ffe9ae" : T.gold} cx={540} cy={170} r={520} o={(L ? 0.95 : 0.5) * p} />
      <Hills T={T} y={900} amp={26} d={0.22} k={k + "h"} seed={0.4} c="hillD" /><Hills T={T} y={950} amp={18} d={0.5} k={k + "h2"} seed={2.6} c="hill" />
      {seq(8, (i) => { const a = -47 + i * 13.4 + Math.sin(t * 0.35 + i) * 1.6, w = 2.1 + (i % 3) * 1.1, tip = (q) => `${f1(540 + Math.tan((q * Math.PI) / 180) * 1120)} 1180`; return <path key={i} d={`M${540 + a * 1.1 - 6} 60 L${tip(a - w)} L${tip(a + w)} L${540 + a * 1.1 + 6} 60 Z`} fill={`url(#${k}b)`} opacity={f1((0.5 + 0.35 * Math.sin(t * 0.8 + i * 1.7)) * p * 10) / 10} />; })}
      <path d={blobs(seq(34, (i) => { const y = 880 - ((R(k, "my" + i) * 640 + t * (14 + R(k, "ms" + i) * 22)) % 640), x = 540 + (R(k, "mx" + i) - 0.5) * (260 + (y - 200) * 0.9) + Math.sin(t * 0.7 + i) * 12; return [x, y, 2 + R(k, "mr" + i) * 4]; }))} fill={L ? "#e9ad3f" : T.text} opacity={0.7 * p} />
      <Puff T={T} x={210 - 40 * (1 - p) + Math.sin(t * 0.3) * 10} y={214} s={2.15} o={L ? 1 : 0.95} /><Puff T={T} x={880 + 40 * (1 - p) - Math.sin(t * 0.27) * 10} y={206} s={2.3} o={L ? 1 : 0.95} /><Puff T={T} x={540 + Math.sin(t * 0.22) * 14} y={158} s={1.75} o={L ? 1 : 0.95} />
    </g>
  );
};

export default Rays;
