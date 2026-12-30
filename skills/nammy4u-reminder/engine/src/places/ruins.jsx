// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «ruins» (أطلال).
import React from "react";
import { archPath, blobs, box, f1, seq } from "../shapes.js";
import { hue, lightC, shadeC } from "../colours.js";
import { Bush, G, Hills } from "../nature-kit.jsx";
import { Floor, sky } from "../place-kit.jsx";

const Ruins = ({ t, T, k }) => {
  const st = hue(T, "stone", 0.62), dk = shadeC(T, st, 0.22), near = hue(T, "stone", 0.8), nd = shadeC(T, near, 0.24), lt = lightC(T, near, 0.4), cols = [[80, 520], [210, 380], [850, 460], [980, 300]];
  return (
    <g>
      {sky(T, k, t, { sun: { x: 540, y: 760, r: 82 }, moon: { x: 300, y: 260, r: 50 } })}
      <Hills T={T} y={860} amp={34} d={0.18} k={k} c="sandD" /><Hills T={T} y={940} amp={16} d={0.46} k={k} seed={2} c="sand" />
      <path d={archPath(372, 708, 970, 640, 520) + " L640 970 L640 700 Q628 612 540 566 Q452 612 440 700 L440 970 Z"} fill={st} />
      <path d={`M372 970 L372 640 Q374 600 400 588 L404 970 Z M640 970 L640 700 Q632 640 600 606 L620 600 Q664 650 662 720 L662 970 Z`} fill={dk} opacity="0.6" />
      <path d="M404 700 L438 700 M400 770 L440 770 M404 846 L440 846 M400 910 L440 910 M642 736 L706 736 M642 810 L706 810 M642 884 L706 884 M430 610 L456 634 M480 566 L498 594 M600 594 L618 566 M644 632 L672 612 M540 524 L540 566" stroke={dk} strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d={box(360, 950, 360, 32) + box(346, 974, 388, 20)} fill={dk} /><path d={blobs([[416, 562, 30, 18], [452, 540, 22, 15], [388, 590, 18, 20]])} fill={hue(T, "leafD", 0.6)} />
      {cols.map(([x, h], i) => (
        <g key={i}>
          <path d={`M${x - 31} ${G} L${x - 27} ${G - h} L${x + 27} ${G - h} L${x + 31} ${G} Z`} fill={near} /><path d={`M${x - 31} ${G} L${x - 27} ${G - h} L${x - 12} ${G - h} L${x - 14} ${G} Z`} fill={nd} opacity="0.7" />
          <path d={[-6, 6, 18].map((q) => `M${x + q} ${G - h + 8} L${f1(x + q * 1.15)} ${G - 20}`).join(" ")} stroke={nd} strokeWidth="4" opacity="0.7" />
          <path d={seq(Math.floor(h / 100), (j) => `M${x - 29} ${G - 90 - j * 100} Q${x} ${G - 84 - j * 100} ${x + 29} ${G - 90 - j * 100}`).join(" ")} stroke={nd} strokeWidth="4" fill="none" />
          {i % 2 ? <path d={`M${x - 28} ${G - h + 2} l6 -22 l14 6 l12 -30 l12 26 l12 -10 v30 Z`} fill={near} /> : <><path d={`M${x - 46} ${G - h - 26} L${x + 46} ${G - h - 26} L${x + 34} ${G - h + 2} L${x - 34} ${G - h + 2} Z`} fill={near} /><rect x={x - 46} y={G - h - 30} width={92} height={9} fill={lt} /></>}
          <path d={box(x - 44, G - 20, 88, 22) + box(x - 38, G - 32, 76, 14)} fill={near} /><rect x={x - 44} y={G - 20} width={88} height={5} fill={lt} />
        </g>))}
      {[[320, 34, -8], [700, 26, 6], [560, 18, 12]].map(([x, r, a], i) => <g key={i} transform={`rotate(${a} ${x + r} ${G})`}><rect x={x} y={G - r * 1.4} width={r * 3} height={r * 1.5} rx={5} fill={near} /><rect x={x} y={G - r * 1.4} width={r * 3} height={6} rx={3} fill={lt} /><rect x={x} y={G - r * 1.4} width={r * 0.7} height={r * 1.5} rx={5} fill={nd} opacity="0.6" /></g>)}
      <Floor T={T} k={k} t={t} kind="sand" />
      {cols.map(([x, h], i) => <g key={"vn" + i}><path d={"M" + seq(8, (j) => `${f1(x - 30 + Math.sin(j * 1.7 + i) * 24)} ${f1(G - j * (h / 9.5))}`).join(" L")} fill="none" stroke={hue(T, "leafD", 0.85)} strokeWidth="4" strokeLinejoin="round" /><path d={blobs(seq(14, (j) => [x - 30 + Math.sin(j * 0.85 + i) * 24 + ((j % 3) - 1) * 9, G - j * (h / 19), 8 + (j % 3) * 3, 7 + (j % 2) * 3]))} fill={hue(T, "leaf", 0.8)} /></g>)}
      <Bush x={500} y={G} s={0.5} T={T} c="olives" />
    </g>
  );
};

export default { C: Ruins };
