// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «fridge» (ثلاجة فارغة).
import React from "react";
import { box, deg, ease, f1, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Foot, Halo, Line, metal, own } from "../motif-kit.jsx";

const Fridge = ({ t, T, k }) => {
  const L = isLight(T), op = ease((t - 0.35) / 1.2), body = own(T, "#e9f1f0", 0.35), bd = own(T, "#a9bfc0", 0.2), bl = own(T, "#ffffff", 0.5), inn2 = mix(own(T, "#dcebec", 0.45), "#ffffff", 0.35 * op), M = metal(T), tile = own(T, "#dfe6d8", 0.14), tl = own(T, "#f4f1e2", 0.2), x0 = 336, x1 = 706, y0 = 214, y1 = 868, sh = [388, 520, 652], bulb = 0.75 + 0.25 * op + (t > 2.2 && t < 2.6 ? Math.sin(t * 60) * 0.12 : 0);
  const door = () => { const r = deg(112 * op), w = 370, c = Math.cos(r), X = x1 - 0 - w * c, g = 1 + 0.15 * Math.sin(r), m = (y0 + y1) / 2, a = m - ((y1 - y0) / 2) * g, b = m + ((y1 - y0) / 2) * g, inside = c < 0.02, th = 26 * Math.sin(r); const P = (u, v) => { const x = x1 + (X - x1) * u, h0 = y0 + (a - y0) * u, h1 = y1 + (b - y1) * u; return `${f1(x)} ${f1(h0 + (h1 - h0) * v)}`; }, q = (u0, u1, v0, v1) => `M${P(u0, v0)} L${P(u1, v0)} L${P(u1, v1)} L${P(u0, v1)} Z`; return <g><path d={q(0, 1, 0, 1)} fill={inside ? inn2 : body} />{inside ? <g><path d={q(0.08, 0.94, 0.03, 0.97)} fill={bd} opacity="0.3" /><path d={[0.24, 0.5, 0.78].map((v) => q(0.08, 0.94, v, v + 0.08)).join(" ")} fill={bl} /><path d={[0.24, 0.5, 0.78].map((v) => q(0.08, 0.94, v + 0.065, v + 0.08)).join(" ")} fill={bd} /></g> : <g><path d={q(0, 1, 0.3, 0.308)} fill={bd} /><path d={q(0.86, 0.92, 0.1, 0.25) + " " + q(0.86, 0.92, 0.36, 0.58)} fill={M.a} /></g>}<path d={`M${P(1, 0)} L${f1(X + th * (inside ? 1 : 0.4))} ${f1(a + 5)} L${f1(X + th * (inside ? 1 : 0.4))} ${f1(b - 5)} L${P(1, 1)} Z`} fill={bd} /></g>; };
  return (
    <g>
      <Halo T={T} k={k} x={500} y={520} r={560} o={0.6} /><path d={box(-90, 868, 1260, 440)} fill={own(T, "#cfa673", 0.12)} /><path d={box(-90, 860, 1260, 12)} fill={own(T, "#f4e6c6", 0.2)} /><Line d="M-90 940 L1170 940 M-90 1030 L1170 1030 M200 872 L120 1130 M420 872 L390 1130 M660 872 L690 1130 M900 872 L980 1130" c={own(T, "#a97f4e", 0.1)} w={3} o={0.6} />
      <Foot x={530} y={884} rx={250} ry={22} o={0.24} />
      <path d={box(x0 - 22, y0 - 22, x1 - x0 + 44, y1 - y0 + 34)} fill={body} /><path d={box(x0 - 22, y0 - 22, 26, y1 - y0 + 34)} fill={bd} /><path d={box(x0 - 22, y0 - 22, x1 - x0 + 44, 10)} fill={bl} /><path d={box(x0 - 6, y1 + 12, 44, 16) + " " + box(x1 - 38, y1 + 12, 44, 16)} fill={own(T, "#4f5a61", 0.2)} />
      <path d={box(x0, y0, x1 - x0, y1 - y0)} fill={inn2} /><path d={`M${x0} ${y0} L${x0 + 34} ${y0 + 26} L${x0 + 34} ${y1 - 30} L${x0} ${y1} Z M${x1} ${y0} L${x1 - 34} ${y0 + 26} L${x1 - 34} ${y1 - 30} L${x1} ${y1} Z`} fill={bd} opacity="0.5" /><path d={`M${x0} ${y1} L${x0 + 34} ${y1 - 30} L${x1 - 34} ${y1 - 30} L${x1} ${y1} Z`} fill={bd} opacity="0.75" />
      <defs><clipPath id={k + "in"}><path d={box(x0, y0, x1 - x0, y1 - y0)} /></clipPath></defs><g clipPath={`url(#${k}in)`}><Glow id={k + "li"} color="#ffffff" cx={521} cy={y0 + 60} r={400} o={0.9 * bulb} /></g><path d={box(480, y0 + 22, 82, 16)} fill="#fffef4" />
      {sh.map((y) => <g key={y}><path d={`M${x0 + 34} ${y - 14} L${x1 - 34} ${y - 14} L${x1 - 4} ${y} L${x0 + 4} ${y} Z`} fill={mix(inn2, "#8fb7c4", 0.35)} opacity="0.75" /><path d={box(x0 + 4, y, x1 - x0 - 8, 8)} fill={mix(inn2, "#5f8fa0", 0.45)} /></g>)}
      <path d={box(x0 + 22, 738, x1 - x0 - 44, 100)} fill={mix(inn2, "#8fb7c4", 0.28)} stroke={mix(inn2, "#5f8fa0", 0.45)} strokeWidth="5" /><Line d="M480 764 L562 764" c={mix(inn2, "#5f8fa0", 0.6)} w={9} />
      <g transform="translate(610 506)"><ellipse cx={0} cy={13} rx={30} ry={5} fill="#000" opacity="0.14" /><path d="M-27 0 C-30 -20 22 -26 28 -3 L36 0 L28 6 C20 20 -24 20 -27 0 Z" fill={own(T, "#e8c34a", 0.6)} /><path d="M-27 0 C-24 16 10 22 26 8 C6 12 -16 10 -27 0 Z" fill={own(T, "#b98f26", 0.45)} opacity="0.7" /></g>
      {t > 1.6 && seq(5, (i) => { const u = (t * 0.32 + i / 5) % 1; return <path key={i} d={`M${f1(360 + i * 70)} ${f1(300 + u * 420)} q22 -16 44 0 t44 0`} fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity={f1(Math.sin(Math.PI * u) * 6) / 10} />; })}
      {door()}
    </g>
  );
};

export default Fridge;
