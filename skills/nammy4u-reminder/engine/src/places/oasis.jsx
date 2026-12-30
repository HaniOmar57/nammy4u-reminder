// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «oasis» (واحة).
import React from "react";
import { blobs, f1, seq, W } from "../shapes.js";
import { hue, isLight, mix } from "../colours.js";
import { Hills, Palm } from "../nature-kit.jsx";
import { Floor, sky, Things } from "../place-kit.jsx";
import jars from "../props/jars.jsx";
import sack from "../props/sack.jsx";

const Oasis = ({ t, T, k }) => {
  const L = isLight(T);
  return (
    <g>
      {sky(T, k, t, { moon: { x: 540, y: 300, r: 50 } })}
      <Hills T={T} y={860} amp={56} d={0.18} k={k} c="sandD" /><Hills T={T} y={950} amp={40} d={0.45} k={k} seed={1.4} c="sand" />
      {[[680, 0.66, 0.5], [420, 0.58, 0.46], [560, 0.5, 0.42]].map(([x, s, d], i) => <Palm key={"b" + i} x={x} y={992} s={s} T={T} d={d} t={t} i={i + 6} />)}
      <rect x={-80} y={984} width={W + 160} height={100} fill={hue(T, "sand", 0.6)} />
      <path d={blobs([[540, 1012, 396, 48]])} fill={hue(T, "grassD", 0.62)} />
      <ellipse cx={540} cy={1012} rx={372} ry={40} fill={hue(T, "waterD", 0.66)} /><ellipse cx={540} cy={1016} rx={352} ry={34} fill={L ? hue(T, "water", 0.66) : mix(T.sky[2], T.glow, 0.3)} />
      <path d={`M420 1004 Q410 1030 424 1040 M560 1002 Q552 1024 562 1034 M680 1002 Q672 1026 684 1038`} fill="none" stroke={hue(T, "leafD", 0.6)} strokeWidth="9" strokeLinecap="round" opacity="0.35" />
      <path d={seq(9, (i) => { const x = 300 + i * 52 + Math.sin(t * 1.6 + i) * 10, y = 998 + (i % 4) * 11; return `M${f1(x)} ${y} q22 -5 44 0`; }).join(" ")} fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity={L ? 0.75 : 0.35} />
      <path d={seq(16, (i) => { const s = i < 8 ? -1 : 1, x = 540 + s * (330 + (i % 8) * 9), sw = Math.sin(t * 1.3 + i) * 4, h = 34 + ((i * 7) % 5) * 9; return `M${x} 1036 Q${f1(x + sw)} ${f1(1036 - h * 0.6)} ${f1(x + sw * 2 + s * 6)} ${f1(1036 - h)}`; }).join(" ")} fill="none" stroke={hue(T, "leafD", 0.75)} strokeWidth="4" strokeLinecap="round" />
      {[[110, 1.12, 0.8], [250, 0.84, 0.7], [830, 1.06, 0.8], [965, 0.8, 0.7]].map(([x, s, d], i) => <Palm key={i} x={x} y={1000 + (1.1 - s) * 40 + 30} s={s} T={T} d={d} t={t} i={i} />)}
      <Floor T={T} k={k} t={t} kind="sand" />
      <Things of={{ jars, sack }} list={[{ what: "jars", x: 170 }, { what: "sack", x: 900 }]} t={t} T={T} k={k + "th"} />
    </g>
  );
};

export default { C: Oasis };
