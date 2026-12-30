// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «majlis» (مجلس عربي).
import React from "react";
import { archPath, octa, seq } from "../shapes.js";
import { HUES, INK, inn, lightC, pick, shadeC } from "../colours.js";
import { G } from "../nature-kit.jsx";
import { Things } from "../place-kit.jsx";
import { HangLamp, Room, Steam, Window } from "../room-kit.jsx";
import plant from "../props/plant.jsx";

const Majlis = ({ t, T, k }) => {
  const se = inn(T, "wine", 0.25), gold = pick(T, HUES.gold, T.gold);
  return (
    <g>
      <Room T={T} k={k} floor="rug" f="wine" back={840} c="#ead6b0" dado="#b9886a" sun={0.5} />
      {[0, 1, 2].map((i) => <g key={i}><path d={archPath(246 + i * 200, 374 + i * 200, 574, 372, 276) + " Z"} fill={inn(T, "stone", 0.15)} /><Window x={260 + i * 200} y={296} w={100} h={264} arch={62} T={T} k={k + "w" + i} t={t} cols={1} rows={1} orb={[[0.7, 0.3], [0.5, 0.24], [0.3, 0.3]][i]} sill={false} shine={i === 1} /><path d={`M${260 + i * 200} 430 l100 0 M${310 + i * 200} 430 l0 130 M${260 + i * 200} 496 l100 0`} stroke={inn(T, "wood", 0.35)} strokeWidth="5" /></g>)}
      {/* the long seat */}
      <rect x={176} y={628} width={728} height={120} rx={20} fill={shadeC(T, se, 0.22)} />{seq(7, (i) => <g key={i}><rect x={186 + i * 102} y={636} width={96} height={92} rx={16} fill={i % 2 ? inn(T, "cream", 0.15) : se} /><path d={octa(234 + i * 102, 682, 22)} fill={i % 2 ? se : gold} opacity={pick(T, 1, i % 2 ? 1 : 0.6)} /><path d={octa(234 + i * 102, 682, 11, Math.PI / 8)} fill={i % 2 ? inn(T, "cream", 0.15) : se} /></g>)}
      <rect x={166} y={724} width={748} height={64} rx={14} fill={lightC(T, se, 0.16)} /><rect x={170} y={772} width={740} height={68} fill={shadeC(T, se, 0.3)} /><path d={seq(25, (i) => `M${176 + i * 29.6} 838 l14 -18 l14 18 Z`).join(" ")} fill={gold} opacity={pick(T, 0.9, 0.5)} /><rect x={170} y={786} width={740} height={8} fill={gold} opacity={pick(T, 0.9, 0.5)} />
      <path d={[[300, 700], [780, 700]].map(([x, y]) => `M${x - 46} ${y + 26} Q${x - 50} ${y - 6} ${x - 30} ${y - 8} L${x + 30} ${y - 8} Q${x + 50} ${y - 6} ${x + 46} ${y + 26} Z`).join(" ")} fill={inn(T, "gold", 0.2)} />
      {/* the coffee tray */}
      <ellipse cx={540} cy={G + 18} rx={172} ry={25} fill="#000000" opacity="0.18" /><ellipse cx={540} cy={G + 10} rx={164} ry={25} fill={pick(T, "#b98436", inn(T, "gold", 0.6))} /><ellipse cx={540} cy={G + 6} rx={156} ry={21} fill={pick(T, "#e7bf6b", inn(T, "gold", 0.3))} /><ellipse cx={540} cy={G + 6} rx={120} ry={14} fill="none" stroke={pick(T, "#b98436", T.gold)} strokeWidth="2.5" opacity="0.7" />
      <g transform={`translate(0 ${G - 996})`}><path d="M462 996 Q458 960 484 940 Q492 926 486 908 L526 908 Q520 926 528 940 Q552 960 548 996 Z" fill={pick(T, "#c9963f", T.gold)} /><path d="M462 996 Q458 960 484 940 Q492 926 486 908 L496 908 Q500 930 492 944 Q472 964 478 996 Z" fill={INK} opacity="0.22" /><path d="M528 938 Q560 926 572 892 Q556 896 540 892 Q540 916 522 926 Z" fill={pick(T, "#c9963f", T.gold)} /><path d="M482 908 L530 908 L506 868 Z" fill={pick(T, "#c9963f", T.gold)} /><circle cx={506} cy={862} r={6} fill={pick(T, "#e7bf6b", T.gold)} /><path d="M470 944 Q440 940 446 968 Q450 984 466 980" fill="none" stroke={pick(T, "#a87629", T.gold)} strokeWidth="8" strokeLinecap="round" /></g>
      {[604, 642, 680].map((x, i) => <g key={x}><path d={`M${x - 13} ${G - 22} L${x + 13} ${G - 22} Q${x + 12} ${G + 2} ${x + 6} ${G + 3} L${x - 6} ${G + 3} Q${x - 12} ${G + 2} ${x - 13} ${G - 22} Z`} fill={pick(T, "#fffaf0", T.text)} opacity={pick(T, 1, 0.85)} /><path d={`M${x - 11} ${G - 13} L${x + 11} ${G - 13} L${x + 10} ${G - 8} L${x - 10} ${G - 8} Z`} fill={inn(T, ["red", "teal", "red"][i], 0.1)} /></g>)}
      <Steam xs={[556, 566, 576]} y={G - 108} t={t} T={T} h={90} o={pick(T, 0.8, 0.5)} />
      <HangLamp x={210} l={200} t={t} T={T} k={k + "h1"} /><HangLamp x={870} l={200} t={t} T={T} k={k + "h2"} i={1} />
      <Things of={{ plant }} list={[{ what: "plant", x: 110 }, { what: "plant", x: 980 }]} t={t} T={T} k={k + "th"} s={0.95} />
    </g>
  );
};

export default { C: Majlis, inside: true };
