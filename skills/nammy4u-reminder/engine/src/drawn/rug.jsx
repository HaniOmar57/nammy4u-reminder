// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «rug» (سجادة صلاة).
import React from "react";
import { archPath, blobs, box, ease, f1, octa, seq } from "../shapes.js";
import { isLight, pick } from "../colours.js";
import { at, Halo, Line, own, pop } from "../motif-kit.jsx";

const RUG = { x: 300, y: 176, w: 480, h: 712 };
const Rug = ({ t, T, k }) => {
  const { x, y, w, h } = RUG, L = isLight(T), p = ease(t / 1.7), hh = Math.max(1, h * p), wine = own(T, "#93392c", 0.4), wineD = own(T, "#6f2720", 0.35), teal = own(T, "#2f6f6a", 0.35), cream = own(T, "#f7e9c8", 0.4), gold = pick(T, "#e0b04e", T.gold), rr = 34 * (1 - p) + 5, roll = p < 0.995;
  const fr = (yy, q) => seq(24, (i) => `M${x + 8 + i * 20.2} ${yy} l${f1(Math.sin(i * 1.7) * 3)} ${q * 26}`).join(" ");
  return (
    <g>
      <Halo T={T} k={k} y={520} r={520} o={0.9} />
      <path d={box(x + 14, y + 16, w, hh)} fill="#000000" opacity="0.13" />
      <Line d={fr(y, -1) + (roll ? "" : " " + fr(y + h, 1))} c={cream} w={4} />
      <defs><clipPath id={k + "rc"}><rect x={x - 4} y={y} width={w + 8} height={hh} /></clipPath></defs>
      <g clipPath={`url(#${k}rc)`}>
        <path d={box(x, y, w, h)} fill={wine} /><path d={box(x + 14, y + 14, w - 28, h - 28)} fill={cream} /><path d={seq(15, (i) => { const X = x + 36 + i * 29.2; return `M${X - 13} ${y + 34} l13 -13 l13 13 l-13 13 Z M${X - 13} ${y + h - 34} l13 -13 l13 13 l-13 13 Z`; }).join(" ") + " " + seq(21, (i) => { const Y = y + 70 + i * 28.6; return `M${x + 21} ${f1(Y)} l13 -13 l13 13 l-13 13 Z M${x + w - 47} ${f1(Y)} l13 -13 l13 13 l-13 13 Z`; }).join(" ")} fill={teal} />
        <path d={box(x + 56, y + 56, w - 112, h - 112)} fill={teal} /><path d={box(x + 56, y + 56, w - 112, h - 112)} fill="none" stroke={gold} strokeWidth="5" />
        <path d={archPath(x + 92, x + w - 92, y + h - 86, y + 300, y + 128) + " Z"} fill={wine} stroke={gold} strokeWidth="6" /><path d={archPath(x + 116, x + w - 116, y + h - 108, y + 306, y + 166) + " Z"} fill={wineD} opacity="0.6" />
        {[x + 98, x + w - 98].map((X) => <g key={X}><path d={octa(X, y + 122, 30)} fill="none" stroke={gold} strokeWidth="4" /><path d={octa(X, y + 122, 15)} fill={cream} /></g>)}
        <Line d={`M540 ${y + 168} L540 ${y + 214}`} c={gold} w={3.4} /><path d={`M516 ${y + 214} L564 ${y + 214} L570 ${y + 236} L558 ${y + 282} L522 ${y + 282} L510 ${y + 236} Z`} fill={gold} /><path d={octa(540, y + 250, 13)} fill={wineD} />
        <path d={octa(540, y + 440, 74)} fill="none" stroke={gold} strokeWidth="5" /><path d={octa(540, y + 440, 52)} fill={teal} /><path d={octa(540, y + 440, 30)} fill={cream} /><circle cx={540} cy={y + 440} r={11} fill={wine} />
        <Line d={`M452 ${y + 560} q44 -40 88 0 q44 -40 88 0 M470 ${y + 590} q35 -30 70 0 q35 -30 70 0`} c={gold} w={4} o={0.8} />
      </g>
      {roll && <g transform={`translate(0 ${f1(y + hh)})`}><path d={`M${x - 6} ${f1(-rr)} L${x + w + 6} ${f1(-rr)} Q${x + w + 14} 0 ${x + w + 6} ${f1(rr)} L${x - 6} ${f1(rr)} Q${x - 14} 0 ${x - 6} ${f1(-rr)} Z`} fill={wineD} /><path d={box(x - 6, -rr * 0.5, w + 12, rr * 0.5)} fill="#ffffff" opacity="0.13" /></g>}
      {(() => { const o = pop(t, 1.7, 0.8); return o > 0 && <g transform={at(846, 700, o, 8 + Math.sin(t * 0.7) * 1.5)}><path d={blobs(seq(27, (i) => { const a = (i / 27) * Math.PI * 2 - Math.PI / 2; return [Math.cos(a) * 62, Math.sin(a) * 100, 11]; }))} fill={own(T, "#b5702e", 0.5)} /><path d={blobs(seq(27, (i) => { const a = (i / 27) * Math.PI * 2 - Math.PI / 2; return [Math.cos(a) * 62 + 3, Math.sin(a) * 100 - 3, 3.4]; }))} fill="#ffe9bd" opacity="0.75" /><Line d="M0 104 L0 150" c={gold} w={5} /><path d="M-11 148 L11 148 L16 206 L-16 206 Z" fill={teal} /><path d="M-11 148 L11 148 L12 158 L-12 158 Z" fill={gold} /></g>; })()}
    </g>
  );
};

export default Rug;
