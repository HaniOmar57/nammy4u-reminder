// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «incense» (مبخرة).
import React from "react";
import { blobs, f1, octa, seq } from "../shapes.js";
import { mix } from "../colours.js";
import { Line } from "../motif-kit.jsx";

const Incense = ({ C, t }) => {
  const hot = 0.7 + 0.3 * Math.sin(t * 2.6) * Math.sin(t * 1.7);
  return (
    <g>
      <path d="M-46 0 L46 0 L40 -14 L-40 -14 Z M-34 -14 L34 -14 L18 -62 L-18 -62 Z" fill={C.wood} /><path d="M-46 0 L-22 0 L-20 -14 L-40 -14 Z M-34 -14 L-14 -14 L-8 -62 L-18 -62 Z" fill={C.shade} opacity="0.26" /><path d="M-18 -62 L18 -62 L44 -112 L-44 -112 Z" fill={C.wood} /><path d="M-18 -62 L-7 -62 L-20 -112 L-44 -112 Z" fill={C.shade} opacity="0.26" />
      <path d={blobs([[-18, -114, 14, 9], [6, -117, 16, 10], [26, -113, 12, 8]])} fill={C.dark} /><path d={blobs([[-14, -117, 7, 4], [10, -120, 8, 5]])} fill={mix(C.fruitB, C.glow, hot * 0.5)} />
      <path d="M-44 -112 L-52 -138 L-26 -114 Q0 -106 26 -114 L52 -138 L44 -112 L36 -98 L-36 -98 Z" fill={C.woodL} /><path d={octa(0, -36, 11)} fill={C.brassL} /><Line d="M-38 -11 L38 -11 M-19 -64 L19 -64" c={C.brass} w={4} />
    </g>
  );
};
const Smoke = ({ C, t }) => <g>{seq(3, (i) => { const n = 14, pts = seq(n, (j) => { const u = j / (n - 1); return [(i - 1) * 34 * u * u + Math.sin(u * 6 - t * 1.4 + i * 2) * (3 + 26 * u), -124 - u * (190 - i * 26), 1.5 + 9 * Math.sin(Math.PI * Math.min(1, u * 1.05))]; }); return <path key={i} d={`M${pts.map(([x, y, w]) => `${f1(x - w)} ${f1(y)}`).join(" L")} L${pts.slice().reverse().map(([x, y, w]) => `${f1(x + w)} ${f1(y)}`).join(" L")} Z`} fill={C.hi} opacity={0.34 - i * 0.07} />; })}</g>;

const incense = { C: Incense, air: Smoke, shine: [-118, 90, 0.45, 3, 0], foot: 46 };
export default incense;
