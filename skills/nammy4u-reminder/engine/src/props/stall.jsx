// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «stall» (بسطة سوق).
import React from "react";
import { box, f1, octa, seq } from "../shapes.js";
import { Fruit, Line } from "../prop-kit.jsx";

const Tray = ({ x, C, c, c2 }) => <g transform={`translate(${x} 0)`}><Fruit C={C} c={c} list={seq(5, (i) => [-48 + i * 24, -146, 13])} /><Fruit C={C} c={c2 || c} list={seq(4, (i) => [-36 + i * 24, -162, 13])} /><path d="M-68 -148 L68 -148 L62 -120 L-62 -120 Z" fill={C.woodL} /><Line d="M-64 -136 L64 -136" c={C.woodD} w={2.4} o={0.7} /></g>;
const Stall = ({ C, t }) => {
  const sw = Math.sin(t * 1.4) * 2.4, st = (i, a, b) => `M${f1(-232 + i * 51.6)} -372 L${f1(-232 + (i + 1) * 51.6)} -372 L${f1(-256 + (i + 1) * 56.9)} ${b} L${f1(-256 + i * 56.9)} ${a} Z`;
  return (
    <g>
      <path d={box(-205, -350, 13, 350) + box(192, -350, 13, 350)} fill={C.woodD} />
      <g transform={`rotate(${f1(sw)} -110 -300)`}><Line d="M-110 -300 L-110 -268" c={C.iron} w={3} /><path d="M-126 -268 L-94 -268 L-90 -232 L-130 -232 Z" fill={C.glow} /><path d="M-132 -266 L-88 -266 L-110 -284 Z M-134 -234 L-86 -234 L-92 -226 L-128 -226 Z" fill={C.brass} /><Line d="M-110 -266 L-110 -234" c={C.brassD} w={2.6} /></g>
      <g transform={`rotate(${f1(-sw)} 92 -300)`}><Line d="M92 -300 L92 -272 M62 -272 L122 -272 M62 -272 L50 -236 L74 -236 Z M122 -272 L110 -236 L134 -236 Z" c={C.iron} w={2.6} /><path d="M46 -236 L78 -236 Q74 -224 62 -224 Q50 -224 46 -236 Z M106 -236 L138 -236 Q134 -224 122 -224 Q110 -224 106 -236 Z" fill={C.brass} /></g>
      <Tray x={-140} C={C} c={C.fruitB} /><Tray x={0} C={C} c={C.fruitA} /><Tray x={140} C={C} c={C.fruitC} c2={C.fruitB} />
      <path d={box(-212, -122, 424, 122)} fill={C.wood} /><path d={seq(8, (i) => box(-212 + i * 53, -106, 3, 106)).join(" ")} fill={C.woodD} opacity="0.75" /><path d={box(-212, -106, 40, 106)} fill={C.shade} opacity="0.18" />
      <path d={box(-224, -126, 448, 17)} fill={C.woodD} /><Line d="M-216 -122 L216 -122" c={C.woodL} w={3.4} /><path d="M-150 -109 L150 -109 L150 -60 Q125 -44 100 -60 Q75 -44 50 -60 Q25 -44 0 -60 Q-25 -44 -50 -60 Q-75 -44 -100 -60 Q-125 -44 -150 -60 Z" fill={C.cloth} /><path d={[-100, 0, 100].map((x) => octa(x, -84, 13)).join(" ")} fill={C.rug2} />
      <path d={seq(9, (i) => (i % 2 ? "" : st(i, -304, -304))).join(" ")} fill={C.cloth2} /><path d={seq(9, (i) => (i % 2 ? st(i, -304, -304) : "")).join(" ")} fill={C.cream} />
      <path d={seq(9, (i) => (i % 2 ? "" : `M${f1(-256 + i * 56.9)} -305 q28.4 40 56.9 0 Z`)).join(" ")} fill={C.cloth2} /><path d={seq(9, (i) => (i % 2 ? `M${f1(-256 + i * 56.9)} -305 q28.4 40 56.9 0 Z` : "")).join(" ")} fill={C.cream} />
      <path d="M-232 -372 L232 -372 L234 -362 L-236 -362 Z" fill={C.shade} opacity="0.22" /><path d="M-255 -309 L255 -309 L256 -301 L-256 -301 Z" fill={C.shade} opacity="0.2" />
    </g>
  );
};

const stall = { C: Stall, foot: 232 };
export default stall;
