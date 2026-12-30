// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «spiral» (حلزون ذهبي).
import React from "react";
import { blobs, f1, seq } from "../shapes.js";
import { hue } from "../colours.js";
import { at, Beams, blade, dim, grow, halfBlade, Halo, hero, Line, lit, Motes, o1, own, P, pop, rib } from "../motif-kit.jsx";
import { all, tile } from "../pattern-kit.jsx";

// the golden angle, as a sunflower keeps it
const SEEDS = seq(260, (i) => { const r = 11.6 * Math.sqrt(i + 0.6), a = i * 137.508; return [...P(r, a), 3.6 + r * 0.032, r, i]; }), SUNP = [all(21, (a) => blade(...P(150, a), a, 176, 46)), all(21, (a) => halfBlade(...P(150, a), a, 176, 46)), all(21, (a) => blade(...P(160, a), a, 146, 42), 8.6), all(21, (a) => halfBlade(...P(160, a), a, 146, 42), 8.6), all(21, (a) => rib(...P(165, a), a, 130), 8.6)];
const SEEDP = seq(6, (b) => blobs(SEEDS.filter((s) => Math.min(5, Math.floor(s[3] / 32)) === b).map(([x, y, r]) => [x, y, r])));
const Spiral = ({ t, T, k }) => {
  const H = hero(T), C = tile(T), y1 = own(T, "#f2b632", 0.6), y2 = own(T, "#f9cf57", 0.6), stem = hue(H, "leafD", 0.55), leaf = hue(H, "leaf", 0.5), sway = Math.sin(t * 0.9) * 1.6, arm = (t * 7) % 21, sc = [own(T, "#a9b04e", 0.5), own(T, "#c79a38", 0.5), own(T, "#b07a2e", 0.5), own(T, "#8f5a28", 0.5), own(T, "#744323", 0.5), own(T, "#5f351d", 0.5)];
  const big = ([x, y, a, l], i) => <g key={i} transform={at(x, y, pop(t, 0.2 + i * 0.15, 0.8), a + Math.sin(t * 1.1 + i) * 3)}><path d={blade(0, 0, 0, l, l * 0.36)} fill={leaf} /><path d={halfBlade(0, 0, 0, l, l * 0.36)} fill={stem} opacity="0.7" /><Line d={rib(0, 0, 0, l) + " " + seq(4, (j) => `M0 ${f1(-l * (0.2 + j * 0.16))} L${f1(l * 0.17)} ${f1(-l * (0.3 + j * 0.16))} M0 ${f1(-l * (0.2 + j * 0.16))} L${f1(-l * 0.17)} ${f1(-l * (0.3 + j * 0.16))}`).join(" ")} c={lit(leaf, 0.35)} w={4} o={0.8} /></g>;
  return (
    <g>
      <Halo T={T} k={k} y={470} r={600} /><Beams T={T} x={540} y={470} r1={360} r2={520} n={18} step={20} a0={t * 2} o={0.5 * grow(t, 0.8, 1)} t={t} />
      <g transform={`rotate(${f1(sway)} 540 1100)`}>
        <path d="M520 560 C508 760 530 900 516 1140 L566 1140 C572 900 552 760 562 560 Z" fill={stem} /><path d="M548 560 C540 760 560 900 552 1140 L566 1140 C572 900 552 760 562 560 Z" fill={leaf} opacity="0.8" />
        {[[534, 930, -62, 250], [548, 1000, 58, 270]].map(big)}
        <g transform={at(540, 470, 1, sway * 1.5)}>
          <g transform={at(0, 0, pop(t, 0.2, 1))}><path d={SUNP[0]} fill={y1} /><path d={SUNP[1]} fill={dim(y1, 0.2)} opacity="0.8" /></g><g transform={at(0, 0, pop(t, 0.4, 1))}><path d={SUNP[2]} fill={y2} /><path d={SUNP[3]} fill={y1} opacity="0.85" /><Line d={SUNP[4]} c={dim(y1, 0.28)} w={3} o={0.7} /></g>
          <circle cx={0} cy={0} r={194} fill={own(T, "#4d2c18", 0.45)} /><circle cx={0} cy={0} r={186} fill={own(T, "#6b4021", 0.45)} />
          <g transform={`rotate(${f1((1 - grow(t, 0.3, 2.2)) * -90)})`}>{SEEDP.map((d, b) => { const s = grow(t, 0.35 + b * 0.24, 0.7); return s > 0 && <path key={b} d={d} fill={sc[b]} opacity={o1(s)} />; })}
            {t > 1.6 && [0, 1, 2].map((q) => { const m = Math.floor(arm + q * 7) % 21; return <path key={q} d={blobs(SEEDS.filter((s) => s[4] % 21 === m && s[4] > 8).map(([x, y, r]) => [x, y, r * 1.12]))} fill={C.l} opacity="0.95" />; })}</g>
        </g>
      </g>
      <Motes T={T} k={k} t={t} y={820} w={760} h={680} n={20} />
    </g>
  );
};

export default Spiral;
