// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «bench» (مصطبة).
import React from "react";
import { blobs, box } from "../shapes.js";
import { Line } from "../prop-kit.jsx";

const Bench = ({ C }) => (
  <g>
    <Line d="M-132 0 L-128 -82 L-136 -178 M132 0 L128 -82 L136 -178 M-128 -82 L-108 -82 L-104 0 M128 -82 L108 -82 L104 0" c={C.iron} w={9} />
    <path d={box(-162, -180, 324, 17) + box(-162, -156, 324, 17) + box(-162, -132, 324, 17)} fill={C.wood} /><path d={box(-162, -180, 324, 4) + box(-162, -156, 324, 4) + box(-162, -132, 324, 4)} fill={C.woodL} />
    <path d={box(-168, -94, 336, 12)} fill={C.wood} /><path d={box(-170, -82, 340, 10)} fill={C.woodD} /><path d={box(-168, -94, 336, 4)} fill={C.woodL} /><Line d="M-120 -172 l60 0 M20 -148 l70 0 M-90 -124 l40 0 M60 -172 l40 0" c={C.woodD} w={2.2} o={0.55} />
    <Line d="M-140 -112 Q-166 -114 -166 -92 M140 -112 Q166 -114 166 -92" c={C.iron} w={7} /><path d={blobs([-128, 128].flatMap((x) => [[x, -171, 3], [x, -147, 3], [x, -123, 3]]))} fill={C.metalL} />
  </g>
);

const bench = { C: Bench, foot: 150 };
export default bench;
