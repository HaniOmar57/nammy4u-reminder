// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «wall» (بنيان مرصوص).
import React from "react";
import { box, clamp01, ease, easeOut, f1, octa, seq } from "../shapes.js";
import { hue, mix } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { at, Beams, blade, dim, Foot, grow, Halo, hero, lit, metal, Motes, own, pop } from "../motif-kit.jsx";

// brick upon brick; the last one fills its place and the wall lights up
const Wall = ({ t, T, k }) => {
  const C = [own(T, "#d08a58", 0.34), own(T, "#c57a4a", 0.32), own(T, "#dda06c", 0.36), own(T, "#b96e42", 0.3)], ln = own(T, "#f0dcb4", 0.3), M = metal(T), W = 152, H = 82, rows = 7, y0 = 876, bricks = [];
  for (let r = 0; r < rows; r++) for (let i = 0; i < (r % 2 ? 6 : 5); i++) { const half = r % 2 && (i === 0 || i === 5), x = 540 + (i - (r % 2 ? 2.5 : 2)) * W + (half ? (i ? -W / 4 : W / 4) : 0); bricks.push({ r, i, x, y: y0 - r * H, w: half ? W / 2 : W, key: r === 4 && i === 2, n: bricks.length }); }
  const end = 0.2 + bricks.length * 0.055 + 0.5, fit = end + 0.35, done = grow(t, fit + 0.35, 1.2);
  const one = (b) => {
    const s = b.key ? fit : 0.2 + b.n * 0.055, u = clamp01((t - s) / (b.key ? 0.55 : 0.42)); if (!u) return null;
    const dy = b.key ? -(1 - ease(u)) * 330 : -(1 - easeOut(u)) * 120, w = b.w - 9, h = H - 9, c = b.key ? mix(M.a, "#ffe3a0", 0.25 * done) : C[(b.r * 3 + b.i * 2 + ((b.r * b.i) % 3)) % 4], x = b.x - w / 2, y = b.y - h + dy;
    return <g key={b.n} opacity={f1(clamp01(u * 3) * 10) / 10}><path d={box(x, y, w, h)} fill={c} /><path d={box(x, y + h - 14, w, 14) + " " + box(x, y, 12, h)} fill={dim(c, 0.3)} opacity="0.6" /><path d={box(x + 12, y, w - 12, 8)} fill={lit(c, 0.35)} opacity="0.8" />{b.key && <path d={octa(b.x, b.y - h / 2 + dy, 24)} fill={M.l} />}</g>;
  };
  return (
    <g>
      <Halo T={T} k={k} y={540} r={540} /><Beams T={T} x={540} y={y0 - 4 * H - H / 2} r1={330} r2={330 + 190 * done} n={16} step={22.5} o={0.8 * done} t={t} w={5} /><Foot x={540} y={884} rx={410} ry={18} o={0.2} />
      <path d={bricks.filter((b) => !b.key && t > 0.55 + b.n * 0.055).map((b) => box(b.x - b.w / 2, b.y - H, b.w, H)).join(" ")} fill={ln} />
      {bricks.filter((b) => !b.key).map(one)}{bricks.filter((b) => b.key).map(one)}
      {done > 0 && <g><Glow id={k + "wk"} color="#ffe39a" cx={540} cy={y0 - 4 * H - H / 2} r={300} o={0.7 * done} /></g>}
      {seq(7, (i) => { const x = 250 + i * 97, g = pop(t, fit + 0.6 + i * 0.08, 0.7); return <g key={i} transform={at(x, y0 - rows * H + 2, g, Math.sin(t + i) * 3)}><path d={blade(0, 0, -34, 44, 10) + " " + blade(0, 0, 30, 48, 10)} fill={hue(hero(T), "leafD", 0.6)} /><path d={blade(0, 0, -2, 58, 11)} fill={hue(hero(T), "leaf", 0.6)} /></g>; })}
      <Motes T={T} k={k} t={t} y={800} w={760} h={640} n={20} o={0.4 + 0.5 * done} />
    </g>
  );
};

export default Wall;
