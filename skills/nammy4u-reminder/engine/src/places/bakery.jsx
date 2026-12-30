// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «bakery» (مخبز).
import React from "react";
import { blobs, box, f1, seq } from "../shapes.js";
import { INK, inn, isLight, lightC, mix, pick, shadeC } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Things } from "../place-kit.jsx";
import { Room, Steam, Window } from "../room-kit.jsx";
import basket from "../props/basket.jsx";
import sacks from "../props/sacks.jsx";

const Bakery = ({ t, T, k }) => {
  const L = isLight(T), fl = 1 + 0.08 * Math.sin(t * 9), cl = inn(T, "brick", 0.25), wd = inn(T, "wood", 0.3), b1 = inn(T, "#e0a14f", 0), b2 = inn(T, "#b9742f", 0.05), loaf = (list) => <><path d={blobs(list)} fill={b1} /><path d={list.map(([x, y, r]) => `M${f1(x - r * 0.5)} ${f1(y - 2)} l${f1(r * 0.24)} -5 M${f1(x - r * 0.06)} ${f1(y - 3)} l${f1(r * 0.24)} -5 M${f1(x + r * 0.36)} ${f1(y - 2)} l${f1(r * 0.2)} -4`).join(" ")} stroke={b2} strokeWidth="4" strokeLinecap="round" /></>;
  return (
    <g>
      <Room T={T} k={k} floor="tiles" c="#efcf9f" dado="#c98a5f" sun={0.68} />
      <Window x={600} y={260} w={260} h={220} T={T} k={k + "w"} t={t} view="town" />
      {[0, 1, 2].map((r) => <g key={r}><path d={`M210 ${312 + r * 110} l0 24 l22 -24 Z M470 ${312 + r * 110} l0 24 l-22 -24 Z`} fill={inn(T, "woodD", 0.4)} /><rect x={190} y={300 + r * 110} width={300} height={13} rx={3} fill={wd} />{loaf(seq(4, (i) => [224 + i * 76, 290 + r * 110, 33, 13]))}</g>)}
      {/* the clay oven */}
      <Glow id={k + "tn"} color={L ? "#ffb45e" : T.gold} cx={720} cy={720} r={300 * fl} o={0.55} />
      <ellipse cx={720} cy={902} rx={150} ry={14} fill="#000000" opacity="0.18" /><path d="M588 902 Q576 730 636 682 L804 682 Q864 730 852 902 Z" fill={cl} /><path d="M588 902 Q576 730 636 682 L668 682 Q620 740 632 902 Z" fill={INK} opacity="0.18" /><path d={seq(5, (r) => `M${f1(592 + Math.pow(4 - r, 2) * 1.6)} ${724 + r * 38} Q720 ${738 + r * 38} ${f1(848 - Math.pow(4 - r, 2) * 1.6)} ${724 + r * 38}`).join(" ") + " " + seq(14, (i) => `M${620 + (i % 7) * 34} ${742 + Math.floor(i / 7) * 76} l0 30`).join(" ")} fill="none" stroke={shadeC(T, cl, 0.25)} strokeWidth="3.5" opacity="0.8" />
      <ellipse cx={720} cy={684} rx={86} ry={20} fill={shadeC(T, cl, 0.35)} /><ellipse cx={720} cy={685} rx={70} ry={14} fill={L ? "#ef8f3a" : mix(T.gold, "#e06a2a", 0.4)} /><ellipse cx={720} cy={686} rx={48} ry={9} fill={L ? "#ffd56e" : T.gold} opacity={0.8 * fl} />
      <path d={seq(4, (i) => { const x = 684 + i * 24, h = 26 + Math.sin(t * 8 + i * 1.7) * 9; return `M${x - 9} 684 Q${f1(x - 7)} ${f1(684 - h * 0.5)} ${f1(x + Math.sin(t * 6 + i) * 4)} ${f1(684 - h)} Q${f1(x + 8)} ${f1(684 - h * 0.5)} ${x + 9} 684 Z`; }).join(" ")} fill={L ? "#fbb24a" : T.gold} opacity="0.9" />
      {seq(6, (i) => { const ph = (t * 0.6 + i / 6) % 1; return <circle key={i} cx={720 + Math.sin(i * 2 + t) * 30 * ph} cy={664 - ph * 200} r={3.4} fill={L ? "#f0a040" : T.gold} opacity={1 - ph} />; })}
      <ellipse cx={350} cy={984} rx={196} ry={12} fill="#000000" opacity="0.16" /><rect x={180} y={838} width={340} height={144} rx={4} fill={wd} /><path d={box(194, 856, 96, 108) + box(302, 856, 96, 108) + box(410, 856, 96, 108)} fill={lightC(T, wd, 0.18)} /><rect x={166} y={818} width={368} height={24} rx={5} fill={lightC(T, wd, 0.35)} /><rect x={166} y={836} width={368} height={6} fill={INK} opacity="0.16" />
      {loaf(seq(6, (i) => [350 + (i % 2) * 5, 808 - i * 11, 92, 14]))}{loaf([[222, 808, 40, 14], [214, 794, 36, 13], [484, 808, 36, 13]])}
      <Steam xs={[322, 350, 378]} y={738} t={t} T={T} h={110} o={pick(T, 0.8, 0.4)} />
      <Things of={{ basket, sacks }} list={[{ what: "basket", x: 110 }, { what: "sacks", x: 960 }]} t={t} T={T} k={k + "th"} s={0.95} />
    </g>
  );
};

export default { C: Bakery, inside: true };
