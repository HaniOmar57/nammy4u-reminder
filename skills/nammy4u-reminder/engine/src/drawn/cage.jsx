// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «cage» (طير يتحرر).
import React from "react";
import { clamp01, ease, f1, seq } from "../shapes.js";
import { isLight, pick } from "../colours.js";
import { Glow, Moon, Puff, Sun } from "../nature-kit.jsx";
import { at, Bird, Gulls, Line, metal, own, Wash } from "../motif-kit.jsx";

const Cage = ({ t, T, k }) => {
  const L = isLight(T), M = metal(T), cx = 396, W = 168, base = 846, sp = 520, ap = 356, sw = Math.sin(t * 1.1) * 1.4, open = ease((t - 0.35) / 0.8), fly = ease((t - 0.9) / 2.6), bx = cx + 40 + fly * 420, by = 690 - fly * 400 - Math.sin(fly * Math.PI) * 60 + Math.sin(t * 2.1) * 10 * fly, f = fly > 0.01 ? Math.sin(t * 13) : 0.15;
  const bar = (q) => `M${f1(cx + q * W)} ${base - 6} L${f1(cx + q * W)} ${sp} C${f1(cx + q * W)} ${sp - 96} ${f1(cx + q * W * 0.42)} ${ap + 22} ${cx} ${ap}`, hoop = (y, r, up) => `M${cx - r} ${y} A${r} ${f1(r * 0.13)} 0 0 ${up ? 1 : 0} ${cx + r} ${y}`;
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={560} y2={1080} c="#cfe3e4" o={0.85} />}<Glow id={k + "g"} color={pick(T, "#ffe09a", T.gold)} cx={800} cy={300} r={420} o={pick(T, 0.95, 0.5)} />{L ? <Sun x={824} y={272} r={64} T={T} k={k} /> : <Moon x={824} y={272} r={54} T={T} k={k} />}
      <Puff T={T} x={196 + t * 6} y={270} s={1.2} /><Puff T={T} x={870 - t * 5} y={520} s={1.35} />
      <g transform={`rotate(${f1(sw)} ${cx} -60)`}>
        <Line d={`M${cx} -60 L${cx} ${ap - 44}`} c={M.d} w={5} /><circle cx={cx} cy={ap - 26} r={18} fill="none" stroke={M.a} strokeWidth="8" />
        <Line d={[-0.86, -0.5, 0, 0.5, 0.86].map(bar).join(" ")} c={M.d} w={4} o={0.55} /><Line d={hoop(sp, W, true) + " " + hoop(680, W, true)} c={M.d} w={5} o={0.6} />
        <Line d={`M${cx - 70} 470 L${cx - 70} 664 M${cx + 70} 470 L${cx + 70} 664 M${cx - 84} 664 L${cx + 84} 664`} c={own(T, "wood", 0.3)} w={8} />
        <ellipse cx={cx} cy={base} rx={W + 22} ry={28} fill={own(T, "woodD", 0.2)} />
        <Line d={[-1, -0.94, -0.72, -0.42, -0.14, 0.14].map(bar).join(" ") + " " + [0.42, 0.72, 0.94, 1].map(bar).join(" ")} c={M.a} w={6} /><Line d={[-1, -0.72, -0.14].map((q) => `M${f1(cx + q * W - 1.6)} ${base - 30} L${f1(cx + q * W - 1.6)} ${sp}`).join(" ")} c={M.l} w={2} o={0.8} />
        <Line d={hoop(sp, W) + " " + hoop(680, W) + " " + hoop(base - 6, W + 4)} c={M.a} w={8} /><path d={`M${cx - 26} ${ap + 14} Q${cx} ${ap - 26} ${cx + 26} ${ap + 14} Z`} fill={M.a} />
        <path d={`M${cx - W - 22} ${base} A${W + 22} 28 0 0 0 ${cx + W + 22} ${base} L${cx + W + 16} ${base + 26} A${W + 16} 28 0 0 1 ${cx - W - 16} ${base + 26} Z`} fill={own(T, "wood", 0.3)} /><Line d={`M${cx - W - 20} ${base + 3} A${W + 20} 28 0 0 0 ${cx + W + 20} ${base + 3}`} c={own(T, "#e0b27c", 0.35)} w={4} />
        {(() => { const x0 = cx + 100, w = 108, r = (open * 118 * Math.PI) / 180, x1 = x0 - w * Math.cos(r) * 1, dy = 20 * Math.sin(r); return <g><Line d={`M${x0} 560 L${f1(x1)} ${f1(560 - dy)} L${f1(x1)} ${f1(800 + dy)} L${x0} 800 Z`} c={M.a} w={8} /><Line d={seq(3, (i) => { const u = (i + 1) / 4, x = x0 + (x1 - x0) * u; return `M${f1(x)} ${f1(560 - dy * u)} L${f1(x)} ${f1(800 + dy * u)}`; }).join(" ") + ` M${x0} 680 L${f1(x1)} 680`} c={M.a} w={5} /></g>; })()}
      </g>
      <g transform={at(bx, by, 0.72 + fly * 0.5, -22 * Math.sin(fly * Math.PI) - 6)}><Bird T={T} f={f} c={own(T, "#fffaf0", 0.6)} c2={own(T, "#9dbccb", 0.5)} /></g>
      {fly > 0.1 && seq(3, (i) => { const u = clamp01((t - 1.5 - i * 0.5) / 3.2); return u > 0 && u < 1 && <path key={i} d="M0 -24 C12 -10 12 10 0 26 C-12 10 -12 -10 0 -24 Z" transform={at(560 + i * 90 + Math.sin(u * 9 + i) * 46, 520 + i * -60 + u * 400, 1, Math.sin(u * 9 + i) * 60)} fill={own(T, "#e4eef2", 0.5)} opacity={f1(Math.min(1, (1 - u) * 4) * 10) / 10} />; })}
      <Gulls T={T} k={k} t={t} n={3} y={220} spread={120} s={1.2} />
    </g>
  );
};

export default Cage;
