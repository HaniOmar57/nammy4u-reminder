// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «fire» (نار).
import React from "react";
import { R } from "../random.js";
import { blobs, f1, seq } from "../shapes.js";
import { isLight, mix, pick } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { at, dim, grow, Line, lit, o1, own } from "../motif-kit.jsx";

// a fire of logs
// one sheet of flame: tongues that lean and lick, round between them, sharp at the tip
const sheet = (tg, base) => { const n = tg.length, x0 = tg[0][0] - tg[0][2], x1 = tg[n - 1][0] + tg[n - 1][2]; let d = `M${f1(x0)} ${base}`, px = x0, py = base; tg.forEach(([x, h, w, s], i) => { const nx = i < n - 1 ? (x + tg[i + 1][0]) / 2 : x1, ny = i < n - 1 ? base - Math.min(h, tg[i + 1][1]) * 0.42 : base, tx = x + s, ty = base - h; d += ` C${f1(px - w * (i ? 0 : 0.5))} ${f1(py - h * 0.34)} ${f1(tx - w * 0.75)} ${f1(ty + h * 0.34)} ${f1(tx)} ${f1(ty)} C${f1(tx + w * 0.12)} ${f1(ty + h * 0.3)} ${f1(nx + (i < n - 1 ? 0 : w * 0.5))} ${f1(ny - h * 0.24)} ${f1(nx)} ${f1(ny)}`; px = nx; py = ny; }); return d + ` Q540 ${base + 46} ${f1(x0)} ${base} Z`; };
const FLAMES = [["#d8431f", 1, 0, [[392, 300, 54], [464, 470, 60], [548, 640, 72], [634, 440, 58], [700, 270, 50]]], ["#f4722b", 0.86, 1.3, [[404, 268, 50], [476, 420, 56], [546, 560, 64], [622, 400, 54], [686, 236, 46]]], ["#fca63a", 0.74, 2.4, [[432, 240, 46], [500, 360, 50], [560, 460, 54], [628, 280, 46]]], ["#ffd463", 0.6, 3.6, [[462, 200, 42], [534, 330, 48], [600, 230, 42]]], ["#fff3bd", 0.42, 4.6, [[504, 160, 36], [562, 210, 38]]]];
const Log = ({ T, x, y, l, r, s = 1, i }) => { const c = own(T, "#7a4d2e", 0.4), d = dim(c, 0.36); return <g transform={at(x, y, s, r)}><path d={`M${-l} -27 L${l} -27 L${l} 27 L${-l} 27 Z`} fill={c} /><path d={`M${-l} 8 L${l} 8 L${l} 27 L${-l} 27 Z`} fill={d} opacity="0.8" /><Line d={`M${-l + 30} -12 L${-l + 120} -14 M${-l + 150} -4 L${l - 90} -8 M${-l + 60} 12 L${l - 40} 14`} c={d} w={4} o={0.8} /><path d={blobs([[l, 0, 13, 27]])} fill={own(T, "#d9a66c", 0.45)} /><path d={blobs([[l, 0, 8, 17]])} fill="none" stroke={d} strokeWidth="3" /><path d={blobs([[l, 0, 3, 6]])} fill={d} />{i !== 2 && <path d={`M${-l + 90} -27 L${l - 70} -27 L${l - 110} -17 L${-l + 140} -18 Z`} fill="#ff8a2e" opacity="0.8" />}</g>; };
const Fire = ({ t, T, k }) => {
  const L = isLight(T), base = 842, p = 0.35 + 0.65 * grow(t, 0, 1.1), b = 0.92 + 0.05 * Math.sin(t * 9) + 0.03 * Math.sin(t * 23), stone = own(T, "#a99c8a", 0.2);
  return (
    <g>
      <Glow id={k + "g"} color={L ? "#ffb072" : "#ff7a2e"} cx={540} cy={650} r={620} o={(L ? 0.85 : 0.62) * b * p} /><Glow id={k + "g2"} color="#ffd98a" cx={540} cy={690} r={330} o={0.8 * b * p} />
      <ellipse cx={540} cy={900} rx={390} ry={40} fill={L ? "#c79a6a" : "#3a1d10"} opacity="0.55" /><ellipse cx={540} cy={894} rx={300} ry={27} fill="#ffb259" opacity={f1(4.5 * b) / 10} />
      {seq(4, (i) => { const u = (t * 0.16 + i / 4) % 1; return <circle key={i} cx={f1(560 + Math.sin(u * 5 + i * 2) * 46 + u * 60)} cy={f1(330 - u * 330)} r={f1(26 + u * 62)} fill={pick(T, "#9a8a7a", "#8a7a78")} opacity={f1(Math.sin(Math.PI * u) * 1.6) / 10} />; })}
      {[[268, 868, 50, 34], [350, 846, 40, 28], [742, 848, 42, 30], [820, 870, 52, 34]].map(([x, y, rx, ry], i) => <g key={i}><path d={blobs([[x, y, rx, ry]])} fill={stone} /><path d={blobs([[x + rx * 0.1, y - ry * 0.3, rx * 0.72, ry * 0.5]])} fill={lit(stone, 0.28)} opacity="0.7" /></g>)}
      <Log T={T} x={470} y={846} l={176} r={-15} i={0} /><Log T={T} x={614} y={846} l={176} r={195} i={1} />
      {FLAMES.map(([c, amp, ph, tg], i) => <path key={i} d={sheet(tg.map(([x, h, w], j) => { const f = 0.86 + 0.1 * Math.sin(t * (6.3 + (j % 3) * 1.3) + ph + j * 2.1) + 0.06 * Math.sin(t * 13.7 + ph * 2 + j); return [x + Math.sin(t * 2.1 + j + ph) * 6, h * f * p, w, (Math.sin(t * 3.1 + ph + j * 1.4) * 24 + Math.sin(t * 5.7 + j) * 10) * amp]; }), base)} fill={c} />)}
      {seq(5, (i) => { const u = (t * 0.85 + R(k, "lf" + i)) % 1, s = (1 - u) * (0.7 + R(k, "ls" + i) * 0.7); return <path key={i} d="M0 -46 C14 -18 22 0 16 18 C10 32 -10 32 -16 18 C-22 2 -10 -14 0 -46 Z" transform={at(540 + (R(k, "lx" + i) - 0.5) * 230 + Math.sin(t * 3 + i) * 18, 420 - u * 230, s, Math.sin(t * 4 + i) * 16)} fill={i % 2 ? "#f4722b" : "#fca63a"} opacity={o1((1 - u) * 1.1)} />; })}
      <Log T={T} x={540} y={880} l={214} r={3} i={2} />{[[420, 906, 46, 27], [540, 918, 52, 29], [662, 908, 46, 27]].map(([x, y, rx, ry], i) => <g key={i}><path d={blobs([[x, y, rx, ry]])} fill={mix(stone, "#ff9a4a", 0.16)} /><path d={blobs([[x, y - ry * 0.36, rx * 0.7, ry * 0.42]])} fill={mix(lit(stone, 0.2), "#ffb870", 0.4)} opacity="0.8" /></g>)}
      <path d={blobs(seq(34, (i) => { const u = (t * (0.32 + R(k, "ev" + i) * 0.3) + R(k, "e" + i)) % 1; return [430 + R(k, "ex" + i) * 220 + Math.sin(t * 2.2 + i) * 40 * u, 820 - u * 720, (2 + R(k, "er" + i) * 3.4) * (1 - u)]; }))} fill={L ? "#f0852c" : "#ffcf5a"} opacity="0.95" />
    </g>
  );
};

export default Fire;
