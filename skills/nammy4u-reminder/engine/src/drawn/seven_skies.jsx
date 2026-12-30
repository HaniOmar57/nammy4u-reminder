// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «seven_skies» (سبع سماوات).
import React from "react";
import { R } from "../random.js";
import { blobs, deg, f1, seq, twinkle } from "../shapes.js";
import { mix } from "../colours.js";
import { Hills, MosqueSil, Palm, Puff } from "../nature-kit.jsx";
import { at, Beams, grow, Halo, hero, metal, o1, own, P, pop } from "../motif-kit.jsx";

// seven heavens, one above the other; the nearest is adorned with stars
const VAULTS = seq(7, (i) => { const rx = 122 + i * 62, ry = rx * 1.26, on = (u, d) => { const a = deg(-90 + u * 180), x = Math.sin(a) * (rx - d), y = -Math.cos(a) * (ry - d * 1.26); return [x, y]; }; return { fill: `M${-rx} 0 A${rx} ${f1(ry)} 0 0 1 ${rx} 0 Z`, line: `M${-rx} 0 A${rx} ${f1(ry)} 0 0 1 ${rx} 0`, inner: `M${-(rx - 9)} 0 A${rx - 9} ${f1(ry - 11)} 0 0 1 ${rx - 9} 0`, dots: seq(9 + i * 3, (j) => { const [x, y] = on((j + 0.5) / (9 + i * 3), 34); return i % 2 ? blobs([[x, y, 6.5]]) : `M${f1(x)} ${f1(y - 11)} L${f1(x + 7)} ${f1(y)} L${f1(x)} ${f1(y + 11)} L${f1(x - 7)} ${f1(y)} Z`; }).join(" ") }; });
const SevenSkies = ({ t, T, k }) => {
  const M = metal(T), col = ["#152f59", "#21507f", "#2f7898", "#53a0ae", "#8cc3bd", "#cfe0c2", "#f7e6b4"].map((c) => own(T, c, 0.62)), wave = (t * 1.5) % 9;
  return (
    <g>
      <Halo T={T} k={k} y={420} r={640} /><Beams T={T} x={540} y={900} r1={690} r2={860} n={11} a0={-60} step={12} o={0.55 * grow(t, 2, 0.8)} t={t} />
      <g transform="translate(540 900)">
        {seq(7, (q) => { const i = 6 - q, g = VAULTS[i], s = pop(t, 0.1 + i * 0.27, 0.7), v = t > 2.6 ? Math.max(0, 1 - Math.abs(wave - i - 1)) : 0; return s > 0 && <g key={i} transform={at(0, 0, 0.72 + 0.28 * s)} opacity={o1(s * 1.5)}><path d={g.fill} fill={mix(col[i], "#fff6d8", 0.3 * v)} /><path d={g.dots} fill={i > 4 ? M.a : mix(col[i], "#fff3cf", 0.72)} opacity={i ? 0.95 : 0} /><path d={g.line} fill="none" stroke={M.d} strokeWidth="9" /><path d={g.line} fill="none" stroke={M.a} strokeWidth="5" /></g>; })}
        <g opacity={o1(grow(t, 0.3, 0.6))}>
          <path d={blobs(seq(16, (i) => { const [x, y] = P(40 + R(k, "sr" + i) * 72, -78 + R(k, "sa" + i) * 156); return [x, y * 1.2, 1.8 + R(k, "sz" + i) * 1.6]; }))} fill="#fff6dc" opacity={f1(6 + 3 * Math.sin(t * 2.4)) / 10} />{[[-56, -62], [58, -44], [30, -112], [-22, -118], [70, -14]].map(([x, y], i) => <path key={i} d={twinkle(x, y, 12 * (0.75 + 0.25 * Math.sin(t * 2.6 + i * 2)))} fill="#fff1c0" />)}
        </g>
      </g>
      <Hills T={hero(T)} y={896} amp={12} d={0.55} k={k + "a"} seed={1.1} c="hill" /><MosqueSil x={540} y={900} s={0.2} d={0.75} T={hero(T)} k={k + "ms"} t={t} /><Palm x={470} y={904} s={0.24} T={hero(T)} d={0.7} t={t} /><Palm x={616} y={904} s={0.2} T={hero(T)} d={0.7} t={t} i={2} />
      <Hills T={hero(T)} y={924} amp={10} d={0.65} k={k + "b"} seed={2.6} c="hillD" /><Puff T={T} x={96 + t * 4} y={866} s={1.05} /><Puff T={T} x={994 - t * 4} y={852} s={1.15} />
    </g>
  );
};

export default SevenSkies;
