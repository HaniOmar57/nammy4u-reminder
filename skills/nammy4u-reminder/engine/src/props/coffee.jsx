// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «coffee» (دلة وفناجين).
import React from "react";
import { blobs, box, octa } from "../shapes.js";
import { Line } from "../motif-kit.jsx";

const Coffee = ({ C }) => {
  const cup = (x) => <g transform={`translate(${x} -18)`}><path d="M-14 -24 L14 -24 Q13 -4 7 0 L-7 0 Q-13 -4 -14 -24 Z" fill={C.cream} /><path d="M-14 -24 L-6 -24 Q-7 -6 -4 0 L-7 0 Q-13 -4 -14 -24 Z" fill={C.shade} opacity="0.16" /><path d={blobs([[0, -24, 12, 3]])} fill={C.woodD} /><Line d="M-12 -13 Q0 -9 12 -13" c={C.brass} w={2.6} /></g>;
  return (
    <g>
      <path d="M-112 -20 L112 -20 L98 -5 L-98 -5 Z" fill={C.brass} /><path d="M-116 -26 L116 -26 L112 -16 L-112 -16 Z" fill={C.brassL} /><path d={box(-70, -5, 14, 5) + box(56, -5, 14, 5)} fill={C.brassD} />
      <g transform="translate(-44 -24)"><Line d="M34 -92 C70 -90 72 -42 32 -30" c={C.brassD} w={9} /><path d="M-26 -78 C-52 -84 -58 -104 -76 -112 L-62 -92 C-52 -76 -44 -58 -28 -52 Z" fill={C.brass} /><path d="M-20 -104 L20 -104 C16 -84 24 -74 34 -56 C46 -30 38 -8 28 0 L-28 0 C-38 -8 -46 -30 -34 -56 C-24 -74 -16 -84 -20 -104 Z" fill={C.brass} /><path d="M-20 -104 L-8 -104 C-8 -84 -16 -72 -20 -56 C-28 -30 -20 -8 -10 0 L-28 0 C-38 -8 -46 -30 -34 -56 C-24 -74 -16 -84 -20 -104 Z" fill={C.shade} opacity="0.25" /><path d="M-24 -104 L24 -104 Q18 -128 5 -134 L4 -150 L-4 -150 L-5 -134 Q-18 -128 -24 -104 Z" fill={C.brassD} /><path d={blobs([[0, -153, 6]])} fill={C.brassL} /><Line d="M27 -48 Q36 -26 27 -10" c={C.brassL} w={5} /><path d={octa(0, -34, 13)} fill={C.brassD} /></g>
      {cup(34)}{cup(78)}
    </g>
  );
};

const coffee = { C: Coffee, foot: 106 };
export default coffee;
