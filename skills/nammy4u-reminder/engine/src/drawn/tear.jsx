// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «tear» (دمعة).
import React from "react";
import { blobs, clamp01, easeOut, f1, seq } from "../shapes.js";
import { hue, isLight } from "../colours.js";
import { Hills } from "../nature-kit.jsx";
import { at, blade, DROP, Halo, hero, own, petal, pop, Tufts, Wash } from "../motif-kit.jsx";

const Tear = ({ t, T, k }) => {
  const L = isLight(T), per = 2.3, u = (t + 0.9) % per, n = Math.floor((t + 0.9) / per), fall = clamp01(u / 0.95), hit = u - 0.95, wy = 776, y = 230 + fall * fall * (wy - 236), next = easeOut((u - 1.05) / 1.1), wat = own(T, "#a9d4df", 0.3), wd = own(T, "#6fb0c2", 0.25), wl = L ? "#ffffff" : T.text, H = hero(T);
  const ring = (s0) => { const v = t + 0.9 - 0.95 - s0; if (v < 0) return null; const q = (v % per) / 2.1; return q < 1 && <ellipse key={s0} cx={540} cy={wy + 16} rx={f1(20 + q * 330)} ry={f1(4 + q * 62)} fill="none" stroke={wl} strokeWidth={f1(6 - q * 4)} opacity={f1((1 - q) * (L ? 9 : 6)) / 10} />; };
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={620} y2={1080} c="#d3e4e6" o={0.8} />}<Halo T={T} k={k} y={300} r={440} o={0.8} />
      <Hills T={T} y={740} amp={18} d={0.24} k={k + "a"} seed={1.1} c="hill" /><Hills T={T} y={800} amp={5} d={0.55} k={k + "b"} seed={1.1} c="grass" />
      <ellipse cx={540} cy={wy + 22} rx={452} ry={92} fill={hue(H, "sandD", 0.5)} /><ellipse cx={540} cy={wy + 16} rx={430} ry={82} fill={wat} /><path d={`M118 ${wy + 26} A430 82 0 0 0 962 ${wy + 26} A440 100 0 0 1 118 ${wy + 26} Z`} fill={wd} opacity="0.7" /><path d={blobs([[360, wy - 14, 70, 4], [720, wy + 30, 92, 5], [440, wy + 56, 60, 4], [650, wy - 26, 46, 3]])} fill={wl} opacity="0.55" />
      {[0, 0.28, 0.56].map(ring)}
      {fall < 1 && <g><ellipse cx={540} cy={wy + 16} rx={f1(8 + fall * 26)} ry={f1(2 + fall * 5)} fill={wd} opacity="0.6" /><g transform={at(540, y, 2.1 + 0.25 * Math.sin(Math.min(1, fall * 3) * Math.PI))}><path d={DROP} fill={own(T, "#7cc0d2", 0.45)} /><path d="M0 -30 C9 -12 18 0 18 13 A18 18 0 0 1 4 30.6 C14 18 10 -6 0 -30 Z" fill={own(T, "#4f9ab0", 0.4)} opacity="0.6" /><path d="M-9 6 C-9 -2 -4 -8 -1 -14 C-2 -4 -4 4 -3 14 Q-9 14 -9 6 Z" fill="#ffffff" opacity="0.8" /></g></g>}
      {hit > 0.1 && <g transform={at(540, 212 + 18 * next, 2.1 * next, Math.sin(t * 9) * 2 * (1 - next))}><path d={DROP} fill={own(T, "#7cc0d2", 0.45)} /><path d="M0 -30 C9 -12 18 0 18 13 A18 18 0 0 1 4 30.6 C14 18 10 -6 0 -30 Z" fill={own(T, "#4f9ab0", 0.4)} opacity="0.6" /><path d="M-9 6 C-9 -2 -4 -8 -1 -14 C-2 -4 -4 4 -3 14 Q-9 14 -9 6 Z" fill="#ffffff" opacity="0.8" /></g>}
      {hit > 0 && hit < 0.75 && seq(9, (i) => { const q = hit / 0.75, a = -1 + i * 0.25, h = Math.sin(q * Math.PI) * (70 + (i % 3) * 34); return <circle key={i} cx={f1(540 + a * 110 * q)} cy={f1(wy + 8 - h)} r={f1(8 * (1 - q * 0.6))} fill={own(T, "#7cc0d2", 0.45)} />; })}
      {[[236, 868, 1, 0], [846, 872, 1.1, 1], [330, 900, 0.8, 2], [748, 902, 0.85, 3], [170, 836, 0.8, 4], [908, 834, 0.85, 5]].map(([x, Y, s, i]) => { const o = pop(t, 0.6 + i * 0.75, 1.1), c = hue(H, "leaf", 0.62); return o > 0 && <g key={i} transform={at(x, Y, o * s, Math.sin(t * 1.1 + i) * 4)}><path d={blade(0, 0, 0, 84, 5) + " " + blade(0, -20, -50, 48, 12) + " " + blade(0, -34, 48, 46, 12)} fill={c} /><g transform="translate(0 -88)"><path d={seq(6, (j) => petal(0, 0, j * 60, 26, 10)).join(" ")} fill={own(T, ["#e2857a", "#fbf3e2", "#a88cc6"][i % 3], 0.5)} /><circle r={7} fill={own(T, "#e2a93c", 0.6)} /></g></g>; })}
      <Tufts T={H} k={k + "t"} t={t} y={902} n={20} d={0.62} h={36} />
    </g>
  );
};

export default Tear;
