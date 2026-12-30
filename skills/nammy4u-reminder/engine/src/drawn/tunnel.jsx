// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «tunnel» (نفق وضوء).
import React from "react";
import { clamp01, deg, ease, f1, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Bush, Glow } from "../nature-kit.jsx";
import { arc, dim, Halo, hero, Line, Motes, own } from "../motif-kit.jsx";

const Tunnel = ({ t, T, k }) => {
  const L = isLight(T), z0 = (t * 0.16) % 1, n = 8, c0 = own(T, "#8a6a48", 0.2), dk = own(T, "#4a3626", 0.12), bright = "#fff6d8", cx = 540, cy = 560, p = ease(t / 1.4);
  const ring = (z) => { const s = Math.pow(0.62, z); return [368 * s, 470 * s, 360 * s]; };
  const A = (w, up, dn) => arc(cx - w, cx + w, cy + dn, cy - up * 0.16, cy - up);
  const col = (z) => { const u = clamp01(z / n); return mix(mix(dk, c0, clamp01(u * 1.8)), bright, Math.pow(u, 1.5)); };
  return (
    <g>
      <Halo T={T} k={k} y={560} r={600} /><defs><clipPath id={k + "tc"}><path d={A(384, 490, 376) + " Z"} /></clipPath></defs>
      <path d={A(384, 490, 376) + " Z"} fill={dk} /><g clipPath={`url(#${k}tc)`}>
        {seq(n + 2, (i) => { const z = i - z0, [w, up, dn] = ring(z), c = col(z), ab = (i + Math.floor(t * 0.16)) % 2; return z > -1 && <g key={i}><path d={A(w * 1.1, up * 1.1, dn * 1.1) + " Z"} fill={dim(c, 0.2 * (1 - clamp01(z / n)))} /><path d={A(w, up, dn) + " Z"} fill={mix(c, bright, 0.12)} /><path d={A(w * 1.05, up * 1.05, dn * 1.05)} fill="none" stroke={mix(ab ? own(T, "#b5583c", 0.25) : own(T, "#e4d0a2", 0.2), bright, Math.pow(clamp01(z / n), 1.3))} strokeWidth={f1(30 * Math.pow(0.62, z))} strokeDasharray={`${f1(34 * Math.pow(0.62, z))} ${f1(34 * Math.pow(0.62, z))}`} /></g>; })}
        <path d={`M${cx - 384} ${cy + 380} L${cx - 14} ${cy + 12} L${cx + 14} ${cy + 12} L${cx + 384} ${cy + 380} Z`} fill={own(T, "#d9c08c", 0.2)} opacity="0.55" /><path d={`M${cx - 120} ${cy + 380} L${cx - 8} ${cy + 10} L${cx + 8} ${cy + 10} L${cx + 120} ${cy + 380} Z`} fill={bright} opacity="0.6" />
        <path d={seq(12, (i) => { const a = deg(i * 30 + 15 + Math.sin(t * 0.4 + i) * 2), c = Math.cos(a), s = Math.sin(a); return `M${cx} ${cy - 20} L${f1(cx + c * 700 - s * 40)} ${f1(cy - 20 + s * 700 + c * 40)} L${f1(cx + c * 700 + s * 40)} ${f1(cy - 20 + s * 700 - c * 40)} Z`; }).join(" ")} fill={bright} opacity={0.1 + 0.05 * p} /><Glow id={k + "lt"} color="#ffffff" cx={cx} cy={cy - 16} r={120 + 220 * p} o={0.98} />
        <Motes T={T} k={k} t={t} y={940} w={620} h={760} n={26} c="#fff6d8" o={0.85} r={5} />
      </g>
      <Line d={A(398, 506, 376)} c={own(T, "#ecdcb4", 0.2)} w={36} /><path d={A(398, 506, 376)} fill="none" stroke={own(T, "#b79a66", 0.14)} strokeWidth="36" strokeDasharray="4 58" /><Line d={A(420, 530, 376)} c={own(T, "#fbf1d8", 0.3)} w={7} /><Bush x={132} y={948} s={1.2} T={hero(T)} d={0.6} /><Bush x={950} y={948} s={1.1} T={hero(T)} d={0.6} />
    </g>
  );
};

export default Tunnel;
