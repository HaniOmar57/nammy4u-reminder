// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «rooftop» (سطح بيت).
import React from "react";
import { archPath, box, f1, seq, W } from "../shapes.js";
import { hue, INK, isLight, lightC, shadeC } from "../colours.js";
import { MosqueSil } from "../nature-kit.jsx";
import { Floor, sky, Things, tone } from "../place-kit.jsx";
import { arabHouse, Layer, row, tower } from "../town-kit.jsx";
import plant from "../props/plant.jsx";

const Rooftop = ({ t, T, k }) => {
  const L = isLight(T), pa = hue(T, "plaster", 0.76), cloth = [["cream", 62, 66], ["teal", 48, 88], ["red", 66, 74], ["white", 50, 98]];
  return (
    <g>
      {sky(T, k, t, { stars: 120, moon: { x: 780, y: 170, r: 50 } })}
      <Layer T={T} items={row(tower, { d: 0.12, T, k: k + "z", t, minW: 60, maxW: 110, minH: 180, maxH: 340, lit: 0.2, gap: 30, y: 880 })} />
      <MosqueSil x={300} y={880} s={0.56} d={L ? 0.42 : 0.25} T={T} k={k + "m"} t={t} />
      <Layer T={T} items={row(arabHouse, { d: 0.55, T, k: k + "a", t, minW: 160, maxW: 240, minH: 110, maxH: 230, lit: 0.4, gap: 10, y: 884 })} />
      <rect x={-80} y={896} width={W + 160} height={118} fill={pa} /><path d={seq(15, (i) => archPath(-50 + i * 80, 0 + i * 80, 996, 950, 928) + " Z").join(" ")} fill={shadeC(T, pa, 0.28)} /><rect x={-80} y={880} width={W + 160} height={20} fill={lightC(T, pa, 0.4)} /><rect x={-80} y={900} width={W + 160} height={7} fill={INK} opacity="0.14" />
      <g><path d={box(838, 888, 11, 124) + box(944, 888, 11, 124) + box(838, 940, 117, 8)} fill={hue(T, "iron", 0.75)} /><rect x={820} y={764} width={152} height={128} rx={16} fill={L ? hue(T, "#dfe6e4", 0.75) : tone(T, 0.86)} /><path d="M836 764 L852 764 L852 892 L836 892 Q820 892 820 876 L820 780 Q820 764 836 764 Z" fill={INK} opacity="0.12" /><path d="M822 800 L970 800 M822 832 L970 832 M822 862 L970 862" stroke={INK} strokeWidth="3" opacity="0.2" /><rect x={872} y={752} width={48} height={14} rx={5} fill={hue(T, "navy", 0.75)} /></g>
      <path d="M52 1012 L60 786 M566 1012 L560 806" stroke={hue(T, "woodD", 0.8)} strokeWidth="8" strokeLinecap="round" /><path d="M60 796 Q300 830 560 814" fill="none" stroke={hue(T, "iron", 0.75)} strokeWidth="2.5" />
      {cloth.map(([c, w, h], i) => { const x = 110 + i * 112, y = 806 + Math.sin(((x - 60) / 500) * Math.PI) * 12, sw = Math.sin(t * 1.3 + i) * 7, a = hue(T, c, 0.76); return <g key={i}><path d={`M${x} ${f1(y)} L${x + w} ${f1(y + 2)} Q${f1(x + w + sw * 0.5)} ${f1(y + h * 0.5)} ${f1(x + w + sw)} ${f1(y + h)} Q${f1(x + w * 0.5 + sw)} ${f1(y + h + 7)} ${f1(x + sw)} ${f1(y + h)} Q${f1(x + sw * 0.5)} ${f1(y + h * 0.5)} ${x} ${f1(y)} Z`} fill={a} /><path d={`M${f1(x + w * 0.35)} ${f1(y + 6)} Q${f1(x + w * 0.35 + sw * 0.6)} ${f1(y + h * 0.5)} ${f1(x + w * 0.35 + sw)} ${f1(y + h - 4)} M${f1(x + w * 0.7)} ${f1(y + 6)} Q${f1(x + w * 0.7 + sw * 0.6)} ${f1(y + h * 0.5)} ${f1(x + w * 0.7 + sw)} ${f1(y + h - 4)}`} fill="none" stroke={INK} strokeWidth="2.6" opacity="0.16" /><path d={box(x + 4, y - 8, 5, 14) + box(x + w - 9, y - 6, 5, 14)} fill={hue(T, "wood", 0.8)} /></g>; })}
      <Floor T={T} k={k} t={t} y={1010} d={0.8} kind="tiles" />
      <g><path d="M40 760 Q300 820 560 770 Q800 730 1040 780" fill="none" stroke={L ? hue(T, "iron", 0.7) : T.line} strokeWidth="2.5" />{seq(14, (i) => { const x = 60 + i * 70, y = i < 7 ? 760 + Math.sin((i / 7) * Math.PI) * 40 : 770 + Math.sin(((i - 7) / 7) * Math.PI) * 18; return <g key={i}><circle cx={x} cy={y + 9} r={16} fill={["#f3c65f", "#e88a6a", "#8fc6d2"][i % 3]} opacity={0.12 + 0.12 * Math.sin(t * 3 + i)} /><circle cx={x} cy={y + 9} r={7} fill={["#f3c65f", "#e88a6a", "#8fc6d2"][i % 3]} opacity={0.75 + 0.25 * Math.sin(t * 3 + i)} /></g>; })}</g>
      <Things of={{ plant }} list={[{ what: "plant", x: 640 }, { what: "plant", x: 740, s: 0.8 }]} t={t} T={T} k={k + "th"} />
    </g>
  );
};

export default { C: Rooftop };
