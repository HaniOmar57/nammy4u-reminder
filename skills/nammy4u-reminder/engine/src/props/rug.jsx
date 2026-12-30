// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «rug» (سجادة).
import React from "react";
import { Fringe, Line } from "../prop-kit.jsx";

const Rug = ({ C }) => (
  <g>
    <Line d={Fringe([-200, -168], -1, 46, 11) + " " + Fringe([200, 168], 1, 46, 11)} c={C.cream} w={2.6} />
    <path d="M-200 0 L200 0 L168 -46 L-168 -46 Z" fill={C.rug} /><path d="M-184 -4 L184 -4 L156 -42 L-156 -42 Z" fill={C.rug2} /><path d="M-176 -6 L176 -6 L150 -40 L-150 -40 Z" fill={C.rugD} />
    <path d="M-150 -9 L52 -9 Q104 -12 142 -23 Q100 -35 46 -37 L-130 -37 Z" fill={C.cloth} /><Line d="M-140 -11 L50 -11 Q98 -14 132 -23 Q94 -33 44 -35 L-122 -35" c={C.rug2} w={2.4} /><path d="M-60 -23 L-26 -31 L8 -23 L-26 -14 Z M30 -23 L44 -27 L58 -23 L44 -19 Z M-104 -23 L-90 -27 L-76 -23 L-90 -19 Z" fill={C.rug2} /><path d="M-44 -23 L-26 -27 L-8 -23 L-26 -18 Z" fill={C.rug} />
  </g>
);

const rug = { C: Rug, foot: 208 };
export default rug;
