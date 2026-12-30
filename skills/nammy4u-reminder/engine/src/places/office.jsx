// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «office» (مكتب).
import React from "react";
import { blobs, box } from "../shapes.js";
import { HUES, inn, isLight, lightC, mix, pick } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Clock, Things } from "../place-kit.jsx";
import { Books, Desk, Room, Shaft, Steam, Window } from "../room-kit.jsx";
import plant from "../props/plant.jsx";

const Office = ({ t, T, k }) => {
  const L = isLight(T), fr = inn(T, "#e6e2d6", 0.3);
  return (
    <g>
      <Room T={T} k={k} floor="tiles" f="#cfc7b4" c="#d5d9cc" dado="#b5bfae" trim="#8d8672" frieze={false} sun={0.5} />
      <Window x={268} y={200} w={544} h={352} T={T} k={k + "w"} t={t} frame="#8d8672" view="town" cols={3} rows={1} orb={[0.8, 0.24]} />
      <Shaft T={T} k={k} pts={[[268, 570], [812, 570], [960, 1040], [200, 1040]]} o={0.08} />
      <Clock x={206} y={400} T={T} t={t} />
      <g><rect x={826} y={600} width={84} height={288} rx={5} fill={inn(T, "wood", 0.35)} />{[0, 1, 2].map((i) => <g key={i}><rect x={834} y={610 + i * 92} width={68} height={82} rx={3} fill={lightC(T, inn(T, "wood", 0.35), 0.2)} /><rect x={856} y={644 + i * 92} width={24} height={7} rx={3} fill={inn(T, "iron", 0.4)} /></g>)}<Books x={832} y={600} w={70} T={T} k={k + "b"} h={52} /></g>
      {/* the chair, the desk and its screen */}
      <path d="M612 822 Q606 700 650 696 Q694 700 690 822 Z" fill={inn(T, "navy", 0.35)} /><path d="M624 812 Q620 712 650 708" fill="none" stroke={lightC(T, inn(T, "navy", 0.35), 0.4)} strokeWidth="5" opacity="0.7" /><path d={box(646, 822, 10, 120) + "M610 960 L650 936 L692 960 L686 966 L652 948 L616 966 Z"} fill={inn(T, "iron", 0.5)} />
      <Desk x={296} y={828} w={488} h={158} T={T} c="wood" th={20} /><path d={box(700, 848, 72, 92)} fill={inn(T, "wood", 0.45)} /><path d={box(706, 854, 60, 38) + box(706, 897, 60, 38)} fill={lightC(T, inn(T, "wood", 0.45), 0.2)} /><path d={blobs([[736, 873, 4], [736, 916, 4]])} fill={pick(T, HUES.gold, T.gold)} />
      <Glow id={k + "sc"} color={L ? "#d9f0f2" : T.soft} cx={505} cy={740} r={160} o={L ? 0.6 : 0.35} /><path d="M498 776 L514 776 L520 822 L492 822 Z M470 820 L542 820 L546 828 L466 828 Z" fill={inn(T, "iron", 0.4)} /><rect x={412} y={668} width={188} height={112} rx={9} fill={inn(T, "iron", 0.5)} /><rect x={421} y={677} width={170} height={94} rx={4} fill={L ? "#eef7f6" : mix(T.soft, T.sky[1], 0.35)} /><path d={box(436, 692, 78, 9) + box(436, 710, 56, 7) + box(436, 724, 66, 7) + box(436, 738, 48, 7)} fill={inn(T, "navy", 0.1)} opacity="0.55" /><path d={box(532, 744 - 24 - Math.sin(t * 1.2) * 5, 11, 24 + Math.sin(t * 1.2) * 5) + box(549, 744 - 38, 11, 38) + box(566, 744 - 30 + Math.sin(t) * 4, 11, 30 - Math.sin(t) * 4)} fill={inn(T, "teal", 0)} />
      <path d={box(346, 806, 26, 22)} fill={inn(T, "red", 0.1)} /><path d="M372 811 q10 0 10 7 q0 7 -10 7" fill="none" stroke={inn(T, "red", 0.1)} strokeWidth="4" /><path d={box(620, 818, 72, 10) + box(626, 809, 60, 9)} fill={fr} /><Steam xs={[355, 364]} y={800} t={t} T={T} h={54} o={pick(T, 0.7, 0.4)} />
      <Things of={{ plant }} list={[{ what: "plant", x: 960 }]} t={t} T={T} k={k + "th"} s={0.95} />
    </g>
  );
};

export default { C: Office, inside: true };
