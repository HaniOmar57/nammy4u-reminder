// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «kitchen» (مطبخ).
import React from "react";
import { blobs, f1, octa, seq } from "../shapes.js";
import { HUES, INK, inn, isLight, lightC, mix, pick, shadeC } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Things } from "../place-kit.jsx";
import { Room, Steam, Window } from "../room-kit.jsx";
import jar from "../props/jar.jsx";

const Kitchen = ({ t, T, k }) => {
  const L = isLight(T), cb = inn(T, "teal", 0.25), cl = lightC(T, cb, 0.25), cd = shadeC(T, cb, 0.25), top = inn(T, "wood", 0.2), pan = inn(T, "#9aa3a5", 0.3), door = (x, y, w, h) => <g key={x + "-" + y}><rect x={x} y={y} width={w} height={h} rx={4} fill={cl} /><rect x={x + 11} y={y + 11} width={w - 22} height={h - 22} rx={3} fill="none" stroke={cd} strokeWidth="3.5" /><circle cx={x + w - 9} cy={y + h * 0.5} r={5} fill={pick(T, HUES.gold, T.gold)} /></g>;
  return (
    <g>
      <Room T={T} k={k} floor="tiles" c="cream" dado="cream" frieze={false} sun={0.5} />
      <rect x={170} y={504} width={740} height={130} fill={inn(T, "white", 0.1)} /><path d={seq(13, (i) => `M${170 + i * 61.6} 504 l0 130`).join(" ") + " M170 547 L910 547 M170 591 L910 591"} stroke={inn(T, "stoneD", 0.1)} strokeWidth="2.4" fill="none" opacity="0.8" /><path d={seq(12, (i) => (i % 2 ? octa(200 + i * 61.6, 569, 13) : "")).join(" ")} fill={inn(T, "teal", 0)} opacity="0.75" />
      <Window x={400} y={250} w={280} h={240} T={T} k={k + "w"} t={t} frame="white" orb={[0.78, 0.32]} />
      <rect x={170} y={252} width={200} height={152} rx={4} fill={cb} />{door(178, 260, 88, 136)}{door(274, 260, 88, 136)}<rect x={710} y={252} width={200} height={152} rx={4} fill={cb} />{door(718, 260, 88, 136)}{door(814, 260, 88, 136)}
      <rect x={166} y={402} width={208} height={9} fill={top} /><rect x={706} y={402} width={208} height={9} fill={top} />
      <rect x={170} y={644} width={740} height={236} fill={cb} />{seq(4, (i) => door(184 + i * 181, 664, 164, 196))}<rect x={170} y={868} width={740} height={14} fill={cd} />
      <rect x={158} y={628} width={764} height={20} rx={4} fill={top} /><rect x={158} y={628} width={764} height={5} rx={2} fill={lightC(T, top, 0.45)} />
      {/* the pot on the stove */}
      <rect x={462} y={618} width={156} height={11} rx={4} fill={inn(T, "iron", 0.4)} /><path d={blobs(seq(5, (i) => [500 + i * 20, 616, 5, 6 + Math.sin(t * 9 + i) * 1.5]))} fill={pick(T, "#5aa9d6", "#6fb6ff")} opacity="0.85" />
      <path d="M482 562 L598 562 L594 604 Q592 613 582 613 L498 613 Q488 613 486 604 Z" fill={inn(T, "red", 0.2)} /><path d="M482 562 L500 562 L504 613 L498 613 Q488 613 486 604 Z" fill={INK} opacity="0.2" /><rect x={474} y={554} width={132} height={11} rx={5} fill={lightC(T, inn(T, "red", 0.2), 0.3)} /><path d={`M486 554 Q540 ${f1(530 + Math.sin(t * 8) * 1.4)} 594 554 Z`} fill={inn(T, "red", 0.1)} /><circle cx={540} cy={538} r={7} fill={pick(T, HUES.gold, T.gold)} /><path d="M472 574 Q458 574 458 586 M608 574 Q622 574 622 586" fill="none" stroke={inn(T, "red", 0.4)} strokeWidth="7" strokeLinecap="round" />
      <Steam xs={[508, 528, 550, 572]} y={532} t={t} T={T} h={150} o={pick(T, 0.85, 0.45)} />
      <g><rect x={226} y={580} width={34} height={48} rx={7} fill={inn(T, "brick", 0.1)} /><rect x={222} y={572} width={42} height={12} rx={5} fill={inn(T, "wood", 0.2)} /><rect x={270} y={592} width={30} height={36} rx={6} fill={inn(T, "gold", 0.1)} /><rect x={266} y={584} width={38} height={11} rx={5} fill={inn(T, "wood", 0.2)} /><path d={blobs([[822, 614, 14], [846, 615, 13], [834, 598, 13]])} fill={inn(T, "#e07a3a", 0)} /><path d="M800 616 L868 616 L858 630 L810 630 Z" fill={inn(T, "white", 0.1)} /></g>
      <g><rect x={720} y={440} width={180} height={8} rx={3} fill={inn(T, "iron", 0.4)} />{[750, 800, 860].map((x, i) => <g key={i} transform={`rotate(${f1(Math.sin(t * 1.5 + i) * 3)} ${x} 448)`}><line x1={x} y1={446} x2={x} y2={472} stroke={shadeC(T, pan, 0.3)} strokeWidth="5" strokeLinecap="round" /><circle cx={x} cy={488 + i * 4} r={18 + i * 4} fill={pan} /><circle cx={x} cy={488 + i * 4} r={12 + i * 4} fill={shadeC(T, pan, 0.2)} /></g>)}</g>
      <line x1={540} y1={-100} x2={540} y2={118} stroke={pick(T, "#8a6a3a", T.line)} strokeWidth="3" /><Glow id={k + "kl"} color={L ? "#ffe39e" : T.gold} cx={540} cy={176} r={230} o={L ? 0.6 : 0.55} /><path d="M524 116 L556 116 L560 132 Q604 142 612 180 L468 180 Q476 142 520 132 Z" fill={pick(T, inn(T, "red", 0.15), T.gold)} /><ellipse cx={540} cy={180} rx={72} ry={9} fill={L ? "#fff3cc" : mix(T.gold, T.text, 0.5)} />
      <Things of={{ jar }} list={[{ what: "jar", x: 990 }]} t={t} T={T} k={k + "th"} s={0.95} />
    </g>
  );
};

export default { C: Kitchen, inside: true };
