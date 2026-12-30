// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «sun» (شروق الشمس).
import React from "react";
import { ease, f1, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Glow, Hills, Puff, Tree } from "../nature-kit.jsx";
import { Gulls, Wash } from "../motif-kit.jsx";

const Sunrise = ({ t, T, k }) => {
  const L = isLight(T), p = ease(t / 2.4), y = 800 - 330 * p, c = L ? "#ffd98a" : T.gold;
  return (
    <g>
      {L && <Wash k={k} y0={120} y1={760} y2={1080} c="#fbdcae" o={0.75} />}
      <Glow id={k + "g"} color={L ? "#ffd07a" : T.gold} cx={540} cy={y} r={520} o={0.75} />
      <path d={seq(18, (i) => { const a = i * 20 + t * 3, long = i % 2 ? 330 : 420, P = (q, r) => `${f1(540 + Math.cos((q * Math.PI) / 180) * r)} ${f1(y + Math.sin((q * Math.PI) / 180) * r)}`; return `M${P(a - 2, 158)} L${P(a - 3.6, long)} L${P(a + 3.6, long)} L${P(a + 2, 158)} Z`; }).join(" ")} fill={c} opacity={(L ? 0.6 : 0.2) * p} />
      <defs><radialGradient id={k + "bl"} gradientUnits="userSpaceOnUse" cx="570" cy={y - 34} r="170"><stop offset="0" stopColor={L ? "#ffe08f" : mix(T.gold, "#fff6dc", 0.6)} /><stop offset="0.55" stopColor={L ? "#f7bf50" : mix(T.gold, "#fff6dc", 0.25)} /><stop offset="1" stopColor={L ? "#ec9f36" : T.gold} /></radialGradient></defs>
      <circle cx={540} cy={y} r={142} fill={c} opacity="0.45" /><circle cx={540} cy={y} r={116} fill={`url(#${k}bl)`} />
      <Gulls T={T} k={k} t={t} n={5} y={330} spread={190} s={1.3} />
      <Puff T={T} x={220 + t * 8} y={520} s={1.35} /><Puff T={T} x={880 - t * 6} y={440} s={1.15} />
      <Hills T={T} y={760} amp={44} d={0.14} k={k + "a"} seed={0.4} c="hillD" /><Hills T={T} y={830} amp={36} d={0.34} k={k + "b"} seed={2.2} c="hill" />
      {seq(7, (i) => <Tree key={i} x={60 + i * 165 + (i % 2) * 40} y={870 + (i % 3) * 12} s={0.3 + (i % 3) * 0.05} T={T} d={0.5} t={t} i={i} />)}
      <Hills T={T} y={900} amp={22} d={0.6} k={k + "c"} seed={4.1} c="grass" />
    </g>
  );
};

export default Sunrise;
