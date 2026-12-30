// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «wheat» (سبع سنابل).
import React from "react";
import { R } from "../random.js";
import { blobs, f1, seq } from "../shapes.js";
import { hue, lightC, mix, shadeC } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { at, Beams, blade, dim, grow, halfBlade, Halo, hero, Line, lit, Motes, own, P, petal, pop, rib } from "../motif-kit.jsx";

// seven ears from one grain
const EAR = {
  l: seq(9, (j) => petal(-2, -8 - j * 20, -36 + j * 1.8, 40, 12)).join(" "), r: seq(9, (j) => petal(2, -8 - j * 20, 36 - j * 1.8, 40, 12)).join(" "),
  m: seq(9, (j) => petal(0, -14 - j * 20, 0, 36, 11)).join(" ") + " " + petal(0, -192, 0, 40, 11), rib: seq(9, (j) => `M0 ${-20 - j * 20} L0 ${-42 - j * 20}`).join(" "),
  awn: seq(9, (j) => [-1, 1].map((q) => `M${q * 20} ${-36 - j * 20} L${q * (40 - j)} ${-122 - j * 17}`).join(" ")).join(" ") + " M0 -226 L0 -296 M-5 -224 L-13 -290 M5 -224 L13 -290",
};
const Wheat = ({ t, T, k }) => {
  const H = hero(T), g = grow(t, 0.1, 2), gold = own(T, "#e2a93b", 0.6), gd = dim(gold, 0.24), gl = lit(gold, 0.42), stalk = own(T, "#c99a3e", 0.5), leaf = own(T, "#a9a24a", 0.4), soil = hue(H, "#a9794c", 0.55), ripe = grow(t, 1.3, 1.2);
  const S = [-51, -34, -17, 0, 17, 34, 51].map((a0, i) => { const a = a0 + Math.sin(t * 1.1 + i * 0.45) * 2.2, l = (474 - Math.abs(a0) * 2.2) * g, [tx, ty] = P(l, a), [cx, cy] = P(l * 0.55, a * 0.32); return { x: 540 + tx, y: 906 + ty, cx: 540 + cx, cy: 906 + cy, ang: (Math.atan2(tx - cx, cy - ty) * 180) / Math.PI, at: (u) => { const v = 1 - u; return [540 + 2 * v * u * cx + u * u * tx, 906 + 2 * v * u * cy + u * u * ty]; } }; });
  return (
    <g>
      <Halo T={T} k={k} y={480} r={620} /><Beams T={T} x={540} y={470} r1={390} r2={560} n={18} step={20} o={0.45 * grow(t, 1.2, 1)} t={t} />
      <path d="M210 986 Q300 902 430 892 Q540 872 660 894 Q790 904 876 986 Q820 1016 540 1018 Q260 1014 210 986 Z" fill={soil} /><path d="M310 944 Q430 902 540 900 Q670 900 770 944 Q640 918 540 920 Q430 922 310 944 Z" fill={lightC(H, soil, 0.32)} opacity="0.8" /><path d={blobs(seq(18, (i) => [280 + R(k, "sx" + i) * 520, 942 + R(k, "sy" + i) * 44, 4 + R(k, "sr" + i) * 5]))} fill={shadeC(H, soil, 0.3)} opacity="0.7" />
      <Line d={S.map((s) => `M540 906 Q${f1(s.cx)} ${f1(s.cy)} ${f1(s.x)} ${f1(s.y)}`).join(" ")} c={dim(stalk, 0.25)} w={11} /><Line d={S.map((s) => `M541 906 Q${f1(s.cx + 1.6)} ${f1(s.cy)} ${f1(s.x + 1.6)} ${f1(s.y)}`).join(" ")} c={stalk} w={6} />
      {[[1, 0.34, -74, 190], [5, 0.34, 74, 190], [0, 0.42, -96, 150], [6, 0.42, 96, 150], [2, 0.5, -52, 170], [4, 0.5, 52, 170]].map(([i, u, a, l], j) => { const [x, y] = S[i].at(u), q = pop(t, 0.7 + j * 0.1, 0.8), w = a + Math.sin(t * 1.3 + j) * 4; return q > 0 && <g key={j}><path d={blade(x, y, w, l * q, 17)} fill={leaf} /><path d={halfBlade(x, y, w, l * q, 17)} fill={dim(leaf, 0.24)} opacity="0.8" /></g>; })}
      {S.map((s, i) => { const q = pop(t, 1 + i * 0.09, 0.8); return q > 0 && <g key={i} transform={at(s.x, s.y + 6, q * 0.92, s.ang + Math.sin(t * 1.4 + i) * 1.6)}><Line d={EAR.awn} c={gl} w={2.8} o={0.85} /><path d={EAR.l} fill={gd} /><path d={EAR.r} fill={gold} /><path d={EAR.m} fill={mix(gold, gl, 0.45 + 0.35 * Math.sin(t * 2 - i * 0.7))} /><Line d={EAR.rib} c={gd} w={2.6} o={0.75} /></g>; })}
      <Glow id={k + "sd"} color="#ffe29a" cx={540} cy={934} r={90} o={0.9 - 0.35 * ripe} /><Line d="M540 948 Q528 976 500 990 M540 948 Q544 980 536 1004 M541 948 Q556 974 584 988" c={lit(soil, 0.5)} w={5} o={0.9} p={g} /><path d={petal(540, 954, 0, 42, 15)} fill={gold} /><path d={rib(540, 952, 0, 36)} stroke={gd} strokeWidth="3" fill="none" />
      <Motes T={T} k={k} t={t} y={820} w={760} h={680} n={24} />
    </g>
  );
};

export default Wheat;
