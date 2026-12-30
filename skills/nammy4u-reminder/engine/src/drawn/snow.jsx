// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «snow» (ثلج).
import React from "react";
import { R } from "../random.js";
import { blobs, box, f1, seq } from "../shapes.js";
import { hue, isLight } from "../colours.js";
import { Glow, Hills, Moon, Peaks } from "../nature-kit.jsx";
import { at, grow, Line, Pine, Wash, wave } from "../motif-kit.jsx";

const FLAKE = seq(6, (i) => { const a = (i * Math.PI) / 3, P = (r, b = 0) => `${f1(Math.cos(a + b) * r)} ${f1(Math.sin(a + b) * r)}`; return `M0 0 L${P(20)} M${P(11)} L${P(17, 0.42)} M${P(11)} L${P(17, -0.42)}`; }).join(" ");
const Snow = ({ t, T, k }) => {
  const L = isLight(T), sn = (d) => hue(T, "snow", d), gr = grow(t, 0, 2.5);
  return (
    <g>
      {L && <Wash k={k} y0={40} y1={640} y2={1000} c="#b4ccd6" o={0.95} />}
      {!L && <Moon x={760} y={300} r={52} T={T} k={k} />}
      <Peaks T={T} y={800} d={0.2} pts={[[120, 280], [360, 390], [640, 300], [900, 410], [1090, 280]]} />
      <Hills T={T} y={800} amp={30} d={0.3} k={k + "a"} seed={0.8} c="snow" />
      {[[90, 830, 0.66], [190, 846, 0.9], [300, 838, 0.6], [760, 840, 0.7], [860, 850, 1], [980, 838, 0.74]].map(([x, y, s], i) => <Pine key={i} x={x} y={y} s={s} T={T} d={0.58} t={t} i={i} snow />)}
      <g transform="translate(560 868)"><path d="M-104 0 L-104 -104 L0 -178 L104 -104 L104 0 Z" fill={hue(T, "wood", 0.56)} /><path d="M-104 -20 L104 -20 M-104 -48 L104 -48 M-104 -76 L104 -76" stroke={hue(T, "woodD", 0.6)} strokeWidth="4" opacity="0.6" fill="none" /><path d="M-134 -92 Q-60 -150 0 -206 Q60 -150 134 -92 L126 -78 Q60 -118 0 -160 Q-60 -118 -126 -78 Z" fill={L ? "#ffffff" : sn(0.3)} /><path d={box(-70, -76, 46, 46)} fill={L ? "#ffd98a" : T.gold} /><path d={box(26, -84, 48, 84)} fill={hue(T, "woodD", 0.62)} /><Line d="M-47 -76 L-47 -30" c={hue(T, "woodD", 0.62)} w={4} /><path d={box(56, -196, 26, 60)} fill={hue(T, "brick", 0.56)} /></g>
      {!L && <Glow id={k + "w"} color={T.gold} cx={513} cy={816} r={130} o={0.5} />}
      <path d={wave(900 - 14 * gr, 22, 210, 1.2)} fill={L ? "#fbfaf5" : sn(0.5)} /><path d={wave(970 - 10 * gr, 18, 180, 2.8)} fill={L ? "#eef2f2" : sn(0.62)} />
      <path d={blobs(seq(70, (i) => { const sp = 60 + R(k, "s" + i) * 60, y = 40 + ((R(k, "y" + i) * 980 + t * sp) % 980); return [((R(k, "x" + i) * 1120 + Math.sin(t * 0.8 + i) * 22) % 1120) - 20, y, 2.4 + R(k, "r" + i) * 5]; }))} fill="#ffffff" opacity={L ? 0.95 : 0.7} />
      {seq(9, (i) => { const y = 120 + ((R(k, "Y" + i) * 860 + t * (50 + i * 5)) % 860); return <g key={i} transform={at(60 + i * 122 + Math.sin(t * 0.7 + i * 2) * 34, y, 0.8 + R(k, "S" + i) * 0.7, t * (16 + i * 3) + i * 40)}><Line d={FLAKE} c="#ffffff" w={3.4} o={L ? 0.95 : 0.75} /></g>; })}
    </g>
  );
};

export default Snow;
