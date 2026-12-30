// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «shield» (درع تنكسر عنده السهام).
import React from "react";
import { blobs, clamp01, deg, easeOut, f1, octa } from "../shapes.js";
import { pick } from "../colours.js";
import { around, at, Halo, Line, lit, metal, Motes, own, petal, pop } from "../motif-kit.jsx";

// a round shield on which the arrows break
const Shield = ({ t, T, k }) => {
  const M = metal(T), a = own(T, "#2f6d64", 0.45), d = own(T, "#1f4b45", 0.36), l = own(T, "#5f9f94", 0.45), iron = own(T, "#6c757b", 0.36), p = pop(t, 0, 0.9), cx = 540, cy = 500;
  const hits = [[-152, 1.2], [-28, 2.1], [38, 3], [150, 3.9]], per = 3.9;
  const last = hits.reduce((m, [, h]) => { const v = (((t - h) % per) + per) % per; return t > h && v < m ? v : m; }, 9), ring = last < 1 ? last : 1, jolt = last < 0.4 ? Math.sin(last * 38) * 5 * (1 - last / 0.4) : 0;
  const arrow = (x, y, a0, o, key) => <g key={key} transform={at(x, y, 1, a0)} opacity={f1(o * 100) / 100}><Line d="M0 -20 L0 -170" c={own(T, "#8d6444", 0.3)} w={8} /><path d="M0 14 L-15 -26 L0 -18 L15 -26 Z" fill={iron} /><path d="M0 -128 L-17 -148 L-17 -186 L0 -166 L17 -186 L17 -148 Z" fill={own(T, "#b5402f", 0.3)} /></g>;
  return (
    <g>
      <Halo T={T} k={k} y={cy} r={540} />
      {ring < 1 && <circle cx={cx} cy={cy} r={f1(286 + 170 * easeOut(ring))} fill="none" stroke={pick(T, "#ffdf9a", T.gold)} strokeWidth={f1(14 * (1 - ring) + 1)} opacity={f1((1 - ring) * 10) / 10} />}
      <g transform={`translate(${f1(cx + jolt)} ${cy}) scale(${f1(p * 1000) / 1000})`}>
        <circle r={286} fill={M.d} /><circle r={276} fill={M.a} /><path d={around(40, 0, 0, 258, 258, (x, y) => blobs([[x, y, 7]])).join(" ")} fill={M.l} /><circle r={240} fill={a} />
        <path d="M-240 0 A240 240 0 0 0 60 232 A300 300 0 0 1 -190 -146 A240 240 0 0 0 -240 0 Z" fill={d} opacity="0.7" />
        <path d={around(8, 0, 0, 0, 0, (x, y, q) => petal(0, 0, q, 214, 46)).join(" ")} fill={d} /><path d={around(8, 0, 0, 0, 0, (x, y, q) => petal(0, 0, q, 196, 32), 22.5).join(" ")} fill={M.a} /><path d={around(8, 0, 0, 0, 0, (x, y, q) => petal(0, 0, q, 176, 20), 22.5).join(" ")} fill={l} />
        <path d={around(8, 0, 0, 212, 212, (x, y) => octa(x, y, 17)).join(" ")} fill={M.l} />
        <path d={octa(0, 0, 104)} fill={M.d} /><path d={octa(0, 0, 94)} fill={M.a} /><circle r={62} fill={M.d} /><circle r={54} fill={M.a} /><path d={blobs([[16, -18, 24, 18]])} fill={M.l} /><Line d="M120 -204 A238 238 0 0 1 226 -70" c={lit(l, 0.4)} w={9} o={0.8} />
      </g>
      {hits.map(([ang, h], i) => {
        const v = t < h - 0.5 ? -9 : ((((t - h + 0.5) % per) + per) % per) - 0.5;
        if (v < -0.5 || v > 1.1) return null;
        const q = deg(ang), R0 = 292, ux = Math.sin(q), uy = -Math.cos(q);
        if (v < 0) { const r = R0 - v * 900; return arrow(cx + ux * r, cy + uy * r, ang, clamp01((v + 0.5) / 0.15), i); }
        return arrow(cx + ux * (R0 + v * 190) + v * 60 * (i % 2 ? 1 : -1), cy + uy * (R0 + v * 190) + 520 * v * v, ang + v * 260 * (i % 2 ? 1 : -1), 1 - clamp01((v - 0.5) / 0.6), i);
      })}
      <Motes T={T} k={k} t={t} y={820} w={640} h={600} n={16} />
    </g>
  );
};

export default Shield;
