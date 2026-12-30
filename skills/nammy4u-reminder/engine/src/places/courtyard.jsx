// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «courtyard» (حوش بيت).
import React from "react";
import { archPath, blobs, box, octa, seq, W } from "../shapes.js";
import { hue, INK, isLight, lightC, mix, shadeC } from "../colours.js";
import { G, Tree } from "../nature-kit.jsx";
import { Floor, litO, sky, Things, tone } from "../place-kit.jsx";
import jars from "../props/jars.jsx";
import plant from "../props/plant.jsx";

const Courtyard = ({ t, T, k }) => {
  const L = isLight(T), w = hue(T, "plaster", L ? 0.7 : 0.45), sh = L ? mix(w, INK, 0.36) : tone(T, 0.78), lt = lightC(T, w, 0.45), wood = hue(T, "wood", 0.74);
  return (
    <g>
      {sky(T, k, t, { moon: { x: 540, y: 60, r: 36, crescent: true } })}
      <rect x={-80} y={240} width={W + 160} height={G - 240} fill={w} /><rect x={-80} y={228} width={W + 160} height={16} fill={lt} /><path d={seq(26, (i) => `M${-74 + i * 48} 230 l0 -16 l9 -12 l9 12 l0 16 Z`).join(" ")} fill={lt} /><rect x={-80} y={256} width={W + 160} height={22} fill={L ? hue(T, "dome", 0.68) : mix(w, T.gold, 0.12)} /><path d={seq(28, (i) => octa(-60 + i * 44, 267, 8)).join(" ")} fill={L ? "#fff3cc" : T.gold} opacity={L ? 1 : 0.5} />
      <path d={seq(6, (i) => archPath(-40 + i * 190, 130 + i * 190, 560, 392, 306) + " Z").join(" ")} fill={lt} /><path d={seq(6, (i) => archPath(-30 + i * 190, 120 + i * 190, 560, 396, 322) + " Z").join(" ")} fill={sh} />
      <path d={seq(6, (i) => archPath(10 + i * 190, 80 + i * 190, 540, 458, 424) + " Z").join(" ")} fill={L ? hue(T, "teal", 0.74) : T.gold} opacity={L ? 1 : 0.6 * litO(k, 1, t)} /><path d={seq(6, (i) => `M${45 + i * 190} 426 l0 114 M${14 + i * 190} 486 l62 0`).join(" ")} stroke={L ? "#fff3cc" : T.deep} strokeWidth="4" opacity={L ? 0.7 : 0.6} />
      <path d={seq(6, (i) => seq(11, (j) => box(-24 + i * 190 + j * 13.6, 506, 5, 54)).join("") + box(-32 + i * 190, 500, 154, 8)).join(" ")} fill={wood} />
      <rect x={-80} y={560} width={W + 160} height={22} fill={wood} /><rect x={-80} y={560} width={W + 160} height={6} fill={lightC(T, wood, 0.4)} /><rect x={-80} y={582} width={W + 160} height={10} fill={INK} opacity="0.16" />
      <path d={seq(6, (i) => archPath(-40 + i * 190, 130 + i * 190, G, 828, 722) + " Z").join(" ")} fill={lt} /><path d={seq(6, (i) => archPath(-30 + i * 190, 120 + i * 190, G, 832, 738) + " Z").join(" ")} fill={sh} /><path d={seq(6, (i) => archPath(4 + i * 190, 86 + i * 190, G, 916, 866) + " Z").join(" ")} fill={hue(T, "woodD", 0.8)} opacity="0.75" />
      <path d={seq(7, (i) => box(-70 + i * 190, 820, 40, 14) + box(-68 + i * 190, G - 22, 36, 22)).join(" ")} fill={shadeC(T, w, 0.22)} />
      <Tree x={260} y={G - 6} s={1.2} T={T} d={0.76} t={t} /><path d={blobs([[212, 772, 9], [262, 742, 9], [316, 780, 9], [232, 826, 9], [296, 838, 9], [342, 800, 8]])} fill={L ? "#ef9a3c" : mix(T.gold, T.deep, 0.35)} />
      <path d={`M160 ${G + 2} Q164 ${G - 26} 190 ${G - 26} L330 ${G - 26} Q356 ${G - 26} 360 ${G + 2} Z`} fill={hue(T, "stone", 0.75)} /><rect x={184} y={G - 30} width={152} height={7} rx={3} fill={lt} />
      <Floor T={T} k={k} t={t} kind="tiles" d={0.6} />
      <g><ellipse cx={750} cy={G + 6} rx={132} ry={16} fill={INK} opacity="0.16" /><path d={`M634 ${G + 6} L626 ${G - 40} L874 ${G - 40} L866 ${G + 6} Z`} fill={hue(T, "dome", 0.74)} /><path d={seq(7, (i) => octa(654 + i * 32, G - 18, 10)).join(" ")} fill={L ? "#fff3cc" : T.gold} opacity={L ? 0.9 : 0.5} /><rect x={618} y={G - 50} width={264} height={14} rx={6} fill={lt} /><ellipse cx={750} cy={G - 48} rx={114} ry={9} fill={L ? hue(T, "water", 0.7) : mix(T.sky[2], T.glow, 0.3)} /><path d={`M738 ${G - 46} L744 ${G - 96} L728 ${G - 108} L772 ${G - 108} L756 ${G - 96} L762 ${G - 46} Z`} fill={hue(T, "cream", 0.74)} /></g>
      {seq(8, (i) => { const ph = (t * 1.2 + i / 8) % 1; return <circle key={i} cx={750 + (i % 2 ? 1 : -1) * ph * 72} cy={G - 112 - 50 * Math.sin(ph * Math.PI) + ph * 62} r={4.5} fill={L ? "#ffffff" : T.soft} opacity={1 - ph * 0.5} />; })}
      <Things of={{ jars, plant }} list={[{ what: "plant", x: 590 }, { what: "plant", x: 920 }, { what: "jars", x: 110 }]} t={t} T={T} k={k + "th"} />
    </g>
  );
};

export default { C: Courtyard };
