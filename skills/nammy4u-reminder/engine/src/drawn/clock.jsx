// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «clock» (ساعة).
import React from "react";
import { box, clamp01, deg, f1, octa, seq } from "../shapes.js";
import { dim, Foot, Halo, Line, lit, metal, own, Table } from "../motif-kit.jsx";

const Clock = ({ t, T, k }) => {
  const M = metal(T), red = own(T, "#c2503f", 0.55), rd = dim(red, 0.28), rl = lit(red, 0.35), dial = own(T, "#fffaf0", 0.55), ink = own(T, "#4a3a2c", 0.35), m = -50 + t * 74, h = 62 + (t * 74) / 12, ring = clamp01((t - 1.9) * 4) * (1 - clamp01((t - 3.3) * 4)) + clamp01((t - 5.2) * 4) * (1 - clamp01((t - 6.4) * 4)), sh = Math.sin(t * 62) * 3.4 * ring, cx = 540, cy = 520;
  const hand = (a, l, w, c) => <g transform={`rotate(${f1(a)})`}><path d={`M${-w} 26 L${-w * 0.75} ${-l * 0.72} L0 ${-l} L${w * 0.75} ${-l * 0.72} L${w} 26 Q0 36 ${-w} 26 Z`} fill={c} /></g>;
  return (
    <g>
      <Halo T={T} k={k} y={480} r={540} /><Table T={T} y={830} /><Foot x={548} y={866} rx={210} ry={18} o={0.24} />
      {ring > 0 && [-1, 1].map((q) => <Line key={q} d={[0, 1, 2].map((i) => { const r = 312 + i * 40 + ((t * 60) % 20), a0 = deg(-58 + i * 2), a1 = deg(-24 - i * 2); return `M${f1(cx + q * Math.cos(a0) * r)} ${f1(cy - 40 + Math.sin(a0) * r)} A${f1(r)} ${f1(r)} 0 0 ${q > 0 ? 1 : 0} ${f1(cx + q * Math.cos(a1) * r)} ${f1(cy - 40 + Math.sin(a1) * r)}`; }).join(" ")} c={M.a} w={9} o={f1(ring * 7) / 10} />)}
      <g transform={`translate(${f1(sh)} 0) rotate(${f1(sh * 0.4)} ${cx} 860)`}>
        <path d="M384 742 L352 856 Q350 868 364 868 L384 868 L436 780 Z M696 742 L728 856 Q730 868 716 868 L696 868 L644 780 Z" fill={M.d} /><Line d="M420 270 C440 176 640 176 660 270" c={M.d} w={16} />
        {[-1, 1].map((q) => <g key={q} transform={`translate(${cx + q * 128} 268) rotate(${q * 34})`}><path d="M-9 0 L9 0 L9 44 L-9 44 Z" fill={M.d} /><path d="M-86 6 C-86 -88 86 -88 86 6 Z" fill={M.a} /><path d="M-86 6 C-86 -58 -30 -72 -12 -66 C-44 -50 -52 -24 -52 6 Z" fill={M.d} opacity="0.5" /><path d="M30 -54 C56 -42 70 -20 72 -2 L58 -2 C54 -22 46 -38 30 -54 Z" fill={M.l} /><path d="M-92 2 L92 2 L92 14 L-92 14 Z" fill={M.l} /></g>)}
        <g transform={`rotate(${f1(Math.sin(t * 62) * 17 * ring)} 540 290)`}><path d="M534 290 L534 216 L546 216 L546 290 Z" fill={M.d} /><path d={box(516, 196, 48, 26)} fill={M.a} /></g>
        <circle cx={cx} cy={cy} r={292} fill={red} /><path d={`M${cx} ${cy - 292} A292 292 0 0 0 ${cx} ${cy + 292} A330 330 0 0 1 ${cx} ${cy - 292} Z`} fill={rd} opacity="0.75" /><path d="M700 292 A280 280 0 0 1 806 590 A330 330 0 0 0 700 292 Z" fill={rl} opacity="0.9" />
        <circle cx={cx} cy={cy} r={244} fill={M.a} /><circle cx={cx} cy={cy} r={232} fill={dial} /><path d={`M${cx - 164} ${cy - 164} A232 232 0 0 0 ${cx - 30} ${cy + 230} A270 270 0 0 1 ${cx - 164} ${cy - 164} Z`} fill="#7a5a36" opacity="0.1" />
        <path d={octa(cx, cy, 120)} fill={own(T, "#3f8a82", 0.4)} opacity="0.16" /><path d={octa(cx, cy, 84)} fill={dial} />
        <Line d={seq(60, (i) => { if (i % 5 === 0) return ""; const a = deg(i * 6); return `M${f1(cx + Math.sin(a) * 206)} ${f1(cy - Math.cos(a) * 206)} L${f1(cx + Math.sin(a) * 216)} ${f1(cy - Math.cos(a) * 216)}`; }).join(" ")} c={ink} w={3} o={0.55} /><Line d={seq(12, (i) => { if (i % 3 === 0) return ""; const a = deg(i * 30); return `M${f1(cx + Math.sin(a) * 186)} ${f1(cy - Math.cos(a) * 186)} L${f1(cx + Math.sin(a) * 214)} ${f1(cy - Math.cos(a) * 214)}`; }).join(" ")} c={ink} w={9} /><path d={seq(4, (i) => octa(cx + Math.sin((i * Math.PI) / 2) * 192, cy - Math.cos((i * Math.PI) / 2) * 192, 22)).join(" ")} fill={M.a} />
        <g transform={`translate(${cx} ${cy})`}>{hand(h, 118, 11, ink)}{hand(m, 178, 8, ink)}<Line d="M0 34 L0 -192" c={red} w={4} o={0} /><g transform={`rotate(${f1(t * 74 * 6)})`}><Line d="M0 38 L0 -196" c={red} w={4.5} /></g><circle r={17} fill={M.d} /><circle r={9} fill={M.l} /></g>
      </g>
    </g>
  );
};

export default Clock;
