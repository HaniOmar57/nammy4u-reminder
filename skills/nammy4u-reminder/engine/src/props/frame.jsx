// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «frame» (لوحة زخرفة).
import React from "react";
import { blobs, box, octa, seq } from "../shapes.js";
import { Line, petal } from "../motif-kit.jsx";

// a geometric panel for the wall: no writing on it
const Frame = ({ C }) => (
  <g transform="translate(0 -640)">
    <Line d="M-40 -96 L0 -134 L40 -96" c={C.woodD} w={3} /><path d={blobs([[0, -136, 6]])} fill={C.iron} />
    <path d={box(-98, -98, 196, 196)} fill={C.wood} /><path d={box(-98, -98, 196, 9) + box(89, -98, 9, 196)} fill={C.woodL} /><path d={box(-98, 89, 196, 9) + box(-98, -98, 9, 196)} fill={C.woodD} /><path d={box(-80, -80, 160, 160)} fill={C.cream} />
    <path d={octa(0, 0, 72)} fill={C.teal} /><path d={octa(0, 0, 58)} fill={C.rug2} /><path d={seq(8, (i) => petal(0, 0, i * 45, 52, 12)).join(" ")} fill={C.cloth} /><path d={octa(0, 0, 21)} fill={C.red} /><path d={octa(0, 0, 11)} fill={C.rug2} /><path d={[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => octa(x * 66, y * 66, 10)).join(" ")} fill={C.red} />
  </g>
);

const frame = { C: Frame };
export default frame;
