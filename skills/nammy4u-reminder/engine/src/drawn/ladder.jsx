// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «ladder» (درج للنور).
import React from "react";
import { box, clamp01, f1, octa, seq, twinkle } from "../shapes.js";
import { isLight, mix, pick } from "../colours.js";
import { Glow, Puff } from "../nature-kit.jsx";
import { arc, Beams, grow, Gulls, Line, lit, metal, Motes, own, StarField, Wash } from "../motif-kit.jsx";

const Ladder = ({ t, T, k }) => {
  const L = isLight(T), n = 9, st = (i) => { const u = i / (n - 1); return [176 + u * 560 + Math.sin(u * 3.1) * 62, 868 - u * 548, 1 - u * 0.42]; }, lead = (t - 0.3) / 0.34, a = own(T, "#efe0b8", 0.24), d = own(T, "#c2a670", 0.16), dd = own(T, "#a3875a", 0.12), g = metal(T), done = grow(t, 0.3 + n * 0.34, 1);
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={520} y2={1080} c="#cfe3e6" o={0.85} />}{!L && <StarField T={T} k={k} t={t} n={50} big={7} y1={760} />}
      <Glow id={k + "g"} color={pick(T, "#ffdf95", T.gold)} cx={806} cy={250} r={520} o={pick(T, 0.95, 0.42) * (0.6 + 0.4 * done)} /><Beams T={T} x={806} y={250} r1={130} r2={380} n={14} step={25.7} o={0.5 + 0.35 * done} t={t} />
      <Puff T={T} x={190 + t * 5} y={360} s={1.25} /><Puff T={T} x={330 - t * 3} y={250} s={0.8} />
      <g transform="translate(806 322)"><Glow id={k + "dr"} color="#fff2c4" cx={0} cy={-70} r={190} o={0.9} /><path d={arc(-62, 62, 0, -92, -176) + " Z"} fill={a} /><path d={arc(-43, 43, 0, -88, -150) + " Z"} fill="#fffbe6" /><Line d={arc(-62, 62, 0, -92, -176)} c={g.a} w={6} /><Line d={arc(-43, 43, 0, -88, -150)} c={g.a} w={3} /></g>
      <Puff T={T} x={838} y={344} s={1.5} o={1} /><Puff T={T} x={960} y={392} s={1} o={1} />
      {seq(n, (j) => { const i = n - 1 - j, [x, y0, s] = st(i), on = clamp01(lead - i), hop = Math.sin(Math.PI * clamp01(lead - i)) * 9, y = y0 + Math.sin(t * 1.1 + i * 0.8) * 4 + hop, w = 118 * s, h = 34 * s, dp = 44 * s; return (
        <g key={i}>
          <ellipse cx={f1(x + 14 * s)} cy={f1(y + h + 34 * s)} rx={f1(w * 0.9)} ry={f1(13 * s)} fill={pick(T, "#7a6a4a", "#000000")} opacity="0.1" />
          <path d={`M${f1(x - w)} ${f1(y)} L${f1(x - w + 40 * s)} ${f1(y - dp)} L${f1(x + w + 40 * s)} ${f1(y - dp)} L${f1(x + w)} ${f1(y)} Z`} fill={mix(lit(a, 0.35), "#ffe9a8", 0.6 * on)} /><path d={box(x - w, y, w * 2, h)} fill={mix(a, "#ffd98a", 0.35 * on)} /><path d={`M${f1(x + w)} ${f1(y)} L${f1(x + w + 40 * s)} ${f1(y - dp)} L${f1(x + w + 40 * s)} ${f1(y - dp + h)} L${f1(x + w)} ${f1(y + h)} Z`} fill={d} /><path d={box(x - w, y + h * 0.74, w * 2, h * 0.26)} fill={dd} opacity="0.5" /><path d={box(x - w, y, w * 2, 6 * s)} fill={mix(d, g.a, on)} /><path d={seq(5, (q) => octa(x - w * 0.72 + q * w * 0.36, y + h * 0.48, 8 * s)).join(" ")} fill={mix(d, g.a, on)} />
          {on > 0 && on < 1 && <path d={twinkle(x + 20 * s, y - dp - 16, 26 * Math.sin(Math.PI * on))} fill={pick(T, "#fffbe8", T.text)} />}
        </g>
      ); })}
      <Puff T={T} x={120} y={952} s={1.7} o={1} /><Puff T={T} x={420 + t * 3} y={986} s={1.35} o={1} /><Puff T={T} x={890 - t * 4} y={760} s={1.45} o={0.95} /><Gulls T={T} k={k} t={t} n={3} y={420} spread={160} s={1.15} />
      <Motes T={T} k={k} t={t} x={640} y={860} w={620} h={620} n={24} o={0.8} />
    </g>
  );
};

export default Ladder;
