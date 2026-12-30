// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «desert_road» (طريق بالصحراء).
import React from "react";
import { f1, seq, W } from "../shapes.js";
import { hue, pick } from "../colours.js";
import { BOT, Bush, G, Hills } from "../nature-kit.jsx";
import { Shade, Sign, sky, tone } from "../place-kit.jsx";
import { Pole } from "../town-kit.jsx";

const DesertRoad = ({ t, T, k }) => (
  <g>
    {sky(T, k, t, { sun: { x: 540, y: 660, r: 78 }, moon: { x: 760, y: 200, r: 40, crescent: true }, horizon: 790 })}
    <Hills T={T} y={740} amp={46} d={0.16} k={k} c="sandD" seed={1.2} /><Hills T={T} y={786} amp={26} d={0.42} k={k} c="sand" />
    <rect x={-80} y={800} width={W + 160} height={BOT - 800} fill={hue(T, "sand", 0.68)} />
    <path d="M-80 880 Q120 840 330 868 T440 900 Q240 900 -80 940 Z M1160 860 Q900 836 700 866 Q860 880 1160 930 Z M-80 1010 Q140 972 360 1000 Q200 1010 -80 1070 Z" fill={hue(T, "sandD", 0.68)} opacity="0.7" />
    <path d={`M530 790 L550 790 L1100 ${BOT} L-20 ${BOT} Z`} fill={pick(T, hue(T, "road", 0.74), tone(T, 0.85))} /><path d={`M530 790 L532 790 L18 ${BOT} L-20 ${BOT} Z M548 790 L550 790 L1100 ${BOT} L1062 ${BOT} Z`} fill={hue(T, "curb", 0.7)} />
    {seq(8, (i) => { const q = (i / 8 + t * 0.15) % 1, y = 790 + q * q * 1000, hw = 1 + q * 10; return <rect key={i} x={540 - hw} y={f1(y)} width={hw * 2} height={6 + q * 70} fill={pick(T, "#fffaf0", T.gold)} opacity={pick(T, 0.9, 0.6)} />; })}
    {[-1, 1].map((z) => <path key={z} d={seq(7, (i) => { const at = (j) => { const q = j / 7; return [610 + q * q * 690 + z * 46 * (0.1 + q * q), 794 + q * q * 330 - (26 + q * q * 330)]; }, [a, b] = at(i + 0.4), [c, e] = at(i + 1.4); return `M${f1(a)} ${f1(b)} Q${f1((a + c) / 2)} ${f1((b + e) / 2 + 6 + i * 5)} ${f1(c)} ${f1(e)}`; }).join(" ")} fill="none" stroke={hue(T, "iron", 0.7)} strokeWidth="1.8" opacity="0.6" />)}
    {seq(6, (i) => { const q = (i + 0.4) / 7; return <Pole key={i} x={610 + q * q * 690} y={794 + q * q * 330} h={26 + q * q * 330} s={0.1 + q * q} T={T} d={0.55 + q * 0.3} />; })}
    <Shade T={T} k={k} from={G + pick(T, 60, 20)} />
    <Sign x={990} y={G + 40} T={T} /><Bush x={150} y={G + 10} s={0.7} T={T} c="olives" /><Bush x={330} y={G - 20} s={0.45} T={T} c="olives" d={0.65} />
  </g>
);

export default { C: DesertRoad };
