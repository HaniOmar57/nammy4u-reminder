// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «cushions» (مخدّات).
import React from "react";
import { octa } from "../shapes.js";
import { Line } from "../motif-kit.jsx";

const Cushions = ({ C }) => {
  const one = (x, y, a, c, d) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d="M-62 -44 Q0 -58 62 -44 Q74 0 62 44 Q0 56 -62 44 Q-74 0 -62 -44 Z" fill={C[c]} /><path d="M-62 -44 Q-48 -48 -34 -50 Q-46 0 -34 49 Q-48 47 -62 44 Q-74 0 -62 -44 Z" fill={C.shade} opacity="0.2" /><path d={octa(0, 0, 29)} fill={C[d]} /><path d={octa(0, 0, 18)} fill={C[c]} /><path d={octa(0, 0, 8)} fill={C[d]} /><Line d="M-54 -36 Q0 -48 54 -36 M-54 36 Q0 46 54 36" c={C[d]} w={3.4} o={0.9} /><Line d="M-64 -46 l-9 -9 M64 -46 l9 -9 M-64 46 l-9 7 M64 46 l9 7" c={C[d]} w={6} /></g>;
  return <g>{one(-52, -52, -5, "rug", "rug2")}{one(66, -50, 7, "clothL", "rug2")}{one(8, -112, -9, "fruitA", "rugD")}</g>;
};

const cushions = { C: Cushions, foot: 128 };
export default cushions;
