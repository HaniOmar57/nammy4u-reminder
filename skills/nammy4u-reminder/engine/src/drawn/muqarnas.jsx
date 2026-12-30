// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «muqarnas» (مقرنصات).
import React from "react";
import { f1, octa, seq } from "../shapes.js";
import { mix } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { grow, Halo, Line, Motes, o1, own } from "../motif-kit.jsx";
import { tile } from "../pattern-kit.jsx";

// muqarnas: rows of niches climbing into an arch
const pointed = (x, y, w, h) => `M${f1(x - w)} ${f1(y + h)} L${f1(x - w)} ${f1(y + h * 0.5)} C${f1(x - w)} ${f1(y + h * 0.22)} ${f1(x - w * 0.36)} ${f1(y + h * 0.12)} ${f1(x)} ${f1(y)} C${f1(x + w * 0.36)} ${f1(y + h * 0.12)} ${f1(x + w)} ${f1(y + h * 0.22)} ${f1(x + w)} ${f1(y + h * 0.5)} L${f1(x + w)} ${f1(y + h)} Z`;
const pointedR = (x, y, w, h) => `M${f1(x)} ${f1(y)} C${f1(x + w * 0.36)} ${f1(y + h * 0.12)} ${f1(x + w)} ${f1(y + h * 0.22)} ${f1(x + w)} ${f1(y + h * 0.5)} L${f1(x + w)} ${f1(y + h)} L${f1(x)} ${f1(y + h)} Z`;
const NICHES = seq(8, (r) => { const w = 122 - r * 9, y = 802 - r * 98, n = 5, xs = seq(2 * n + 1, (i) => 540 + (i - n + (r % 2 ? 0.5 : 0)) * w).filter((x) => Math.abs(x - 540) < 430), h = 176; return { stone: xs.map((x) => pointed(x, y, w / 2, h)).join(" "), hole: xs.map((x) => pointed(x, y + 15, w / 2 - 9, h)).join(" "), dark: xs.map((x) => pointedR(x, y + 15, w / 2 - 9, h)).join(" "), stars: xs.map((x) => octa(x, y + 74, 15 - r * 0.7)).join(" ") }; });
const VAULT = "M176 1100 L176 520 C176 330 420 250 540 96 C660 250 904 330 904 520 L904 1100";
const Muqarnas = ({ t, T, k }) => {
  const C = tile(T), stone = own(T, "#f1dfb6", 0.35);
  return (
    <g>
      <Halo T={T} k={k} y={520} r={640} /><defs><clipPath id={k + "vc"}><path d={VAULT + " Z"} /></clipPath></defs>
      <path d={VAULT + " Z"} fill={C.deep} />
      <g clipPath={`url(#${k}vc)`}>
        {seq(8, (q) => { const r = 7 - q, g = NICHES[r], s = grow(t, 0.15 + r * 0.16, 0.6), on = grow(t, 0.7 + r * 0.2, 0.7) * (0.72 + 0.28 * Math.sin(t * 2 - r * 0.8)), c = [C.teal, C.navy, C.brick][r % 3]; return s > 0 && <g key={r} transform={`translate(0 ${f1((1 - s) * 60)})`} opacity={o1(s * 1.4)}><path d={g.stone} fill={mix(stone, C.d, r * 0.035)} stroke={C.d} strokeWidth="2.6" /><path d={g.hole} fill={mix(c, "#ffd98a", 0.34 * on)} /><path d={g.dark} fill="#0d1f26" opacity="0.26" /><path d={g.stars} fill={mix(C.a, "#fff3c4", on)} /></g>; })}
        <Glow id={k + "mq"} color="#ffdf9a" cx={540} cy={960} r={520} o={0.5 * grow(t, 0.4, 1.2)} />
      </g>
      <Line d={VAULT} c={C.d} w={54} /><Line d={VAULT} c={stone} w={46} /><path d={VAULT} fill="none" stroke={C.teal} strokeWidth="16" strokeDasharray="22 20" /><Line d="M150 1100 L150 512 C150 300 402 236 540 54 C678 236 930 300 930 512 L930 1100" c={C.a} w={7} />
      <Motes T={T} k={k} t={t} y={900} w={620} h={700} n={20} o={0.7} />
    </g>
  );
};

export default Muqarnas;
