// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «cart» (عربة خشب).
import React from "react";
import { blobs, box, f1, seq } from "../shapes.js";
import { Jar, Line, OpenSack, Sack } from "../prop-kit.jsx";

const Wheel = ({ x, y, r, C }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="none" stroke={C.woodD} strokeWidth={r * 0.17} /><circle r={r * 1.06} fill="none" stroke={C.iron} strokeWidth={r * 0.07} /><circle r={r * 0.9} fill="none" stroke={C.line} strokeWidth="1.6" opacity="0.7" />
    <path d={seq(5, (i) => { const a = (i * Math.PI) / 5, c = Math.cos(a), s = Math.sin(a), n = r * 0.055, R0 = r * 0.9; return `M${f1(c * R0 - s * n)} ${f1(s * R0 + c * n)} L${f1(-c * R0 - s * n)} ${f1(-s * R0 + c * n)} L${f1(-c * R0 + s * n)} ${f1(-s * R0 - c * n)} L${f1(c * R0 + s * n)} ${f1(s * R0 - c * n)} Z`; }).join(" ")} fill={C.wood} />
    <circle r={r * 0.24} fill={C.woodD} /><circle r={r * 0.13} fill={C.woodL} /><circle r={r * 0.05} fill={C.iron} />
  </g>
);
const Cart = ({ C }) => (
  <g>
    <Line d="M-238 -126 L-330 -96" c={C.woodD} w={11} /><Line d="M-330 -96 L-312 -102" c={C.iron} w={15} />
    <g transform="translate(0 -142)"><Sack x={-176} s={0.86} C={C} /><Sack x={-84} s={0.72} C={C} /><Jar x={96} s={0.8} C={C} tall /><Jar x={176} s={0.72} C={C} /><OpenSack x={6} s={0.84} C={C} /></g>
    <path d={box(-206, -90, 11, 90)} fill={C.woodD} />
    <path d={box(-252, -152, 484, 21) + box(-252, -128, 484, 21) + box(-252, -104, 484, 21)} fill={C.wood} /><path d={box(-252, -152, 484, 5) + box(-252, -128, 484, 4) + box(-252, -104, 484, 4)} fill={C.woodL} opacity="0.7" />
    <Line d="M-186 -140 l40 0 M-70 -117 l54 0 M40 -140 l32 0 M120 -94 l44 0 M-160 -94 l30 0 M-30 -94 l24 0" c={C.woodD} w={2.4} o={0.6} />
    <path d={[-246, -130, -14, 102, 212].map((x) => box(x, -158, 14, 78)).join(" ")} fill={C.woodD} /><path d={blobs([-239, -123, -7, 109, 219].flatMap((x) => [[x, -141, 2.8], [x, -117, 2.8], [x, -93, 2.8]]))} fill={C.metalL} />
    <path d={box(-150, -82, 300, 10)} fill={C.woodD} />
    <Wheel x={-126} y={-64} r={60} C={C} /><Wheel x={134} y={-64} r={60} C={C} />
  </g>
);

const cart = { C: Cart, foot: 250 };
export default cart;
