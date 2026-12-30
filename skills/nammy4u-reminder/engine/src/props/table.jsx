// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «table» (طاولة عليها خبز).
import React from "react";
import { box, octa } from "../shapes.js";
import { Basket, Bowl, Glass, Line, Steam } from "../prop-kit.jsx";

const Table = ({ C }) => (
  <g>
    <path d="M-138 -62 L-120 -62 L-116 -34 L-122 -6 L-118 0 L-138 0 L-134 -6 L-142 -34 Z M138 -62 L120 -62 L116 -34 L122 -6 L118 0 L138 0 L134 -6 L142 -34 Z" fill={C.woodD} />
    <path d={box(-146, -72, 292, 17)} fill={C.woodD} /><path d="M-162 -88 L162 -88 Q168 -80 160 -71 L-160 -71 Q-168 -80 -162 -88 Z" fill={C.wood} /><Line d="M-150 -85 L150 -85" c={C.woodL} w={3.4} />
    <path d="M-34 -88 L38 -88 L34 -36 L2 -24 L-30 -36 Z" fill={C.cloth2} /><Line d="M-31 -72 L36 -72 M-30 -44 L2 -33 L34 -44" c={C.rug2} w={3} /><path d={octa(2, -56, 9)} fill={C.rug2} />
    <g transform="translate(-86 -87) scale(0.7)"><Basket C={C} /></g><g transform="translate(74 -87) scale(0.82)"><Bowl C={C} food={C.fruitA} /></g><Glass x={20} y={-87} C={C} />
  </g>
);

const table = { C: Table, air: ({ C, t }) => <Steam xs={[66, 80]} y={-122} t={t} C={C} h={60} />, foot: 158 };
export default table;
