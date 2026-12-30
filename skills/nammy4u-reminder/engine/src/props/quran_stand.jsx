// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «quran_stand» (مصحف على رحل).
import React from "react";
import { f1, octa } from "../shapes.js";
import { Line } from "../motif-kit.jsx";

// an open mushaf on a wooden stand
const QuranStand = ({ C, t }) => {
  const a = f1(2 * Math.max(0, Math.sin(t * 0.8)));
  return (
    <g>
      <path d="M-66 0 L-46 0 L60 -104 L40 -116 Z" fill={C.woodD} /><path d="M66 0 L46 0 L-60 -104 L-40 -116 Z" fill={C.wood} /><path d="M60 -4 L52 -4 L-46 -104 L-40 -110 Z" fill={C.woodL} opacity="0.8" /><path d={octa(0, -52, 13)} fill={C.brassL} />
      <path d="M0 -104 L-84 -146 L-90 -132 L0 -86 L90 -132 L84 -146 Z" fill={C.cloth} /><path d={`M0 -106 Q-40 -146 -82 ${f1(-152 - a)} L-84 -140 Q-40 -132 0 -96 Q40 -132 84 -140 L82 -152 Q40 -146 0 -106 Z`} fill={C.cream} />
      <Line d="M-68 -144 Q-38 -138 -12 -114 M68 -144 Q38 -138 12 -114" c={C.sackD} w={2.2} o={0.7} /><Line d="M0 -106 L0 -92" c={C.sackD} w={2.4} /><path d="M-3 -94 L3 -94 L3 -66 L0 -71 L-3 -66 Z" fill={C.red} />
    </g>
  );
};

const quran_stand = { C: QuranStand, shine: [-130, 150, 0.5, 1.6, 0], foot: 66 };
export default quran_stand;
