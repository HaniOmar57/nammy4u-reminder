// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «mat» (بساط فقير ووعاء).
import React from "react";
import { blobs } from "../shapes.js";
import { Bowl, Fringe, Line } from "../prop-kit.jsx";

const Mat = ({ C, t }) => (
  <g>
    <Line d={Fringe([-150, -131], -1, 28) + " " + Fringe([150, 131], 1, 28)} c={C.sackD} w={2.6} />
    <path d="M-150 0 L150 0 L131 -28 L-131 -28 Z" fill={C.sack} /><path d="M-124 0 L-104 0 L-91 -28 L-109 -28 Z M-60 0 L-40 0 L-35 -28 L-53 -28 Z M40 0 L60 0 L53 -28 L35 -28 Z M104 0 L124 0 L109 -28 L91 -28 Z" fill={C.rug} opacity="0.9" />
    <Line d="M-144 -9 L144 -9 M-137 -19 L137 -19" c={C.sackD} w={1.8} o={0.6} />
    <g transform="translate(84 -12) scale(0.86)">
      <Bowl C={C} />
      <path d={blobs([[-14, -38, 10, 4], [8, -39, 10, 4], [-2, -43, 10, 4]])} fill={C.gold} opacity={0.75 + 0.25 * Math.sin(t * 2)} /><Line d="M-22 -37 q8 3 16 0 M0 -38 q8 3 16 0 M-10 -42 q8 3 16 0" c={C.goldD} w={1.6} />
    </g>
    <path d={blobs([[18, -9, 9, 3.4]])} fill={C.gold} />
  </g>
);

const mat = { C: Mat, foot: 158 };
export default mat;
