// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «shelf» (رف كتب).
import React from "react";
import { box } from "../shapes.js";
import { Line, Plant } from "../prop-kit.jsx";

const Shelf = ({ C, t }) => {
  const bk = [["cloth", -128, 24, 70], ["red", -103, 20, 84], ["navy", -82, 26, 76], ["rug", -55, 18, 88], ["cream", -36, 22, 66], ["teal", -13, 20, 80]];
  return (
    <g>
      <path d="M-116 -244 L-100 -244 L-100 -236 Q-102 -214 -116 -210 Z M116 -244 L100 -244 L100 -236 Q102 -214 116 -210 Z" fill={C.iron} />
      {bk.map(([c, x, w, h]) => <path key={x} d={box(x, -260 - h, w, h)} fill={C[c]} />)}<path d="M12 -260 L28 -260 L46 -334 L31 -338 Z" fill={C.wood} />
      <path d={bk.map(([, x, w, h]) => box(x, -260 - h * 0.84, w, 4) + box(x, -260 - h * 0.24, w, 4)).join(" ")} fill={C.rug2} opacity="0.9" /><path d={bk.map(([, x, , h]) => box(x, -260 - h, 5, h)).join(" ")} fill={C.shade} opacity="0.2" /><Line d="M36 -326 L43 -324 M22 -272 L30 -270" c={C.rug2} w={4} />
      <g transform="translate(86 -260) scale(0.46)"><Plant C={C} t={t} k="sh" /></g>
      <path d={box(-144, -260, 288, 17)} fill={C.wood} /><path d={box(-144, -260, 288, 5)} fill={C.woodL} /><Line d="M-110 -249 l60 0 M10 -249 l70 0" c={C.woodD} w={2.2} o={0.6} />
    </g>
  );
};

const shelf = { C: Shelf };
export default shelf;
