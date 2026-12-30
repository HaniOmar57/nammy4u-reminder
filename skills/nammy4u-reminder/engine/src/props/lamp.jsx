// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «lamp» (عمود ضوء).
import React from "react";
import { random } from "../random.js";
import { blobs, box } from "../shapes.js";
import { Line } from "../prop-kit.jsx";

const Lamp = ({ C, t, k }) => {
  const fl = 0.86 + 0.1 * Math.sin(t * 7 + random(k) * 9) + 0.04 * Math.sin(t * 17);
  return (
    <g>
      <path d={`M-9 0 L-5 -486 L5 -486 L9 0 Z ` + box(-34, -10, 68, 10) + box(-26, -24, 52, 15) + ` M-17 -24 Q-15 -52 -8 -62 L8 -62 Q15 -52 17 -24 Z ` + box(-12, -70, 24, 9) + box(-11, -250, 22, 8) + box(-11, -452, 22, 9) + " " + blobs([[0, -494, 8]])} fill={C.iron} />
      <Line d="M2 -446 Q2 -496 42 -496 M4 -424 Q34 -430 34 -470" c={C.iron} w={7} /><Line d="M4 -40 L3 -440" c={C.metalL} w={2} o={0.35} />
      <path d="M22 -470 L64 -470 L56 -420 L30 -420 Z" fill={C.glow} opacity={fl} /><path d="M36 -462 L50 -462 L48 -428 L38 -428 Z" fill={C.hi} opacity="0.45" />
      <Line d="M22 -470 L30 -420 L56 -420 L64 -470 M43 -470 L43 -420" c={C.iron} w={3.4} /><path d="M14 -468 Q24 -474 30 -486 Q43 -500 56 -486 Q62 -474 72 -468 Z M28 -421 L58 -421 L52 -411 L34 -411 Z" fill={C.iron} />
    </g>
  );
};

const lamp = { C: Lamp, shine: [-446, 190, 0.6, 7, 43], foot: 44 };
export default lamp;
