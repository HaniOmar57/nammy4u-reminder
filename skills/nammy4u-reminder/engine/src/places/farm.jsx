// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «farm» (مزرعة).
import React from "react";
import { R } from "../random.js";
import { blobs, f1, seq, W } from "../shapes.js";
import { hue, isLight } from "../colours.js";
import { G, Hills, Tree } from "../nature-kit.jsx";
import { Floor, sky, Things } from "../place-kit.jsx";
import { gableHouse, Layer } from "../town-kit.jsx";
import crate from "../props/crate.jsx";
import sacks from "../props/sacks.jsx";

const Farm = ({ t, T, k }) => {
  const L = isLight(T);
  return (
    <g>
      {sky(T, k, t, { sun: { x: 820, y: 560, r: 64 }, moon: { x: 820, y: 220, r: 40 } })}
      <Hills T={T} y={730} amp={46} d={0.16} k={k} /><Hills T={T} y={786} amp={16} d={0.42} k={k} seed={2.2} c="hillD" />
      <Layer T={T} items={[gableHouse({ x: 180, w: 190, h: 120, y: 800, d: 0.64, T, k: k + "h", t })]} />
      <Tree x={424} y={800} s={0.56} T={T} d={0.6} t={t} /><Tree x={128} y={800} s={0.48} T={T} d={0.58} t={t} i={2} />
      <path d={blobs([[640, 800, 34, 26], [712, 800, 28, 22]])} fill={hue(T, "gold", 0.55)} />
      <rect x={-80} y={798} width={W + 160} height={G - 796} fill={hue(T, "earth", 0.72)} />
      {/* rows of green running to the horizon */}
      <path d={seq(19, (i) => { const a = 540 + (i - 9.5) * 24, b = 540 + (i - 9.5) * 158; return `M${f1(a + 5)} 798 L${f1(a + 17)} 798 L${f1(b + 104)} ${G} L${f1(b + 26)} ${G} Z`; }).join(" ")} fill={hue(T, "leafD", 0.68)} />
      <path d={seq(19, (i) => { const a = 540 + (i - 9.5) * 24, b = 540 + (i - 9.5) * 158; return `M${f1(a + 9)} 798 L${f1(a + 17)} 798 L${f1(b + 104)} ${G} L${f1(b + 60)} ${G} Z`; }).join(" ")} fill={hue(T, "leaf", 0.68)} />
      {[0, 1].map((g) => <g key={g} transform={`translate(0 ${G}) skewX(${f1(Math.sin(t * 1.4 + g * 2) * 1.6)}) translate(0 ${-G})`}><path d={seq(44, (i) => { const q = R(k, "q" + g + i), r = Math.floor(R(k, "c" + g + i) * 19), u = q * q, x = 540 + (r - 9.5) * (24 + 134 * u) + 11 + 54 * u, y = 800 + u * 262, h = 9 + u * 40; return `M${f1(x - h * 0.4)} ${f1(y - h * 0.7)} Q${f1(x - h * 0.1)} ${f1(y - h * 0.5)} ${f1(x)} ${f1(y)} Q${f1(x + h * 0.05)} ${f1(y - h * 0.6)} ${f1(x + h * 0.42)} ${f1(y - h)} M${f1(x)} ${f1(y)} L${f1(x)} ${f1(y - h * 1.1)}`; }).join(" ")} fill="none" stroke={L ? hue(T, g ? "leafL" : "gold", 0.75) : T.gold} strokeWidth="3.4" strokeLinecap="round" opacity={L ? 1 : 0.5} /></g>)}
      <Floor T={T} k={k} t={t} kind="grass" />
      <Things of={{ crate, sacks }} list={[{ what: "crate", x: 900 }, { what: "sacks", x: 130 }]} t={t} T={T} k={k + "th"} />
    </g>
  );
};

export default { C: Farm };
