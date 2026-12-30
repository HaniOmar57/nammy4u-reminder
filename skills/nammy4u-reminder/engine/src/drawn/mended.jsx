// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «mended» (قلب ينجبر).
import React from "react";
import { ease, f1, seq } from "../shapes.js";
import { mix, pick } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Beams, Glints, grow, Halo, Line, metal, Motes, own, pop } from "../motif-kit.jsx";

// a broken heart made whole again: a thread of gold joins it
const CRACK = [[0, -138], [26, -96], [-20, -62], [22, -18], [-14, 24], [10, 58], [0, 92]];
const Mended = ({ t, T, k }) => {
  const c = own(T, "#cf5647", 0.62), cd = own(T, "#96322b", 0.5), cl = own(T, "#ef8d78", 0.6), M = metal(T), j = ease((t - 0.9) / 1.3), gold = grow(t, 2, 1.5), beat = gold >= 1 ? 1 + 0.03 * Math.max(0, Math.sin(t * 4.2)) : 1, z = 1.95 * pop(t, 0, 0.8) * beat;
  const zig = CRACK.map(([x, y]) => `${x} ${y}`), back = zig.slice().reverse().slice(1), away = (1 - j) * 1;
  const LH = `M${zig[0]} L${zig.slice(1).join(" L")} C-28 62 -148 -6 -148 -92 C-148 -160 -98 -190 -58 -186 C-28 -183 -8 -162 0 -138 Z`, RH = `M${zig[0]} L${zig.slice(1).join(" L")} C28 62 148 -6 148 -92 C148 -160 98 -190 58 -186 C28 -183 8 -162 0 -138 Z`;
  return (
    <g>
      <Halo T={T} k={k} y={480} r={400 + 150 * gold} o={0.55 + 0.45 * gold} /><Beams T={T} x={540} y={480} r1={350} r2={350 + 130 * gold} n={16} step={22.5} o={0.6 * gold} t={t} />
      <g transform={`translate(540 570) scale(${f1(z * 1000) / 1000})`}>
        <g transform={`translate(${f1(-30 * away)} ${f1(6 * away)}) rotate(${f1(-9 * away)} 0 92)`}><path d={LH} fill={c} /><path d="M0 92 C-28 62 -148 -6 -148 -92 C-148 -160 -98 -190 -58 -186 C-118 -164 -128 -96 -96 -42 C-68 2 -20 48 0 92 Z" fill={cd} opacity="0.5" /></g>
        <g transform={`translate(${f1(30 * away)} ${f1(6 * away)}) rotate(${f1(9 * away)} 0 92)`}><path d={RH} fill={mix(c, cl, 0.16)} /><path d="M66 -168 C104 -172 130 -146 131 -104 C131 -82 122 -60 108 -40 C116 -74 116 -128 66 -168 Z" fill={cl} /></g>
        {gold > 0 && <g><Glow id={k + "gd"} color="#ffe39a" cx={0} cy={-30} r={150} o={0.55 * gold} /><Line d={`M${zig.join(" L")}`} c={M.d} w={13} p={gold} /><Line d={`M${zig.join(" L")}`} c={mix(M.l, "#ffe9a8", 0.5)} w={7.5} p={gold} /></g>}
        {gold > 0.4 && seq(3, (i) => { const [x, y] = CRACK[1 + i * 2], q = grow(t, 2.7 + i * 0.25, 0.7), s = i % 2 ? -1 : 1; return <Line key={i} d={`M${x} ${y} L${x + s * 30} ${y - 12} L${x + s * 48} ${y + 8}`} c={mix(M.l, "#ffe9a8", 0.4)} w={5} p={q} />; })}
      </g>
      <Glints t={t} c={pick(T, "#fff7dc", T.text)} list={[[250, 300, 30 * gold], [840, 280, 36 * gold], [800, 660, 24 * gold], [280, 680, 26 * gold]]} /><Motes T={T} k={k} t={t} y={820} w={620} h={620} n={22} o={0.25 + 0.6 * gold} />
    </g>
  );
};

export default Mended;
