// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «seedling» (نبتة).
import React from "react";
import { R } from "../random.js";
import { blobs, f1, seq } from "../shapes.js";
import { hue, isLight, lightC, mix, shadeC } from "../colours.js";
import { Glow, Moon, Sun } from "../nature-kit.jsx";
import { at, DROP, grow, hero, Leaf2, lit, Mound, pop } from "../motif-kit.jsx";

const TWIG = [[-1, 0.2, 128], [1, 0.33, 142], [-1, 0.47, 136], [1, 0.6, 126], [-1, 0.73, 108], [1, 0.84, 88]];
const Seedling = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), s = grow(t, 0.1, 2), sw = Math.sin(t * 0.9) * 2, c = hue(H, "leafD", 0.5), c1 = hue(H, "leaf", 0.5), c2 = hue(H, "leafL", 0.45), P = (u) => { const v = 1 - u; return [v * v * 540 + 2 * v * u * 486 + u * u * 556, v * v * 900 + 2 * v * u * 640 + u * u * 372]; };
  const [tx, ty] = P(s);
  return (
    <g>
      <Glow id={k + "g"} color={L ? "#ffe09a" : T.gold} cx={760} cy={300} r={470} o={L ? 0.95 : 0.45} />
      {L ? <Sun x={790} y={290} r={58} T={T} k={k} /> : <Moon x={790} y={280} r={50} T={T} k={k} />}
      <Mound T={T} k={k} t={t} y={936} c="grass" d={0.5} />
      <path d="M250 962 Q316 884 430 874 Q540 852 660 876 Q776 886 836 962 Q800 990 540 992 Q290 990 250 962 Z" fill={hue(H, "#a9794c", 0.55)} /><path d="M330 930 Q430 886 540 884 Q660 884 740 926 Q620 900 540 902 Q430 904 330 930 Z" fill={lightC(H, hue(H, "#a9794c", 0.55), 0.3)} opacity="0.8" /><path d={blobs(seq(16, (i) => [320 + R(k, "x" + i) * 440, 922 + R(k, "y" + i) * 46, 4 + R(k, "r" + i) * 5]))} fill={shadeC(H, hue(H, "#a9794c", 0.6), 0.3)} opacity="0.7" />
      <g transform={`rotate(${f1(sw)} 540 900)`}>
        <path d={`M${seq(13, (i) => { const [x, y] = P((s * i) / 12), w = 11 * (1 - (i / 12) * 0.62); return `${f1(x - w)} ${f1(y)}`; }).join(" L")} L${seq(13, (i) => { const [x, y] = P(s * (1 - i / 12)), w = 11 * (1 - (1 - i / 12) * 0.62); return `${f1(x + w)} ${f1(y)}`; }).join(" L")} Z`} fill={c1} />
        {TWIG.map(([q, u, l], i) => { const [x, y] = P(u), o = pop(t, 0.35 + u * 1.7, 0.8); return o > 0 && s >= u - 0.02 && <g key={i} transform={at(x, y, o, Math.sin(t * 1.2 + i) * 3)}><Leaf2 x={0} y={0} a={q * (62 - i * 3)} l={l} w={l * 0.27} c={i % 2 ? c1 : c} c2={i % 2 ? c2 : c1} /></g>; })}
        <g transform={at(tx, ty + 4, 0.4 + 0.6 * s, sw * 2)}><Leaf2 x={0} y={0} a={-24} l={78} w={20} c={c1} c2={c2} /><Leaf2 x={0} y={0} a={26} l={74} w={19} c={c2} c2={lit(c2, 0.25)} /></g>
      </g>
      <g fill={L ? "#79b4c6" : mix(T.text, "#8fc7da", 0.45)}>{seq(7, (i) => { const u = (t * 0.55 + i / 7) % 1; return <path key={i} d={DROP} transform={at(270 + i * 90 + R(k, "wx" + i) * 30, 330 + u * 540, 0.42 + (i % 3) * 0.1)} opacity={f1(Math.sin(u * Math.PI) * 9) / 10} />; })}</g>
    </g>
  );
};

export default Seedling;
