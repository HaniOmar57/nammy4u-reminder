// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «fingerprint» (بصمة).
import React from "react";
import { random } from "../random.js";
import { clamp01, deg, ease, f1, octa, seq } from "../shapes.js";
import { isLight, pick } from "../colours.js";
import { at, dim, grow, Halo, Line, lit, metal, own, pop } from "../motif-kit.jsx";

const RIDGES = seq(24, (i) => { const r = 12 + i * 15.5, gaps = [[random("fp" + i) * 360, i < 1 ? 0 : 10 + random("fw" + i) * 20], [random("fh" + i) * 360, i > 4 && random("fq" + i) > 0.45 ? 9 + random("fv" + i) * 14 : 0]]; let d = "", pen = false; for (let j = 0; j <= 90; j++) { const g = j * 4, a = deg(g); if (gaps.some(([g0, gw]) => gw && Math.abs(((g - g0 + 540) % 360) - 180) < gw / 2)) { pen = false; continue; } const w = 1 + 0.03 * Math.sin(3 * a + i * 0.7); d += (pen ? "L" : "M") + f1(540 + Math.cos(a) * r * 0.82 * w) + " " + f1(500 + Math.sin(a) * r * w * (Math.sin(a) < 0 ? 1.1 : 0.96)) + " "; pen = true; } return d; });
const THUMB = "M330 1200 L336 640 C318 330 400 168 540 168 C680 168 762 330 744 640 L750 1200 Z";
const Fingerprint = ({ t, T, k }) => {
  const L = isLight(T), skin = own(T, "#e0ab80", 0.45), sd = dim(skin, 0.2), sl = lit(skin, 0.28), ink = dim(skin, 0.42), hot = own(T, "#3f8a82", 0.6), u = (t * 0.36) % 1.25, sy = 210 + clamp01(u) * 620, on = u < 1, ok = pop(t, 3.05, 0.6), p = ease(t / 1.8), M = metal(T);
  return (
    <g>
      <Halo T={T} k={k} y={500} r={560} />
      <defs><clipPath id={k + "th"}><path d={THUMB} /></clipPath><clipPath id={k + "sc"}><rect x={300} y={100} width={480} height={f1(Math.max(1, sy - 100))} /></clipPath></defs>
      <Line d="M250 300 L250 200 Q250 150 300 150 L380 150 M830 300 L830 200 Q830 150 780 150 L700 150 M250 720 L250 820 Q250 870 300 870 M830 720 L830 820 Q830 870 780 870" c={M.a} w={11} p={grow(t, 0.2, 1)} />
      <path d={THUMB} fill={skin} /><g clipPath={`url(#${k}th)`}><path d="M330 1200 L336 640 C318 330 400 168 500 172 C420 230 380 400 392 660 L396 1200 Z" fill={sd} opacity="0.6" /><path d="M700 330 C738 440 736 620 730 760 L712 760 C722 620 722 460 700 330 Z" fill={sl} opacity="0.8" /><Line d={RIDGES.join(" ")} c={ink} w={6} o={0.75} p={null} /><g clipPath={`url(#${k}sc)`}>{on && <Line d={RIDGES.join(" ")} c={hot} w={6.4} o={0.95} />}</g><path d="M340 852 Q540 890 740 852 M344 880 Q540 916 736 880" fill="none" stroke={sd} strokeWidth="5" /></g>
      {on && <g><defs><linearGradient id={k + "bm"} gradientUnits="userSpaceOnUse" x1="0" y1={f1(sy - 120)} x2="0" y2={f1(sy)}><stop offset="0" stopColor="#7fe0cf" stopOpacity="0" /><stop offset="1" stopColor="#7fe0cf" stopOpacity="0.5" /></linearGradient></defs><rect x={262} y={f1(sy - 120)} width={556} height={120} fill={`url(#${k}bm)`} /><rect x={250} y={f1(sy - 4)} width={580} height={8} rx={4} fill={pick(T, "#2fa392", "#8fe8d8")} /></g>}
      {ok > 0 && <g transform={at(776, 246, ok)}><path d={octa(0, 0, 74)} fill={own(T, "#4f9a5e", 0.6)} stroke={own(T, "#fbf3e2", 0.6)} strokeWidth="6" /><Line d="M-27 2 L-8 22 L29 -20" c="#ffffff" w={13} /></g>}
    </g>
  );
};

export default Fingerprint;
