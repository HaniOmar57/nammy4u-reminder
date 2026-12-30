// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «bridge» (جسر).
import React from "react";
import { R } from "../random.js";
import { blobs, box, clamp01, ease, f1, seq } from "../shapes.js";
import { hue, isLight, mix, pick, shadeC } from "../colours.js";
import { Bush, Glow, Hills, Moon, Puff, Sun, Tree } from "../nature-kit.jsx";
import { crest, Gulls, hero, Line, Motes, own, Wash, wave } from "../motif-kit.jsx";

const Bridge = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), go = ease((t - 0.2) / 2.2), st = own(T, "#d9c59b", 0.1), sd = own(T, "#a8936a", 0.08), sl = own(T, "#f3e6c6", 0.14), wtr = (u) => mix(hue(T, "water", 0.35), hue(T, "waterD", 0.75), u);
  const deck = (x) => 600 - Math.sin(clamp01((x - 236) / 608) * Math.PI) * 74, xs = seq(20, (i) => 236 + i * 32), under = (x) => { const q = ((x - 262) % 278) / 278; return x < 262 || x > 818 ? 1000 : q < 0.12 || q > 0.88 ? 1000 : 690 - 0; };
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={640} y2={1080} c="#d3e4e6" o={0.8} />}<Glow id={k + "g"} color={pick(T, "#ffd98a", T.gold)} cx={900} cy={330} r={480} o={pick(T, 0.95, 0.5)} />{L ? <Sun x={880} y={310} r={72} T={T} k={k} /> : <Moon x={880} y={310} r={58} T={T} k={k} />}
      <Puff T={T} x={190 + t * 6} y={310} s={1.4} c="#eef0ec" c2="#cfd3cf" /><Puff T={T} x={560 + t * 5} y={250} s={1} /><Gulls T={T} k={k} t={t} n={4} y={260} spread={130} s={1.25} />
      <Hills T={T} y={640} amp={36} d={0.14} k={k + "a"} seed={0.5} c="hillD" /><Hills T={T} y={700} amp={14} d={0.3} k={k + "b"} seed={2.1} c="hill" />
      <path d={wave(760, 7, 120, t * 0.9)} fill={wtr(0.2)} /><path d={wave(828, 10, 150, t * 1.1 + 1)} fill={wtr(0.5)} /><Line d={crest(828, 10, 150, t * 1.1 + 1)} c={L ? "#ffffff" : T.text} w={4} o={L ? 0.6 : 0.25} /><path d={wave(912, 13, 170, t * 1.3 + 2)} fill={wtr(0.8)} /><Line d={crest(912, 13, 170, t * 1.3 + 2)} c={L ? "#ffffff" : T.text} w={5} o={L ? 0.6 : 0.25} />
      <defs><clipPath id={k + "bc"}><rect x={200} y={300} width={Math.max(0.1, 690 * go)} height={620} /></clipPath></defs>
      <g clipPath={`url(#${k}bc)`}>
        <path d={`M232 600 ${xs.map((x) => `L${x} ${f1(deck(x))}`).join(" ")} L848 600 L848 860 L790 860 L790 742 A104 104 0 0 0 582 742 L582 880 L498 880 L498 742 A104 104 0 0 0 290 742 L290 860 L232 860 Z`} fill={st} />
        <path d="M290 860 L290 742 A104 104 0 0 1 498 742 L498 880 M582 880 L582 742 A104 104 0 0 1 790 742 L790 860" fill="none" stroke={sd} strokeWidth="26" /><path d="M290 860 L290 742 A104 104 0 0 1 498 742 L498 880 M582 880 L582 742 A104 104 0 0 1 790 742 L790 860" fill="none" stroke={sl} strokeWidth="22" strokeDasharray="26 5" />
        <Line d={seq(14, (i) => { const x = 252 + i * 44, y = deck(x) + 44 + (i % 3) * 26; return `M${x} ${f1(y)} l${26 + (i % 2) * 8} 0`; }).join(" ")} c={sd} w={4} o={0.7} />
        <path d={`M218 604 ${xs.map((x) => `L${x} ${f1(deck(x) + 2)}`).join(" ")} L862 604 L862 582 ${xs.slice().reverse().map((x) => `L${x} ${f1(deck(x) - 20)}`).join(" ")} L218 582 Z`} fill={sl} /><path d={xs.filter((_, i) => i % 2 === 0).map((x) => box(x - 7, deck(x) - 62, 14, 44)).join(" ")} fill={st} /><path d={`M226 ${552 - 8} ${xs.map((x) => `L${x} ${f1(deck(x) - 70)}`).join(" ")} L854 544 L854 558 ${xs.slice().reverse().map((x) => `L${x} ${f1(deck(x) - 56)}`).join(" ")} L226 558 Z`} fill={sl} />
      </g>
      <path d="M-90 590 Q80 566 214 588 Q262 610 254 700 Q250 830 300 960 L330 1200 L-90 1200 Z" fill={hue(H, L ? "#c9b48c" : "earth", 0.6)} /><path d="M-90 590 Q80 566 214 588 Q244 602 250 626 Q100 600 -90 626 Z" fill={hue(H, L ? "#b7b07f" : "olive", 0.55)} /><Line d="M120 700 q24 34 6 76 q30 28 18 74 M20 760 q28 26 10 70" c={shadeC(H, hue(H, "earth", 0.6), 0.3)} w={4} o={0.6} />
      <path d="M1170 590 Q1000 566 866 588 Q818 610 826 700 Q830 830 780 960 L750 1200 L1170 1200 Z" fill={hue(H, "grassD", 0.6)} /><path d="M1170 590 Q1000 566 866 588 Q836 602 830 626 Q980 600 1170 626 Z" fill={hue(H, "leafL", 0.55)} />
      <Line d="M96 590 L96 470 M96 520 L58 474 M96 506 L132 456 M96 488 L78 446" c={hue(H, "trunk", 0.62)} w={11} /><Tree x={940} y={592} s={0.72} T={H} d={0.62} t={t} /><Tree x={1040} y={596} s={0.56} T={H} d={0.58} t={t} i={2} /><Bush x={880} y={594} s={0.62} T={H} d={0.6} /><path d={blobs(seq(9, (i) => [880 + R(k, "f" + i) * 180, 630 + R(k, "g" + i) * 60, 6]))} fill={own(T, "#f0a08c", 0.4)} />
      <Motes T={T} k={k} t={t} x={880} y={600} w={360} h={330} n={16} />
    </g>
  );
};

export default Bridge;
