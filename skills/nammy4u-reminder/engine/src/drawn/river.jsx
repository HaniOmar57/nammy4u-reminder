// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «river» (نهر).
import React from "react";
import { R } from "../random.js";
import { blobs, f1, seq } from "../shapes.js";
import { hue, isLight, mix } from "../colours.js";
import { Bush, Glow, Hills, Palm, Puff, Tree } from "../nature-kit.jsx";
import { grow, Gulls, Line, Tufts, Wash, water } from "../motif-kit.jsx";

const RIVER = "M556 560 C470 590 640 622 574 662 C486 712 300 734 352 820 C400 900 250 960 150 1300 L930 1300 C930 1040 860 930 700 872 C556 820 760 726 712 658 C680 612 604 596 584 560 Z";
const River = ({ t, T, k }) => {
  const L = isLight(T), y = 480 - 50 * grow(t, 0, 2);
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={540} c="#fbe3bd" o={0.8} />}
      <Glow id={k + "g"} color={L ? "#ffd07a" : T.gold} cx={572} cy={y} r={420} o={0.7} /><circle cx={572} cy={y} r={82} fill={L ? "#f4b745" : mix(T.gold, T.text, 0.3)} /><circle cx={572} cy={y} r={108} fill={L ? "#ffd98a" : T.gold} opacity="0.3" />
      <Puff T={T} x={250 + t * 8} y={320} s={1.2} /><Puff T={T} x={880 - t * 6} y={270} s={1} /><Gulls T={T} k={k} t={t} n={4} y={310} spread={120} s={1.25} />
      <Hills T={T} y={540} amp={40} d={0.16} k={k + "a"} seed={0.9} c="hillD" /><Hills T={T} y={574} amp={16} d={0.36} k={k + "b"} seed={2.6} c="grass" />
      {seq(9, (i) => <Tree key={i} x={30 + i * 128 + (i > 3 ? 40 : 0)} y={586 + (i % 3) * 8} s={0.24 + (i % 3) * 0.04} T={T} d={0.42} t={t} i={i} />)}
      <defs>
        <linearGradient id={k + "l"} gradientUnits="userSpaceOnUse" x1="0" y1="570" x2="0" y2="1080"><stop offset="0" stopColor={hue(T, "grass", 0.4)} /><stop offset="1" stopColor={hue(T, "grassD", 0.75)} /></linearGradient>
        <linearGradient id={k + "r"} gradientUnits="userSpaceOnUse" x1="0" y1="560" x2="0" y2="1080"><stop offset="0" stopColor={mix(water(T, 0), L ? "#fff3d6" : T.gold, L ? 0.4 : 0.12)} /><stop offset="0.35" stopColor={water(T, 0.1)} /><stop offset="1" stopColor={water(T, 0.8)} /></linearGradient>
        <clipPath id={k + "c"}><path d={RIVER} /></clipPath>
      </defs>
      <path d="M-90 600 Q300 560 600 562 Q900 566 1170 596 L1170 1300 L-90 1300 Z" fill={`url(#${k}l)`} />
      <path d={RIVER} fill={`url(#${k}r)`} stroke={hue(T, "sandD", 0.62)} strokeWidth="12" strokeLinejoin="round" />
      <g clipPath={`url(#${k}c)`}><Line d={seq(34, (i) => { const u = (R(k, "ry" + i) + t * 0.05) % 1, Y = 580 + u * u * 520, x = 120 + R(k, "rx" + i) * 760, w = 10 + u * 46; return `M${f1(x)} ${f1(Y)} q${f1(w / 2)} ${f1(-2 - u * 7)} ${f1(w)} 0`; }).join(" ")} c="#ffffff" w={3.4} o={L ? 0.75 : 0.35} /></g>
      <Tree x={150} y={800} s={0.92} T={T} d={0.64} t={t} /><Palm x={930} y={790} s={0.95} T={T} d={0.66} t={t} /><Palm x={1010} y={830} s={0.72} T={T} d={0.7} t={t} i={3} /><Bush x={250} y={812} s={0.9} T={T} d={0.66} /><Bush x={842} y={800} s={0.8} T={T} d={0.62} />
      <Tufts T={T} k={k + "t1"} t={t} y={850} n={9} x0={10} x1={330} d={0.7} h={40} /><Tufts T={T} k={k + "t2"} t={t} y={930} n={8} x0={840} x1={1080} d={0.75} h={46} />
      <path d={blobs(seq(12, (i) => [i < 7 ? 30 + R(k, "fx" + i) * 270 : 890 + R(k, "fx" + i) * 180, 840 + R(k, "fy" + i) * 90, 5 + R(k, "fr" + i) * 3]))} fill={hue(T, "#f3d27a", 0.66)} />
    </g>
  );
};

export default River;
