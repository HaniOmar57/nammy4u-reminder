// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «seed» (بذرة).
import React from "react";
import { f1, seq } from "../shapes.js";
import { hue, isLight, mix } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { at, dim, grow, hero, Leaf2, Line, lit, pop } from "../motif-kit.jsx";
import { Soil } from "../tree-kit.jsx";

const Seed = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), y = 640, root = grow(t, 0.35, 1.5), stem = grow(t, 0.9, 1.3), open = pop(t, 1.8, 0.9), c = hue(H, "leaf", 0.5), c2 = hue(H, "leafL", 0.45), top = y + 116 - 296 * stem, sw = Math.sin(t * 1.1) * 4;
  return (
    <g>
      <Glow id={k + "g"} color={L ? "#ffe09a" : T.gold} cx={540} cy={430} r={400} o={(L ? 0.95 : 0.4) * (0.4 + 0.6 * stem)} />
      <path d={seq(9, (i) => { const a = -78 + i * 19.5, P = (q, r) => `${f1(540 + Math.sin((q * Math.PI) / 180) * r)} ${f1(y - Math.cos((q * Math.PI) / 180) * r)}`; return `M${P(a - 1.6, 250)} L${P(a - 3, 430)} L${P(a + 3, 430)} L${P(a + 1.6, 250)} Z`; }).join(" ")} fill={L ? "#ffdf95" : T.gold} opacity={(L ? 0.7 : 0.14) * stem} />
      <Soil T={T} k={k} t={t} y={y} />
      <Line d="M540 792 Q528 860 544 930 Q552 980 540 1060" c={L ? "#f3e0bd" : mix(T.text, "#c9a070", 0.45)} w={10} p={root} /><Line d="M538 850 Q490 876 452 930 M542 880 Q600 896 634 956 M543 940 Q500 960 482 1010 M546 960 Q590 984 604 1030" c={L ? "#f3e0bd" : mix(T.text, "#c9a070", 0.45)} w={6} p={grow(t, 0.9, 1.4)} />
      <Line d={`M540 760 Q${f1(528 + sw)} ${f1((760 + top) / 2)} 540 ${f1(top)}`} c={c} w={15} /><Line d={`M543 756 Q${f1(532 + sw)} ${f1((760 + top) / 2)} 543 ${f1(top + 4)}`} c={c2} w={4} o={0.8} />
      {open > 0 && <g transform={at(540, top + 4, open, sw * 0.6)}><Leaf2 x={0} y={0} a={-64} l={132} w={36} c={c} c2={c2} /><Leaf2 x={0} y={0} a={60} l={146} w={38} c={c} c2={c2} /><Leaf2 x={0} y={0} a={-4} l={62} w={14} c={c2} c2={lit(c2, 0.25)} /></g>}
      <g transform="translate(540 772) rotate(-14)"><path d="M0 -40 C34 -34 40 6 26 28 Q14 42 0 42 Q-14 42 -26 28 C-40 6 -34 -34 0 -40 Z" fill={hue(H, "#8a5a34", 0.5)} /><path d="M6 -38 C36 -30 38 8 25 28 Q16 40 6 41 C24 14 22 -14 6 -38 Z" fill={hue(H, "#c48c56", 0.45)} /><Line d={`M-2 -38 Q-12 ${f1(-10 - 6 * stem)} -4 16`} c={dim("#8a5a34", 0.4)} w={4 + 3 * stem} o={0.7} /></g>
    </g>
  );
};

export default Seed;
