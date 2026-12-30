// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «river» (نهر ونخيل).
import React from "react";
import { R } from "../random.js";
import { blobs, box, f1, seq, W } from "../shapes.js";
import { hue, lightC } from "../colours.js";
import { BOT, G, Hills, Palm } from "../nature-kit.jsx";
import { Boat, Floor, sky, Things, Water } from "../place-kit.jsx";
import jars from "../props/jars.jsx";

const River = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { moon: { x: 700, y: 240, r: 48 }, horizon: 860 })}
    <Hills T={T} y={800} amp={30} d={0.2} k={k} />
    <rect x={-80} y={826} width={W + 160} height={44} fill={hue(T, "grassD", 0.46)} />
    {[60, 170, 300, 690, 800, 950].map((x, i) => <Palm key={i} x={x} y={846} s={0.56 + (i % 2) * 0.14} T={T} d={0.5} t={t} i={i} />)}
    <path d={blobs(seq(18, (i) => [i * 66 - 20 + R(k, "rb" + i) * 30, 850, 18 + R(k, "rc" + i) * 14, 14]))} fill={hue(T, "leafD", 0.5)} />
    <Water T={T} k={k} t={t} y={862} h={160} />
    <Boat x={300 + Math.sin(t * 0.4) * 30} y={940} s={1} T={T} t={t} sail={false} />
    <path d={`M-80 1010 Q300 988 600 1012 T1160 1000 L1160 ${BOT} L-80 ${BOT} Z`} fill={hue(T, "grassD", 0.72)} />
    <g transform={`translate(0 ${G}) skewX(${f1(Math.sin(t) * 3)}) translate(0 ${-G})`}><path d={seq(34, (i) => { const x = R(k, "rx" + i) * W, h = 44 + R(k, "rh" + i) * 66, l = (R(k, "rl" + i) - 0.5) * 24; return `M${f1(x)} ${G + 4} Q${f1(x + l * 0.3)} ${f1(G - h / 2)} ${f1(x + l)} ${f1(G - h)}`; }).join(" ")} stroke={hue(T, "leafD", 0.78)} strokeWidth="4.5" strokeLinecap="round" fill="none" /><path d={seq(11, (i) => { const x = R(k, "cx" + i) * W, h = 74 + R(k, "ch" + i) * 36; return `M${f1(x)} ${G + 4} L${f1(x + 3)} ${f1(G - h)} M${f1(x + 3)} ${f1(G - h)} L${f1(x + 4)} ${f1(G - h - 24)}`; }).join(" ")} stroke={hue(T, "leaf", 0.75)} strokeWidth="3" fill="none" /><path d={seq(11, (i) => { const x = R(k, "cx" + i) * W, h = 74 + R(k, "ch" + i) * 36; return box(x - 1, G - h - 22, 9, 26); }).join(" ")} fill={hue(T, "woodD", 0.75)} /></g>
    <Floor T={T} k={k} t={t} d={0.88} kind="grass" />
    <g><path d={[0, 70, 140, 200].map((x) => box(x, 1004, 13, 74)).join(" ")} fill={hue(T, "woodD", 0.8)} /><rect x={-40} y={996} width={262} height={18} fill={hue(T, "wood", 0.72)} /><rect x={-40} y={996} width={262} height={5} fill={lightC(T, hue(T, "wood", 0.72), 0.4)} /></g>
    <Things of={{ jars }} list={[{ what: "jars", x: 920 }]} t={t} T={T} k={k + "th"} />
  </g>
);

export default { C: River };
