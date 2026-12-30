// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «path» (طريق منوّر).
import React from "react";
import { R } from "../random.js";
import { archPath, blobs, f1, seq } from "../shapes.js";
import { isLight, mix, shadeC } from "../colours.js";
import { Cypress, Glow, Hills, Puff } from "../nature-kit.jsx";
import { grow, Gulls, hero, Line, own, StarField, Wash } from "../motif-kit.jsx";

const Path = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), hz = 470, z = (d) => 1 / d, X = (side, d) => 540 + side * z(d), Y = (d) => hz + 640 * z(d), PV = own(T, "#e8d9b8", 0.12), gate = grow(t, 0.2, 1.6);
  const road = `M${540 - 17} ${hz + 26} L${540 + 17} ${hz + 26} L${540 + 400} 1130 L${540 - 400} 1130 Z`, row = (d) => { const y = Y(d), w = 17 + ((y - hz - 26) / (1130 - hz - 26)) * 383; return [y, w]; };
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={hz} c="#d3e4e6" o={0.8} />}{!L && <StarField T={T} k={k} t={t} n={60} big={8} y1={420} />}
      <Glow id={k + "g"} color={L ? "#ffd98a" : T.gold} cx={540} cy={hz - 20} r={420 * (0.7 + 0.3 * gate)} o={0.95} />
      <path d={seq(11, (i) => { const g = -75 + i * 15 + Math.sin(t * 0.4 + i) * 1.5, P = (q, r) => `${f1(540 + Math.sin((q * Math.PI) / 180) * r)} ${f1(hz - Math.cos((q * Math.PI) / 180) * r)}`; return `M${P(g - 1.4, 110)} L${P(g - 2.8, 390)} L${P(g + 2.8, 390)} L${P(g + 1.4, 110)} Z`; }).join(" ")} fill={L ? "#fff0c4" : T.gold} opacity={(L ? 0.75 : 0.13) * gate} />
      {L && <g><Puff T={T} x={210 + t * 7} y={290} s={1.2} /><Puff T={T} x={890 - t * 6} y={250} s={1.05} /></g>}<Gulls T={T} k={k} t={t} n={3} y={220} spread={110} s={1.2} />
      <Hills T={T} y={hz + 6} amp={26} d={0.16} k={k + "a"} seed={0.9} c="hillD" /><Hills T={T} y={hz + 40} amp={5} d={0.44} k={k + "b"} seed={2} c="grass" />
      <path d={road} fill={PV} /><path d={seq(10, (i) => { const d = Math.pow((i + 1 - ((t * 0.55) % 1)) / 10, 2.1), [y, w] = [hz + 26 + d * (1104 - hz), 17 + d * 383]; return `M${f1(540 - w)} ${f1(y)} L${f1(540 + w)} ${f1(y)}`; }).join(" ")} fill="none" stroke={shadeC(H, PV, 0.3)} strokeWidth="3" opacity="0.55" /><path d={`M540 ${hz + 26} L540 1130`} stroke={shadeC(H, PV, 0.3)} strokeWidth="3" opacity="0.35" /><Line d={`M${540 - 17} ${hz + 26} L140 1130 M${540 + 17} ${hz + 26} L940 1130`} c={L ? "#fffaf0" : mix(PV, T.gold, 0.4)} w={7} o={0.9} />
      <path d={archPath(540 - 46, 540 + 46, hz + 30, hz - 34, hz - 92) + " Z"} fill={own(T, "#f6e8c8", 0.4)} /><path d={archPath(540 - 30, 540 + 30, hz + 30, hz - 32, hz - 70) + " Z"} fill="#fffbe6" />{!L && <Glow id={k + "gt"} color="#fff3c8" cx={540} cy={hz - 16} r={90} o={0.8} />}
      {seq(5, (n) => 4 - n).map((i) => { const u = [1, 0.62, 0.38, 0.23, 0.14][i], y = hz + 26 + u * 470, w = 17 + (u * 470 * 383) / (1130 - hz - 26), on = grow(t, 0.3 + (4 - i) * -0.25 + 1, 0.6), s = u * 0.98; return [-1, 1].map((q) => { const x = 540 + q * (w + 74 * u + 8), lx = 0; return <g key={i + "" + q}><Cypress x={540 + q * (w + 250 * u + 22)} y={y} s={u * 0.98} T={H} d={0.42 + u * 0.25} t={t} i={i + q} /><g transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(s * 100) / 100})`}><path d="M-7 0 L-4 -250 L4 -250 L7 0 Z M-18 -10 L18 -10 L18 0 L-18 0 Z M-20 -254 L20 -254 L16 -244 L-16 -244 Z" fill={own(T, "#5a4a3c", 0.2)} /><path d="M-18 -254 L-25 -312 L25 -312 L18 -254 Z" fill={mix(own(T, "#e4d3ab", 0.2), "#ffe9a8", on)} /><path d="M-31 -312 L0 -344 L31 -312 Z" fill={own(T, "#5a4a3c", 0.2)} />{on > 0.02 && <circle cx={0} cy={-284} r={76} fill={L ? "#ffd76e" : T.gold} opacity={f1((L ? 0.34 : 0.26) * on * 100) / 100} />}{on > 0.02 && <circle cx={0} cy={-284} r={42} fill={L ? "#ffe9a8" : T.gold} opacity={f1(0.4 * on * 100) / 100} />}</g></g>; }); })}
      <path d={blobs(seq(16, (i) => { const q = 1 - ((R(k, "o" + i) + t * 0.12) % 1), d = q * q, w = 17 + d * 330; return [540 + (R(k, "x" + i) - 0.5) * 1.5 * w, hz + 20 + d * 520 - d * 60 * R(k, "h" + i), 1.4 + d * 7]; }))} fill={L ? "#fff6d8" : T.gold} opacity="0.85" />
    </g>
  );
};

export default Path;
