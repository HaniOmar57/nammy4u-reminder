// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «coast» (ساحل ومنارة).
import React from "react";
import { box, f1, seq } from "../shapes.js";
import { hue, INK, isLight, mix } from "../colours.js";
import { G, Glow } from "../nature-kit.jsx";
import { Boat, Floor, sky, Things, Water } from "../place-kit.jsx";
import crate from "../props/crate.jsx";
import jar from "../props/jar.jsx";

const Coast = ({ t, T, k }) => {
  const a = Math.sin(t * 0.8) * 35, L = isLight(T);
  return (
    <g>
      {sky(T, k, t, { moon: { x: 300, y: 200, r: 46 }, horizon: 820, sun: { x: 320, y: 300, r: 60 } })}
      {!L && <g transform={`rotate(${f1(a)} 880 430)`}><path d="M880 430 L-300 330 L-300 530 Z" fill={T.gold} opacity="0.1" /></g>}
      <Water T={T} k={k} t={t} y={820} h={260} />
      <path d={seq(15, (i) => { const q = i / 14, y = 828 + q * q * 226 + q * 8, w = (34 + q * 74) * (0.62 + 0.38 * Math.sin(i * 2.3 + t * 1.6)), h = 2 + q * 5, x = 310 + Math.sin(i * 1.9 + t * 0.9) * (4 + q * 12); return `M${f1(x - w)} ${f1(y)} Q${f1(x)} ${f1(y - h)} ${f1(x + w)} ${f1(y)} Q${f1(x)} ${f1(y + h)} ${f1(x - w)} ${f1(y)} Z`; }).join(" ")} fill={L ? "#fff3cc" : mix(T.text, T.gold, 0.25)} opacity={L ? 0.85 : 0.4} />
      <path d="M700 826 Q760 772 830 776 Q900 752 984 774 Q1070 768 1160 800 L1160 846 Q940 862 700 826 Z" fill={hue(T, "stoneD", 0.72)} /><path d="M760 800 Q830 766 900 770 Q990 768 1160 804 L1160 790 Q1070 762 984 770 Q900 748 830 774 Q790 776 760 800 Z" fill={hue(T, "grassD", 0.7)} />
      <path d="M846 776 L860 432 L900 432 L914 776 Z" fill={hue(T, "white", 0.7)} /><path d="M846 776 L860 432 L872 432 L866 776 Z" fill={INK} opacity="0.14" />
      <path d={[[500, 556], [628, 688]].map(([p, q]) => { const f = (y) => 20 + ((y - 432) / 344) * 14; return `M${f1(880 - f(p))} ${p} L${f1(880 + f(p))} ${p} L${f1(880 + f(q))} ${q} L${f1(880 - f(q))} ${q} Z`; }).join(" ")} fill={hue(T, "red", 0.72)} />
      <path d={box(850, 424, 60, 10) + box(852, 414, 4, 12) + box(904, 414, 4, 12)} fill={hue(T, "iron", 0.75)} /><rect x={860} y={390} width={40} height={36} fill={L ? "#fff0c0" : T.gold} /><path d="M852 392 L880 352 L908 392 Z" fill={hue(T, "red", 0.8)} />
      <Glow id={k + "lh"} color={L ? "#ffe39a" : T.gold} cx={880} cy={408} r={120} o={L ? 0.5 : 0.7} />
      <Boat x={200} y={900} s={0.8} T={T} t={t} /><Boat x={520} y={950} s={1.06} T={T} t={t} i={1.4} />
      <Floor T={T} k={k} t={t} kind="planks" d={0.85} />
      <path d={seq(6, (i) => box(60 + i * 190, G - 44, 16, 52)).join(" ")} fill={hue(T, "woodD", 0.8)} /><path d={"M-80 1036 " + seq(6, (i) => `Q${-27 + i * 190} ${1056} ${68 + i * 190} 1032`).join(" ") + " Q1100 1056 1160 1036"} fill="none" stroke={hue(T, "cream", 0.8)} strokeWidth="5" />
      <Things of={{ crate, jar }} list={[{ what: "crate", x: 160 }, { what: "jar", x: 990 }]} t={t} T={T} k={k + "th"} />
    </g>
  );
};

export default { C: Coast };
