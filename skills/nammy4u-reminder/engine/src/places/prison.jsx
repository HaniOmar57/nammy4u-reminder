// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «prison» (زنزانة).
import React from "react";
import { R } from "../random.js";
import { box, seq } from "../shapes.js";
import { inn, isLight, lightC, shadeC } from "../colours.js";
import { Things } from "../place-kit.jsx";
import { Room, Shaft, Window } from "../room-kit.jsx";
import rug from "../props/rug.jsx";
import water from "../props/water.jsx";

const Prison = ({ t, T, k }) => {
  const L = isLight(T), st = inn(T, "#a9a08f", 0.3), wd = inn(T, "woodD", 0.35);
  return (
    <g>
      <Room T={T} k={k} floor="plain" f="#9a907f" c="#b4ab9a" dado="#a79d8b" x0={240} x1={840} trim="#8a8070" frieze={false} sun={0.5} />
      <path d={seq(6, (r) => seq(7, (i) => { const y = 52 + r * 136, x = 240 + i * 100 - (r % 2) * 50; return x > 236 && x < 836 ? `M${x} ${y} l0 136` : ""; }).join(" ") + ` M240 ${52 + r * 136} l600 0`).join(" ")} fill="none" stroke={L ? shadeC(T, st, 0.25) : T.line} strokeWidth="3" opacity={L ? 0.5 : 0.14} /><path d={[[262, 210, 60], [700, 90, 70], [660, 480, 56], [310, 620, 64], [420, 400, 40]].map(([x, y, w]) => box(x, y, w, 9) + box(x + 10, y + 16, w * 0.6, 6)).join(" ")} fill={L ? lightC(T, st, 0.5) : T.text} opacity={L ? 0.45 : 0.05} />
      <path d={box(442, 182, 196, 156)} fill={shadeC(T, st, 0.3)} />
      <Window x={460} y={200} w={160} h={120} T={T} k={k + "w"} t={t} frame="#6f675a" cols={1} rows={1} orb={[0.74, 0.34]} sill={false} />
      <path d={[0, 1, 2, 3].map((i) => box(477 + i * 40, 200, 10, 120)).join(" ")} fill={inn(T, "iron", 0.5)} /><path d={[0, 1, 2, 3].map((i) => box(477 + i * 40, 200, 3, 120)).join(" ")} fill="#ffffff" opacity="0.2" />
      <Shaft T={T} k={k} pts={[[460, 324], [620, 324], [760, 1050], [380, 1050]]} o={0.2} />
      {seq(10, (i) => { const ph = (t * 0.05 + i / 10) % 1; return <circle key={i} cx={470 + R(k, "dx" + i) * 200 + Math.sin(t * 0.6 + i) * 12} cy={380 + ph * 560} r={2.4} fill={L ? "#fff6dc" : T.gold} opacity={Math.sin(ph * Math.PI) * 0.7} />; })}
      <ellipse cx={750} cy={948} rx={140} ry={10} fill="#000000" opacity="0.16" /><path d={box(640, 844, 15, 102) + box(848, 844, 15, 102)} fill={shadeC(T, wd, 0.25)} /><rect x={620} y={820} width={262} height={26} rx={4} fill={wd} /><rect x={620} y={820} width={262} height={6} rx={3} fill={lightC(T, wd, 0.4)} />
      <Things of={{ rug, water }} list={[{ what: "rug", x: 466 }, { what: "water", x: 282 }]} t={t} T={T} k={k + "th"} s={0.95} />
    </g>
  );
};

export default { C: Prison, inside: true };
