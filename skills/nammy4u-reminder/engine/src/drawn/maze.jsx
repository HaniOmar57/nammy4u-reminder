// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «maze» (مربعات متداخلة).
import React from "react";
import { clamp01, f1, octa, seq, twinkle } from "../shapes.js";
import { isLight, pick } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { at, dim, grow, Halo, Line, lit, o1, own, P, pop, pt } from "../motif-kit.jsx";
import { all, tile } from "../pattern-kit.jsx";

// a garden maze: a light finds its way to the middle
const U = 64, wall = (s, side, g = 27) => { const q = [[0, -1], [1, 0], [0, 1], [-1, 0]][side], turn = ([x, y]) => [x * -q[1] + y * -q[0], x * q[0] + y * -q[1]]; return "M" + [[g, -s], [s, -s], [s, s], [-s, s], [-s, -s], [-g, -s]].map(turn).map(pt).join(" L"); };
const MAZE = [wall(5.5 * U, 2), wall(4.5 * U, 0), wall(3.5 * U, 1), wall(2.5 * U, 3), wall(1.5 * U, 2)].join(" ") + ` M${4.5 * U} 60 L${5.5 * U} 60 M${-3.5 * U} -70 L${-4.5 * U} -70 M0 ${-2.5 * U} L0 ${-3.5 * U} M${1.5 * U} 20 L${2.5 * U} 20`;
const WAY = [[0, 470], [0, 5 * U], [-5 * U, 5 * U], [-5 * U, -5 * U], [0, -5 * U], [0, -4 * U], [4 * U, -4 * U], [4 * U, 0], [3 * U, 0], [3 * U, 3 * U], [-3 * U, 3 * U], [-3 * U, 0], [-2 * U, 0], [-2 * U, 2 * U], [0, 2 * U], [0, 0]];
const LEGS = WAY.slice(1).map((p, i) => Math.hypot(p[0] - WAY[i][0], p[1] - WAY[i][1])), WAYLEN = LEGS.reduce((a, b) => a + b, 0), WAYD = "M" + WAY.map(pt).join(" L");
const Maze = ({ t, T, k }) => {
  const C = tile(T), L = isLight(T), p = clamp01((t - 0.35) / 3.4), done = grow(t, 3.7, 0.7), hedge = own(T, "#7ba05a", 0.4), hd = dim(hedge, 0.42), hl = lit(hedge, 0.28), sand = own(T, "#f0dcae", 0.35);
  let left = p * WAYLEN, i = 0; while (i < LEGS.length - 1 && left > LEGS[i]) left -= LEGS[i++];
  const u = clamp01(left / LEGS[i]), hx = WAY[i][0] + (WAY[i + 1][0] - WAY[i][0]) * u, hy = WAY[i][1] + (WAY[i + 1][1] - WAY[i][1]) * u;
  return (
    <g>
      <Halo T={T} k={k} y={520} r={620} />
      <g transform={at(540, 520, 0.9 + 0.1 * pop(t, 0, 0.8))} opacity={o1(t * 3)}>
        <path d="M-392 -392 L392 -392 L392 392 L-392 392 Z" fill="#000000" opacity="0.1" transform="translate(8 14)" /><path d="M-392 -392 L392 -392 L392 392 L-392 392 Z" fill={sand} stroke={C.a} strokeWidth="7" strokeLinejoin="round" />
        <path d={all(4, (a) => octa(...P(536, a + 45), 17))} fill={C.a} />
        <Line d={WAYD} c={pick(T, "#fff6cf", C.a)} w={36} p={p} o={0.6} /><Line d={WAYD} c={C.a} w={12} p={p} />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={MAZE} stroke="#000000" strokeWidth="24" opacity="0.13" transform="translate(9 15)" /><path d={MAZE} stroke={hd} strokeWidth="24" transform="translate(0 9)" /><path d={MAZE} stroke={hedge} strokeWidth="24" /><path d={MAZE} stroke={hl} strokeWidth="7" strokeDasharray="1 15" transform="translate(-3 -4)" /></g>
        <Glow id={k + "m"} color="#ffe9a8" cx={0} cy={0} r={150 + 190 * done} o={0.35 + 0.6 * done} /><g transform={at(0, 0, 0.7 + 0.5 * done + 0.05 * Math.sin(t * 3), t * 14)}><path d={octa(0, 0, 44)} fill={C.a} /><path d={octa(0, 0, 30)} fill={C.l} /></g>
        {p < 1 && p > 0 && <g><circle cx={f1(hx)} cy={f1(hy)} r={27} fill="#ffe9a8" opacity="0.7" /><circle cx={f1(hx)} cy={f1(hy)} r={15} fill={L ? C.brick : "#fff6d8"} /><circle cx={f1(hx)} cy={f1(hy)} r={7} fill={C.l} /></g>}
        {done > 0 && seq(8, (j) => { const [x, y] = P(70 + 170 * done, j * 45 + 20); return <path key={j} d={twinkle(x, y, 22 * Math.sin(Math.PI * Math.min(0.96, done)))} fill={C.l} />; })}
      </g>
    </g>
  );
};

export default Maze;
