// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «lantern» (فانوس).
import React from "react";
import { random } from "../random.js";
import { box, f1, octa } from "../shapes.js";
import { Line } from "../prop-kit.jsx";

const Lantern = ({ C, t, k }) => {
  const fl = 0.86 + 0.14 * Math.sin(t * 6 + random(k) * 7), sx = Math.sin(t * 9 + random(k) * 5) * 1.6;
  return (
    <g>
      <path d="M-28 -14 L-38 -92 L38 -92 L28 -14 Z" fill={C.glow} opacity={fl} /><path d="M-28 -14 L-38 -92 L-20 -92 L-14 -14 Z" fill={C.teal} opacity="0.62" /><path d="M28 -14 L38 -92 L20 -92 L14 -14 Z" fill={C.red} opacity="0.55" />
      <path d={`M0 -24 Q-11 -34 ${f1(sx)} -58 Q11 -36 0 -24 Z`} fill={C.fruitA} /><path d={`M0 -25 Q-5 -32 ${f1(sx * 0.6)} -44 Q5 -33 0 -25 Z`} fill={C.hi} opacity="0.85" /><path d={box(-7, -26, 14, 12)} fill={C.cream} />
      <Line d="M-28 -14 L-38 -92 M28 -14 L38 -92 M-14 -14 L-20 -92 M14 -14 L20 -92 M-20 -78 Q-14 -90 0 -92 Q14 -90 20 -78 M-36 -78 Q-30 -88 -20 -78 M36 -78 Q30 -88 20 -78" c={C.brass} w={4.4} />
      <path d="M-34 0 L34 0 L30 -15 L-30 -15 Z M-44 -90 L44 -90 L38 -102 L-38 -102 Z M-34 -102 Q-32 -122 -10 -128 L-6 -138 L6 -138 L10 -128 Q32 -122 34 -102 Z" fill={C.brass} /><path d="M-34 0 L-14 0 L-13 -15 L-30 -15 Z M-34 -102 Q-32 -122 -10 -128 L-4 -128 Q-18 -120 -18 -102 Z" fill={C.shade} opacity="0.26" /><Line d="M20 -108 Q18 -118 10 -122 M-24 -8 L26 -8" c={C.brassL} w={2.8} /><path d={octa(4, -113, 6)} fill={C.brassL} />
      <circle cy={-147} r={9} fill="none" stroke={C.brass} strokeWidth="4.6" />
    </g>
  );
};

const lantern = { C: Lantern, shine: [-56, 170, 0.65, 6, 0], foot: 42 };
export default lantern;
