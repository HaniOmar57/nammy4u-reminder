// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «adhan» (صوت الأذان).
import React from "react";
import { R } from "../random.js";
import { box, f1, seq } from "../shapes.js";
import { hue, isLight, shadeC } from "../colours.js";
import { Bush, Glow, Moon, MosqueSil, Palm, Puff } from "../nature-kit.jsx";
import { grow, Gulls, hero, StarField, Wash } from "../motif-kit.jsx";
import { ark, garden, Tower } from "../mosque-kit.jsx";

// a hazy row of roofs, small domes and lit windows
const Town = ({ T, k, y, d = 0.35, n = 11, h = 120, c = "plaster" }) => {
  const L = isLight(T), a = hue(T, c, d), b = shadeC(T, a, 0.16), hs = seq(n, (i) => { const w = (1160 / n) * (1 + R(k, "tw" + i) * 0.35), x = -40 + (i * 1160) / n, H = h * (0.55 + R(k, "th" + i) * 0.75); return [x, w, H]; });
  return (
    <g>
      <path d={hs.map(([x, w, H]) => box(x, y - H, w, H + 40)).join(" ") + " " + hs.filter((_, i) => i % 3 === 1).map(([x, w, H]) => `M${f1(x + w * 0.2)} ${f1(y - H)} C${f1(x + w * 0.12)} ${f1(y - H - w * 0.34)} ${f1(x + w * 0.42)} ${f1(y - H - w * 0.42)} ${f1(x + w * 0.5)} ${f1(y - H - w * 0.56)} C${f1(x + w * 0.58)} ${f1(y - H - w * 0.42)} ${f1(x + w * 0.88)} ${f1(y - H - w * 0.34)} ${f1(x + w * 0.8)} ${f1(y - H)} Z`).join(" ")} fill={a} />
      <path d={hs.map(([x, w, H]) => box(x, y - H, w * 0.24, H + 40)).join(" ")} fill={b} opacity="0.6" />
      <path d={hs.flatMap(([x, w, H], i) => seq(Math.max(1, Math.floor((H - 24) / 44)), (r) => seq(2, (q) => (R(k, "wn" + i + r + q) > 0.3 ? ark(x + w * (0.34 + q * 0.32), x + w * (0.34 + q * 0.32) + 13, y - H + 44 + r * 44, y - H + 30 + r * 44, y - H + 22 + r * 44) : "")).join(" "))).join(" ")} fill={L ? hue(T, "navy", d) : T.gold} opacity={L ? 0.55 : 0.6} />
    </g>
  );
};
const Adhan = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), p = grow(t, 0, 1.2), cy = 300, c = L ? "#d99a34" : T.gold;
  const arc = (r, q) => { const a = 0.62, x = Math.cos(a) * r, y = Math.sin(a) * r; return `M${f1(540 + q * x)} ${f1(cy - y)} A${f1(r)} ${f1(r)} 0 0 ${q > 0 ? 1 : 0} ${f1(540 + q * x)} ${f1(cy + y)}`; };
  return (
    <g>
      {L ? <Wash k={k} y0={60} y1={720} y2={1060} c="#fbd9ab" o={0.85} /> : <StarField T={T} k={k} t={t} n={56} big={7} y1={640} />}
      <Glow id={k + "g"} color={L ? "#ffd98a" : T.gold} cx={540} cy={cy} r={520} o={L ? 0.95 : 0.42} />
      {L ? <Puff T={T} x={170 + t * 7} y={560} s={1.2} /> : <Moon x={846} y={250} r={46} T={T} k={k} />}
      {seq(5, (i) => { const u = (t * 0.26 + i / 5) % 1, r = 96 + u * 430, o = Math.min(1, u * 6) * (1 - u) * p; return <path key={i} d={arc(r, 1) + " " + arc(r, -1)} fill="none" stroke={c} strokeWidth={f1(11 - u * 7)} strokeLinecap="round" opacity={f1(o * 95) / 100} />; })}
      <Gulls T={T} k={k} t={t} n={5} y={190} spread={280} s={1.3} />
      <Town T={T} k={k + "t1"} y={850} d={0.2} n={9} h={170} c="cream" /><Town T={T} k={k + "t2"} y={920} d={0.42} n={8} h={150} />
      <g transform={`translate(0 ${f1((1 - p) * 120)})`} opacity={p}><Tower x={540} y={962} s={0.87} T={T} k={k} t={t} /></g>
      <MosqueSil x={250} y={962} s={0.42} d={0.5} T={H} k={k + "m"} t={t} />
      {garden(T, k, t)}<Palm x={742} y={964} s={0.72} T={H} d={0.62} t={t} /><Palm x={818} y={968} s={0.54} T={H} d={0.62} t={t} i={2} /><Bush x={420} y={966} s={0.8} T={H} d={0.62} /><Bush x={930} y={968} s={0.9} T={H} d={0.62} />
    </g>
  );
};

export default Adhan;
