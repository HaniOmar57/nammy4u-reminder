// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «hajj_tents» (خيام منى).
import React from "react";
import { box, f1, seq, W } from "../shapes.js";
import { hue, isLight, mix } from "../colours.js";
import { G, Peaks } from "../nature-kit.jsx";
import { Floor, sky, Things, tone } from "../place-kit.jsx";
import water from "../props/water.jsx";

const HajjTents = ({ t, T, k }) => {
  const L = isLight(T);
  return (
    <g>
      {sky(T, k, t, { sun: { x: 300, y: 420, r: 60 } })}
      <Peaks T={T} y={760} d={0.24} snow={false} c="earth" pts={[[-60, 130], [150, 240], [330, 170], [560, 290], [800, 190], [1120, 230]]} /><Peaks T={T} y={800} d={0.5} snow={false} c="sandD" pts={[[-40, 120], [230, 180], [420, 110], [690, 210], [900, 120], [1120, 160]]} />
      <rect x={-80} y={780} width={W + 160} height={G - 780} fill={hue(T, "sand", 0.6)} />
      {seq(7, (r) => {
        const y = 806 + r * r * 5.6 + r * 21, s = 0.36 + r * 0.15, st = 108 * s, n = Math.ceil(1260 / st), d = 0.42 + r * 0.05; let a = "", b = "", c = "", e = "";
        for (let i = 0; i < n; i++) { const x = i * st + (r % 2) * st * 0.5 - 90, q = (u, v) => `${f1(x + u * s)} ${f1(y + v * s)}`; a += `M${q(-51, 0)} L${q(-49, -30)} Q${q(-12, -40)} ${q(0, -84)} Q${q(12, -40)} ${q(49, -30)} L${q(51, 0)} Z `; b += `M${q(-51, 0)} L${q(-49, -30)} Q${q(-12, -40)} ${q(0, -84)} Q${q(-4, -46)} ${q(-16, -32)} L${q(-17, 0)} Z `; c += `M${q(6, 0)} L${q(7, -18)} Q${q(17, -30)} ${q(27, -18)} L${q(28, 0)} Z `; e += `M${q(-49, -30)} Q${q(0, -24)} ${q(49, -30)} `; }
        return <g key={r}><path d={a} fill={L ? hue(T, "white", d + 0.12) : mix(T.text, tone(T, 0.3), 0.3 + (6 - r) * 0.07)} /><path d={b} fill={L ? hue(T, "stoneD", d) : T.deep} opacity={L ? 0.55 : 0.24} /><path d={c} fill={hue(T, "stoneD", 0.8)} opacity="0.75" /><path d={e} fill="none" stroke={hue(T, "stoneD", 0.7)} strokeWidth={f1(1 + s)} opacity="0.7" /></g>;
      })}
      <Floor T={T} k={k} t={t} kind="street" d={0.75} />
      {[200, 880].map((x, i) => <g key={"fg" + i}><path d={box(x - 4, G - 420, 8, 420)} fill={hue(T, "iron", 0.75)} /><path d={`M${x + 4} ${G - 420} q40 ${f1(Math.sin(t * 3 + i) * 10)} 96 0 l0 58 q-50 ${f1(Math.sin(t * 3 + i + 1) * 10)} -96 0 Z`} fill={hue(T, i ? "green" : "red", 0.76)} /></g>)}
      <Things of={{ water }} list={[{ what: "water", x: 960 }]} t={t} T={T} k={k + "th"} />
    </g>
  );
};

export default { C: HajjTents };
