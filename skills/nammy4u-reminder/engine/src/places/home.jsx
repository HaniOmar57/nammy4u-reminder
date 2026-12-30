// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «home» (غرفة بالبيت).
import React from "react";
import { blobs, box } from "../shapes.js";
import { inn, isLight, lightC, mix, shadeC } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Books, Curtains, Cushion, Room, Rug, Shaft, Star, Window } from "../room-kit.jsx";

const Home = ({ t, T, k }) => {
  const L = isLight(T), so = inn(T, "teal", 0.35), sd = shadeC(T, so, 0.24), sl = lightC(T, so, 0.25);
  return (
    <g>
      <Room T={T} k={k} floor="wood" c="plaster" dado="#cfc49a" sun={0.5} />
      <Window x={400} y={196} w={280} h={404} arch={104} T={T} k={k + "w"} t={t} frame="wood" orb={[0.72, 0.36]} view="town" />
      <Curtains x={400} y={184} w={280} h={452} T={T} k={k + "c"} t={t} c="red" />
      <Shaft T={T} k={k} pts={[[400, 616], [680, 616], [770, 1040], [300, 1040]]} o={0.12} />
      <Star x={850} y={330} r={52} T={T} />
      <g><path d={box(204, 372, 8, 20) + box(336, 372, 8, 20)} fill={inn(T, "woodD", 0.4)} /><rect x={194} y={360} width={158} height={13} rx={3} fill={inn(T, "wood", 0.3)} /><Books x={204} y={360} w={112} T={T} k={k + "b"} h={62} /><path d={blobs([[334, 346, 13, 14]])} fill={inn(T, "brick", 0.2)} /><path d={blobs([[326, 322, 10, 14], [340, 316, 9, 16], [334, 326, 10, 12]])} fill={inn(T, "leaf", 0.2)} /></g>
      <Glow id={k + "lg"} color={L ? "#ffdc8f" : T.gold} cx={824} cy={640} r={260} o={(L ? 0.5 : 0.5) + 0.05 * Math.sin(t * 2)} />
      <path d={box(819, 650, 9, 256) + "M790 912 Q792 896 823 894 Q854 896 856 912 Z"} fill={inn(T, "iron", 0.4)} /><path d="M796 590 L850 590 L868 656 L778 656 Z" fill={L ? "#ffe9b8" : T.gold} /><path d="M796 590 L850 590 L852 598 L794 598 Z M780 648 L866 648 L868 656 L778 656 Z" fill={L ? "#d9a856" : mix(T.gold, T.deep, 0.35)} />
      {/* the sofa */}
      <ellipse cx={400} cy={894} rx={262} ry={12} fill="#000000" opacity="0.16" /><path d={box(190, 872, 16, 22) + box(594, 872, 16, 22)} fill={inn(T, "woodD", 0.5)} />
      <rect x={186} y={716} width={428} height={120} rx={26} fill={so} /><path d="M400 726 L400 806" stroke={sd} strokeWidth="4" /><rect x={196} y={722} width={408} height={9} rx={4} fill={sl} opacity="0.7" />
      <rect x={184} y={800} width={432} height={76} rx={14} fill={sd} /><path d="M206 792 L396 792 Q404 792 404 800 L404 828 L198 828 L198 800 Q198 792 206 792 Z M412 792 L594 792 Q602 792 602 800 L602 828 L406 828 L406 800 Q406 792 412 792 Z" fill={sl} />
      <path d="M156 776 Q156 756 180 756 Q206 756 206 780 L206 880 L156 880 Z M594 780 Q594 756 620 756 Q644 756 644 776 L644 880 L594 880 Z" fill={so} /><path d="M160 774 Q162 762 180 762 Q198 762 201 774 M598 774 Q602 762 620 762 Q638 762 640 774" fill="none" stroke={sl} strokeWidth="6" strokeLinecap="round" />
      <Cushion x={222} y={738} c="red" T={T} a={-7} /><Cushion x={316} y={740} c="gold" T={T} a={6} /><Cushion x={418} y={740} c="cream" T={T} a={-5} /><Cushion x={510} y={738} c="red" T={T} a={8} />
      <Rug cx={540} cy={1016} rx={380} ry={54} T={T} />
    </g>
  );
};

export default { C: Home, inside: true };
