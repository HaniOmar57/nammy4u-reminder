// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «constellation» (نجوم تتصل).
import React from "react";
import { clamp01, f1, twinkle } from "../shapes.js";
import { isLight } from "../colours.js";
import { Glow, Hills } from "../nature-kit.jsx";
import { grow, Night, Pine, pop, StarField } from "../motif-kit.jsx";

// stars that join hands: the Plough points to the Pole Star
const SKY = [[236, 640], [330, 592], [410, 612], [498, 628], [520, 726], [660, 740], [664, 634], [688, 300], [612, 262], [540, 276], [474, 318], [400, 304], [386, 378], [462, 392]], JOIN = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 10]];
const Constellation = ({ t, T, k }) => (
  <Night T={T} k={k} t={t}>{(N) => {
    const L = isLight(T), all1 = JOIN.length * 0.17 + 0.5, beat = t > all1 ? Math.max(0, Math.sin((t - all1) * 3)) ** 2 : 0;
    return (
      <g>
        <StarField T={N} k={k} t={t} n={96} big={4} y0={L ? 170 : 40} y1={860} o={0.75} /><Glow id={k + "pg"} color={N.gold} cx={688} cy={300} r={150 + 60 * beat} o={0.6 * grow(t, 0.5 + 7 * 0.17, 0.6)} />
        {JOIN.map(([a, b], i) => { const p = clamp01((t - 0.4 - i * 0.17) / 0.3), [x0, y0] = SKY[a], [x1, y1] = SKY[b]; return p > 0 && <path key={i} d={`M${x0} ${y0} L${f1(x0 + (x1 - x0) * p)} ${f1(y0 + (y1 - y0) * p)}`} stroke={i === 7 ? N.gold : N.text} strokeWidth={i === 7 ? 4 : 4.4} strokeDasharray={i === 7 ? "3 16" : undefined} strokeLinecap="round" fill="none" opacity={f1(5.5 + 3.5 * beat) / 10} />; })}
        {t > all1 && [0, 1, 2].map((q) => { const u = ((t - all1) * 3.4 + q * 5) % JOIN.length, i = Math.floor(u), [a, b] = JOIN[i], f = u - i; return <circle key={q} cx={f1(SKY[a][0] + (SKY[b][0] - SKY[a][0]) * f)} cy={f1(SKY[a][1] + (SKY[b][1] - SKY[a][1]) * f)} r={8} fill="#fff3c8" />; })}
        {SKY.map(([x, y], i) => { const o = pop(t, 0.15 + i * 0.15, 0.5), big = i === 7 ? 1.75 : 1, tw = 1 + 0.12 * Math.sin(t * 3 + i * 1.7) + 0.2 * beat; return o > 0 && <g key={i}><circle cx={x} cy={y} r={f1(24 * o * big)} fill={N.gold} opacity="0.22" /><circle cx={x} cy={y} r={f1(11 * o * big)} fill={i === 7 ? "#fff3c8" : N.text} /><path d={twinkle(x, y, f1(30 * o * big * tw) * 1)} fill={i === 7 ? "#ffe39a" : N.text} /></g>; })}
        <Hills T={N} y={840} amp={26} d={0.35} k={k + "a"} seed={1.4} c="hillD" />{[[250, 880, 0.42], [312, 892, 0.3], [772, 884, 0.4], [826, 894, 0.3], [716, 896, 0.24]].map(([x, y, s], i) => <Pine key={i} x={x} y={y} s={s} T={N} d={0.6} t={t} i={i} />)}<Hills T={N} y={900} amp={12} d={0.8} k={k + "b"} seed={3} c="hillD" />
      </g>
    );
  }}</Night>
);

export default Constellation;
