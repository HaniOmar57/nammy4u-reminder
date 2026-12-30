// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «mirror» (مرآة يد فيها قلب من نور).
import React from "react";
import { blobs, f1, octa } from "../shapes.js";
import { mix, pick } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { around, Beams, Glints, grow, Halo, Line, metal, Motes, own, petal, pop } from "../motif-kit.jsx";

const oval = (x, y, rx, ry) => `M${f1(x - rx)} ${f1(y)} A${rx} ${ry} 0 1 1 ${f1(x + rx)} ${f1(y)} A${rx} ${ry} 0 1 1 ${f1(x - rx)} ${f1(y)} Z`;
const HEART = "M0 92 C-28 62 -148 -6 -148 -92 C-148 -160 -98 -190 -58 -186 C-28 -183 -8 -162 0 -138 C8 -162 28 -183 58 -186 C98 -190 148 -160 148 -92 C148 -6 28 62 0 92 Z";
// a hand mirror: no face in its glass, only a heart of light
const Mirror = ({ t, T, k }) => {
  const M = metal(T), p = pop(t, 0, 0.9), sw = Math.sin(t * 0.7) * 2.2 + 7, h = grow(t, 0.9, 1.4), beat = 1 + 0.035 * Math.sin(t * 3.1), sh = ((t * 0.3) % 1) * 1000 - 500;
  const g0 = own(T, "#e9f6f6", 0.62), g1 = own(T, "#a9cfd6", 0.5), g2 = own(T, "#6fa3b1", 0.42);
  return (
    <g>
      <Halo T={T} k={k} y={430} r={520} /><Beams T={T} x={540} y={400} r1={330} r2={470} n={18} step={20} o={0.5 * h} t={t} />
      <g transform={`translate(540 860) rotate(${f1(sw)}) scale(${f1(p * 1000) / 1000}) translate(-540 -860)`}>
        <path d="M512 676 C500 720 526 742 520 776 C512 812 504 850 516 892 Q540 922 564 892 C576 850 568 812 560 776 C554 742 580 720 568 676 Z" fill={M.a} />
        <path d="M512 676 C500 720 526 742 520 776 C512 812 504 850 516 892 Q524 904 534 908 C522 860 528 812 536 776 C542 742 524 716 534 676 Z" fill={M.d} opacity="0.6" />
        <Line d="M556 790 C562 822 562 850 556 884" c={M.l} w={6} o={0.9} /><path d={blobs([[540, 912, 17], [540, 768, 11]])} fill={M.l} /><circle cx={540} cy={912} r={8} fill={own(T, "#3f8a82", 0.5)} />
        <path d={around(44, 540, 400, 226, 282, (x, y, a) => petal(x, y, a, 26, 15)).join(" ")} fill={M.d} />
        <path d={"M540 58 C506 82 484 104 482 138 L598 138 C596 104 574 82 540 58 Z"} fill={M.a} /><path d={petal(540, 132, 0, 64, 18) + " " + petal(528, 134, -38, 46, 13) + " " + petal(552, 134, 38, 46, 13)} fill={M.l} /><circle cx={540} cy={128} r={12} fill={own(T, "#b5402f", 0.5)} />
        <path d={oval(540, 400, 234, 290)} fill={M.a} /><path d={oval(540, 400, 222, 278)} fill="none" stroke={M.l} strokeWidth="6" />
        <path d={around(36, 540, 400, 212, 268, (x, y) => octa(x, y, 8)).join(" ")} fill={M.d} /><path d={oval(540, 400, 198, 254)} fill={M.d} />
        <defs><linearGradient id={k + "gl"} gradientUnits="userSpaceOnUse" x1="680" y1="180" x2="400" y2="630"><stop offset="0" stopColor={g0} /><stop offset="0.5" stopColor={g1} /><stop offset="1" stopColor={g2} /></linearGradient><clipPath id={k + "gc"}><path d={oval(540, 400, 188, 244)} /></clipPath></defs>
        <path d={oval(540, 400, 188, 244)} fill={`url(#${k}gl)`} />
        <g clipPath={`url(#${k}gc)`}>
          <Glow id={k + "hg"} color="#ffe7a8" cx={540} cy={420} r={230} o={0.95 * h} />
          <g transform={`translate(540 442) scale(${f1(0.62 * beat * Math.max(0, h) * 1000) / 1000})`}><path d={HEART} fill={mix("#ffd98a", "#fff1c4", 0.35)} /><path d="M66 -168 C104 -172 130 -146 131 -104 C131 -82 122 -60 108 -40 C116 -74 116 -128 66 -168 Z" fill="#fffaf0" /></g>
          <path d={`M${f1(500 + sh)} 120 L${f1(570 + sh)} 120 L${f1(390 + sh)} 680 L${f1(320 + sh)} 680 Z M${f1(600 + sh)} 120 L${f1(622 + sh)} 120 L${f1(442 + sh)} 680 L${f1(420 + sh)} 680 Z`} fill="#ffffff" opacity="0.42" />
        </g>
        <Line d="M392 300 C404 236 440 190 486 170" c="#ffffff" w={9} o={0.7} /><path d={oval(540, 400, 188, 244)} fill="none" stroke={M.line} strokeWidth="3" opacity="0.6" />
      </g>
      <Glints t={t} c={pick(T, "#fff7dc", T.text)} list={[[300, 250, 34], [810, 330, 40], [770, 620, 26], [330, 640, 24], [640, 90, 28]]} /><Motes T={T} k={k} t={t} y={760} w={620} h={560} n={18} />
    </g>
  );
};

export default Mirror;
