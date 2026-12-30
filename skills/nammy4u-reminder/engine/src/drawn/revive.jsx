// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «revive» (أرض تحيا).
import React from "react";
import { R } from "../random.js";
import { ease, f1, seq } from "../shapes.js";
import { hue, isLight, mix, shadeC } from "../colours.js";
import { Puff } from "../nature-kit.jsx";
import { at, blade, hero, Line, ob, petal, pop, Wash, wave } from "../motif-kit.jsx";

const Revive = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), y = 700, p = ease((t - 0.7) / 2.8), dry = hue(H, "#c79a68", 0.55), crack = shadeC(H, dry, 0.42), seam = seq(9, (i) => { const x = 40 + i * 128; return `M${x} ${y + 6} L${x + 24} ${y + 60} L${x - 10} ${y + 124} L${x + 30} ${y + 210} L${x + 6} ${y + 330} M${x + 24} ${y + 60} L${x + 92} ${y + 86} L${x + 128} ${y + 66} M${x - 10} ${y + 124} L${x - 64} ${y + 160} M${x + 30} ${y + 210} L${x + 100} ${y + 236}`; }).join(" ");
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={520} y2={900} c="#d3e4e6" o={0.8} />}
      <path d={seq(44, (i) => { const x = R(k, "x" + i) * 1080, Y = 260 + ((R(k, "y" + i) * 460 + t * (420 + R(k, "s" + i) * 160)) % (y - 250)); return `M${f1(x)} ${f1(Y)} l-7 34`; }).join(" ")} fill="none" stroke={L ? "#7fb2c2" : mix(T.text, "#8fc7da", 0.4)} strokeWidth="4" strokeLinecap="round" opacity={f1(Math.min(1, t * 2) * 7) / 10} />
      <Puff T={T} x={230 + Math.sin(t * 0.3) * 14} y={250} s={1.95} o={0.98} c="#e6ecec" c2="#b9c8cc" /><Puff T={T} x={840 - Math.sin(t * 0.3) * 14} y={236} s={2.1} o={0.98} c="#dfe7e8" c2="#b0c0c5" /><Puff T={T} x={540} y={206} s={2.1} o={0.98} c="#eef2f1" c2="#c0cdd0" />
      <defs><clipPath id={k + "c"}><ellipse cx={540} cy={y + 60} rx={Math.max(0.1, 700 * p)} ry={Math.max(0.1, 620 * p)} /></clipPath></defs>
      <path d={wave(y, 12, 190, 0.4)} fill={dry} /><Line d={seam} c={crack} w={5} o={0.75} />
      <g clipPath={`url(#${k}c)`}><path d={wave(y - 2, 12, 190, 0.4)} fill={hue(H, "grass", 0.55)} /><path d={wave(y + 120, 16, 230, 1.6)} fill={hue(H, "grassD", 0.6)} /><path d={wave(y + 250, 16, 210, 3)} fill={hue(H, "leaf", 0.66)} /></g>
      {seq(26, (i) => { const row = i % 3, x = 30 + ((i + R(k, "px" + i) * 0.7) / 26) * 1020, Y = y + 20 + row * 118 + R(k, "py" + i) * 40, far = Math.abs(x - 540) / 540, o = pop(t, 1.1 + far * 2 + row * 0.1, 0.7), s = 0.62 + row * 0.26, sw = Math.sin(t * 1.4 + i) * 5, c = hue(H, i % 2 ? "leafD" : "leaf", 0.62), fl = i % 4 === 0; return o > 0 && <g key={i} transform={at(x, Y, o * s, sw)}><path d={blade(0, 0, 0, 66, 6) + " " + blade(0, -6, -46, 50, 11) + " " + blade(0, -14, 44, 48, 11)} fill={c} />{fl && <g transform="translate(0 -70)"><path d={seq(5, (j) => petal(0, 0, j * 72, 20, 8)).join(" ")} fill={L ? ["#e2857a", "#efc14e", "#fbf3e2"][i % 3] : ob(T, ["#e2857a", "#efc14e", "#fbf3e2"][i % 3])} /><circle r={5} fill={L ? "#d39a2e" : T.gold} /></g>}</g>; })}
    </g>
  );
};

export default Revive;
