// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «secret» (صدقة بالسر).
import React from "react";
import { blobs, box, ease, f1, octa, seq, twinkle } from "../shapes.js";
import { hue, mix } from "../colours.js";
import { Bush, Glow, Palm } from "../nature-kit.jsx";
import { arc, at, bite, dim, grow, Lantern, Line, Night, StarField } from "../motif-kit.jsx";

const Secret = ({ t, T, k }) => {
  const go = ease((t - 0.6) / 1.5), done = grow(t, 2.1, 0.7);
  return (
    <Night T={T} k={k} t={t} r={410} cy={560}>{(N) => {
      const full = N === T, w1 = mix(hue(N, "plaster", 0.4), "#c9945a", 0.46), w2 = dim(w1, 0.3), wl = mix(w1, "#ffe2a8", 0.32), wood = mix(hue(N, "wood", 0.3), "#8f5a32", 0.5), y0 = full ? 330 : 372, env = mix("#f6ead0", N.sky[2], 0.12);
      return (
        <g>
          <StarField T={N} k={k} t={t} n={50} big={6} y0={full ? 40 : 150} y1={y0 + 20} /><g transform={at(760, full ? 190 : 262, 0.32, Math.sin(t * 0.5) * 3)}><path d={bite(150, 131, -42, -20)} fill={N.gold} /></g>{full ? <Palm x={150} y={900} s={1.5} T={N} d={0.6} t={t} /> : <Palm x={250} y={880} s={1.3} T={N} d={0.6} t={t} />}
          <path d={box(-90, y0, 1260, 520)} fill={w1} /><path d={box(-90, y0 - 14, 1260, 22)} fill={wl} /><path d={seq(23, (i) => `M${-80 + i * 56} ${y0 - 14} L${-80 + i * 56} ${y0 - 34} Q${-58 + i * 56} ${y0 - 64} ${-36 + i * 56} ${y0 - 34} L${-36 + i * 56} ${y0 - 14} Z`).join(" ")} fill={wl} /><Line d={seq(9, (i) => `M${190 + ((i * 263) % 720)} ${y0 + 60 + ((i * 97) % 380)} l${34 + (i % 3) * 12} 0`).join(" ")} c={w2} w={4} o={0.6} />
          <Glow id={k + "wl"} color="#ffc766" cx={352} cy={600} r={260} o={0.6} />
          <path d={arc(402, 678, 850, 560, 430) + " Z"} fill={w2} /><path d={arc(424, 656, 850, 566, 458) + " Z"} fill="#ffd981" />
          <path d={`M424 838 L424 566 C424 462 511 487 540 458 C569 487 656 462 656 566 L656 838 Z`} fill={wood} /><path d="M424 838 L424 566 C424 462 511 487 540 458 L540 838 Z" fill={dim(wood, 0.16)} /><Line d="M540 462 L540 838" c={dim(wood, 0.45)} w={5} />
          <path d={[[446, 590, 76, 100], [558, 590, 76, 100], [446, 712, 76, 104], [558, 712, 76, 104]].map((q) => box(...q)).join(" ")} fill={dim(wood, 0.32)} /><path d={[[484, 640], [596, 640], [484, 764], [596, 764]].map(([x, y]) => octa(x, y, 27)).join(" ")} fill={mix(N.gold, wood, 0.25)} /><path d={blobs([[526, 700, 8], [554, 700, 8]])} fill={N.gold} /><Line d={arc(413, 667, 850, 562, 444)} c={wl} w={18} />
          <Lantern x={352} y={540} s={1.15} T={T} k={k} t={t} />
          <path d="M-90 850 L1170 850 L1170 1300 L-90 1300 Z" fill={mix(hue(N, "stone", 0.45), "#c9945a", 0.16)} /><path d={box(380, 850, 320, 14)} fill={wl} /><Line d="M-90 904 L1170 904 M300 864 L240 1000 M780 864 L840 1000" c={w2} w={3} o={0.5} /><Glow id={k + "dg"} color="#ffd981" cx={540} cy={856} r={170} o={0.55 + 0.35 * done} />
          <defs><clipPath id={k + "en"}><rect x={300} y={852} width={480} height={300} /></clipPath></defs>
          <g clipPath={`url(#${k}en)`}><g transform={`translate(${f1(548 + (1 - go) * 40)} ${f1(872 + (1 - go) * 120)}) rotate(${f1(-4 + (1 - go) * 10)})`} opacity={grow(t, 0.3, 0.4)}><path d="M-82 -34 L82 -34 L96 36 L-96 36 Z" fill="#000000" opacity="0.25" transform="translate(6 7)" /><path d="M-82 -34 L82 -34 L96 36 L-96 36 Z" fill={env} /><path d="M-96 36 L0 -8 L96 36 M-82 -34 L0 14 L82 -34" fill="none" stroke={mix(env, "#8a6a3c", 0.45)} strokeWidth="4" /><path d={octa(0, 12, 13)} fill="#b5402f" /></g></g>
          <path d={[[430, 900, 15], [664, 912, 18], [540, 940, 13], [484, 930, 10], [612, 884, 11]].map(([x, y, r], i) => twinkle(x, y - done * 26, r * done * (0.5 + 0.5 * Math.abs(Math.sin(t * 1.8 + i * 1.3))))).join(" ")} fill="#fff0c0" /><Bush x={760} y={862} s={0.9} T={N} d={0.55} />
        </g>
      );
    }}</Night>
  );
};

export default Secret;
