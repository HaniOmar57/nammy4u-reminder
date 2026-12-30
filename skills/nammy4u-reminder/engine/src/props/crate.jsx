// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «crate» (صندوق فواكه).
import React from "react";
import { blobs, box } from "../shapes.js";
import { Fruit, Line } from "../prop-kit.jsx";

const Crate = ({ C }) => (
  <g>
    <Fruit C={C} c={C.fruitA} list={[[-44, -116, 20], [2, -120, 21], [44, -114, 20]]} /><Fruit C={C} c={C.fruitB} list={[[-22, -132, 20], [25, -133, 20]]} /><path d="M2 -140 Q14 -156 30 -152 Q22 -138 2 -140 Z M-44 -134 Q-58 -146 -70 -140 Q-60 -128 -44 -134 Z" fill={C.leaf} />
    <path d={box(-66, -104, 132, 100)} fill={C.dark} /><path d={box(-72, -110, 144, 30) + box(-72, -74, 144, 30) + box(-72, -38, 144, 30)} fill={C.wood} /><path d={box(-72, -110, 144, 5) + box(-72, -74, 144, 5) + box(-72, -38, 144, 5)} fill={C.woodL} opacity="0.8" /><Line d="M-40 -92 l36 0 M14 -58 l30 0 M-30 -22 l40 0 M20 -98 l22 0" c={C.woodD} w={2.4} o={0.7} />
    <path d={box(-74, -114, 17, 114) + box(57, -114, 17, 114)} fill={C.woodD} /><path d={blobs([-65.5, 65.5].flatMap((x) => [[x, -96, 2.8], [x, -60, 2.8], [x, -24, 2.8]]))} fill={C.metalL} />
  </g>
);

const crate = { C: Crate, foot: 84 };
export default crate;
