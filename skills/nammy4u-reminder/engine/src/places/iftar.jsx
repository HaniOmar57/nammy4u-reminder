// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «iftar» (سفرة فطور).
import React from "react";
import { blobs, seq } from "../shapes.js";
import { HUES, INK, inn, pick, shadeC } from "../colours.js";
import { G } from "../nature-kit.jsx";
import { Cushion, HangLamp, Room, Rug, Star, Steam, Window } from "../room-kit.jsx";

const Iftar = ({ t, T, k }) => {
  const sheet = inn(T, "cream", 0.05);
  return (
    <g>
      <Room T={T} k={k} floor="wood" c="peach" dado="#d79a6e" back={820} sun={0.5} />
      <Window x={470} y={500} w={140} h={200} arch={56} T={T} k={k + "w"} t={t} cols={1} rows={1} orb={[0.5, 0.3]} sill={false} />
      <path d="M416 556 L458 562 L458 702 L416 710 Z M664 556 L622 562 L622 702 L664 710 Z" fill={inn(T, "green", 0.25)} /><path d="M424 574 L450 577 L450 624 L424 626 Z M424 640 L450 638 L450 690 L424 696 Z M656 574 L630 577 L630 624 L656 626 Z M656 640 L630 638 L630 690 L656 696 Z" fill="none" stroke={shadeC(T, inn(T, "green", 0.25), 0.3)} strokeWidth="3" />
      <Star x={290} y={500} r={42} T={T} c="wine" /><Star x={790} y={500} r={42} T={T} c="wine" />
      {seq(7, (i) => <Cushion key={"fc" + i} x={196 + i * 99} y={756} w={90} h={66} c={["red", "gold", "green", "plum"][i % 4]} T={T} />)}
      <rect x={184} y={812} width={712} height={26} rx={8} fill={inn(T, "wine", 0.3)} /><path d={seq(24, (i) => `M${196 + i * 29.8} 834 l10 -8 l10 8 Z`).join(" ")} fill={pick(T, HUES.gold, T.gold)} opacity={pick(T, 0.9, 0.5)} />
      {[[300, 230], [540, 180], [780, 240]].map(([x, l], i) => <HangLamp key={i} x={x} l={l} t={t} T={T} k={k + "l" + i} i={i} s={1.15} from={-60} />)}
      <Rug cx={540} cy={G + 22} rx={520} ry={84} T={T} />
      <ellipse cx={540} cy={G + 14} rx={410} ry={56} fill={sheet} /><ellipse cx={540} cy={G + 14} rx={384} ry={49} fill="none" stroke={inn(T, "red", 0.1)} strokeWidth="4" strokeDasharray="12 9" />
      {/* dates, water, soup and bread */}
      <ellipse cx={336} cy={G + 16} rx={80} ry={20} fill={INK} opacity="0.16" /><ellipse cx={336} cy={G + 10} rx={78} ry={20} fill={inn(T, "teal", 0.15)} /><ellipse cx={336} cy={G + 7} rx={66} ry={14} fill={inn(T, "white", 0.1)} />
      <path d={blobs([[296, G + 4, 13, 8], [320, G + 8, 13, 8], [346, G + 9, 13, 8], [372, G + 5, 13, 8], [308, G - 5, 13, 8], [334, G - 3, 13, 8], [360, G - 5, 13, 8], [322, G - 14, 13, 8], [347, G - 14, 13, 8]])} fill="#6b3416" /><path d={blobs([[293, G + 1, 4, 2], [318, G + 5, 4, 2], [344, G + 6, 4, 2], [306, G - 8, 4, 2], [332, G - 6, 4, 2], [320, G - 17, 4, 2], [345, G - 17, 4, 2]])} fill="#c98a55" opacity="0.8" />
      <path d={`M516 ${G - 62} L566 ${G - 62} L558 ${G + 12} L524 ${G + 12} Z`} fill={pick(T, "#ffffff", T.soft)} opacity={pick(T, 0.6, 0.35)} /><path d={`M518 ${G - 44} L564 ${G - 44} L558 ${G + 12} L524 ${G + 12} Z`} fill={inn(T, "water", 0.05)} opacity="0.85" /><ellipse cx={541} cy={G - 44} rx={23} ry={5} fill={pick(T, "#d8eef0", T.soft)} opacity="0.8" />
      <ellipse cx={750} cy={G + 18} rx={92} ry={22} fill={INK} opacity="0.16" /><path d={`M662 ${G - 14} Q668 ${G + 32} 750 ${G + 32} Q832 ${G + 32} 838 ${G - 14} Z`} fill={inn(T, "teal", 0.15)} /><ellipse cx={750} cy={G - 14} rx={88} ry={21} fill={inn(T, "white", 0.1)} /><ellipse cx={750} cy={G - 12} rx={74} ry={16} fill={inn(T, "#d98a3d", 0)} /><path d={blobs([[724, G - 14, 7, 4], [758, G - 8, 6, 3], [782, G - 15, 7, 4]])} fill={inn(T, "leaf", 0)} />
      <path d={blobs([[612, G + 40, 52, 13], [622, G + 33, 50, 12]])} fill={inn(T, "#e2a85a", 0.05)} /><path d={blobs([[604, G + 31, 5, 2.4], [624, G + 28, 5, 2.4], [642, G + 34, 5, 2.4]])} fill={inn(T, "#a86a2c", 0.1)} />
      <Steam xs={[722, 744, 766, 786]} y={G - 26} t={t} T={T} o={pick(T, 0.8, 0.5)} />
    </g>
  );
};

export default { C: Iftar, inside: true };
