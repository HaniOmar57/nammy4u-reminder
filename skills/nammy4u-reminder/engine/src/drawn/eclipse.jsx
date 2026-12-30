// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «eclipse» (كسوف).
import React from "react";
import { R } from "../random.js";
import { blobs, clamp01, f1, seq, twinkle } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Glow, Hills, MosqueSil, Palm } from "../nature-kit.jsx";
import { at, blade, Night, o1, P, StarField } from "../motif-kit.jsx";

// the sun covered at midday
const Eclipse = ({ t, T, k }) => (
  <Night T={T} k={k} t={t}>{(N) => {
    const L = isLight(T), v = t - 2.5, dx = Math.sign(v) * Math.pow(Math.abs(v), 1.7) * 92, cy = L ? 428 : 400, r = L ? 112 : 134, cover = clamp01(1 - Math.abs(dx) / (r * 2)), s = clamp01((cover - 0.86) / 0.12), tot = s * s * (3 - 2 * s), day = (1 - Math.pow(cover, 1.6)) * (L ? 1 : 0.35), gem = cover > 0.82 && tot < 0.97 ? clamp01((cover - 0.82) / 0.08) * (1 - tot) : 0;
    return (
      <g>
        <StarField T={N} k={k} t={t} n={70} big={9} y0={L ? 170 : 40} y1={820} o={0.15 + 0.85 * tot} /><rect x={-90} y={-60} width={1260} height={1300} fill="#a9d6e6" opacity={f1(day * 8.6) / 10} />
        <Glow id={k + "g"} color="#ffdf8a" cx={540} cy={cy} r={r * 3.6} o={0.95 * (1 - 0.75 * cover)} /><Glow id={k + "co"} color="#fff6dc" cx={540} cy={cy} r={r * 2.7} o={0.95 * tot} />
        {tot > 0 && <g transform={at(540, cy, 0.9 + 0.1 * tot, t * 2)} opacity={o1(tot)}><path d={seq(28, (i) => blade(...P(r * 0.92, i * (360 / 28)), i * (360 / 28) + Math.sin(t * 1.3 + i) * 3, r * (0.62 + 0.62 * R(k, "co" + i)), r * 0.11)).join(" ")} fill="#fff6dc" opacity="0.75" /></g>}
        <g transform={at(540, cy, 1, t * 5)} opacity={o1(1 - cover * 1.1)}><path d={seq(16, (i) => blade(...P(r * 1.12, i * 22.5), i * 22.5, i % 2 ? r * 0.5 : r * 0.34, r * 0.11)).join(" ")} fill="#ffcf62" /></g>
        <circle cx={540} cy={cy} r={r} fill="#f9b93c" /><circle cx={540} cy={cy} r={r * 0.86} fill="#ffd770" /><circle cx={540 + r * 0.16} cy={cy - r * 0.18} r={r * 0.5} fill="#ffeaa8" opacity="0.9" />
        <circle cx={f1(540 + dx)} cy={cy} r={r * 1.035} fill={mix("#3f5c7e", "#0a1326", 0.35 + 0.65 * cover)} /><path d={blobs([[540 + dx - r * 0.3, cy - r * 0.3, r * 0.18], [540 + dx + r * 0.2, cy + r * 0.26, r * 0.14], [540 + dx - r * 0.1, cy + r * 0.5, r * 0.1], [540 + dx + r * 0.36, cy - r * 0.28, r * 0.1]])} fill="#000000" opacity="0.16" /><circle cx={f1(540 + dx)} cy={cy} r={r * 1.035} fill="none" stroke="#fff6dc" strokeWidth={f1(1.6 + 4 * tot)} opacity={f1(2 + 7 * tot) / 10} />
        {gem > 0 && <g transform={at(540 - Math.sign(dx || 1) * r, cy - 4)}><circle cx={0} cy={0} r={f1(34 * gem)} fill="#fff8e2" opacity="0.6" /><path d={twinkle(0, 0, 96 * gem)} fill="#ffffff" /></g>}
        <Hills T={N} y={820} amp={26} d={0.4} k={k + "a"} seed={0.8} c="hillD" /><MosqueSil x={540} y={866} s={0.36} d={0.6} T={N} k={k + "ms"} t={t} /><Palm x={362} y={880} s={0.46} T={N} d={0.72} t={t} /><Palm x={726} y={880} s={0.4} T={N} d={0.7} t={t} i={3} /><Hills T={N} y={896} amp={12} d={0.85} k={k + "b"} seed={2.2} c="hillD" />
      </g>
    );
  }}</Night>
);

export default Eclipse;
