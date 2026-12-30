// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «qalam» (قلم قصب).
import React from "react";
import { ease, f1, octa, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { at, Foot, Halo, Line, metal, Motes, own, pop, Table } from "../motif-kit.jsx";

const INK = seq(61, (i) => { const u = i / 60; return [830 - u * 560, 640 + Math.sin(u * Math.PI * 2.5 + 0.5) * 78 * (1 - u * 0.22) - u * 24]; });
const Qalam = ({ t, T, k }) => {
  const L = isLight(T), M = metal(T), p = ease((t - 0.5) / 2.2), n = p * 60, tip = (() => { const i = Math.min(59, Math.floor(n)), f = n - i; return [INK[i][0] + (INK[i + 1][0] - INK[i][0]) * f, INK[i][1] + (INK[i + 1][1] - INK[i][1]) * f]; })(), paper = own(T, "#fffaf0", 0.5), edge = own(T, "#d9b06a", 0.4), ink = L ? "#2c4a3c" : mix(paper, "#1d2f28", 0.86), reed = own(T, "#c99552", 0.4), reedD = own(T, "#8f6230", 0.3), reedL = own(T, "#ecc98e", 0.45);
  const lift = ease((t - 2.9) / 0.8), px = tip[0] + 70 * lift, py = tip[1] - 90 * lift + Math.sin(t * 1.4) * 5 * lift, wob = p > 0 && p < 1 ? Math.sin(n * 0.5) * 3 : 0;
  const wd = (i) => { const a = INK[Math.max(0, i - 1)], b = INK[Math.min(60, i + 1)], q = Math.atan2(b[1] - a[1], b[0] - a[0]); return (4 + 15 * Math.abs(Math.sin(q - 0.7))) * Math.min(1, i / 5, (61 - i) / 6); };
  const last = Math.floor(n), up = seq(last + 1, (i) => `${f1(INK[i][0] - wd(i) * 0.5)} ${f1(INK[i][1] - wd(i))}`), dn = seq(last + 1, (i) => `${f1(INK[last - i][0] + wd(last - i) * 0.5)} ${f1(INK[last - i][1] + wd(last - i))}`);
  return (
    <g>
      <Halo T={T} k={k} x={540} y={520} r={520} /><Table T={T} y={420} c="#a9733f" />
      <path d="M176 470 L904 470 L1000 900 L80 900 Z" fill="#000000" opacity="0.16" transform="translate(12 16)" /><path d="M176 470 L904 470 L1000 900 L80 900 Z" fill={paper} /><path d="M204 492 L876 492 L960 876 L120 876 Z" fill="none" stroke={edge} strokeWidth="6" /><path d="M218 504 L862 504 L942 864 L138 864 Z" fill="none" stroke={edge} strokeWidth="2.5" />
      <path d={[[236, 522], [844, 522], [168, 844], [912, 844]].map(([x, y]) => octa(x, y, 17)).join(" ")} fill={own(T, "#4f8f86", 0.4)} /><Line d="M212 748 L868 748 M202 800 L878 800" c={edge} w={2.4} o={0.55} />
      {last > 1 && <path d={`M${up.join(" L")} L${dn.join(" L")} Z`} fill={ink} />}
      {seq(3, (i) => { const o = pop(t, 2.75 + i * 0.2, 0.4); return o > 0 && <path key={i} d="M0 -15 L15 0 L0 15 L-15 0 Z" transform={at(500 + i * 40, 776 - (i % 2) * 6, o, 8)} fill={ink} />; })}
      <g transform="translate(930 560)"><Foot x={-4} y={4} rx={104} ry={17} o={0.24} /><path d="M-84 -96 C-104 -40 -96 -10 -70 0 L70 0 C96 -10 104 -40 84 -96 Z" fill={M.a} /><path d="M-84 -96 C-104 -40 -96 -10 -70 0 L-24 0 C-58 -16 -62 -52 -46 -96 Z" fill={M.d} opacity="0.55" /><path d="M-90 -58 Q0 -38 90 -58 L92 -36 Q0 -16 -93 -36 Z" fill={own(T, "#3f8a82", 0.4)} /><path d={seq(6, (i) => octa(-65 + i * 26, -40 + (1 - ((i - 2.5) / 2.5) ** 2) * 9, 8)).join(" ")} fill={M.l} /><ellipse cx={0} cy={-96} rx={84} ry={17} fill={M.l} /><ellipse cx={0} cy={-95} rx={66} ry={12} fill={mix(ink, "#000000", 0.35)} /><path d="M-40 -96 Q0 -88 34 -98 Q4 -100 -40 -96 Z" fill="#ffffff" opacity="0.3" /></g>
      <g transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(34 + wob - lift * 6)})`}><path d="M0 0 L12 -52 L22 -86 L22 -470 Q0 -482 -22 -470 L-22 -92 L-9 -44 Z" fill="#000000" opacity="0.14" transform="translate(20 18)" /><path d="M0 0 L12 -52 L22 -86 L22 -470 Q0 -482 -22 -470 L-22 -92 L-9 -44 Z" fill={reed} /><path d="M-22 -92 L-22 -470 Q-14 -475 -8 -476 L-8 -70 L-11 -52 Z" fill={reedD} opacity="0.7" /><path d="M10 -478 Q16 -475 18 -472 L18 -100 L11 -76 Z" fill={reedL} opacity="0.8" /><path d="M0 0 L12 -52 L-9 -44 Z" fill={ink} /><Line d="M0 -10 L1 -64" c={reedD} w={2.4} /><Line d="M-22 -196 Q0 -186 22 -196 M-22 -204 Q0 -194 22 -204 M-22 -356 Q0 -346 22 -356" c={reedD} w={4} /></g>
      <Motes T={T} k={k} t={t} y={600} w={760} h={420} n={14} o={0.6} />
    </g>
  );
};

export default Qalam;
