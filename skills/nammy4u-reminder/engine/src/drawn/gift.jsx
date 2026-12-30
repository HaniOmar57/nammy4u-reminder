// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «gift» (هدية تُفتح).
import React from "react";
import { ease, f1, octa, seq } from "../shapes.js";
import { mix, pick } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Beams, Foot, Glints, Halo, Line, metal, Motes, own, pop } from "../motif-kit.jsx";

// a gift whose lid opens and light comes out. One upright ribbon only: two crossing ribbons would make a cross
const Gift = ({ t, T, k }) => {
  const M = metal(T), a = own(T, "#3f8a82", 0.5), d = own(T, "#2c625c", 0.42), l = own(T, "#7fbcb2", 0.5), r = own(T, "#e0a93f", 0.6), rd = own(T, "#a9761f", 0.5), rl = own(T, "#f7dc93", 0.6), p = pop(t, 0, 0.8), o = ease((t - 0.8) / 1.1), lift = -150 * o + Math.sin(t * 1.6) * 7 * o;
  return (
    <g>
      <Halo T={T} k={k} y={500} r={520} /><Foot x={548} y={888} rx={270} ry={22} o={0.2} />
      <Beams T={T} x={540} y={520} r1={150} r2={470} n={9} a0={-68} step={17} o={0.95 * o} t={t} w={6} />
      <g transform={`translate(540 884) scale(${f1(p * 1000) / 1000})`}>
        <path d="M-214 -300 L214 -300 L196 0 L-196 0 Z" fill={a} /><path d="M-214 -300 L-120 -300 L-110 0 L-196 0 Z" fill={d} opacity="0.7" /><Line d="M196 -282 L180 -18" c={l} w={8} o={0.8} />
        <path d={seq(3, (j) => seq(4, (i) => { const x = [-152, -86, 86, 152][i], y = -226 + j * 86; return octa(x * (1 - j * 0.02), y, 20); }).join(" ")).join(" ")} fill={l} opacity="0.5" />
        <path d="M-36 -300 L36 -300 L34 0 L-34 0 Z" fill={r} /><path d="M-36 -300 L-14 -300 L-13 0 L-34 0 Z" fill={rd} opacity="0.5" />
        <path d="M-214 -300 L214 -300 L212 -268 L-212 -268 Z" fill="#fff3c8" opacity={f1(o * 10) / 10} /><Glow id={k + "in"} color="#ffe39a" cx={0} cy={-320} r={270} o={0.95 * o} />
        <g transform={`translate(${f1(24 * o)} ${f1(lift)}) rotate(${f1(9 * o)} 0 -330)`}>
          <path d="M-236 -372 L236 -372 L230 -296 L-230 -296 Z" fill={mix(a, l, 0.28)} /><path d="M-236 -372 L-130 -372 L-126 -296 L-230 -296 Z" fill={d} opacity="0.55" /><Line d="M-226 -364 L226 -364" c={l} w={6} /><path d="M-38 -372 L38 -372 L37 -296 L-37 -296 Z" fill={r} />
          <path d="M-6 -380 C-60 -470 -170 -500 -186 -440 C-194 -392 -80 -372 -6 -380 Z M6 -380 C60 -470 170 -500 186 -440 C194 -392 80 -372 6 -380 Z" fill={r} /><path d="M-22 -388 C-70 -440 -140 -466 -150 -434 C-152 -408 -80 -392 -22 -388 Z M22 -388 C70 -440 140 -466 150 -434 C152 -408 80 -392 22 -388 Z" fill={rd} />
          <Line d="M-168 -452 Q-150 -476 -112 -458 M168 -452 Q150 -476 112 -458" c={rl} w={7} /><path d="M-30 -404 Q0 -418 30 -404 Q38 -384 30 -364 Q0 -352 -30 -364 Q-38 -384 -30 -404 Z" fill={r} /><Line d="M-16 -400 Q0 -406 16 -400" c={rl} w={6} />
        </g>
      </g>
      <Motes T={T} k={k} t={t} y={600} w={420} h={520} n={30} v={70} c={pick(T, "#fff2c4", "#ffe39a")} o={o} r={6} />
      <Glints t={t} c={pick(T, "#fff7dc", T.text)} list={[[280, 330, 30], [800, 300, 36], [690, 180, 24], [380, 170, 26]]} />
    </g>
  );
};

export default Gift;
