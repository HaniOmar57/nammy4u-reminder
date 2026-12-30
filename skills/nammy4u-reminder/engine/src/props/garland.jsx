// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «garland» (حبل زينة).
import React from "react";
import { blobs, f1, octa, seq } from "../shapes.js";
import { bite, Line } from "../motif-kit.jsx";

// a hanging string of crescents, stars and little flags that sways
const sag = (u) => [-330 + 660 * u, -770 + 92 * Math.sin(Math.PI * u)];
const Garland = ({ C, t }) => (
  <g>
    <path d={blobs([[-330, -770, 8], [330, -770, 8]])} fill={C.brass} /><Line d={"M" + seq(25, (i) => sag(i / 24).map(f1).join(" ")).join(" L")} c={C.woodD} w={4} />
    {seq(11, (i) => { const [x, y] = sag((i + 0.5) / 11), w = Math.sin(t * 1.3 + i * 0.8) * 5, c = ["red", "rug2", "teal"][i % 3], m = i % 2; return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(w)})`}>{m ? <g><Line d="M0 0 L0 24" c={C.woodD} w={2.4} />{i % 4 === 1 ? <path d={bite(21, 18, 10, -5)} fill={C.brassL} transform="translate(0 45)" /> : <path d={octa(0, 44, 19)} fill={C.brassL} />}</g> : <g><path d="M-23 0 L23 0 L0 50 Z" fill={C[c]} /><path d="M-23 0 L-8 0 L0 50 Z" fill={C.shade} opacity="0.2" /><path d={octa(0, 15, 7)} fill={C.cream} /></g>}</g>; })}
  </g>
);

const garland = { C: Garland };
export default garland;
