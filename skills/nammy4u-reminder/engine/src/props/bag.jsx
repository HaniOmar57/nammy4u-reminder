// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «bag» (حقيبة سفر).
import React from "react";
import { box } from "../shapes.js";
import { Line } from "../motif-kit.jsx";

// a leather travel bag
const Bag = ({ C }) => (
  <g>
    <Line d="M-26 -108 L-26 -128 Q-26 -138 -16 -138 L16 -138 Q26 -138 26 -128 L26 -108" c={C.woodD} w={9} /><path d="M-82 -110 L82 -110 Q92 -110 92 -100 L92 -8 Q92 0 84 0 L-84 0 Q-92 0 -92 -8 L-92 -100 Q-92 -110 -82 -110 Z" fill={C.wood} /><path d="M-82 -110 L-60 -110 L-60 0 L-84 0 Q-92 0 -92 -8 L-92 -100 Q-92 -110 -82 -110 Z" fill={C.shade} opacity="0.2" />
    <path d={box(-54, -110, 18, 110) + box(36, -110, 18, 110)} fill={C.woodD} /><Line d="M-54 -108 L-54 -2 M-36 -108 L-36 -2 M36 -108 L36 -2 M54 -108 L54 -2 M-90 -72 L90 -72" c={C.line} w={2.6} o={0.6} /><path d={box(-56, -80, 22, 17) + box(34, -80, 22, 17)} fill={C.brassL} /><path d={box(-14, -80, 28, 18)} fill={C.brass} /><path d="M-92 -20 L-72 0 L-84 0 Q-92 0 -92 -8 Z M92 -20 L72 0 L84 0 Q92 0 92 -8 Z M-92 -90 L-72 -110 L-82 -110 Q-92 -110 -92 -100 Z M92 -90 L72 -110 L82 -110 Q92 -110 92 -100 Z" fill={C.woodD} /><Line d="M60 -102 L80 -102" c={C.woodL} w={4} />
  </g>
);

const bag = { C: Bag, foot: 92 };
export default bag;
