// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «haram» (صحن الحرم).
import React from "react";
import { R } from "../random.js";
import { archPath, blobs, f1, seq, W } from "../shapes.js";
import { hue, INK, isLight, lightC, mix } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Floor, litO, Minaret, Pigeons, sky, tone } from "../place-kit.jsx";

const Haram = ({ t, T, k }) => {
  const L = isLight(T), cx = 540, cy = 900, cs = L ? ["#fffdf6", "#2f3b3a", "#e6d6b6", "#6c8f86"] : [T.text, tone(T, 0.8), mix(T.text, tone(T, 0.3), 0.4), mix(T.soft, tone(T, 0.5), 0.4)], back = [[], [], [], []], front = [[], [], [], []];
  for (let i = 0; i < 150; i++) {
    const a = R(k, "a" + i) * Math.PI * 2 - t * (0.12 + R(k, "v" + i) * 0.05), rr = 0.5 + R(k, "r" + i) * 0.52, x = cx + Math.cos(a) * 340 * rr, y = cy + 22 + Math.sin(a) * 76 * rr, s = 0.8 + ((y - 830) / 160) * 0.4, c = R(k, "c" + i);
    (Math.sin(a) > 0 ? front : back)[c < 0.55 ? 0 : c < 0.72 ? 1 : c < 0.88 ? 2 : 3].push(`M${f1(x - 4 * s)} ${f1(y)} Q${f1(x - 4.6 * s)} ${f1(y - 15 * s)} ${f1(x)} ${f1(y - 15 * s)} Q${f1(x + 4.6 * s)} ${f1(y - 15 * s)} ${f1(x + 4 * s)} ${f1(y)} Z ` + blobs([[x, y - 18 * s, 3.2 * s]]));
  }
  const crowd = (l) => l.map((d, i) => <path key={i} d={d.join(" ")} fill={cs[i]} opacity={L ? 1 : 0.9} />);
  const st = hue(T, "cream", L ? 0.6 : 0.3), sh = L ? mix(st, INK, 0.3) : T.gold, marble = L ? hue(T, "#f7f1e2", 0.7) : mix(tone(T, 0.3), T.text, 0.35);
  return (
    <g>
      {sky(T, k, t, { moon: { x: 690, y: 140, r: 36, crescent: true }, glow: 0.6 })}
      {[40, 260, 820, 1040].map((x, i) => <Minaret key={i} x={x} y={580} h={i % 3 ? 330 : 370} T={T} d={L ? 0.5 : 0.2} />)}
      <rect x={-80} y={560} width={W + 160} height={262} fill={st} /><rect x={-80} y={552} width={W + 160} height={12} fill={lightC(T, st, 0.4)} /><path d={seq(39, (i) => `M${-70 + i * 30} 552 l0 -12 l6 -8 l6 8 l0 12 Z`).join(" ")} fill={lightC(T, st, 0.2)} />
      <path d={seq(18, (i) => archPath(-72 + i * 68, -28 + i * 68, 662, 614, 592) + " Z").join(" ")} fill={sh} opacity={L ? 0.8 : 0.3 + 0.1 * litO(k, 1, t)} /><rect x={-80} y={668} width={W + 160} height={8} fill={lightC(T, st, 0.4)} />
      <path d={seq(12, (i) => archPath(-64 + i * 100, 14 + i * 100, 822, 730, 692) + " Z").join(" ")} fill={sh} opacity={L ? 0.9 : 0.32 + 0.14 * litO(k, 2, t)} />
      {L && <path d={seq(12, (i) => archPath(-64 + i * 100, 14 + i * 100, 822, 730, 692)).join(" ")} fill="none" stroke={lightC(T, st, 0.5)} strokeWidth="5" />}
      <rect x={-80} y={820} width={W + 160} height={260} fill={marble} />
      <g fill="none" stroke={L ? hue(T, "stoneD", 0.6) : T.text} opacity={L ? 0.4 : 0.1} strokeWidth="2">{[190, 260, 330, 400, 480].map((r) => <ellipse key={r} cx={cx} cy={cy + 22} rx={r} ry={r * 0.224} />)}</g>
      <Glow id={k + "kg"} color={L ? "#ffffff" : T.glow} cx={cx} cy={820} r={360} o={0.4} />
      {crowd(back)}
      <path d={`M${cx - 108} ${cy + 2} L${cx - 108} ${cy - 10} L${cx + 40} ${cy + 8} L${cx + 128} ${cy - 16} L${cx + 128} ${cy - 5} L${cx + 40} ${cy + 20} Z`} fill={L ? "#fffaf0" : mix(T.text, tone(T, 0.3), 0.3)} />
      <path d={`M${cx - 100} ${cy - 6} L${cx - 100} ${cy - 210} L${cx + 40} ${cy - 230} L${cx + 120} ${cy - 206} L${cx + 120} ${cy - 12} L${cx + 40} ${cy + 10} Z`} fill="#101012" /><path d={`M${cx + 40} ${cy - 230} L${cx + 120} ${cy - 206} L${cx + 120} ${cy - 12} L${cx + 40} ${cy + 10} Z`} fill="#1d1d21" />
      <path d={`M${cx - 100} ${cy - 162} L${cx + 40} ${cy - 179} L${cx + 120} ${cy - 158} L${cx + 120} ${cy - 136} L${cx + 40} ${cy - 156} L${cx - 100} ${cy - 141} Z`} fill={L ? "#d9a63f" : T.gold} /><path d={`M${cx - 96} ${cy - 152} L${cx + 40} ${cy - 168} L${cx + 117} ${cy - 148}`} fill="none" stroke="#7a5514" strokeWidth="4" strokeDasharray="7 5" opacity="0.7" />
      <path d={seq(5, (i) => { const x = cx - 84 + i * 27; return `M${x} ${f1(cy - 126 - i * 3)} l14 -2 l0 14 l-14 2 Z`; }).join(" ")} fill={L ? "#d9a63f" : T.gold} opacity="0.5" />
      <path d={`M${cx + 66} ${cy - 124} L${cx + 98} ${cy - 115} L${cx + 98} ${cy - 44} L${cx + 66} ${cy - 51} Z`} fill={L ? "#e2b04a" : T.gold} /><path d={`M${cx + 82} ${cy - 118} L${cx + 82} ${cy - 49} M${cx + 70} ${cy - 96} L${cx + 94} ${cy - 90}`} stroke="#7a5514" strokeWidth="2" opacity="0.6" />
      {crowd(front)}
      <Floor T={T} k={k} t={t} kind="tiles" d={0.5} />
      <Pigeons k={k + "pg"} t={t} T={T} />
    </g>
  );
};

export default { C: Haram };
