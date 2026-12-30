// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «tree» (شجرة تكبر).
import React from "react";
import { R } from "../random.js";
import { f1, seq } from "../shapes.js";
import { hue, isLight, pick } from "../colours.js";
import { Glow, Hills } from "../nature-kit.jsx";
import { at, blade, grow, Mound, Wash } from "../motif-kit.jsx";
import { Great } from "../tree-kit.jsx";

const falling = (k, t, i, x0, w, y0, y1, every) => { const u = (t / every + R(k, "fo" + i)) % 1, x = x0 + R(k, "fx" + i) * w + Math.sin(u * 9 + i) * 46, y = y0 + u * (y1 - y0); return [x, y, Math.sin(u * 9 + i + 1) * 70 + i * 40, Math.min(1, u * 8, (1 - u) * 8)]; };
const Tree = ({ t, T, k }) => (
  <g>
    {isLight(T) && <Wash k={k} y0={60} y1={620} y2={1080} c="#dbe8dc" o={0.75} />}
    <Glow id={k + "g"} color={pick(T, "#ffe6a6", T.gold)} cx={600} cy={430} r={520} o={pick(T, 0.85, 0.3)} />
    <Hills T={T} y={900} amp={26} d={0.16} k={k + "h"} seed={2.2} c="hillD" />
    <ellipse cx={552} cy={948} rx={230 * grow(t, 0.4, 1)} ry={22} fill="#000000" opacity="0.14" />
    <Mound T={T} k={k} t={t} y={934} />
    <Great t={t} T={T} k={k} />
    {t > 1.8 && seq(3, (i) => { const [x, y, r, o] = falling(k, t, i, 330, 420, 560, 930, 5); return <path key={i} d={blade(0, 13, 0, 26, 8)} transform={at(x, y, 1, r)} fill={hue(T, "leafL", 0.55)} opacity={f1(o * 10) / 10} />; })}
  </g>
);

export default Tree;
