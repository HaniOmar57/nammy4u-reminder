// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «madinah» (المدينة).
import React from "react";
import { archPath, box, f1, seq, W } from "../shapes.js";
import { hue, INK, isLight, lightC, mix } from "../colours.js";
import { G } from "../nature-kit.jsx";
import { Floor, litO, Minaret, Pigeons, sky, tone } from "../place-kit.jsx";

const Madinah = ({ t, T, k }) => {
  const L = isLight(T), st = hue(T, L ? "#ecd7b0" : "cream", L ? 0.6 : 0.25), sh = L ? mix(st, INK, 0.32) : T.gold, lt = lightC(T, st, 0.4), green = L ? "#3b8f5d" : mix("#2f8a57", tone(T, 0.4), 0.2);
  return (
    <g>
      {sky(T, k, t, { moon: { x: 220, y: 160, r: 40 }, sun: { x: 230, y: 230, r: 54 } })}
      {[[120, 420], [340, 380], [760, 430], [960, 390]].map(([x, h], i) => <Minaret key={i} x={x} y={716} h={h} w={36} T={T} d={L ? 0.54 : 0.25} />)}
      <rect x={540} y={566} width={150} height={150} fill={st} /><rect x={532} y={560} width={166} height={12} fill={lt} /><path d={seq(4, (i) => archPath(554 + i * 34, 576 + i * 34, 700, 640, 618) + " Z").join(" ")} fill={sh} opacity={L ? 0.7 : 0.35} />
      <path d="M541 564 C536 470 578 446 615 406 C652 446 694 470 689 564 Z" fill={green} /><path d="M541 564 C536 470 578 446 610 412 C584 452 560 480 562 564 Z" fill={INK} opacity="0.2" /><path d="M628 428 C660 458 684 484 681 560 L660 560 C664 494 650 460 628 428 Z" fill="#ffffff" opacity="0.2" /><path d="M578 562 C574 490 592 456 612 414 M652 562 C656 490 638 456 618 414 M615 562 L615 410" fill="none" stroke={INK} strokeWidth="2" opacity="0.25" />
      <rect x={612} y={372} width={6} height={38} fill={L ? "#d9a63f" : T.gold} /><path d="M607 370 a9 9 0 1 0 13 -9 a6.5 6.5 0 1 1 -13 9" fill={L ? "#d9a63f" : T.gold} />
      <rect x={-80} y={700} width={W + 160} height={204} fill={st} /><rect x={-80} y={694} width={W + 160} height={12} fill={lt} /><path d={seq(33, (i) => `M${-70 + i * 36} 696 l0 -12 l7 -10 l7 10 l0 12 Z`).join(" ")} fill={lt} />
      <path d={seq(10, (i) => archPath(-40 + i * 120, 30 + i * 120, 902, 800, 756) + " Z").join(" ")} fill={sh} opacity={L ? 0.9 : 0.38 + 0.16 * litO(k, 1, t)} /><path d={seq(10, (i) => archPath(-40 + i * 120, 30 + i * 120, 902, 800, 756)).join(" ")} fill="none" stroke={lt} strokeWidth="6" />
      <rect x={-80} y={724} width={W + 160} height={14} fill={L ? hue(T, "dome", 0.55) : mix(st, T.gold, 0.12)} />
      <rect x={-80} y={900} width={W + 160} height={180} fill={L ? hue(T, "#f7f1e2", 0.7) : mix(tone(T, 0.3), T.text, 0.3)} />
      {[[140, 0.9], [940, 0.9], [540, 1.1]].map(([x, s], i) => { const w = Math.sin(t * 0.7 + i) * 3, cv = L ? "#fffdf6" : mix(T.text, tone(T, 0.5), 0.25); return (
        <g key={i} transform={`translate(${x} ${G - 20}) scale(${s})`}>
          <ellipse cx={0} cy={2} rx={34} ry={6} fill="#000000" opacity="0.16" /><path d={`M-7 0 L-5 -262 L5 -262 L7 0 Z ` + box(-14, -22, 28, 22) + box(-9, -190, 18, 9)} fill={L ? hue(T, "stoneD", 0.76) : tone(T, 0.8)} />
          <path d={`M0 -230 L-190 ${f1(-292 + w)} M0 -230 L190 ${f1(-292 + w)} M0 -230 L-96 -300 M0 -230 L96 -300`} stroke={L ? hue(T, "stoneD", 0.8) : tone(T, 0.7)} strokeWidth="4" />
          <path d={`M-240 ${f1(-300 + w)} Q-120 -286 0 -246 Q120 -286 240 ${f1(-300 + w)} L236 ${f1(-318 + w)} Q120 -324 0 -318 Q-120 -324 -236 ${f1(-318 + w)} Z`} fill={cv} stroke={L ? hue(T, "stoneD", 0.7) : "none"} strokeWidth="2" /><path d={`M-240 ${f1(-300 + w)} Q-120 -286 0 -246 Q120 -286 240 ${f1(-300 + w)} Q120 -300 0 -262 Q-120 -300 -240 ${f1(-300 + w)} Z`} fill={L ? hue(T, "dome", 0.74) : mix(cv, T.deep, 0.4)} /><path d={`M-120 ${f1(-321 + w)} L0 -250 L120 ${f1(-321 + w)}`} fill="none" stroke={L ? hue(T, "gold", 0.74) : mix(cv, T.gold, 0.4)} strokeWidth="4" />
        </g>); })}
      <Floor T={T} k={k} t={t} kind="tiles" d={0.5} />
      <Pigeons k={k + "pg"} t={t} T={T} ground />
    </g>
  );
};

export default { C: Madinah };
