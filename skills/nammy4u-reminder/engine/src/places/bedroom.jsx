// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «bedroom» (غرفة نوم).
import React from "react";
import { blobs, box, octa } from "../shapes.js";
import { HUES, INK, inn, isLight, lightC, mix, pick, shadeC } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Curtains, Room, Rug, Shaft, Window } from "../room-kit.jsx";

const Bedroom = ({ t, T, k }) => {
  const L = isLight(T), bed = inn(T, "wood", 0.35), bl = inn(T, "teal", 0.25);
  return (
    <g>
      <Room T={T} k={k} floor="wood" c="#c9d3c4" dado="#b9c5b2" sun={0.35} />
      <Window x={220} y={236} w={240} h={300} T={T} k={k + "w"} t={t} orb={[0.62, 0.32]} />
      <Curtains x={220} y={222} w={240} h={380} T={T} k={k + "c"} t={t} c="gold" />
      <Shaft T={T} k={k} pts={[[220, 556], [460, 556], [600, 1040], [260, 1040]]} o={0.1} />
      <g><rect x={644} y={306} width={140} height={112} fill="#000000" opacity="0.12" /><rect x={640} y={300} width={140} height={112} fill={inn(T, "cream", 0.1)} stroke={inn(T, "woodD", 0.35)} strokeWidth="9" /><path d={octa(710, 356, 36)} fill={inn(T, "teal", 0.2)} /><path d={octa(710, 356, 22, Math.PI / 8)} fill={pick(T, HUES.gold, T.gold)} /></g>
      {/* the bed */}
      <ellipse cx={742} cy={962} rx={220} ry={13} fill="#000000" opacity="0.18" />
      <path d="M540 950 L540 672 Q540 636 572 636 Q604 636 604 672 L604 950 Z" fill={bed} /><path d="M548 672 Q550 646 572 646 Q594 646 596 672" fill="none" stroke={lightC(T, bed, 0.4)} strokeWidth="5" /><path d={box(914, 800, 26, 156) + box(560, 900, 370, 26)} fill={shadeC(T, bed, 0.2)} />
      <rect x={596} y={812} width={330} height={92} rx={16} fill={inn(T, "white", 0.15)} /><rect x={602} y={770} width={128} height={58} rx={26} fill={inn(T, "white", 0.05)} /><path d="M616 806 Q660 818 716 802" fill="none" stroke={INK} strokeWidth="3" opacity="0.14" />
      <path d="M700 806 Q820 776 938 812 L940 914 L700 914 Z" fill={bl} /><path d="M700 806 Q730 798 756 794 L756 914 L700 914 Z" fill={inn(T, "white", 0.1)} /><path d="M790 796 Q800 850 792 914 M850 798 Q864 850 856 914 M904 806 Q914 856 908 914" fill="none" stroke={shadeC(T, bl, 0.25)} strokeWidth="4" /><path d={[[822, 836], [882, 846], [822, 886], [882, 890]].map(([x, y]) => octa(x, y, 9)).join(" ")} fill={pick(T, "#fff3cc", T.gold)} opacity={pick(T, 0.8, 0.5)} />
      <Glow id={k + "nl"} color={L ? "#ffdc8f" : T.gold} cx={880} cy={650} r={150} o={0.6} />
      <rect x={838} y={704} width={84} height={96} rx={5} fill={inn(T, "woodD", 0.4)} /><path d={box(846, 716, 68, 32) + box(846, 756, 68, 32)} fill={bed} /><path d={blobs([[880, 732, 4], [880, 772, 4]])} fill={pick(T, HUES.gold, T.gold)} />
      <path d="M874 704 L876 676 L884 676 L886 704 Z" fill={pick(T, HUES.gold, mix(T.gold, T.deep, 0.4))} /><path d="M862 636 L898 636 L910 680 L850 680 Z" fill={L ? "#ffe9b8" : T.gold} />
      <Rug cx={420} cy={1016} rx={310} ry={44} T={T} c="red" />
    </g>
  );
};

export default { C: Bedroom, inside: true };
