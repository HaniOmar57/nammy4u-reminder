// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «burst» (انفجار نور).
import React from "react";
import { R } from "../random.js";
import { clamp01, easeOut, f1, octa, seq, twinkle } from "../shapes.js";
import { pick } from "../colours.js";
import { at, dim, Halo, o1, P, pop } from "../motif-kit.jsx";
import { all, shape, tile } from "../pattern-kit.jsx";

// a burst of light
const wedge = (n, r1, r2, w, from = 0) => all(n, (a) => shape([P(r1, a - w * 0.5), P(r2, a), P(r1, a + w * 0.5)]), from), wedgeL = (n, r1, r2, w, from = 0) => all(n, (a) => shape([P(r1, a - w * 0.5), P(r2, a), P(r1, a)]), from);
const RAYS = { far: wedge(16, 96, 540, 19), farL: wedgeL(16, 96, 540, 19), mid: wedge(16, 96, 420, 20, 11.25), midL: wedgeL(16, 96, 420, 20, 11.25), near: wedge(16, 96, 300, 17), nearL: wedgeL(16, 96, 300, 17) };
const Burst = ({ t, T, k }) => {
  const C = tile(T), go = easeOut((t - 0.35) / 0.8), tight = t < 0.35 ? 1 - 0.35 * Math.sin((t / 0.35) * Math.PI) : 1, big = pop(t, 0.35, 0.7), per = 2.6, tw = Math.max(0, t - 0.35), n = Math.floor(tw / per), u = tw - n * per, b = 1 + 0.03 * Math.sin(t * 3);
  return (
    <g>
      <Halo T={T} k={k} y={520} r={420 + 260 * go} />
      <g transform={at(540, 520)}>
        {go > 0 && <g><g transform={at(0, 0, (0.3 + 0.7 * go) * b, t * 4)}><path d={RAYS.far} fill={pick(T, "#ffd16f", C.gold)} /><path d={RAYS.farL} fill={dim(C.gold, 0.1)} opacity="0.55" /><path d={RAYS.mid} fill={C.brick} /><path d={RAYS.midL} fill={dim(C.brick, 0.2)} /></g><g transform={at(0, 0, (0.3 + 0.7 * go) * (2 - b), t * 4)}><path d={RAYS.near} fill={C.cream} /><path d={RAYS.nearL} fill={C.sand} /></g></g>}
        {[0, 0.3].map((w, i) => { const q = clamp01((u - w) / 1.2); return q > 0 && q < 1 && tw > 0 && <circle key={i} cx={0} cy={0} r={f1(150 + 390 * easeOut(q))} fill="none" stroke={i ? C.l : C.a} strokeWidth={f1(16 * (1 - q) + 1)} opacity={o1((1 - q) * 0.9)} />; })}
        {tw > 0 && seq(34, (i) => { const a = i * 10.6 + n * 5 + R(k, "ba" + i) * 9, v = 260 + R(k, "bv" + i) * 330, d = 130 + v * easeOut(u / 1.5), [x, y] = P(d, a), g = 150 * u * u * 0.42, o = Math.min(1, (per - 0.3 - u) * 1.6), c = [C.gold, C.brick, C.teal, C.cream, C.blue][i % 5]; return o > 0 && <path key={i} d={i % 3 ? "M-10 -6 L10 -6 L10 6 L-10 6 Z" : octa(0, 0, 13)} transform={`translate(${f1(x)} ${f1(y + g)}) rotate(${f1(i * 50 + t * 130)}) scale(1 ${f1(Math.max(0.2, Math.abs(Math.cos(t * 4 + i))) * 100) / 100})`} fill={c} opacity={o1(o)} />; })}
        <g transform={at(0, 0, tight * (0.8 + 0.45 * big) * b, t * 9)}><path d={octa(0, 0, 148)} fill={C.d} /><path d={octa(0, 0, 140)} fill={C.a} /><path d={octa(0, 0, 108)} fill={C.l} /><path d={octa(0, 0, 74)} fill={C.brick} /><path d={octa(0, 0, 56)} fill={C.a} /><path d={octa(0, 0, 34)} fill="#fff8dc" /></g>
      </g>
      {seq(8, (i) => { const q = (t * 0.7 + R(k, "sp" + i)) % 1, [x, y] = P(200 + R(k, "sr" + i) * 290, R(k, "sa" + i) * 360); return go > 0 && <path key={i} d={twinkle(540 + x, 520 + y, 28 * Math.sin(Math.PI * q))} fill={pick(T, "#fffdf0", T.text)} />; })}
    </g>
  );
};

export default Burst;
