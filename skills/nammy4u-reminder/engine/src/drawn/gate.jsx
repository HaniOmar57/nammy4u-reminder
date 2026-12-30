// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «gate» (باب كبير).
import React from "react";
import { R } from "../random.js";
import { blobs, box, deg, ease, f1, seq } from "../shapes.js";
import { mix } from "../colours.js";
import { Bush, Glow } from "../nature-kit.jsx";
import { arc, Beams, Halo, hero, Line, lit, metal, Motes, own, Spill } from "../motif-kit.jsx";

// half of a pointed arch, from its spring to its crown, as [0..1 across, y]
const halfArch = (w, ys, ya, n = 12) => seq(n + 1, (i) => { const s = i / n, q = 1 - s, X = [0, 0, w * 0.75, w], Y = [ys, ys - w * 0.9, ya + w * 0.25, ya]; return [(3 * q * q * s * X[1] + 3 * q * s * s * X[2] + s * s * s * X[3]) / w, q * q * q * Y[0] + 3 * q * q * s * Y[1] + 3 * q * s * s * Y[2] + s * s * s * Y[3]]; });
const GateLeaf = ({ x0, dir, w, b, ys, ya, a, T }) => {
  const r = deg(a), P = (u, y) => `${f1(x0 + dir * u * w * Math.cos(r))} ${f1(600 + (y - 600) * (1 + 0.15 * u * Math.sin(r)))}`, top = halfArch(w, ys, ya), M = metal(T), c = mix(own(T, "#2f6d64", 0.4), "#14322e", 0.34 * Math.sin(r)), cl = lit(c, 0.16), yT = (u) => { for (let i = 1; i < top.length; i++) if (u <= top[i][0]) { const [a0, b0] = top[i - 1], [a1, b1] = top[i]; return b0 + ((b1 - b0) * (u - a0)) / Math.max(1e-6, a1 - a0); } return ya; };
  const inset = (m, y1) => `M${P(m, y1)} L${P(m, yT(m) + m * w * 1.5)} ${seq(9, (i) => { const u = m + ((1 - 2 * m) * (i + 1)) / 9; return `L${P(u, yT(u) + m * w * 1.1)}`; }).join(" ")} L${P(1 - m, y1)} Z`;
  const star = (u, y, s) => "M" + seq(16, (j) => { const q = (j * Math.PI) / 8, z = j % 2 ? 0.765 : 1; return P(u + (Math.sin(q) * s * z) / w, y - Math.cos(q) * s * z); }).join(" L") + " Z", q = (u0, u1, y0, y1) => `M${P(u0, y0)} L${P(u1, y0)} L${P(u1, y1)} L${P(u0, y1)} Z`;
  return (
    <g>
      <path d={`M${P(0, b)} ${top.map(([u, y]) => `L${P(u, y)}`).join(" ")} L${P(1, b)} Z`} fill={c} /><path d={inset(0.09, b - 330)} fill={cl} stroke={M.a} strokeWidth="6" /><path d={star(0.52, (ys + b - 330) / 2 + 24, w * 0.3)} fill={M.a} /><path d={star(0.52, (ys + b - 330) / 2 + 24, w * 0.2)} fill={c} /><path d={star(0.52, (ys + b - 330) / 2 + 24, w * 0.1)} fill={M.l} />
      <path d={q(0.02, 0.98, b - 306, b - 276) + " " + q(0.02, 0.98, b - 44, b - 16)} fill={M.a} /><path d={seq(5, (i) => star(0.12 + i * 0.19, b - 291, 10) + " " + star(0.12 + i * 0.19, b - 30, 9)).join(" ")} fill={c} />
      {[0, 1].map((i) => <g key={i}><path d={q(0.09, 0.47, b - 252 + i * 100, b - 164 + i * 100) + " " + q(0.55, 0.93, b - 252 + i * 100, b - 164 + i * 100)} fill={cl} stroke={M.a} strokeWidth="4" /><path d={star(0.28, b - 208 + i * 100, 25) + " " + star(0.74, b - 208 + i * 100, 25)} fill={M.a} /></g>)}
      <path d={blobs([[...P(0.92, b - 330 + 6).split(" ").map(Number), 12]])} fill={M.l} /><Line d={`M${P(1, ya)} L${P(1, b)}`} c={M.a} w={7} />
    </g>
  );
};
const Gate = ({ t, T, k }) => {
  const go = ease((t - 0.45) / 2), a = 4 + 68 * go + Math.sin(t * 0.7) * go, b = 900, x1 = 236, x2 = 844, ys = 500, ya = 168, st = own(T, "#ecdcb4", 0.2), sd = own(T, "#bfa470", 0.14), sl = own(T, "#fbf1d8", 0.3), M = metal(T), A = arc(x1, x2, b, ys, ya) + " Z", H = hero(T);
  return (
    <g>
      <Halo T={T} k={k} y={540} r={620} o={0.5 + 0.5 * go} /><Beams T={T} x={540} y={520} r1={440} r2={640} n={13} a0={-90} step={15} o={0.6 * go} t={t} />
      <defs><linearGradient id={k + "lt"} gradientUnits="userSpaceOnUse" x1="0" y1={ya} x2="0" y2={b}><stop offset="0" stopColor="#ffd97c" /><stop offset="0.55" stopColor="#fff0c0" /><stop offset="1" stopColor="#fffdf2" /></linearGradient><clipPath id={k + "ar"}><path d={A} /></clipPath></defs>
      <path d={arc(x1 - 62, x2 + 62, b, ys - 8, ya - 84) + " Z"} fill={st} /><path d={arc(x1 - 62, x2 + 62, b, ys - 8, ya - 84)} fill="none" stroke={M.a} strokeWidth="7" /><path d={`M${x1 - 62} ${b} L${x1 - 62} ${ys - 8} L${x1 - 40} ${ys - 8} L${x1 - 40} ${b} Z`} fill={sd} opacity="0.55" />
      <path d={arc(x1 - 31, x2 + 31, b, ys - 4, ya - 42)} fill="none" stroke={own(T, "#3f8a82", 0.35)} strokeWidth="30" /><path d={arc(x1 - 31, x2 + 31, b, ys - 4, ya - 42)} fill="none" stroke={M.l} strokeWidth="13" strokeDasharray="13 21" />
      <path d={A} fill={`url(#${k}lt)`} /><g clipPath={`url(#${k}ar)`}><path d={seq(13, (i) => { const q = deg(-84 + i * 14 + Math.sin(t * 0.5 + i) * 1.6), c = Math.sin(q), s = Math.cos(q); return `M540 760 L${f1(540 + c * 900 - s * 34)} ${f1(760 - s * 900 - c * 34)} L${f1(540 + c * 900 + s * 34)} ${f1(760 - s * 900 + c * 34)} Z`; }).join(" ")} fill="#ffffff" opacity="0.55" /><Glow id={k + "in"} color="#ffffff" cx={540} cy={760} r={330} o={0.95} /></g>
      <Glow id={k + "bl"} color="#fff2c4" cx={540} cy={640} r={470} o={0.55 * go} />
      <GateLeaf x0={x1} dir={1} w={304} b={b} ys={ys} ya={ya} a={a} T={T} /><GateLeaf x0={x2} dir={-1} w={304} b={b} ys={ys} ya={ya} a={a} T={T} /><Line d={arc(x1, x2, b, ys, ya)} c={M.a} w={10} />
      <path d={box(170, b, 740, 20)} fill={sl} /><path d={box(140, b + 20, 800, 24)} fill={st} /><path d={box(140, b + 44, 800, 12)} fill={sd} /><Spill k={k} x0={x1} x1={x2} y={b} o={0.9 * go} wide={140} />
      {[[112, 906, 1.2], [968, 906, 1.2]].map(([x, y, s], i) => <g key={i}><Bush x={x} y={y + 24} s={s} T={H} d={0.62} /><path d={blobs(seq(9, (j) => [x - 74 + R(k, "b" + i + j) * 148, y - 60 + R(k, "c" + i + j) * 62, 7 + R(k, "d" + i + j) * 5]))} fill={own(T, i ? "#f2b8a8" : "#e2857a", 0.5)} /></g>)}
      <Motes T={T} k={k} t={t} y={880} w={620} h={660} n={34} c="#fff6d8" o={0.95 * go} r={6} />
    </g>
  );
};

export default Gate;
