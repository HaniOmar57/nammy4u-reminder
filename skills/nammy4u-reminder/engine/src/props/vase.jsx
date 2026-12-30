// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «vase» (مزهرية ورد).
import React from "react";
import { random } from "../random.js";
import { blobs, f1, octa, seq } from "../shapes.js";
import { blade, Line, petal } from "../motif-kit.jsx";

const Vase = ({ C, t, k }) => {
  const q = random(k) * 6, st = [[-34, -190, "red"], [34, -196, "fruitA"], [0, -232, "cream"], [-62, -146, "fruitA"], [62, -150, "red"]];
  return (
    <g>
      {st.map(([x, y, c], i) => { const w = Math.sin(t * 1.1 + q + i) * 1.6; return <g key={i} transform={`rotate(${f1(w)} 0 -96)`}><Line d={`M0 -96 Q${f1(x * 0.3)} ${f1((y - 96) / 2)} ${x} ${y}`} c={C.leafD} w={5} /><path d={blade(x * 0.55, (y - 96) / 2 - 10, x < 0 ? -70 : 70, 36, 9)} fill={i % 2 ? C.leaf : C.leafD} /><path d={seq(7, (j) => petal(x, y, j * 51.4 + i * 20, 25, 11)).join(" ")} fill={C[c]} /><path d={blobs([[x, y, 8]])} fill={c === "fruitA" ? C.red : C.goldD} /></g>; })}
      <path d="M-24 -112 L24 -112 Q18 -92 30 -78 C54 -52 48 -14 26 0 L-26 0 C-48 -14 -54 -52 -30 -78 Q-18 -92 -24 -112 Z" fill={C.teal} /><path d="M-24 -112 L-10 -112 Q-8 -92 -16 -78 C-34 -52 -30 -14 -8 0 L-26 0 C-48 -14 -54 -52 -30 -78 Q-18 -92 -24 -112 Z" fill={C.shade} opacity="0.24" />
      <path d={octa(2, -44, 21)} fill={C.rug2} /><path d={octa(2, -44, 11)} fill={C.teal} /><Line d="M-28 -112 L28 -112" c={C.brass} w={7} /><Line d="M37 -58 Q42 -38 34 -18" c={C.hi} w={4} o={0.5} />
    </g>
  );
};

const vase = { C: Vase, foot: 44 };
export default vase;
