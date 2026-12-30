// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «door» (باب من نور).
import React from "react";
import { blobs, box, deg, ease, f1, octa, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { arc, dim, Halo, Lantern, Line, lit, metal, Motes, own, PotPlant, Spill } from "../motif-kit.jsx";

// the leaf of a door turning on its hinge at x0; dir = where it reaches when shut; a = how far it is open (degrees), towards us
const Leaf = ({ x0, w, dir, y0, y1, a, T, c, rows = 3, k = 0, stud = false, knob = true }) => {
  const r = (a * Math.PI) / 180, H = y1 - y0, m = (y0 + y1) / 2, P = (u, v) => { const g = 1 + 0.17 * u * Math.sin(r); return `${f1(x0 + dir * u * w * Math.cos(r))} ${f1(m + (v - 0.5) * H * g)}`; }, q = (u0, u1, v0, v1) => `M${P(u0, v0)} L${P(u1, v0)} L${P(u1, v1)} L${P(u0, v1)} Z`, M = metal(T), sh = 0.26 * Math.sin(r), body = mix(c, "#2a170c", sh);
  return (
    <g>
      <path d={q(0, 1, 0, 1)} fill={body} />
      {seq(rows, (i) => { const v0 = 0.045 + (i * 0.93) / rows, v1 = v0 + 0.93 / rows - 0.035; return <g key={i}><path d={q(0.13, 0.87, v0, v1)} fill={dim(body, 0.28)} /><path d={q(0.18, 0.82, v0 + 0.018, v1 - 0.01)} fill={lit(body, 0.1)} /><path d={(() => { const [X, Y] = P(0.5, (v0 + v1) / 2).split(" ").map(Number), s = Math.max(2, w * 0.17 * Math.cos(r)), h = w * 0.17; return seq(16, (j) => { const an = (j * Math.PI) / 8, z = j % 2 ? 0.765 : 1; return `${f1(X + Math.sin(an) * s * z)} ${f1(Y - Math.cos(an) * h * z)}`; }); })().reduce((d, p, j) => d + (j ? " L" : "M") + p, "") + " Z"} fill={M.a} opacity="0.9" /></g>; })}
      {stud && <path d={blobs(seq(rows + 1, (i) => seq(4, (j) => { const [X, Y] = P(0.14 + j * 0.24, Math.min(0.985, 0.022 + (i * 0.93) / rows)).split(" ").map(Number); return [X, Y, 5]; })).flat())} fill={M.l} />}
      {knob && (() => { const [X, Y] = P(0.9, 0.53).split(" ").map(Number); return <g><circle cx={X} cy={Y} r={13} fill={M.a} /><circle cx={X + 3} cy={Y - 4} r={4} fill={M.l} /><Line d={`M${X} ${Y + 10} a15 17 0 1 0 0.1 0`} c={M.d} w={5} /></g>; })()}
      <Line d={`M${P(1, 0)} L${P(1, 1)}`} c={lit(body, 0.35)} w={4} o={0.8} />
    </g>
  );
};
const Door = ({ t, T, k }) => {
  const L = isLight(T), a = own(T, "#e4d0a2", 0.14), d = own(T, "#b79a66", 0.1), l = own(T, "#f7ebcc", 0.2), wood = own(T, "#a2663a", 0.34), go = ease((t - 0.45) / 1.7), op = 5 + 103 * go + Math.sin(t * 0.8) * 0.8 * go, b = 900, tile = own(T, "#3f8a82", 0.35), g = metal(T).a, A = arc(330, 750, b, 470, 262) + " Z";
  return (
    <g>
      <Halo T={T} k={k} y={560} r={560} o={0.5 + 0.5 * go} />
      <defs><linearGradient id={k + "lt"} gradientUnits="userSpaceOnUse" x1="0" y1="262" x2="0" y2={b}><stop offset="0" stopColor="#ffdf8e" /><stop offset="0.6" stopColor="#fff3cd" /><stop offset="1" stopColor="#fffdf2" /></linearGradient><clipPath id={k + "ar"}><path d={A} /></clipPath></defs>
      <path d={box(196, 176, 688, b - 176)} fill={a} /><path d={box(196, 176, 60, b - 176)} fill={d} opacity="0.55" /><path d={box(180, 156, 720, 24) + " " + box(196, 200, 688, 8)} fill={l} /><path d={seq(17, (i) => `M${188 + i * 42} 156 L${188 + i * 42} 138 Q${204 + i * 42} 116 ${220 + i * 42} 138 L${220 + i * 42} 156 Z`).join(" ")} fill={l} />
      <path d={`M232 228 L848 228 L848 ${b} L812 ${b} L812 264 L268 264 L268 ${b} L232 ${b} Z`} fill={tile} /><path d={[...seq(16, (i) => octa(250 + i * 38.66, 246, 11)), ...seq(16, (i) => octa(250, 288 + i * 39, 11)), ...seq(16, (i) => octa(830, 288 + i * 39, 11))].join(" ")} fill={g} />
      <path d={octa(330, 330, 40) + " " + octa(750, 330, 40)} fill={d} opacity="0.7" /><path d={octa(330, 330, 28) + " " + octa(750, 330, 28)} fill={l} /><path d={octa(330, 330, 13) + " " + octa(750, 330, 13)} fill={g} />
      <path d={A} fill={`url(#${k}lt)`} />
      <g clipPath={`url(#${k}ar)`}><path d={seq(9, (i) => { const q = deg(-68 + i * 17 + Math.sin(t * 0.5 + i) * 1.4), c = Math.sin(q), s = Math.cos(q); return `M540 690 L${f1(540 + c * 700 - s * 22)} ${f1(690 - s * 700 - c * 22)} L${f1(540 + c * 700 + s * 22)} ${f1(690 - s * 700 + c * 22)} Z`; }).join(" ")} fill="#ffffff" opacity="0.5" /><path d={seq(5, (r) => seq(9, (i) => octa(340 + i * 50 + (r % 2) * 25, 292 + r * 42, 17)).join(" ")).join(" ")} fill="none" stroke={wood} strokeWidth="7" opacity="0.8" /></g>
      <path d={box(330, 462, 420, 20)} fill={dim(wood, 0.2)} />
      <Line d={arc(330, 750, b, 470, 262)} c={l} w={30} /><path d={arc(330, 750, b, 470, 262)} fill="none" stroke={own(T, "#b5583c", 0.3)} strokeWidth="26" strokeDasharray="30 30" /><Line d={arc(346, 734, b, 470, 280)} c={g} w={4} />
      <Glow id={k + "bl"} color="#fff2c4" cx={540} cy={690} r={430} o={0.72 * go} />
      <Leaf x0={334} w={206} dir={1} y0={482} y1={b} a={op} T={T} c={wood} rows={3} stud /><Leaf x0={746} w={206} dir={-1} y0={482} y1={b} a={op} T={T} c={wood} rows={3} stud />
      <path d={box(290, b, 500, 20)} fill={l} /><path d={box(290, b + 20, 500, 8) + " " + box(256, b + 28, 568, 30)} fill={d} /><path d={box(256, b + 28, 568, 18)} fill={a} /><Spill k={k} x0={330} x1={750} y={b} o={0.85 * go} />
      <Lantern x={232 - 74} y={470} s={1} T={T} k={k} t={t} /><Lantern x={922} y={470} s={1} T={T} k={k} t={t} i={1} /><PotPlant x={140} y={928} s={1.25} T={T} t={t} /><PotPlant x={940} y={928} s={1.25} T={T} t={t} i={2} />
      <Motes T={T} k={k} t={t} y={880} w={480} h={560} n={26} c="#fff6d8" o={0.9 * go} r={5} />
    </g>
  );
};

export default Door;
