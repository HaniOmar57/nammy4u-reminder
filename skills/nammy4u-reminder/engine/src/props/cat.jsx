// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «cat» (قطة تشرب).
import React from "react";
import { random } from "../random.js";
import { blobs, f1 } from "../shapes.js";
import { Line } from "../motif-kit.jsx";

// a cat sitting and drinking from a bowl; its eyes are shut, so none are drawn
const Cat = ({ C, t, k }) => {
  const q = random(k) * 5, lap = Math.max(0, Math.sin(t * 5 + q)) * 3, tail = Math.sin(t * 1.3 + q) * 9, ear = Math.sin(t * 0.9 + q) > 0.93 ? 6 : 0;
  return (
    <g>
      <g transform={`rotate(${f1(tail)} 60 -14)`}><Line d="M58 -14 C104 -8 124 -46 100 -76" c={C.fruitA} w={15} /><Line d="M106 -64 Q108 -72 100 -78" c={C.cream} w={13} /></g>
      <path d="M74 0 C94 -34 74 -92 24 -92 C-8 -92 -26 -66 -32 -44 L-40 0 Z" fill={C.fruitA} /><path d="M74 0 C86 -20 84 -48 70 -66 C76 -40 62 -14 34 0 Z" fill={C.woodD} opacity="0.32" /><Line d="M26 -90 Q32 -78 28 -66 M42 -86 Q48 -74 44 -62 M57 -76 Q61 -66 58 -56" c={C.woodD} w={6} o={0.55} />
      <Line d="M-30 -30 L-34 -6 M-14 -28 L-14 -6" c={C.fruitA} w={15} /><path d={blobs([[-38, -5, 12, 6], [-15, -5, 12, 6], [44, -6, 24, 8]])} fill={C.cream} />
      <g transform={`translate(-48 ${f1(-52 + lap)}) rotate(-16)`}><path d={`M-6 -20 L${-8 - ear} -46 L14 -28 Z M14 -26 L34 -44 L32 -14 Z`} fill={C.fruitA} /><path d="M0 -26 L-4 -38 L9 -28 Z M20 -26 L30 -36 L29 -20 Z" fill={C.clayL} /><path d={blobs([[8, -4, 32, 27]])} fill={C.fruitA} /><path d={blobs([[-12, 8, 17, 12]])} fill={C.cream} /><path d="M-26 4 L-18 3 L-21 9 Z" fill={C.red} /><Line d="M10 -30 L10 -18 M20 -28 L18 -17" c={C.woodD} w={4.6} o={0.55} /><Line d="M-8 9 L10 5 M-8 13 L10 14" c={C.dark} w={1.8} o={0.5} /></g>
      <path d="M-118 -26 L-52 -26 Q-54 0 -74 0 L-96 0 Q-116 0 -118 -26 Z" fill={C.clay} /><path d={blobs([[-85, -26, 33, 6]])} fill={C.water} /><Line d={`M${f1(-100 - lap)} -26 Q-85 ${f1(-23)} ${f1(-70 + lap)} -26`} c={C.hi} w={2.4} o={0.7} />
    </g>
  );
};

const cat = { C: Cat, foot: 96 };
export default cat;
