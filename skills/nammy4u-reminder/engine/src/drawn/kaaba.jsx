// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «kaaba» (الكعبة).
import React from "react";
import { R } from "../random.js";
import { blobs, box, f1, octa, seq } from "../shapes.js";
import { isLight, pick } from "../colours.js";
import { Glow, Puff } from "../nature-kit.jsx";
import { arc, at, grow, Gulls, Line, metal, own, StarField, Wash } from "../motif-kit.jsx";

const Kaaba = ({ t, T, k }) => {
  const L = isLight(T), M = metal(T), g = own(T, "#d9a43e", 0.7), gl = own(T, "#f8dc8c", 0.75), gd = own(T, "#a8741f", 0.5), mar = own(T, "#f7f0e0", 0.35), md = own(T, "#cdbd98", 0.2), cy = 742, F = [520, 376, 756], Lf = [292, 334, 680], Rt = [764, 330, 676], cx = 528;
  const pt = (E, u, v) => { const x = F[0] + (E[0] - F[0]) * u, a = F[1] + (E[1] - F[1]) * u, b = F[2] + (E[2] - F[2]) * u; return `${f1(x)} ${f1(a + (b - a) * v)}`; }, q = (E, u0, u1, v0, v1) => `M${pt(E, u0, v0)} L${pt(E, u1, v0)} L${pt(E, u1, v1)} L${pt(E, u0, v1)} Z`;
  const zig = (E, v) => "M" + seq(13, (i) => pt(E, i / 12, v + (i % 2 ? 0.05 : 0))).join(" L"), p = grow(t, 0, 1.2);
  // the pilgrims go round with the House on their left: from left to right in front of it
  const crowd = (front) => { const body = [], heads = [], dark = []; seq(4, (r) => { const n = 22 + r * 5, rx = 306 + r * 62, ry = 70 + r * 17; seq(n, (i) => { const a = (i / n) * Math.PI * 2 + R(k, "p" + r + i) * 0.16 - t * (0.16 - r * 0.018), s = Math.sin(a); if (s > 0 !== front) return; const x = cx + Math.cos(a) * rx, y = cy + s * ry, z = 0.72 + 0.3 * (s + 1) * 0.5 + r * 0.05, b = Math.abs(Math.sin(t * 5 + i * 1.7)) * 2; (R(k, "c" + r + i) > 0.74 ? dark : body).push([x, y - 11 * z - b, 6.4 * z, 11.5 * z]); heads.push([x, y - 25 * z - b, 4.6 * z]); }); }); return <g><path d={blobs(body)} fill={own(T, "#fffdf6", 0.6)} /><path d={blobs(dark)} fill={own(T, "#3b4a4a", 0.2)} /><path d={blobs(heads)} fill={own(T, "#c98f66", 0.35)} /></g>; };
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={420} y2={1000} c="#cfe3e6" o={0.9} />}{!L && <StarField T={T} k={k} t={t} n={46} big={6} y1={430} />}<Glow id={k + "g"} color={pick(T, "#ffe2a0", T.gold)} cx={cx} cy={480} r={560} o={pick(T, 0.95, 0.5)} /><Puff T={T} x={180 + t * 6} y={230} s={1.2} /><Puff T={T} x={900 - t * 5} y={280} s={1.05} />
      {[[110, 0.9], [250, 0.78], [846, 0.78], [986, 0.9]].map(([x, s], i) => <g key={i} transform={at(x, 590, s)}><path d="M-17 0 L-14 -300 L14 -300 L17 0 Z M-26 -300 L26 -300 L22 -322 L-22 -322 Z M-11 -322 L11 -322 L9 -412 L-9 -412 Z M-18 -412 L18 -412 L14 -428 L-14 -428 Z M-9 -428 L9 -428 L0 -486 Z" fill={own(T, "#e8dcc0", 0.12)} /><path d="M-17 0 L-14 -300 L-5 -300 L-6 0 Z" fill={md} opacity="0.6" /><path d="M-3 -494 a9 9 0 1 0 9 -9 a7 7 0 1 1 -9 9 Z" fill={gl} /></g>)}
      <path d={box(-90, 486, 1260, 130)} fill={own(T, "#efe4c9", 0.14)} /><path d={box(-90, 478, 1260, 12) + " " + box(-90, 550, 1260, 7)} fill={own(T, "#fbf4e2", 0.3)} /><path d={seq(27, (i) => arc(-74 + i * 44, -46 + i * 44, 548, 518, 502) + " Z " + arc(-74 + i * 44, -46 + i * 44, 611, 581, 566) + " Z").join(" ")} fill={L ? own(T, "#a9987a") : T.gold} opacity={L ? 0.75 : 0.62} />
      <path d="M-90 610 L1170 610 L1170 1300 L-90 1300 Z" fill={mar} /><path d={box(-90, 610, 1260, 6)} fill={md} opacity="0.6" />{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={cx} cy={cy + i * 10} rx={336 + i * 92} ry={78 + i * 22} fill="none" stroke={md} strokeWidth="3" opacity="0.6" />)}
      {crowd(false)}
      <g transform={`translate(0 ${f1((1 - p) * 60)})`} opacity={p}>
        <path d="M770 690 C842 690 880 668 874 640 C870 622 836 612 806 612 L806 636 C832 636 850 644 852 654 C854 668 820 676 770 676 Z" fill={own(T, "#fffaf0", 0.45)} /><path d="M770 690 C842 690 880 668 874 640 L874 654 C880 684 842 706 770 706 Z" fill={md} />
        <ellipse cx={cx} cy={742} rx={292} ry={44} fill="#000000" opacity="0.18" /><path d={`M${Lf[0] - 16} 684 L520 778 L${Rt[0] + 16} 680 L${Rt[0]} 660 L520 744 L${Lf[0]} 664 Z`} fill={own(T, "#fffaf0", 0.45)} /><path d={`M${Lf[0] - 16} 684 L520 778 L520 764 L${Lf[0] - 6} 672 Z`} fill={md} opacity="0.8" />
        <path d={`M${F[0]} ${F[1]} L${Lf[0]} ${Lf[1]} L540 300 L${Rt[0]} ${Rt[1]} Z`} fill="#38342d" /><path d={q(Lf, 0, 1, 0, 1)} fill="#121110" /><path d={q(Rt, 0, 1, 0, 1)} fill="#1f1d1a" />
        <Line d={[0.06, 0.14, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].map((v) => zig(Lf, v) + " " + zig(Rt, v)).join(" ")} c="#4a453c" w={2} o={0.75} />
        <path d={q(Lf, 0, 1, 0.2, 0.3) + " " + q(Rt, 0, 1, 0.2, 0.3)} fill={g} /><path d={q(Lf, 0, 1, 0.2, 0.3)} fill={gd} opacity="0.45" /><Line d={[Lf, Rt].map((E) => `M${pt(E, 0, 0.215)} L${pt(E, 1, 0.215)} M${pt(E, 0, 0.285)} L${pt(E, 1, 0.285)}`).join(" ")} c={gl} w={2.6} /><path d={[Lf, Rt].map((E) => seq(9, (i) => { const [x, y] = pt(E, 0.07 + i * 0.107, 0.25).split(" ").map(Number); return octa(x, y, 8.5); }).join(" ")).join(" ")} fill={gd} />
        <path d={[Lf, Rt].map((E) => [0.2, 0.5, 0.8].map((u) => `M${pt(E, u - 0.035, 0.36)} L${pt(E, u, 0.335)} L${pt(E, u + 0.035, 0.36)} L${pt(E, u, 0.385)} Z`).join(" ")).join(" ")} fill={g} />
        <path d={q(Rt, 0.13, 0.38, 0.47, 0.89)} fill={gd} /><path d={q(Rt, 0.15, 0.36, 0.49, 0.89)} fill={gl} /><path d={q(Rt, 0.165, 0.25, 0.52, 0.87) + " " + q(Rt, 0.26, 0.345, 0.52, 0.87)} fill={g} /><Line d={`M${pt(Rt, 0.255, 0.5)} L${pt(Rt, 0.255, 0.89)}`} c={gd} w={3} /><path d={[0.6, 0.76].map((v) => [0.2075, 0.3025].map((u) => { const [x, y] = pt(Rt, u, v).split(" ").map(Number); return octa(x, y, 8); }).join(" ")).join(" ")} fill={gl} />
        <Line d={`M520 ${F[1]} L520 756`} c="#5a544a" w={3} o={0.9} /><ellipse cx={521} cy={704} rx={13} ry={18} fill={own(T, "#c3c9cd", 0.55)} /><path d="M512 692 Q521 680 530 692 Q526 688 521 688 Q516 688 512 692 Z" fill="#ffffff" opacity="0.7" /><ellipse cx={521.5} cy={705} rx={5.5} ry={8.5} fill="#2a2523" /><Line d={`M${Lf[0]} ${Lf[1]} L520 ${F[1]} L${Rt[0]} ${Rt[1]}`} c="#6a6355" w={3} o={0.8} />
      </g>
      <g transform="translate(716 800)"><ellipse cx={0} cy={4} rx={22} ry={6} fill="#000000" opacity="0.18" /><path d="M-15 -8 L15 -8 L13 -44 L-13 -44 Z" fill={gl} opacity="0.85" /><path d="M-18 -10 L18 -10 L18 2 L-18 2 Z M-16 -44 L16 -44 Q14 -64 0 -72 Q-14 -64 -16 -44 Z" fill={g} /><Line d="M-5 -10 L-5 -44 M5 -10 L5 -44" c={gd} w={2.6} /></g>
      {crowd(true)}
      <Gulls T={T} k={k} t={t} n={6} y={200} spread={150} s={1.15} />
    </g>
  );
};

export default Kaaba;
