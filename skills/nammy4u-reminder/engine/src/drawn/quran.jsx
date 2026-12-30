// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «quran» (مصحف).
import React from "react";
import { random } from "../random.js";
import { ease, f1, octa, seq } from "../shapes.js";
import { isLight, mix, pick } from "../colours.js";
import { Foot, grow, Halo, Line, Motes, own } from "../motif-kit.jsx";

// the book: every point of a page by u (from the spine out) and v (from the top down)
const hump = (u) => Math.sin(Math.PI * Math.pow(u, 0.6) * 0.86);
const PG = (q, u, v) => [540 + q * (u * 322 + v * u * 24), 446 - hump(u) * 66 + (296 + hump(u) * 14) * v];
const curve = (q, v, u0, u1, n = 12, dy = 0) => seq(n + 1, (i) => { const [x, y] = PG(q, u0 + ((u1 - u0) * i) / n, v); return `${f1(x)} ${f1(y + dy)}`; }).join(" L");
const panel = (q, u0, u1, v0, v1, dy = 0) => `M${curve(q, v0, u0, u1, 12, dy)} L${curve(q, v1, u1, u0, 12, dy)} Z`;
const LINES = [-1, 1].map((q) => seq(9, (r) => { const v = (q > 0 ? 0.25 : 0.14) + r * (q > 0 ? 0.073 : 0.086); let u = 0.86, d = ""; for (let i = 0; u > 0.2 && i < 9; i++) { const l = 0.06 + random("ql" + q + r + i) * 0.13, e = Math.max(0.16, u - l); d += `M${curve(q, v, q > 0 ? u : 1.02 - u, q > 0 ? e : 1.02 - e, 3)} `; u = e - 0.026; } return d; }).join(" "));
const Quran = ({ t, T, k }) => {
  const L = isLight(T), p = grow(t, 0, 1.2), paper = own(T, "#fdf6e3", 0.55), edge = own(T, "#e4d0a4", 0.4), green = own(T, "#2f6b4f", 0.4), gold = pick(T, "#d9a43e", T.gold), wood = own(T, "wood", 0.25), woodD = own(T, "woodD", 0.2), ink = mix(paper, "#5d4630", 0.55);
  const u = (t - 1.7) % 4.6, f = t > 1.7 && u < 1.5 ? ease(u / 1.5) : -1, a = Math.PI * (1 - f), turn = (v) => (i) => { const q = i / 12, x = Math.cos(a) * (q * 322 + v * q * 24), y = 446 + 296 * v - hump(q) * (52 * Math.abs(Math.cos(a)) + 8) - Math.sin(a) * Math.pow(q, 1.25) * 176; return `${f1(540 + x)} ${f1(y)}`; };
  return (
    <g>
      <Halo T={T} k={k} y={430} r={520} />
      <path d={seq(9, (i) => { const g = -72 + i * 18 + Math.sin(t * 0.4 + i) * 2, P = (q, r) => `${f1(540 + Math.sin((q * Math.PI) / 180) * r)} ${f1(470 - Math.cos((q * Math.PI) / 180) * r)}`; return `M${P(g - 1, 120)} L${P(g - 3.2, 520)} L${P(g + 3.2, 520)} L${P(g + 1, 120)} Z`; }).join(" ")} fill={pick(T, "#ffdf95", T.gold)} opacity={pick(T, 0.55, 0.12) * p} />
      <Foot y={985} rx={330} ry={26} />
      <g transform={`translate(0 ${f1((1 - p) * 90)})`} opacity={p}>
        {[-1, 1].map((q) => { const X = (v) => f1(540 + q * v); return <g key={q}><path d={`M${X(-330)} 690 L${X(-250)} 676 L${X(236)} 928 Q${X(270)} 950 ${X(262)} 986 L${X(178)} 986 Q${X(170)} 966 ${X(142)} 950 Z`} fill={q > 0 ? wood : woodD} /><Line d={`M${X(-250)} 678 L${X(236)} 930`} c={own(T, "#e0b27c", 0.3)} w={5} o={q > 0 ? 0.9 : 0.4} /><path d={octa(540 + q * 118, 902, 17) + " " + octa(540 + q * 66, 872, 11) + " " + octa(540 + q * 168, 932, 11)} fill={q > 0 ? woodD : own(T, "#5d3c26", 0.1)} /></g>; })}
        {[-1, 1].map((q) => <g key={q}><path d={panel(q, 0, 1.075, -0.035, 1.03, 24)} fill={green} /><Line d={`M${curve(q, 1.03, 0, 1.075, 12, 24)} L${PG(q, 1.075, -0.035).map((v, i) => f1(v + i * 24)).join(" ")}`} c={gold} w={4} />{[16, 11, 6].map((d, i) => <path key={d} d={panel(q, 0, 1.03 - i * 0.01, 0, 1, d)} fill={i % 2 ? paper : edge} />)}</g>)}
        {[-1, 1].map((q, i) => <g key={q}>
          <path d={panel(q, 0, 1, 0, 1)} fill={paper} /><path d={panel(q, 0, 0.16, 0, 1)} fill="#7a5a36" opacity="0.14" /><path d={panel(q, 0, 0.06, 0, 1)} fill="#7a5a36" opacity="0.16" />
          <path d={panel(q, 0.1, 0.94, 0.05, 0.95)} fill="none" stroke={green} strokeWidth="9" /><path d={panel(q, 0.075, 0.965, 0.03, 0.97) + " " + panel(q, 0.13, 0.91, 0.08, 0.92)} fill="none" stroke={gold} strokeWidth="2.6" />
          {q > 0 && <g><path d={panel(1, 0.15, 0.89, 0.1, 0.195)} fill={gold} /><path d={panel(1, 0.27, 0.77, 0.115, 0.18)} fill={paper} /><path d={octa(...PG(1, 0.21, 0.148), 9) + " " + octa(...PG(1, 0.83, 0.148), 9)} fill={green} /></g>}
          <Line d={LINES[i]} c={ink} w={5} o={0.8} />
        </g>)}
        {f >= 0 && <g><path d={`M${seq(13, turn(0)).join(" L")} L${seq(13, turn(1)).reverse().join(" L")} Z`} fill={mix(paper, "#c9b58a", 0.34 * Math.sin(a))} /><Line d={`M${seq(13, turn(0)).join(" L")} L${turn(1)(12)} L${seq(13, turn(1)).reverse().join(" L")}`} c={edge} w={3} /></g>}
        <path d={`M534 742 L548 742 L${f1(556 + Math.sin(t * 1.3) * 4)} 862 L${f1(546 + Math.sin(t * 1.3) * 4)} 850 L${f1(536 + Math.sin(t * 1.3) * 4)} 866 Z`} fill={own(T, "#b4402f", 0.45)} />
      </g>
      <Motes T={T} k={k} t={t} y={560} w={560} h={430} n={26} />
    </g>
  );
};

export default Quran;
