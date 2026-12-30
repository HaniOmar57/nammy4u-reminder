// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «library» (مكتبة).
import React from "react";
import { box, seq } from "../shapes.js";
import { INK, inn, isLight, lightC, mix, pick, shadeC } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Things } from "../place-kit.jsx";
import { Books, Desk, Room, Rug } from "../room-kit.jsx";
import plant from "../props/plant.jsx";

const Library = ({ t, T, k }) => {
  const L = isLight(T), wd = inn(T, "woodD", 0.35);
  return (
    <g>
      <Room T={T} k={k} floor="wood" f="#a06f43" c="#c79b6b" trim="woodD" frieze={false} />
      <rect x={160} y={52} width={760} height={836} fill={shadeC(T, wd, L ? 0.35 : 0.4)} />
      {seq(6, (r) => <Books key={r} x={186} y={180 + r * 140 - (r === 5 ? 0 : 0)} w={708} T={T} k={k + "b" + r} h={r === 5 ? 118 : 104} />)}
      <path d={seq(6, (r) => box(160, 180 + r * 140, 760, 16)).join(" ") + box(160, 44, 20, 844) + box(900, 44, 20, 844) + box(530, 44, 16, 844) + box(146, 34, 788, 22)} fill={wd} /><path d={seq(6, (r) => box(180, 180 + r * 140, 720, 4)).join(" ") + box(146, 34, 788, 5)} fill={lightC(T, wd, 0.35)} />
      <Glow id={k + "g"} color={L ? "#ffdc8f" : T.gold} cx={600} cy={850} r={330} o={(L ? 0.55 : 0.45) + 0.05 * Math.sin(t * 2)} />
      <Rug cx={540} cy={1036} rx={350} ry={40} T={T} />
      <Desk x={360} y={918} w={360} h={146} T={T} c="wood" th={18} />
      <path d="M596 918 Q596 908 612 908 Q628 908 628 918 Z M608 910 L610 834 L614 834 L616 910 Z" fill={pick(T, "#c9963f", mix(T.gold, T.deep, 0.35))} /><path d="M578 836 Q582 800 612 798 Q642 800 646 836 Z" fill={L ? "#3f8a5e" : T.gold} /><ellipse cx={612} cy={836} rx={34} ry={6} fill={L ? "#fff0c0" : mix(T.gold, T.text, 0.5)} />
      <g transform="translate(-64 0)"><path d="M430 916 Q462 898 490 912 Q518 898 550 916 L550 922 Q518 906 490 920 Q462 906 430 922 Z" fill={pick(T, "#fffaf0", T.text)} /><path d="M490 912 L490 920" stroke={INK} strokeWidth="2" opacity="0.4" /></g>
      <Things of={{ plant }} list={[{ what: "plant", x: 90 }, { what: "plant", x: 990 }]} t={t} T={T} k={k + "th"} s={0.95} />
    </g>
  );
};

export default { C: Library, inside: true };
