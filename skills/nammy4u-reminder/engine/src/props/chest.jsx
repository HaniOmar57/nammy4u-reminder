// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «chest» (صندوق صدقة).
import React from "react";
import { blobs, box, f1 } from "../shapes.js";
import { Line } from "../prop-kit.jsx";

const Chest = ({ C, t }) => {
  const ph = (t * 0.42) % 1, y = -226 + Math.min(1, ph * 1.7) ** 2 * 62, sp = Math.abs(Math.cos(t * 3.2));
  return (
    <g>
      {ph < 0.62 && <g transform={`translate(0 ${f1(y)}) scale(${Math.max(0.2, sp).toFixed(2)} 1)`}><circle r={15} fill={C.gold} /><circle r={9.5} fill="none" stroke={C.goldD} strokeWidth="2.4" /></g>}
      <path d="M-104 -104 Q-102 -164 -46 -166 L46 -166 Q102 -164 104 -104 Z" fill={C.wood} /><path d="M-104 -104 Q-102 -164 -46 -166 L-24 -166 Q-74 -156 -78 -104 Z" fill={C.shade} opacity="0.2" /><Line d="M-94 -128 L94 -128 M-78 -150 L78 -150" c={C.woodD} w={3} o={0.75} />
      <path d="M-28 -170 L28 -170 L28 -160 L-28 -160 Z" fill={C.brassD} /><path d={box(-19, -167, 38, 4)} fill={C.dark} />
      <path d={box(-100, -104, 200, 104)} fill={C.wood} /><path d={box(-100, -104, 28, 104)} fill={C.shade} opacity="0.2" /><Line d="M-96 -70 L96 -70 M-96 -36 L96 -36" c={C.woodD} w={3} o={0.75} /><Line d="M-54 -86 l34 0 M30 -52 l36 0 M-30 -18 l26 0" c={C.woodL} w={2.6} o={0.8} />
      <path d={box(-106, -112, 212, 13) + box(-104, -9, 208, 9) + `M-76 0 L-76 -112 Q-75 -150 -54 -165 L-38 -166 Q-60 -150 -60 -112 L-60 0 Z M60 0 L60 -112 Q60 -150 38 -166 L54 -165 Q75 -150 76 -112 L76 0 Z`} fill={C.brass} /><path d={blobs([-68, 68].flatMap((x) => [[x, -88, 3], [x, -54, 3], [x, -20, 3]]).concat([[-94, -106, 3], [94, -106, 3], [-32, -106, 3], [32, -106, 3]]))} fill={C.brassD} />
      <path d="M-19 -118 L19 -118 L19 -84 Q19 -74 0 -68 Q-19 -74 -19 -84 Z" fill={C.gold} /><path d="M-4 -98 a4.6 4.6 0 1 1 8 0 l3 16 l-14 0 Z" fill={C.dark} /><Line d="M-13 -112 L13 -112" c={C.hi} w={2.6} o={0.5} />
    </g>
  );
};

const chest = { C: Chest, shine: [-120, 190, 0.5, 2, 0], foot: 112 };
export default chest;
