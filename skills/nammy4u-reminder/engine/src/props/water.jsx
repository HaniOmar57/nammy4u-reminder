// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «water» (إبريق ماء).
import React from "react";
import { seq } from "../shapes.js";
import { Line } from "../prop-kit.jsx";

const Water = ({ C }) => (
  <g>
    <Line d="M22 -104 Q64 -112 58 -72 Q54 -46 38 -40" c={C.clayD} w={9} /><path d="M-30 -62 Q-54 -72 -56 -104 L-66 -108 L-60 -116 L-46 -112 Q-44 -86 -24 -80 Z" fill={C.clayD} />
    <path d="M-15 -118 L17 -118 Q14 -98 22 -88 C50 -70 48 -14 24 -4 L26 0 L-24 0 L-22 -4 C-46 -14 -48 -70 -20 -88 Q-12 -98 -15 -118 Z" fill={C.clay} /><path d="M-24 0 L-22 -4 C-46 -14 -48 -70 -20 -88 Q-12 -98 -15 -118 L-6 -118 Q-5 -96 -10 -86 C-30 -62 -28 -16 -4 0 Z" fill={C.shade} opacity="0.2" /><Line d="M31 -62 Q38 -42 29 -22" c={C.clayL} w={5} />
    <Line d="M-35 -58 Q0 -49 38 -58 M-34 -30 Q0 -21 37 -30" c={C.line} w={2.6} o={0.6} /><Line d={"M" + seq(7, (i) => `${-28 + i * 10} ${i % 2 ? -36 : -46}`).join(" L")} c={C.rug2} w={2.8} />
    <path d="M-19 -126 L21 -126 Q25 -121 21 -116 L-19 -116 Q-23 -121 -19 -126 Z" fill={C.clayD} /><ellipse cx={1} cy={-125} rx={17} ry={4} fill={C.water} />
  </g>
);

const water = { C: Water, foot: 42 };
export default water;
