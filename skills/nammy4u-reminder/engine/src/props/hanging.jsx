// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «hanging» (فوانيس معلّقة).
import React from "react";
import { blobs, f1, octa } from "../shapes.js";
import { Line } from "../motif-kit.jsx";

// three lanterns hanging from the ceiling
const HANG = [[-108, -640, 0.92, "teal"], [0, -560, 1.12, "red"], [112, -664, 0.86, "fruitA"]];
const Hanging = ({ C, t }) => (
  <g>{HANG.map(([x, y, s, c], i) => { const w = Math.sin(t * 0.9 + i * 1.9) * 0.8, a = 0.86 + 0.14 * Math.sin(t * 3 + i * 2); return (
    <g key={i} transform={`rotate(${f1(w)} ${x} -1700)`}><Line d={`M${x} -1700 L${x} ${f1(y - 86 * s)}`} c={C.brassD} w={4} /><g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34 -52 C-52 -30 -46 6 -20 22 L20 22 C46 6 52 -30 34 -52 Z" fill={C.glow} opacity={a} /><path d="M-34 -52 C-52 -30 -46 6 -20 22 L-8 22 C-26 4 -28 -30 -14 -52 Z M34 -52 C52 -30 46 6 20 22 L8 22 C26 4 28 -30 14 -52 Z" fill={C[c]} opacity="0.72" />
      <path d="M-40 -48 L40 -48 L34 -58 Q26 -76 7 -80 L5 -90 L-5 -90 L-7 -80 Q-26 -76 -34 -58 Z M-24 20 L24 20 L16 34 L-16 34 Z" fill={C.brass} /><Line d="M0 34 L0 46" c={C.brass} w={4} /><path d={blobs([[0, 50, 6]])} fill={C.brassL} /><path d={octa(0, -14, 12)} fill={C.brassL} /></g></g>); })}</g>
);
const HangLight = ({ t }) => <g>{HANG.map(([x, y, s], i) => { const r = 120 * s; return <g key={i}><defs><radialGradient id={"hgl" + i}><stop offset="0" stopColor="#ffd27a" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient></defs><circle cx={x} cy={y - 14} r={f1(r)} fill={`url(#hgl${i})`} opacity={f1((0.85 + 0.15 * Math.sin(t * 3 + i * 2)) * 100) / 100} /></g>; })}</g>;

const hanging = { C: Hanging, air: HangLight };
export default hanging;
