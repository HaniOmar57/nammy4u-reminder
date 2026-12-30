// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «chains» (سلسلة تنكسر).
import React from "react";
import { R } from "../random.js";
import { deg, ease, easeOut, f1, seq, twinkle } from "../shapes.js";
import { pick } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { at, Beams, Bird, Halo, metal, Motes, own, pop } from "../motif-kit.jsx";

// a chain as a row of links: every other link is seen from its edge
const Links = ({ pts, T }) => {
  const c = own(T, "#7f8b92", 0.35), d = own(T, "#4f5a61", 0.25), l = own(T, "#cfd8dc", 0.5);
  return <g>{[1, 0].map((e) => pts.map(([x, y, a], i) => (i % 2 === e) && <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})`}>{e ? <g><path d="M-46 -9 Q-50 0 -46 9 L46 9 Q50 0 46 -9 Z" fill={d} /><path d="M-44 -8 L44 -8 L44 -2 L-44 -2 Z" fill={c} /></g> : <g><path d="M-26 -27 L26 -27 C62 -27 62 27 26 27 L-26 27 C-62 27 -62 -27 -26 -27 Z" fill="none" stroke={d} strokeWidth="21" /><path d="M-26 -27 L26 -27 C62 -27 62 27 26 27 L-26 27 C-62 27 -62 -27 -26 -27 Z" fill="none" stroke={c} strokeWidth="13" /><path d="M-26 -31 L26 -31 C46 -31 54 -16 54 -4" fill="none" stroke={l} strokeWidth="5" strokeLinecap="round" /></g>}</g>))}</g>;
};
const HANGS = [86, 84, 80, 66, 58.5, 51, 43.6, 36, 28.7, 21.3, 14];
const Chains = ({ t, T, k }) => {
  const cut = 1.35, v = t - cut, len = 72, my = 533, fr = v > 0 ? easeOut(v / 0.9) : 0, shake = v < 0 ? Math.sin(t * 34) * 4 * ease((t - 0.6) / 0.7) : 0;
  const half = (q) => { let x = 540 - q * 505, y = -35; return HANGS.map((a0, i) => { const lag = Math.max(0, v - i * 0.04), sw = v > 0 ? Math.exp(-lag * 1.15) * Math.cos(lag * (3.4 - i * 0.07)) : 1, rest = 90.5 - i * 0.4 + Math.sin(t * 1.3 - i * 0.3) * 0.5, a = v > 0 ? rest + (a0 - rest) * sw : a0, r = deg(a), px = x + Math.cos(r) * len * 0.5 * q, py = y + Math.sin(r) * len * 0.5 + shake * (i / 11); x += Math.cos(r) * len * q; y += Math.sin(r) * len; return [px, py, q > 0 ? a : 180 - a]; }); };
  const bit = (i) => { const a = deg(-160 + i * 28), sp = 260 + R(k, "sp" + i) * 300; return [540 + Math.cos(a) * sp * v, my + Math.sin(a) * sp * v + 620 * v * v, v * (200 + R(k, "sr" + i) * 300) * (i % 2 ? 1 : -1)]; };
  return (
    <g>
      <Halo T={T} k={k} y={500} r={380 + 240 * fr} o={0.45 + 0.55 * fr} />{fr > 0 && <Beams T={T} x={540} y={my} r1={120 + 60 * fr} r2={120 + 420 * fr} n={16} step={22.5} o={0.85 * fr} t={t} w={4} />}
      {fr > 0 && <g><Glow id={k + "b"} color={pick(T, "#fff3c8", "#ffe9b0")} cx={540} cy={my} r={300} o={0.95 * fr} />{(() => { const M = metal(T), q = pop(t, cut + 0.15, 0.9), f = Math.sin(t * 11), up = ease((v - 0.35) / 2.4); return <g transform={at(540 + up * 130, my - up * 250 + Math.sin(t * 2) * 8 * up, Math.max(0, q) * (1.25 - up * 0.1), -18 * up)}><Bird T={T} f={f} c={own(T, "#fffaf0", 0.65)} c2={own(T, "#b9cfd6", 0.5)} beak={M.a} /></g>; })()}</g>}
      <Links pts={half(1)} T={T} /><Links pts={half(-1)} T={T} />
      {v < 0 ? <g transform={`translate(540 ${f1(my + shake)})`}><path d="M-34 -30 L34 -30 C74 -30 74 30 34 30 L-34 30 C-74 30 -74 -30 -34 -30 Z" fill="none" stroke={own(T, "#4f5a61", 0.25)} strokeWidth="23" /><path d="M-34 -30 L34 -30 C74 -30 74 30 34 30 L-34 30 C-74 30 -74 -30 -34 -30 Z" fill="none" stroke={own(T, "#7f8b92", 0.35)} strokeWidth="15" />{t > 0.7 && <path d="M4 -46 L-8 -30 L6 -22 L-6 -8" fill="none" stroke={pick(T, "#ffd97c", T.gold)} strokeWidth="6" strokeLinecap="round" opacity={f1(ease((t - 0.7) / 0.6) * 10) / 10} />}</g>
        : v < 1.6 && seq(7, (i) => { const [x, y, a] = bit(i); return y < 1200 && <path key={i} d={i % 2 ? "M-26 -8 L20 -10 Q30 0 18 10 L-24 8 Z" : "M-20 14 C-34 -4 -16 -26 8 -22 L14 -8 C-4 -12 -14 0 -6 8 Z"} transform={at(x, y, 1, a)} fill={own(T, i % 3 ? "#7f8b92" : "#cfd8dc", 0.4)} />; })}
      {v > 0 && <path d={seq(10, (i) => { const a = deg(i * 36 + 12), q = easeOut(v / 1.1); return twinkle(540 + Math.cos(a) * (90 + 250 * q), my + Math.sin(a) * (70 + 210 * q), 18 * (1 - q * 0.45) * (0.55 + 0.45 * Math.abs(Math.sin(t * 2.2 + i)))); }).join(" ")} fill={pick(T, "#fffbe8", T.text)} />}
      <Motes T={T} k={k} t={t} y={860} w={560} h={620} n={22} o={0.85 * fr} />
    </g>
  );
};

export default Chains;
