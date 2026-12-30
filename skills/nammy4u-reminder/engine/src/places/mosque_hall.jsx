// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «mosque_hall» (داخل الجامع).
import React from "react";
import { archPath, blobs, box, octa, seq } from "../shapes.js";
import { INK, inn, isLight, lightC, mix, pick, shadeC } from "../colours.js";
import { G, Glow, TOP } from "../nature-kit.jsx";
import { Books, HangLamp, Room } from "../room-kit.jsx";

const MosqueHall = ({ t, T, k }) => {
  const L = isLight(T), col = inn(T, "white", L ? 0.25 : 0.5), dk = shadeC(T, col, 0.22), gold = pick(T, "#d2a045", T.gold), tile = inn(T, "dome", 0.25), wd = inn(T, "wood", 0.35);
  return (
    <g>
      <Room T={T} k={k} floor="carpet" f="#8f3b32" back={860} x0={130} x1={950} c="cream" dado="#7fb0a6" sun={0.5} />
      <path d={seq(5, (i) => archPath(130 + i * 164, 294 + i * 164, 860, 420, 334)).join(" ")} fill="none" stroke={dk} strokeWidth="30" /><path d={seq(5, (i) => archPath(130 + i * 164, 294 + i * 164, 860, 420, 334)).join(" ")} fill="none" stroke={col} strokeWidth="21" /><path d={seq(5, (i) => archPath(146 + i * 164, 278 + i * 164, 440, 424, 352)).join(" ")} fill="none" stroke={inn(T, "red", 0.25)} strokeWidth="9" strokeDasharray="13 13" opacity="0.8" />
      <path d={seq(4, (i) => box(278 + i * 164, 446, 32, 14) + box(276 + i * 164, 832, 36, 28)).join(" ")} fill={gold} opacity={pick(T, 0.9, 0.55)} />
      {/* the mihrab */}
      <path d={archPath(446, 634, 862, 626, 520) + " Z"} fill={tile} /><path d={seq(7, (i) => octa(458, 640 + i * 34, 8) + octa(622, 640 + i * 34, 8)).join(" ")} fill={gold} opacity="0.8" /><path d={archPath(472, 608, 862, 646, 562) + " Z"} fill={inn(T, "cream", 0.1)} /><path d={archPath(472, 608, 862, 646, 562)} fill="none" stroke={gold} strokeWidth="7" /><path d={archPath(496, 584, 862, 684, 622) + " Z"} fill={L ? "#dcc391" : mix(T.gold, T.deep, 0.55)} /><path d="M496 862 L496 684 Q500 652 520 640 L520 862 Z" fill={INK} opacity="0.14" /><path d={octa(540, 604, 18)} fill={gold} />
      {/* the minbar */}
      <path d="M738 860 L738 640 L770 640 L852 860 Z" fill={wd} /><path d="M744 854 L744 700 L800 854 Z" fill={shadeC(T, wd, 0.18)} /><path d={[[762, 818, 14], [760, 772, 10], [782, 838, 9]].map(([x, y, r]) => octa(x, y, r)).join(" ")} fill={gold} opacity="0.85" /><path d="M770 636 L856 856" stroke={lightC(T, wd, 0.4)} strokeWidth="8" /><path d={box(732, 560, 8, 84) + box(770, 560, 8, 84)} fill={wd} /><path d="M726 562 Q730 520 755 500 Q780 520 784 562 Z" fill={tile} /><rect x={753} y={480} width={4} height={22} fill={gold} /><path d={[0, 1, 2, 3, 4].map((i) => box(774 + i * 17, 690 + i * 36, 22, 7)).join(" ")} fill={lightC(T, wd, 0.3)} />
      {/* the chandelier */}
      <line x1={540} y1={-100} x2={540} y2={184} stroke={pick(T, "#8a6a3a", T.line)} strokeWidth="3" /><path d="M540 150 L392 228 M540 150 L688 228 M540 150 L470 214 M540 150 L610 214" stroke={pick(T, "#b98d45", T.line)} strokeWidth="2" /><Glow id={k + "ch"} color={L ? "#ffe39e" : T.gold} cx={540} cy={240} r={280} o={L ? 0.75 : 0.55} />
      <ellipse cx={540} cy={230} rx={150} ry={26} fill="none" stroke={pick(T, "#c9963f", T.gold)} strokeWidth="8" /><ellipse cx={540} cy={204} rx={84} ry={15} fill="none" stroke={pick(T, "#c9963f", T.gold)} strokeWidth="5" />
      <path d={blobs(seq(14, (i) => { const a = (i / 14) * Math.PI * 2; return [540 + Math.cos(a) * 150, 222 + Math.sin(a) * 26, 7, 10]; }))} fill={L ? "#fff3cc" : mix(T.gold, T.text, 0.4)} opacity={0.88 + 0.12 * Math.sin(t * 2)} />
      {/* Qurans on a shelf */}
      <path d={box(168, 662, 156, 178)} fill={shadeC(T, wd, 0.35)} />{[0, 1].map((r) => <Books key={r} x={178} y={736 + r * 82} w={136} T={T} k={k + "b" + r} h={62} />)}<path d={box(160, 736, 172, 11) + box(160, 818, 172, 11) + box(160, 652, 172, 12) + box(160, 652, 10, 196) + box(322, 652, 10, 196)} fill={wd} />
      {[60, 1020].map((x) => <g key={x}><path d={box(x - 32, TOP - 40, 64, G - TOP + 40)} fill={col} /><path d={box(x - 32, TOP - 40, 18, G - TOP + 40)} fill={dk} opacity="0.7" /><path d={box(x - 40, 380, 80, 18) + box(x - 40, G - 60, 80, 62)} fill={gold} opacity={pick(T, 0.9, 0.5)} /><path d={box(x - 32, 398, 64, 22) + box(x - 46, G - 14, 92, 16)} fill={dk} /></g>)}
      <HangLamp x={300} l={300} t={t} T={T} k={k + "h1"} /><HangLamp x={780} l={300} t={t} T={T} k={k + "h2"} i={1} />
    </g>
  );
};

export default { C: MosqueHall, inside: true };
