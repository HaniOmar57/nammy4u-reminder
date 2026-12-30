// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «pouch» (صرّة نقود).
import React from "react";
import { blobs, f1, octa } from "../shapes.js";
import { Line } from "../prop-kit.jsx";

const coin = (x, y, rx = 15) => [x, y, rx, rx * 0.36];
const Pouch = ({ C, t }) => {
  const tw = (i) => Math.max(0, Math.sin(t * 2.4 + i * 2.1)), star = (x, y, r) => `M${x} ${f1(y - r)} Q${x} ${y} ${f1(x + r)} ${y} Q${x} ${y} ${x} ${f1(y + r)} Q${x} ${y} ${f1(x - r)} ${y} Q${x} ${y} ${x} ${f1(y - r)} Z`;
  return (
    <g>
      <path d="M-15 -80 Q-30 -94 -24 -106 Q-12 -98 0 -105 Q12 -98 24 -106 Q30 -94 15 -80 Z" fill={C.clothL} />
      <path d="M-36 0 C-62 -14 -58 -58 -15 -80 L15 -80 C58 -58 62 -14 36 0 Z" fill={C.cloth} /><path d="M-36 0 C-62 -14 -58 -58 -15 -80 L-6 -80 C-36 -56 -40 -20 -16 0 Z" fill={C.shade} opacity="0.22" /><Line d="M-6 -72 Q-18 -56 -20 -38 M6 -72 Q14 -58 14 -42 M14 -72 Q30 -56 34 -36" c={C.line} w={2.6} o={0.55} /><Line d="M36 -48 Q46 -32 40 -16" c={C.clothL} w={5} />
      <Line d="M-17 -81 Q0 -73 17 -81" c={C.gold} w={6} /><Line d="M10 -78 Q26 -72 24 -56 M10 -78 Q32 -84 36 -68" c={C.gold} w={3} /><path d={blobs([[24, -54, 4], [36, -66, 4]]) + " " + octa(0, -36, 11)} fill={C.gold} />
      <path d={blobs([coin(58, -5), coin(58, -11), coin(58, -17), coin(-56, -5), coin(-34, -2, 13), coin(28, -2, 13)])} fill={C.gold} /><Line d="M43 -5 Q58 1 73 -5 M43 -11 Q58 -5 73 -11 M-71 -5 Q-56 1 -41 -5 M-47 -2 Q-34 3 -21 -2 M15 -2 Q28 3 41 -2" c={C.goldD} w={2} /><path d={blobs([[58, -17.6, 9, 3]])} fill={C.brassL} opacity="0.8" />
      {[[-48, -64, 11], [52, -46, 9], [30, -106, 8]].map(([x, y, r], i) => <path key={i} d={star(x, y, r * (0.4 + 0.6 * tw(i)))} fill={C.gold} opacity={tw(i)} />)}
    </g>
  );
};

const pouch = { C: Pouch, shine: [-50, 120, 0.55, 3, 0], foot: 70 };
export default pouch;
