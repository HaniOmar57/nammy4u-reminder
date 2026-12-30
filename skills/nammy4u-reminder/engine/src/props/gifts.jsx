// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «gifts» (هدايا).
import React from "react";
import { blobs, box, f1 } from "../shapes.js";

const Bow = ({ x, y, s = 1, c, d }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 C-14 -30 -46 -34 -46 -14 C-46 0 -18 4 0 0 Z M0 0 C14 -30 46 -34 46 -14 C46 0 18 4 0 0 Z" fill={c} /><path d="M-8 -4 C-18 -20 -36 -24 -36 -13 C-34 -4 -18 -2 -8 -4 Z M8 -4 C18 -20 36 -24 36 -13 C34 -4 18 -2 8 -4 Z" fill={d} /><path d={blobs([[0, -2, 8, 7]])} fill={c} /></g>;
const Gifts = ({ C, t }) => {
  const b = Math.sin(t * 1.4) * 0.8;
  const one = (x, y, w, h, c, r) => <g key={x + "" + y}><path d={box(x - w / 2, y - h, w, h)} fill={C[c]} /><path d={box(x - w / 2, y - h, w * 0.2, h)} fill={C.shade} opacity="0.22" /><path d={box(x - 9, y - h, 18, h)} fill={C[r]} /><path d={box(x - w / 2 - 5, y - h - 16, w + 10, 20)} fill={C[c]} /><path d={box(x - w / 2 - 5, y - h - 16, w + 10, 5)} fill={C.hi} opacity="0.32" /><path d={box(x - 10, y - h - 16, 20, 20)} fill={C[r]} /></g>;
  return <g>{one(-46, 0, 108, 84, "teal", "rug2")}<g transform={`rotate(${f1(b)} -46 -100)`}><Bow x={-46} y={-100} c={C.rug2} d={C.goldD} /></g>{one(62, 0, 82, 118, "red", "cream")}<g transform={`rotate(${f1(-b)} 62 -134)`}><Bow x={62} y={-134} s={0.86} c={C.cream} d={C.sackD} /></g>{one(4, 0, 66, 46, "fruitA", "clothL")}<Bow x={4} y={-62} s={0.62} c={C.clothL} d={C.leafD} /></g>;
};

const gifts = { C: Gifts, foot: 112 };
export default gifts;
