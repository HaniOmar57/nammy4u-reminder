// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «well» (بئر بدلو).
import React from "react";
import { box, f1, seq } from "../shapes.js";
import { Line } from "../prop-kit.jsx";

const Well = ({ C, t }) => {
  const by = -176 + 18 * Math.sin(t * 0.8), rows = [[], []];
  seq(4, (r) => { const y = -102 + r * 26, n = 6; seq(n + (r % 2), (i) => { const a = Math.max(-1, -1 + ((i - (r % 2) * 0.5) * 2) / n), b = Math.min(1, -1 + ((i + 1 - (r % 2) * 0.5) * 2) / n), x0 = Math.sin((a * Math.PI) / 2) * 109, x1 = Math.sin((b * Math.PI) / 2) * 109, q = (x) => 9 * Math.cos(((x / 109) * Math.PI) / 2); rows[(i * 7 + r * 3) % 2].push(`M${f1(x0 + 2)} ${f1(y + q(x0))} L${f1(x1 - 2)} ${f1(y + q(x1))} L${f1(x1 - 2)} ${f1(y + 23 + q(x1))} L${f1(x0 + 2)} ${f1(y + 23 + q(x0))} Z`); }); });
  return (
    <g>
      <path d={box(-101, -300, 14, 200) + box(87, -300, 14, 200)} fill={C.woodD} />
      <path d="M-111 -106 L-111 0 Q0 20 111 0 L111 -106 Z" fill={C.stoneD} /><path d={rows[0].join(" ")} fill={C.stone} /><path d={rows[1].join(" ")} fill={C.stoneL} /><path d="M-111 -106 L-111 0 Q-90 5 -66 8 L-66 -100 Z" fill={C.shade} opacity="0.2" />
      <ellipse cy={-108} rx={118} ry={23} fill={C.stoneL} /><ellipse cy={-110} rx={94} ry={15} fill={C.dark} /><path d="M-84 -104 Q0 -86 84 -104 Q0 -112 -84 -104 Z" fill={C.water} opacity="0.55" />
      <path d={box(-112, -246, 236, 13)} fill={C.wood} /><Line d="M122 -240 L142 -240 L142 -214 L160 -214" c={C.iron} w={6} /><Line d="M-14 -247 l4 14 M-6 -247 l4 14 M2 -247 l4 14 M10 -247 l4 14" c={C.sackD} w={4.4} />
      <Line d={`M2 -234 L2 ${f1(by - 14)}`} c={C.sackD} w={3.6} /><Line d={`M-19 ${f1(by)} Q2 ${f1(by - 30)} 23 ${f1(by)}`} c={C.iron} w={3} /><path d={`M-22 ${f1(by)} L26 ${f1(by)} L20 ${f1(by + 38)} L-16 ${f1(by + 38)} Z`} fill={C.wood} /><Line d={`M-20 ${f1(by + 10)} L24 ${f1(by + 10)} M-18 ${f1(by + 28)} L21 ${f1(by + 28)}`} c={C.iron} w={3.4} />
      <path d="M-140 -292 L0 -352 L140 -292 L140 -276 L0 -334 L-140 -276 Z" fill={C.clay} /><Line d={[-1, 1].map((s) => seq(5, (i) => `M${s * (22 + i * 26)} ${f1(-342 + i * 11.2)} l${s * -3} 15`).join(" ")).join(" ")} c={C.clayD} w={3} /><Line d="M-136 -291 L0 -349 L136 -291" c={C.clayL} w={3} o={0.7} /><path d={box(-96, -300, 192, 9)} fill={C.woodD} />
    </g>
  );
};

const well = { C: Well, foot: 122 };
export default well;
