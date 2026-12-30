// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «alley» (زقاق).
import React from "react";
import { archPath, f1, octa, seq, W } from "../shapes.js";
import { hue, INK, isLight, mix, pick, shadeC } from "../colours.js";
import { BOT, G, Glow, TOP } from "../nature-kit.jsx";
import { litO, Shade, sky, Things } from "../place-kit.jsx";
import { Bunting, Layer, mudHouse } from "../town-kit.jsx";
import plant from "../props/plant.jsx";

const Alley = ({ t, T, k }) => {
  const L = isLight(T), vx = 540, a = hue(T, "mud", L ? 0.72 : 0.6), b = hue(T, "plaster", L ? 0.72 : 0.8), path = hue(T, "stone", 0.7);
  // the floor line of a wall at a distance f (1 = near)
  const wallX = (s, f) => vx + s * (56 + 564 * f), wallY = (f) => 780 + 510 * f;
  return (
    <g>
      {sky(T, k, t, { moon: { x: 560, y: 140, r: 30, crescent: true }, stars: 26, sun: { x: 560, y: 180, r: 50 } })}
      <Layer T={T} items={[mudHouse({ x: 470, w: 150, h: 260, y: 790, d: 0.4, T, k: k + "f", t, lit: 0.6 })]} />
      <path d={archPath(492, 588, 790, 700, 660) + " Z"} fill={L ? "#fff0c2" : T.gold} opacity="0.9" />
      <Glow id={k + "g"} color={L ? "#ffe3a0" : T.gold} cx={540} cy={720} r={300} o={0.6} />
      <path d={`M-80 ${TOP} L484 560 L484 780 L-80 ${BOT} Z`} fill={a} /><path d={`M${W + 80} ${TOP} L596 560 L596 780 L${W + 80} ${BOT} Z`} fill={b} />
      <path d={`M-80 ${TOP} L484 560 L484 780 L-80 ${BOT} Z`} fill={L ? INK : "#000000"} opacity={L ? 0.13 : 0.18} />
      <path d={`M-80 ${TOP + 26} L484 566 M-80 ${TOP + 330} L484 628 M${W + 80} ${TOP + 26} L596 566 M${W + 80} ${TOP + 330} L596 628`} stroke={L ? hue(T, "woodD", 0.7) : T.line} strokeWidth="5" opacity={L ? 0.5 : 0.16} />
      {[0, 1, 2].map((i) => {
        const f = [0.78, 0.44, 0.2][i], e = f - [0.16, 0.12, 0.08][i], h0 = 330 * f + 40, dc = ["teal", "woodD", "green"][i], rc = ["woodD", "red", "wood"][i];
        const door = (s) => { const x1 = wallX(s, f), x2 = wallX(s, e), y1 = wallY(f), y2 = wallY(e), h1 = h0, h2 = h0 * ((e * 330 + 40) / h0); return `M${f1(x1)} ${f1(y1)} L${f1(x1)} ${f1(y1 - h1 * 0.72)} Q${f1((x1 + x2) / 2 + s * (x2 - x1) * -0.02)} ${f1((y1 + y2) / 2 - (h1 + h2) * 0.56)} ${f1(x2)} ${f1(y2 - h2 * 0.72)} L${f1(x2)} ${f1(y2)} Z`; };
        const win = (s) => { const q1 = f + 0.02, q2 = e + 0.02, x1 = wallX(s, q1), x2 = wallX(s, q2), u1 = wallY(q1) - 640 * q1 - 120, u2 = wallY(q2) - 640 * q2 - 120, w1 = 180 * q1 + 20, w2 = 180 * q2 + 20; return `M${f1(x1)} ${f1(u1)} L${f1(x2)} ${f1(u2)} L${f1(x2)} ${f1(u2 + w2)} L${f1(x1)} ${f1(u1 + w1)} Z`; };
        const lx = wallX(1, f - 0.24 * f), ly = wallY(f) - 560 * f - 60;
        return (
          <g key={i}>
            <path d={door(-1)} fill={L ? hue(T, dc, 0.82) : mix(a, "#000000", 0.45)} stroke={L ? hue(T, "cream", 0.7) : mix(a, T.gold, 0.15)} strokeWidth={8 * f + 2} />
            <path d={door(1)} fill={L ? hue(T, rc, 0.82) : mix(b, "#000000", 0.45)} stroke={L ? "#fffaf0" : mix(b, T.gold, 0.15)} strokeWidth={8 * f + 2} />
            <path d={win(-1)} fill={L ? hue(T, "woodD", 0.8) : T.gold} opacity={L ? 1 : 0.7 * litO(k, i, t)} stroke={hue(T, "wood", 0.8)} strokeWidth={6 * f + 2} />
            <path d={win(1)} fill={L ? hue(T, "teal", 0.8) : T.gold} opacity={L ? 1 : 0.55 * litO(k, i + 4, t)} stroke={hue(T, "wood", 0.8)} strokeWidth={6 * f + 2} />
            <Glow id={k + "l" + i} color={L ? "#ffdf94" : T.gold} cx={lx} cy={ly} r={110 * f + 20} o={0.55} /><path d={octa(lx, ly, 20 * f + 4)} fill={L ? "#ffe3a1" : T.gold} stroke={L ? "#b8853a" : T.line} strokeWidth="2" />
          </g>);
      })}
      <path d={`M484 780 L596 780 L${W + 200} ${BOT} L-200 ${BOT} Z`} fill={path} />
      <path d={seq(8, (j) => { const y = 780 + j * j * 14 + j * 10, q = (y - 720) * 0.93; return `M${f1(540 - q)} ${y} L${f1(540 + q)} ${y} ` + seq(6, (i) => { const u = -q + ((i + (j % 2) * 0.5 + 0.5) / 6) * 2 * q, y2 = 780 + (j + 1) * (j + 1) * 14 + (j + 1) * 10; return `M${f1(540 + u)} ${y} L${f1(540 + u * ((y2 - 720) / (y - 720)))} ${y2}`; }).join(" "); }).join(" ")} fill="none" stroke={L ? shadeC(T, path, 0.35) : T.line} strokeWidth="2.4" opacity={L ? 0.5 : 0.18} />
      <Shade T={T} k={k} from={G + pick(T, 60, 20)} />
      <Bunting x0={110} x1={970} y={430} sag={70} n={9} t={t} T={T} w={54} h={70} />
      <Things of={{ plant }} list={[{ what: "plant", x: 150 }, { what: "plant", x: 930, s: 0.8 }]} t={t} T={T} k={k + "th"} s={0.9} />
    </g>
  );
};

export default { C: Alley };
