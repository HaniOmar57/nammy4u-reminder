// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «bee» (نحل وعسل).
import React from "react";
import { blobs, box, f1, seq } from "../shapes.js";
import { hue, mix, pick } from "../colours.js";
import { at, blade, dim, Foot, grow, Halo, hero, Line, o1, own, P, petal, pop, pt, rib, Table } from "../motif-kit.jsx";

// bees, a comb and a jar filling with honey
const CELLS = seq(5, (r) => seq(5 - Math.abs(r - 2), (c) => [382 + (c - (4 - Math.abs(r - 2)) / 2) * 90, 296 + (r - 2) * 78, r, c])).flat(), hexa = (x, y, s) => "M" + seq(6, (i) => { const [u, v] = P(s, i * 60); return pt([x + u, y + v]); }).join(" L") + " Z";
const COMB = { back: CELLS.map(([x, y]) => hexa(x, y, 62)).join(" "), wax: CELLS.map(([x, y]) => hexa(x, y, 52)).join(" "), hole: CELLS.map(([x, y]) => hexa(x, y, 41)).join(" ") };
const BeeBody = ({ T, t, i, s }) => { const y = own(T, "#f2b632", 0.7), d = own(T, "#4b3120", 0.5), f = Math.sin(t * 46 + i * 2), w = own(T, "#e9f3f4", 0.6); return (
  <g transform={`scale(${s})`}>
    <g transform={`translate(-4 -14) rotate(${f1(-16 + f * 13)})`}><path d="M0 0 C-30 -14 -40 -52 -14 -56 C6 -58 12 -22 0 0 Z" fill={w} opacity="0.75" /></g><path d="M-34 2 L-46 5 L-33 9 Z" fill={d} />
    <path d="M-36 4 C-36 -16 -14 -22 4 -20 C22 -18 30 -8 30 3 C30 14 20 22 2 22 C-16 23 -36 20 -36 4 Z" fill={y} /><path d="M-24 -14 C-28 -4 -28 10 -23 18 L-13 21 C-18 8 -18 -8 -13 -18 Z M-4 -20 C-9 -8 -9 10 -4 22 L7 22 C2 10 2 -8 7 -20 Z" fill={d} /><path d="M-36 4 C-36 16 -20 23 2 22 C20 22 30 14 30 3 C24 12 10 15 -6 14 C-22 14 -34 10 -36 4 Z" fill="#7a4a14" opacity="0.28" />
    <circle cx={33} cy={0} r={14} fill={d} /><Line d="M38 -11 Q42 -25 53 -27 M43 -8 Q51 -18 61 -16" c={d} w={3.4} /><path d={blobs([[53, -27, 3.6], [61, -16, 3.6]])} fill={d} />
    <g transform={`translate(4 -16) rotate(${f1(10 - f * 15)})`}><path d="M0 0 C-22 -20 -22 -62 6 -62 C28 -60 24 -20 0 0 Z" fill={w} opacity="0.92" /><Line d="M1 -8 Q2 -34 7 -50" c={mix(w, "#7f9aa3", 0.5)} w={2} /></g>
  </g>
); };
const Bee = ({ t, T, k }) => {
  const H = hero(T), wax = own(T, "#eab64c", 0.55), wd = dim(wax, 0.32), honey = own(T, "#ee9d1f", 0.65), hl = own(T, "#ffd46b", 0.65), lvl = 812 - 118 * grow(t, 0.9, 4), glass = own(T, "#cfe4e2", 0.4), leaf = hue(H, "leafD", 0.5), jx = 382, wob = Math.sin(t * 5) * 1.6;
  const fly = [[250, 90, 700, 330, 0.95, 0], [150, 110, 800, 560, 0.8, 2.1], [330, 130, 560, 200, 0.62, 4], [110, 60, 640, 700, 1.1, 1.2]];
  const flower = (x, y, h, s, c, i) => { const q = pop(t, 0.2 + i * 0.16, 0.8), w = Math.sin(t * 1.1 + i) * 2.4; return q > 0 && <g key={i} transform={`rotate(${f1(w)} ${x} ${y})`}><Line d={`M${x} ${y} Q${x - 14} ${y - h * 0.5} ${x} ${y - h}`} c={leaf} w={10} /><path d={blade(x - 6, y - h * 0.36, -56, 92 * q, 21) + " " + blade(x - 6, y - h * 0.52, 58, 84 * q, 19)} fill={leaf} /><g transform={at(x, y - h, q * s, t * 3)}><path d={seq(11, (j) => petal(0, 0, (j * 360) / 11, 78, 17)).join(" ")} fill={own(T, c, 0.55)} /><path d={seq(11, (j) => rib(0, 0, (j * 360) / 11, 64)).join(" ")} stroke={dim(own(T, c, 0.55), 0.2)} strokeWidth="3" fill="none" opacity="0.6" /><circle cx={0} cy={0} r={27} fill={own(T, "#c98a26", 0.6)} /><path d={blobs(seq(12, (j) => [...P(j < 5 ? 9 : 19, j * 137.5), 3.4]))} fill={own(T, "#f8d873", 0.6)} /></g></g>; };
  return (
    <g>
      <Halo T={T} k={k} x={500} y={440} r={620} /><Table T={T} y={866} />
      {flower(800, 890, 330, 1.05, "#f6efe0", 0)}{flower(924, 890, 230, 0.86, "#e9a0a0", 1)}{flower(690, 890, 190, 0.72, "#b7a3dc", 2)}
      <g transform={`rotate(${f1(Math.sin(t * 0.8) * 0.8)} 382 40)`}>
        <path d="M356 -60 L408 -60 L400 120 L364 120 Z" fill={own(T, "#8d6444", 0.3)} /><path d={COMB.back} fill={wd} transform="translate(0 9)" /><path d={COMB.back} fill={dim(wax, 0.16)} /><path d={COMB.wax} fill={wax} /><path d={COMB.hole} fill={dim(wax, 0.42)} />
        {CELLS.map(([x, y, r, c], i) => { const kind = (i * 7) % 5, q = grow(t, 0.15 + i * 0.07, 0.7); return kind !== 3 && <g key={i} opacity={o1(q)}><path d={hexa(x, y, 41)} fill={kind === 1 ? own(T, "#f3d27a", 0.55) : honey} />{kind === 1 ? <path d={hexa(x, y, 26)} fill={own(T, "#fbe6ac", 0.55)} /> : <path d={`M${x - 24} ${y + 8} Q${x} ${y + 26} ${x + 25} ${y + 6} L${x + 25} ${y + 14} L${x} ${y + 31} L${x - 25} ${y + 14} Z`} fill={dim(honey, 0.22)} opacity="0.7" />}<path d={blobs([[x + 13, y - 15, 9, 6]])} fill="#fffbe6" opacity="0.8" /></g>; })}
        <path d={`M356 486 Q382 512 408 486 L${f1(396 + wob * 0.4)} 540 Q382 560 ${f1(368 + wob * 0.4)} 540 Z`} fill={honey} />
      </g>
      <Line d={`M382 530 Q${f1(382 + wob * 2)} ${f1((530 + lvl) / 2)} 382 ${f1(lvl + 4)}`} c={honey} w={11} p={grow(t, 0.3, 0.6)} /><Line d={`M385 540 Q${f1(385 + wob * 2)} ${f1((530 + lvl) / 2)} 385 ${f1(lvl)}`} c={hl} w={3.4} o={0.9} p={grow(t, 0.4, 0.6)} />
      <Foot x={390} y={896} rx={128} ry={14} o={0.24} />
      <path d={`M${jx - 96} ${f1(lvl)} L${jx + 96} ${f1(lvl)} L${jx + 96} 868 Q${jx + 96} 892 ${jx + 72} 892 L${jx - 72} 892 Q${jx - 96} 892 ${jx - 96} 868 Z`} fill={honey} /><path d={`M${jx - 96} ${f1(lvl)} L${jx - 52} ${f1(lvl)} L${jx - 52} 892 L${jx - 72} 892 Q${jx - 96} 892 ${jx - 96} 868 Z`} fill={dim(honey, 0.24)} opacity="0.7" /><ellipse cx={jx} cy={f1(lvl)} rx={96} ry={13} fill={hl} /><ellipse cx={jx} cy={f1(lvl)} rx={f1(24 + 5 * Math.sin(t * 6))} ry={5} fill="#fff3c4" opacity="0.9" />
      <path d={`M${jx - 84} 640 L${jx + 84} 640 L${jx + 84} 664 Q${jx + 106} 676 ${jx + 106} 704 L${jx + 106} 868 Q${jx + 106} 900 ${jx + 74} 900 L${jx - 74} 900 Q${jx - 106} 900 ${jx - 106} 868 L${jx - 106} 704 Q${jx - 106} 676 ${jx - 84} 664 Z`} fill={glass} opacity="0.26" /><path d={`M${jx - 84} 664 Q${jx - 106} 676 ${jx - 106} 704 L${jx - 106} 868 Q${jx - 106} 900 ${jx - 74} 900 L${jx + 74} 900 Q${jx + 106} 900 ${jx + 106} 868 L${jx + 106} 704 Q${jx + 106} 676 ${jx + 84} 664`} fill="none" stroke={mix(glass, "#6f9ca3", 0.45)} strokeWidth="6" /><path d={box(jx - 92, 634, 184, 30)} fill="none" stroke={mix(glass, "#6f9ca3", 0.45)} strokeWidth="6" strokeLinejoin="round" /><Line d={`M${jx + 80} 720 L${jx + 80} 830 M${jx + 80} 852 L${jx + 80} 862`} c="#ffffff" w={9} o={0.75} />
      <g transform="translate(560 880) rotate(-7)"><Line d="M0 0 L150 0" c={own(T, "#b28150", 0.3)} w={14} /><path d={seq(5, (i) => box(-54 + i * 13, -26 + Math.abs(i - 2) * 4, 9, 52 - Math.abs(i - 2) * 8)).join(" ")} fill={own(T, "#a06a3c", 0.3)} /><path d={blobs([[-28, 0, 32, 19]])} fill={honey} opacity="0.55" /></g>
      {fly.map(([rx, ry, x0, y0, v, p0], i) => { const at0 = (u) => [x0 + rx * Math.sin(u * v + p0), y0 + ry * Math.sin(u * v * 2 + p0 * 1.4) + Math.sin(u * 7 + i) * 5], [x, y] = at0(t), [bx, by] = at0(t - 0.06), dx = x - bx, tilt = Math.max(-26, Math.min(26, ((y - by) / Math.max(1.2, Math.abs(dx))) * 24)); return <g key={i} opacity={o1(grow(t, i * 0.12, 0.4))}><path d={"M" + seq(12, (j) => pt(at0(t - 0.12 - j * 0.09))).join(" L")} fill="none" stroke={pick(T, "#a07a45", T.soft)} strokeWidth="3.4" strokeDasharray="2 15" strokeLinecap="round" opacity="0.6" /><g transform={`translate(${f1(x)} ${f1(y)}) scale(${dx < 0 ? -1 : 1} 1) rotate(${f1(tilt)})`}><BeeBody T={T} t={t} i={i} s={i === 2 ? 1.1 : 1.35} /></g></g>; })}
    </g>
  );
};

export default Bee;
