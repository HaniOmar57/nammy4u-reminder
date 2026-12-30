// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «camp» (خيمة ونار).
import React from "react";
import { blobs, box, f1, seq } from "../shapes.js";
import { hue, isLight, mix, pick } from "../colours.js";
import { G, Glow, Hills, TOP } from "../nature-kit.jsx";
import { Floor, sky, Things } from "../place-kit.jsx";
import rug from "../props/rug.jsx";
import water from "../props/water.jsx";

const Camp = ({ t, T, k }) => {
  const L = isLight(T), fl = 1 + 0.1 * Math.sin(t * 11) + 0.07 * Math.sin(t * 23), lean = Math.sin(t * 7) * 5;
  return (
    <g>
      {sky(T, k, t, { stars: 140, moon: false, glow: 0.35, sun: { x: 800, y: 560, r: 70 } })}
      {!L && <g><defs><linearGradient id={k + "mw"} gradientUnits="userSpaceOnUse" x1="500" y1="40" x2="580" y2="300"><stop offset="0" stopColor={T.soft} stopOpacity="0" /><stop offset="0.5" stopColor={T.soft} stopOpacity="0.16" /><stop offset="1" stopColor={T.soft} stopOpacity="0" /></linearGradient></defs><path d={`M-80 ${TOP} L1160 ${TOP} L1160 560 L-80 560 Z`} fill={`url(#${k}mw)`} /></g>}
      <Hills T={T} y={880} amp={44} d={0.2} k={k} c="sandD" /><Hills T={T} y={980} amp={32} d={0.48} k={k} seed={3} c="sand" />
      <path d={`M240 760 L20 ${G} M240 760 L470 ${G}`} stroke={hue(T, "woodD", 0.8)} strokeWidth="3" />
      <path d={`M60 ${G} L80 822 Q150 800 240 760 Q330 800 400 822 L420 ${G} Z`} fill={hue(T, "#5b4335", 0.8)} />
      <path d={`M70 940 L74 896 Q240 876 406 896 L410 940 Q240 920 70 940 Z M78 846 L80 824 Q150 802 240 762 L240 784 Q160 824 78 846 Z M402 846 L400 824 Q330 802 240 762 L240 784 Q320 824 402 846 Z`} fill={hue(T, "cream", 0.8)} opacity={pick(T, 0.85, 0.3)} />
      <path d={`M176 ${G} Q196 940 240 868 Q284 940 304 ${G} Z`} fill={L ? "#f0b765" : T.gold} opacity={L ? 1 : 0.5} /><path d={`M176 ${G} Q196 940 240 868 Q204 960 214 ${G} Z M304 ${G} Q284 940 240 868 Q276 960 266 ${G} Z`} fill={hue(T, "wine", 0.8)} />
      <path d={[80, 240, 400].map((x) => box(x - 4, x === 240 ? 744 : 812, 8, 24)).join(" ")} fill={hue(T, "woodD", 0.85)} />
      <Glow id={k + "f"} color={L ? "#ffc469" : T.gold} cx={760} cy={G - 40} r={300 * fl} o={0.55} />
      <g transform={`translate(760 ${G - 12})`}>
        <path d={blobs([[-58, 6, 13, 9], [-34, 12, 13, 9], [-6, 14, 13, 9], [24, 13, 13, 9], [52, 7, 13, 9]])} fill={hue(T, "stoneD", 0.85)} />
        <g transform={`scale(${f1(fl * 10) / 10} ${fl.toFixed(3)})`}><path d={`M0 0 C-48 -10 -52 -58 -22 -86 Q-20 -66 -8 -62 C-14 -96 ${f1(lean)} -118 ${f1(6 + lean)} -146 C${f1(18 + lean)} -112 48 -92 44 -46 C42 -18 24 0 0 0 Z`} fill={L ? "#ef8f3a" : mix(T.gold, "#e06a2a", 0.4)} /><path d={`M0 0 C-28 -8 -32 -40 -14 -58 Q-10 -44 -2 -42 C-4 -66 ${f1(4 + lean * 0.6)} -76 ${f1(8 + lean * 0.6)} -96 C16 -72 30 -58 26 -28 C24 -10 14 0 0 0 Z`} fill={L ? "#fbc85a" : T.gold} /><path d="M2 0 C-12 -6 -12 -24 0 -40 C10 -26 16 -8 2 0 Z" fill="#fff6d8" /></g>
      </g>
      <path d={`M690 ${G - 2} L826 ${G - 22} M694 ${G - 22} L830 ${G - 2}`} stroke={hue(T, "woodD", 0.9)} strokeWidth="13" strokeLinecap="round" />
      {seq(8, (i) => { const ph = (t * 0.7 + i / 8) % 1; return <circle key={i} cx={760 + Math.sin(i * 3 + t * 2) * 30 * ph} cy={G - 120 - ph * 260} r={3} fill={L ? "#f0a040" : T.gold} opacity={1 - ph} />; })}
      <Floor T={T} k={k} t={t} kind="sand" />
      <Things of={{ rug, water }} list={[{ what: "rug", x: 240 }, { what: "water", x: 650 }]} t={t} T={T} k={k + "th"} />
    </g>
  );
};

export default { C: Camp };
