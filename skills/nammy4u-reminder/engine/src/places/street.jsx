// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «street» (شارع).
import React from "react";
import { blobs } from "../shapes.js";
import { hue, HUES, INK, isLight, mix, shadeC } from "../colours.js";
import { G, Glow, Palm } from "../nature-kit.jsx";
import { Floor, sky, Things, tone } from "../place-kit.jsx";
import { arabHouse, Lamp, Layer, Pole, row, tower } from "../town-kit.jsx";
import crate from "../props/crate.jsx";
import plant from "../props/plant.jsx";
import sacks from "../props/sacks.jsx";

const Wires = ({ x0, x1, y, sag = 40, T, n = 3 }) => <path d={Array.from({ length: n }, (_, j) => `M${x0} ${y + j * 10} Q${(x0 + x1) / 2} ${y + sag + j * 14} ${x1} ${y + j * 10}`).join(" ")} fill="none" stroke={isLight(T) ? HUES.iron : T.deep} strokeWidth="2" opacity={isLight(T) ? 0.45 : 0.8} />;
const Car = ({ x, y = G, s = 1, c = "teal", T, d = 0.9, dir = 1, lights = true }) => {
  const L = isLight(T), b = L ? hue(T, c, 0.75) : mix(tone(T, d), HUES[c] || c, 0.12), dk = shadeC(T, b, 0.35);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
      {lights && !L && <Glow id={"cl" + x} color={T.gold} cx={150} cy={-40} r={90} o={0.5} />}
      <ellipse cx={0} cy={2} rx={166} ry={9} fill={L ? INK : "#000000"} opacity="0.25" />
      <path d="M-150 -18 L-152 -50 Q-150 -66 -122 -70 L-84 -73 L-46 -112 Q-40 -118 -30 -118 L48 -118 Q58 -118 66 -110 L102 -75 L140 -68 Q158 -64 158 -46 L156 -18 Z" fill={b} />
      <path d="M-152 -44 L158 -44 L156 -18 L-150 -18 Z" fill={dk} opacity="0.5" />
      <path d="M-34 -106 L0 -106 L0 -76 L-66 -76 Z M9 -106 L48 -106 L82 -76 L9 -76 Z" fill={L ? hue(T, "glass", 0.7) : mix(b, T.sky[2], 0.55)} /><path d="M20 -106 L34 -106 L20 -76 L9 -76 L9 -84 Z M-46 -94 L-34 -106 L-24 -106 L-54 -76 L-66 -76 Z" fill="#ffffff" opacity={L ? 0.4 : 0.06} />
      <path d="M4 -74 L4 -22 M18 -60 L34 -60" stroke={dk} strokeWidth="3" strokeLinecap="round" />
      <path d={blobs([[-90, -20, 28], [96, -20, 28]])} fill={L ? "#3b3532" : mix(tone(T, 1), "#000000", 0.3)} /><path d={blobs([[-90, -20, 14], [96, -20, 14]])} fill={L ? "#d8d0c2" : mix(b, T.text, 0.25)} />
      <rect x={146} y={-60} width={12} height={14} rx={3} fill={L ? "#fff3cc" : T.gold} /><rect x={-154} y={-58} width={9} height={14} rx={3} fill="#c8452f" opacity={L ? 1 : 0.8} />
    </g>
  );
};
const Street = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { stars: 30 })}
    <Layer T={T} items={row(tower, { d: 0.14, T, k: k + "a", t, minW: 110, maxW: 160, minH: 300, maxH: 520, lit: 0.18, gap: 30 })} />
    <Palm x={330} y={G - 40} s={1.5} T={T} d={0.42} t={t} /><Palm x={760} y={G - 40} s={1.32} T={T} d={0.38} t={t} i={2} />
    <Layer T={T} items={row(arabHouse, { d: 0.74, T, k: k + "b", t, minW: 200, maxW: 280, minH: 300, maxH: 440, lit: 0.5, gap: 0, y: G - 4, door: true })} />
    <Wires x0={-60} x1={549} y={476} T={T} n={2} /><Wires x0={571} x1={1160} y={476} T={T} n={2} />
    <Pole x={560} h={G - 476} s={0.92} T={T} />
    <Lamp x={140} h={330} T={T} k={k + "l"} t={t} />
    <Floor T={T} k={k} t={t} kind="street" />
    <Car x={860} s={0.9} c="teal" T={T} dir={-1} lights={false} />
    <Things of={{ crate, plant, sacks }} list={[{ what: "crate", x: 330 }, { what: "plant", x: 1000 }, { what: "sacks", x: 60 }]} t={t} T={T} k={k + "th"} />
  </g>
);

export default { C: Street };
