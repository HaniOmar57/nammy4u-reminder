// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «classroom» (صف دراسي).
import React from "react";
import { box, octa } from "../shapes.js";
import { inn, isLight, lightC, mix, pick } from "../colours.js";
import { Clock, Things } from "../place-kit.jsx";
import { Desk, Room, Shaft, Window } from "../room-kit.jsx";
import plant from "../props/plant.jsx";

const Classroom = ({ t, T, k }) => {
  const bd = isLight(T) ? "#2f5a49" : mix("#1c4334", T.deep, 0.35);
  return (
    <g>
      <Room T={T} k={k} floor="tiles" c="#dbdcb8" dado="#a9bf9f" sun={0.85} />
      <Window x={760} y={236} w={122} h={304} T={T} k={k + "w"} t={t} cols={1} rows={3} />
      <Shaft T={T} k={k} pts={[[760, 556], [882, 556], [960, 1040], [560, 1040]]} o={0.16} />
      <rect x={218} y={234} width={492} height={300} rx={6} fill="#000000" opacity="0.14" /><rect x={212} y={224} width={496} height={302} rx={6} fill={inn(T, "wood", 0.3)} /><rect x={226} y={238} width={468} height={274} fill={bd} /><path d="M240 500 Q330 470 420 492 T690 480 L690 506 L240 506 Z" fill="#ffffff" opacity="0.06" />
      <g fill="none" stroke="#f1f5ea" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d={octa(350, 375, 76)} /><path d={octa(350, 375, 46, Math.PI / 8)} opacity="0.7" /><circle cx={562} cy={375} r={76} /><path d="M562 299 L562 451 M486 375 L638 375 M508 321 L616 429 M616 321 L508 429" opacity="0.6" /></g>
      <rect x={210} y={522} width={500} height={14} rx={3} fill={lightC(T, inn(T, "wood", 0.3), 0.3)} /><path d={box(300, 514, 34, 8) + box(350, 516, 22, 6)} fill={pick(T, "#fffaf0", T.text)} /><path d={box(560, 508, 46, 14)} fill={inn(T, "red", 0.2)} />
      <Clock x={460} y={164} T={T} t={t} />
      {[150, 440, 730].map((x, i) => <g key={i}><Desk x={x} y={900} w={210} h={122} T={T} /><path d={`M${x + 64} 898 L${x + 104} 892 L${x + 144} 898 L${x + 144} 902 L${x + 104} 897 L${x + 64} 902 Z`} fill={pick(T, "#fffaf0", T.text)} opacity={pick(T, 1, 0.7)} /><path d={box(x + 164, 878, 14, 22)} fill={inn(T, ["red", "teal", "gold"][i], 0.1)} /><path d={`M${x + 168} 878 l-3 -16 M${x + 173} 878 l4 -18`} stroke={inn(T, "gold", 0.1)} strokeWidth="3" /></g>)}
      <Things of={{ plant }} list={[{ what: "plant", x: 960 }]} t={t} T={T} k={k + "th"} s={0.95} />
    </g>
  );
};

export default { C: Classroom, inside: true };
