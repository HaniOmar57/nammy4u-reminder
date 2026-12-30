// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «sufra» (سفرة طعام).
import React from "react";
import { blobs } from "../shapes.js";
import { Bowl, Glass, Loaf, Steam } from "../prop-kit.jsx";

const Sufra = ({ C }) => (
  <g>
    <ellipse cy={-6} rx={256} ry={37} fill={C.rug} /><ellipse cy={-7} rx={240} ry={32} fill="none" stroke={C.rug2} strokeWidth="4" strokeDasharray="13 9" /><ellipse cy={-9} rx={218} ry={26} fill={C.cream} /><ellipse cy={-9} rx={206} ry={23} fill="none" stroke={C.red} strokeWidth="2.6" strokeDasharray="7 7" opacity="0.8" />
    {/* a tray of rice and meat */}
    <ellipse cy={-15} rx={92} ry={15} fill={C.metalD} /><ellipse cy={-19} rx={92} ry={15} fill={C.metalL} /><path d="M-74 -22 Q-46 -56 0 -58 Q46 -56 74 -22 Q0 -4 -74 -22 Z" fill={C.rice} /><path d="M-74 -22 Q-52 -48 -20 -55 Q-44 -36 -40 -16 Q-60 -18 -74 -22 Z" fill={C.shade} opacity="0.12" />
    <path d={blobs([[-24, -46, 15, 9], [12, -52, 17, 10], [36, -38, 14, 8], [-2, -36, 13, 8]])} fill={C.meat} /><path d={blobs([[-28, -49, 5, 2.4], [8, -56, 6, 2.6], [33, -41, 5, 2.2]])} fill={C.breadD} /><path d={blobs([[-46, -30, 4], [-10, -26, 3.6], [22, -26, 4], [52, -28, 3.6], [-34, -34, 3], [48, -42, 3.4]])} fill={C.leaf} /><path d={blobs([[-18, -30, 3], [34, -28, 3], [2, -44, 3]])} fill={C.fruitB} />
    <g transform="translate(-152 -10) scale(0.74)"><Bowl C={C} food={C.fruitA} /></g>
    <Loaf C={C} list={[[150, -16, 36, 9], [142, -26, 34, 9], [156, -36, 32, 9]]} />
    <Glass x={-104} y={-2} C={C} /><Glass x={104} y={0} C={C} />
  </g>
);

const sufra = { C: Sufra, air: ({ C, t }) => <g><Steam xs={[-164, -152, -140]} y={-46} t={t} C={C} /><Steam xs={[-14, 2, 18]} y={-66} t={t + 0.6} C={C} /></g>, foot: 262 };
export default sufra;
