// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «crossroads» (مفترق طريق).
import React from "react";
import { R } from "../random.js";
import { blobs, box, ease, f1, seq } from "../shapes.js";
import { hue, isLight, mix, pick } from "../colours.js";
import { Bush, Glow, Hills, Moon, Puff, Sun, Tree } from "../nature-kit.jsx";
import { dim, Foot, Gulls, hero, Line, lit, metal, own, pop, Tufts, Wash } from "../motif-kit.jsx";

const Crossroads = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), p = pop(t, 0.2, 0.8), glow = ease((t - 1.3) / 1.4), g1 = hue(H, "grass", 0.6), g2 = hue(H, "stoneD", 0.6), road = hue(H, "#e6d3a6", 0.42), roadD = hue(H, "#b9a57c", 0.5), post = own(T, "wood", 0.25), postD = own(T, "woodD", 0.2), sw = Math.sin(t * 1.3) * 0.8, bare = hue(H, "#6d5a4a", 0.6);
  const way = "M372 1130 C424 1010 424 930 384 866 C332 792 214 742 146 656 L176 656 C262 730 424 768 540 852 C656 768 818 730 904 656 L934 656 C866 742 748 792 696 866 C656 930 656 1010 708 1130 Z";
  const twig = (x, y, s) => `M${x} ${y} L${x} ${f1(y - 120 * s)} M${x} ${f1(y - 58 * s)} L${f1(x - 40 * s)} ${f1(y - 108 * s)} L${f1(x - 44 * s)} ${f1(y - 142 * s)} M${x} ${f1(y - 78 * s)} L${f1(x + 34 * s)} ${f1(y - 126 * s)} M${x} ${f1(y - 118 * s)} L${f1(x - 16 * s)} ${f1(y - 160 * s)} M${x} ${f1(y - 118 * s)} L${f1(x + 14 * s)} ${f1(y - 166 * s)}`;
  return (
    <g>
      <defs>
        <linearGradient id={k + "ld"} gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="640" y2="0"><stop offset="0" stopColor={g2} /><stop offset="1" stopColor={g2} stopOpacity="0" /></linearGradient>
        <linearGradient id={k + "wg"} gradientUnits="userSpaceOnUse" x1="470" y1="0" x2="620" y2="0"><stop offset="0" stopColor={pick(T, "#ffe9ad", T.gold)} stopOpacity="0" /><stop offset="1" stopColor={pick(T, "#ffe9ad", T.gold)} /></linearGradient>
        <linearGradient id={k + "wd"} gradientUnits="userSpaceOnUse" x1="460" y1="0" x2="610" y2="0"><stop offset="0" stopColor={roadD} /><stop offset="1" stopColor={roadD} stopOpacity="0" /></linearGradient>
        <clipPath id={k + "wy"}><path d={way} /></clipPath>
      </defs>
      {L && <Wash k={k} y0={60} y1={520} y2={1080} c="#d3e4e6" o={0.8} />}
      <Glow id={k + "g"} color={pick(T, "#ffd98a", T.gold)} cx={880} cy={380} r={480} o={pick(T, 0.95, 0.4) * (0.55 + 0.45 * glow)} />{L ? <Sun x={856} y={330} r={66} T={T} k={k} /> : <Moon x={856} y={330} r={54} T={T} k={k} />}
      <Glow id={k + "sk"} color={L ? "#a9a8a2" : T.deep} cx={150} cy={400} r={430} o={L ? 0.62 : 0.8} /><Puff T={T} x={150 + t * 4} y={330} s={1.5} c={L ? "#a9a8a2" : mix(T.sky[1], T.deep, 0.5)} c2={L ? "#8d8c88" : T.deep} /><Puff T={T} x={318 + t * 5} y={420} s={0.95} c={L ? "#bab8b0" : mix(T.sky[1], T.deep, 0.35)} c2={L ? "#9d9b95" : T.deep} /><Puff T={T} x={640 + t * 5} y={250} s={0.9} />
      <Hills T={T} y={640} amp={30} d={0.2} k={k + "a"} seed={0.9} c="hill" /><path d="M-90 664 Q200 640 540 656 T1170 650 L1170 1300 L-90 1300 Z" fill={g1} /><path d="M-90 664 Q200 640 540 656 L700 657 L700 1300 L-90 1300 Z" fill={`url(#${k}ld)`} />
      <Line d={twig(90, 700, 1) + " " + twig(236, 676, 0.62)} c={bare} w={8} /><path d={blobs([[60, 800, 34, 15], [118, 812, 22, 11], [250, 900, 30, 14], [40, 960, 40, 18]])} fill={hue(H, "stoneD", 0.75)} /><Line d="M120 870 l34 10 l18 -8 l30 14 M60 900 l24 14 l28 -4 M200 960 l30 8 l26 -12 M30 1020 l40 10 l20 -8" c={hue(H, "stoneD", 0.95)} w={3.5} o={0.7} />
      <Tree x={978} y={712} s={0.74} T={H} d={0.6} t={t} /><Tree x={846} y={676} s={0.42} T={H} d={0.5} t={t} i={2} /><Bush x={900} y={852} s={1} T={H} d={0.62} /><Tufts T={H} k={k + "t"} t={t} y={820} x0={760} x1={1080} n={13} d={0.66} h={36} /><path d={blobs(seq(18, (i) => [760 + R(k, "f" + i) * 320, 790 + R(k, "g" + i) * 200, 5 + R(k, "h" + i) * 4]))} fill={own(T, "#f09c88", 0.4)} /><path d={blobs(seq(12, (i) => [780 + R(k, "e" + i) * 290, 800 + R(k, "d" + i) * 190, 5]))} fill={own(T, "#fff6dc", 0.4)} />
      <path d={way} fill={road} /><g clipPath={`url(#${k}wy)`}><path d={box(100, 640, 520, 500)} fill={`url(#${k}wd)`} opacity="0.6" /><path d={box(470, 640, 500, 500)} fill={`url(#${k}wg)`} opacity={f1(glow * pick(T, 8, 3.4)) / 10} /></g>
      <path d={blobs(seq(9, (i) => { const q = (t * 0.16 + i / 9) % 1, e = 1 - q, bx = e * e * e * 560 + 3 * e * e * q * 610 + 3 * e * q * q * 740 + q * q * q * 916, by = e * e * e * 1040 + 3 * e * e * q * 850 + 3 * e * q * q * 780 + q * q * q * 660; return [bx, by, (9 - q * 6) * Math.sin(Math.PI * q)]; }))} fill={pick(T, "#fff9e2", T.text)} opacity={f1(glow * 9) / 10} />
      <Foot x={546} y={858} rx={62} ry={9} o={0.2} />
      <g transform={`translate(540 858) scale(${f1(Math.max(0, p) * 1000) / 1000})`}>
        <path d="M-15 0 L-12 -414 L12 -414 L15 0 Z" fill={post} /><path d="M-15 0 L-12 -414 L-4 -414 L-5 0 Z" fill={postD} opacity="0.7" /><path d="M-18 -412 L0 -440 L18 -412 Z" fill={postD} />
        <g transform={`translate(0 -350) rotate(${f1(-5 + sw)})`}><path d="M-26 -38 L226 -38 L276 0 L226 38 L-26 38 Z" fill={own(T, "leaf", 0.4)} /><path d="M-26 -38 L226 -38 L276 0 L264 0 L222 -30 L-26 -30 Z" fill={lit(own(T, "leaf", 0.4), 0.35)} /><Line d="M4 -12 L196 -12 M20 14 L172 14" c={dim(own(T, "leaf", 0.4), 0.22)} w={3} o={0.7} /></g>
        <g transform={`translate(0 -232) rotate(${f1(6 - sw)})`}><path d="M26 -34 L-196 -34 L-242 0 L-196 34 L26 34 Z" fill={own(T, "#9a8b78", 0.25)} /><path d="M26 -34 L-196 -34 L-242 0 L-230 0 L-192 -27 L26 -27 Z" fill={lit(own(T, "#9a8b78", 0.25), 0.25)} /><Line d="M-6 -10 L-168 -10 M-20 13 L-150 13" c={own(T, "#6d5e4e", 0.2)} w={3} o={0.7} /></g>
        <path d={blobs([[0, -350, 6], [0, -232, 6]])} fill={metal(T).l} />
      </g>
      <Tufts T={H} k={k + "u"} t={t} y={868} x0={470} x1={620} n={7} d={0.7} h={32} /><Gulls T={T} k={k} t={t} n={3} y={260} spread={140} s={1.2} />
    </g>
  );
};

export default Crossroads;
