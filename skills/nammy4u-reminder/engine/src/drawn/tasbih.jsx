// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «tasbih» (سبحة).
import React from "react";
import { blobs, f1, octa, seq } from "../shapes.js";
import { at, Beams, dim, Halo, Line, metal, Motes, own, pop } from "../motif-kit.jsx";

const Tasbih = ({ t, T, k }) => {
  const M = metal(T), bead = own(T, "#a5562c", 0.5), bd = dim(bead, 0.42), hot = own(T, "#e4a53c", 0.65), sw = Math.sin(t * 0.9) * 1.8, n = 33, cyc = t * 1.55, cur = Math.floor(cyc) % n, fr = cyc % 1;
  // the loop hangs like a drop: 33 beads, a divider after every eleven
  const P = (u) => { const a = -Math.PI / 2 + u * Math.PI * 2, s = Math.sin(a), w = 236 * (1 - 0.3 * ((1 - s) / 2) ** 1.6); return [540 + Math.cos(a) * w, 440 + s * 290]; };
  const spots = seq(n, (i) => { const u = 0.5 + (i + 0.5 + (i >= 11 ? 0.55 : 0) + (i >= 22 ? 0.55 : 0)) / 34.4; return P(u % 1); }), big = pop(t, 0, 0.9);
  return (
    <g>
      <Halo T={T} k={k} y={460} r={560} /><Beams T={T} x={540} y={440} r1={330} r2={450} n={20} step={18} o={0.35} t={t} />
      <g transform={`rotate(${f1(sw)} 540 90) translate(540 440) scale(${f1(big * 1000) / 1000}) translate(-540 -440)`}>
        <Line d={"M" + seq(61, (i) => P(0.5 + i / 60).map(f1).join(" ")).join(" L")} c={M.d} w={5} />
        {spots.map(([x, y], i) => { const past = i <= cur, now = i === cur, z = now ? 1 + 0.24 * Math.sin(Math.PI * fr) : 1, c = past ? hot : bead; return <g key={i} transform={at(x, y, z)}>{now && <circle r={42} fill="#ffe2a0" opacity={f1(5.5 * Math.sin(Math.PI * fr)) / 10} />}<circle r={24.5} fill={c} /><path d="M-24.5 0 A24.5 24.5 0 0 0 17.3 17.3 A30 30 0 0 1 -17.3 -17.3 A24.5 24.5 0 0 0 -24.5 0 Z" fill={past ? M.d : bd} opacity="0.7" /><ellipse cx={8} cy={-10} rx={7} ry={5} fill="#fff3da" opacity="0.85" transform="rotate(35 8 -10)" /></g>; })}
        {[0.5 + 11.27 / 34.4, 0.5 + 22.82 / 34.4].map((u, i) => { const [x, y] = P(u % 1); return <path key={i} d={octa(x, y, 17)} fill={M.l} stroke={M.d} strokeWidth="3" />; })}
        <g transform={`translate(540 730) rotate(${f1(-sw * 1.2 + Math.sin(t * 1.4) * 2)})`}><path d={blobs([[0, 14, 17, 14]])} fill={M.a} /><path d="M-15 26 C-24 52 -18 84 -10 94 L10 94 C18 84 24 52 15 26 Z" fill={bead} /><path d="M-15 26 C-24 52 -18 84 -10 94 L-2 94 C-8 78 -10 50 -5 26 Z" fill={bd} opacity="0.6" /><path d="M-14 92 L14 92 L17 108 L-17 108 Z" fill={M.l} /><path d="M-17 108 L17 108 L30 212 Q0 222 -30 212 Z" fill={own(T, "#3f8a82", 0.5)} /><Line d="M-10 112 L-19 212 M-3 112 L-7 215 M4 112 L6 215 M11 112 L19 212" c={dim(own(T, "#3f8a82", 0.5), 0.3)} w={3} o={0.8} /></g>
      </g>
      <Motes T={T} k={k} t={t} y={760} w={620} h={620} n={20} />
    </g>
  );
};

export default Tasbih;
