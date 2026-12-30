// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «mosque_yard» (صحن جامع).
import React from "react";
import { archPath, box, f1, octa, seq, W } from "../shapes.js";
import { hue, INK, isLight, lightC, mix, pick, shadeC } from "../colours.js";
import { G, Glow, MosqueSil, Palm } from "../nature-kit.jsx";
import { Floor, litO, sky, tone } from "../place-kit.jsx";

// a wall of arches with lamps in them
const Arcade = ({ T, k, t, y0, spring, apex, base, x0, step, w, n, d = 0.6, lamps = true, c = "cream" }) => {
  const L = isLight(T), a = hue(T, c, d), sh = L ? mix(a, INK, 0.34) : tone(T, 0.8), lt = lightC(T, a, 0.4);
  return (
    <g>
      <rect x={-80} y={y0} width={W + 160} height={base - y0} fill={a} />
      <path d={seq(n, (i) => archPath(x0 + i * step - 9, x0 + i * step + w + 9, base, spring, apex - 12) + " Z").join(" ")} fill={lt} />
      <path d={seq(n, (i) => archPath(x0 + i * step, x0 + i * step + w, base, spring, apex) + " Z").join(" ")} fill={sh} />
      <path d={seq(n, (i) => { const x = x0 + i * step; return `M${x} ${base} L${x} ${spring} Q${x + 6} ${f1(spring - (spring - apex) * 0.6)} ${x + w * 0.3} ${f1(apex + (spring - apex) * 0.24)} L${x + w * 0.3} ${base} Z`; }).join(" ")} fill={L ? INK : "#000000"} opacity="0.12" />
      <path d={seq(n + 1, (i) => { const x = x0 + i * step - (step - w) / 2; return box(x - (step - w) / 2 + 3, spring - 8, step - w - 6, 12) + box(x - (step - w) / 2 + 3, base - 16, step - w - 6, 16); }).join(" ")} fill={shadeC(T, a, 0.2)} />
      <rect x={-80} y={y0 + 12} width={W + 160} height={20} fill={L ? hue(T, "dome", d) : mix(a, T.gold, 0.12)} /><path d={seq(30, (i) => octa(-60 + i * 41, y0 + 22, 7)).join(" ")} fill={L ? "#fff3cc" : T.gold} opacity={L ? 0.9 : 0.6} />
      <rect x={-80} y={y0 - 6} width={W + 160} height={12} fill={lt} />
      {lamps && seq(n, (i) => { const x = x0 + i * step + w / 2; return <g key={i}><Glow id={k + "a" + i} color={L ? "#ffdf94" : T.gold} cx={x} cy={apex + 88} r={66} o={(L ? 0.55 : 0.42) * litO(k, i, t)} /><path d={`M${x} ${apex} L${x} ${apex + 72} M${x - 9} ${apex + 74} L${x + 9} ${apex + 74} L${x + 14} ${apex + 88} L${x + 7} ${apex + 104} L${x - 7} ${apex + 104} L${x - 14} ${apex + 88} Z`} fill={L ? "#ffe3a1" : T.gold} stroke={L ? "#b8853a" : T.line} strokeWidth="2" /></g>; })}
    </g>
  );
};
const MosqueYard = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { moon: { x: 402, y: 130, r: 40, crescent: true }, sun: { x: 210, y: 210, r: 54 } })}
    {[[90, 0.95], [990, 1], [200, 0.72], [900, 0.76]].map(([x, s], i) => <Palm key={"mp" + i} x={x} y={740} s={s} T={T} d={0.5} t={t} i={i} />)}
    <MosqueSil x={540} y={760} s={1.05} d={pick(T, 0.62, 0.3)} T={T} k={k + "m"} t={t} />
    <Arcade T={T} k={k} t={t} y0={720} spring={850} apex={782} base={G} x0={-30} step={150} w={116} n={8} d={0.7} c="stone" />
    <Floor T={T} k={k} t={t} kind="tiles" d={0.6} />
    <g transform={`translate(880 ${G + 40})`}>
      <ellipse cx={0} cy={8} rx={126} ry={27} fill={INK} opacity="0.16" /><ellipse cx={0} cy={0} rx={120} ry={26} fill={hue(T, "stoneD", 0.75)} /><ellipse cx={0} cy={-6} rx={120} ry={25} fill={hue(T, "cream", 0.7)} />
      <ellipse cx={0} cy={-8} rx={104} ry={18} fill={isLight(T) ? hue(T, "water", 0.7) : mix(tone(T, 0.5), T.glow, 0.35)} /><ellipse cx={0} cy={-10} rx={60} ry={8} fill="none" stroke="#ffffff" strokeWidth="2.5" opacity={pick(T, 0.7, 0.25)} />
      <path d="M-14 -8 L-9 -58 L-26 -72 L26 -72 L9 -58 L14 -8 Z" fill={hue(T, "cream", 0.75)} /><ellipse cx={0} cy={-74} rx={30} ry={7} fill={isLight(T) ? hue(T, "water", 0.7) : mix(tone(T, 0.5), T.glow, 0.35)} />
      <path d={octa(0, -94, 15)} fill={T.gold} />
      {[-1, 1].map((s) => [0, 1, 2].map((j) => { const ph = (t * 1.2 + j / 3) % 1; return <circle key={s + "w" + j} cx={s * (8 + ph * 60)} cy={-86 + ph * 70 - Math.sin(ph * Math.PI) * 30} r={4.5} fill={isLight(T) ? "#ffffff" : T.soft} opacity={(1 - ph) * 0.9} />; }))}
    </g>
  </g>
);

export default { C: MosqueYard };
