// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the parts of the geometric patterns.
import React from "react";
import { blobs, deg, f1, octa, seq } from "./shapes.js";
import { mix } from "./colours.js";
import { at, blade, dim, grow, Halo, Line, metal, o1, own, P, petal, pop, pt } from "./motif-kit.jsx";

export const shape = (pts) => "M" + pts.map(pt).join(" L") + " Z";
export const all = (n, f, from = 0) => seq(n, (i) => f(from + (i * 360) / n, i)).join(" ");
export const ring = (n, r, s, from = 0) => all(n, (a) => octa(...P(r, a), s), from);
// the colours of glazed tiles
export const tile = (T) => ({ deep: own(T, "#1f5257", 0.55), teal: own(T, "#2f8079", 0.55), sea: own(T, "#74b5ab", 0.5), cream: own(T, "#fbf1da", 0.55), sand: own(T, "#ecd3a0", 0.5), brick: own(T, "#c2563f", 0.6), rose: own(T, "#e09a7c", 0.5), navy: own(T, "#2b4870", 0.6), blue: own(T, "#7fa9ca", 0.5), leaf: own(T, "#7aa35c", 0.5), wine: own(T, "#7d2f2b", 0.6), gold: own(T, "#d9a441", 0.55), ...metal(T) });
// a round tiled plate with a beaded rim
export const Plate = ({ T, r = 416, c, rim, beads }) => { const M = metal(T); return (
  <g>
    <circle cx={8} cy={12} r={r + 38} fill="#000000" opacity="0.1" /><circle cx={0} cy={0} r={r + 38} fill={M.d} /><circle cx={0} cy={0} r={r + 33} fill={M.a} /><circle cx={0} cy={0} r={r + 27} fill={rim} />
    <path d={beads} fill={M.a} /><circle cx={0} cy={0} r={r + 6} fill={M.d} /><circle cx={0} cy={0} r={r + 1} fill={c} />
  </g>
); };
// a rose of n long petals round a star, with a kite between every two petals
export const rose = (n, r0, r1, q2, r3, r4) => {
  const h = 180 / n, s = r1 * Math.sin(deg(h)), rc = Math.hypot(q2, s), dl = (Math.atan2(s, q2) * 180) / Math.PI;
  const one = (a) => shape([P(r0, a), P(r1, a - h), P(rc, a - dl), P(r3, a), P(rc, a + dl), P(r1, a + h)]);
  return {
    h, one,
    star: shape(seq(2 * n, (i) => P(i % 2 ? r1 : r0, i * h))), starL: all(n, (a) => shape([[0, 0], P(r1, a - h), P(r0, a)])),
    petals: all(n, one), petL: all(n, (a) => shape([P(r0, a), P(r1, a - h), P(rc, a - dl), P(r3, a)])), vein: all(n, (a) => blade(...P(r0 + (r3 - r0) * 0.3, a), a, (r3 - r0) * 0.5, s * 0.42)),
    kites: all(n, (a) => shape([P(r1, a + h), P(rc, a + dl), P(r4, a + h), P(rc, a + 2 * h - dl)])), kitL: all(n, (a) => shape([P(r1, a + h), P(rc, a + dl), P(r4, a + h)])),
  };
};
const Shine = ({ g, n, t, sp = 2.6 }) => { const u = (t * sp) % n, i = Math.floor(u), f = u - i; return <g>{[[i + 1, f], [i, 1], [i - 1, 1 - f]].map(([j, o], q) => <path key={q} d={g.one((((j + n) % n) * 360) / n)} fill="#fffbe8" opacity={f1(o * 3.4) / 10} />)}</g>; };
export const Rosette = (n, dims, pal) => {
  const g = rose(n, ...dims), beads = ring(n * (n > 12 ? 2 : 3), 432, 8), far = ring(n, 392, 11), core = all(n, (a) => petal(...P(dims[0] * 0.24, a), a, dims[0] * 0.56, dims[0] * 0.62 * Math.sin(deg(180 / n)) * 1.5));
  return function Rose({ t, T, k }) {
    const C = tile(T), [disc, rim, pet, kite, star, heart] = pal.map((x) => C[x]), grout = mix(C.a, C.l, 0.35), q1 = pop(t, 0.15, 0.7), q2 = pop(t, 0.35, 0.9), q3 = pop(t, 0.75, 0.8), b = 1 + 0.008 * Math.sin(t * 1.6);
    return (
      <g>
        <Halo T={T} k={k} y={520} r={600} />
        <g transform={at(540, 520, pop(t, 0, 0.8), t * 2.4)}>
          <Plate T={T} c={disc} rim={rim} beads={beads} /><path d={far} fill={C.l} opacity={o1(grow(t, 1.2, 0.6))} />
          <g transform={at(0, 0, q3)}><path d={g.kites} fill={kite} /><path d={g.kitL} fill={dim(kite, 0.2)} /><Line d={g.kites} c={grout} w={5} /></g>
          <g transform={at(0, 0, q2 * b)}><path d={g.petals} fill={pet} /><path d={g.petL} fill={dim(pet, 0.16)} /><path d={g.vein} fill={mix(pet, kite, 0.4)} /><Line d={g.petals} c={grout} w={5} /></g>
          <g transform={at(0, 0, q1)}><path d={g.star} fill={star} /><path d={g.starL} fill={dim(star, 0.18)} /><Line d={g.star} c={grout} w={5} /><g transform={`rotate(${f1(-t * 9)})`}><path d={core} fill={heart} /></g><circle cx={0} cy={0} r={f1(dims[0] * 0.26)} fill={C.a} /><circle cx={0} cy={0} r={f1(dims[0] * 0.16)} fill={C.l} /></g>
          {t > 1.5 && <Shine g={g} n={n} t={t} />}
        </g>
      </g>
    );
  };
};
// six petals drawn with a compass
export const ARC = 296, lens = (a, b) => `M${pt(a)} A${ARC} ${ARC} 0 0 1 ${pt(b)} A${ARC} ${ARC} 0 0 1 ${pt(a)} Z`, halfLens = (a, b) => `M${pt(a)} A${ARC} ${ARC} 0 0 1 ${pt(b)} Z`;
export const SIX = { pet: all(6, (a) => lens([0, 0], P(ARC, a))), petL: all(6, (a) => halfLens([0, 0], P(ARC, a))), rim: all(6, (a) => lens(P(ARC, a), P(ARC, a + 60))), rimL: all(6, (a) => halfLens(P(ARC, a), P(ARC, a + 60))), buds: all(6, (a) => seq(6, (i) => petal(...P(205, a + 30), i * 60, 30, 11)).join(" ")), eyes: blobs(seq(6, (i) => [...P(205, i * 60 + 30), 8])), vein: all(6, (a) => blade(...P(70, a), a, 170, 24)), far: all(6, (a) => blade(...P(304, a), a - 38, 74, 19) + " " + blade(...P(304, a), a + 38, 74, 19)), mid: all(6, (a) => blade(...P(304, a), a, 98, 22)), beads: ring(36, 432, 8) };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// the star {n/m} as a woven band: the whole line, and the pieces that pass over
export const weave = (n, m, r, w) => {
  const V = seq(n, (i) => P(r, (i * 360) / n)), g = gcd(n, m), seg = V.map((v, i) => [v, V[(i + m) % n]]);
  let over = "";
  seg.forEach(([a, b], i) => {
    const d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...d), hits = [];
    seg.forEach(([c, e], j) => { if (i === j) return; const f = [e[0] - c[0], e[1] - c[1]], den = d[0] * f[1] - d[1] * f[0]; if (Math.abs(den) < 1e-6) return; const u = ((c[0] - a[0]) * f[1] - (c[1] - a[1]) * f[0]) / den, v = ((c[0] - a[0]) * d[1] - (c[1] - a[1]) * d[0]) / den; if (u > 0.002 && u < 0.998 && v > 0.002 && v < 0.998) hits.push([u, Math.abs(den) / (L * Math.hypot(...f))]); });
    hits.sort((p, q) => p[0] - q[0]).forEach(([u, sn], q) => { if (q % 2) return; const h = ((w / 2) * (1 + Math.sqrt(1 - Math.min(1, sn * sn)))) / sn / L, e = (v) => `${f1(a[0] + d[0] * v)} ${f1(a[1] + d[1] * v)}`; over += `M${e(u - h)} L${e(u + h)} `; });
  });
  return { line: seq(g, (s) => shape(seq(n / g, (j) => V[(s + j * m) % n]))).join(" "), over };
};
export const Band = ({ g, w, c, e, mid, p }) => (
  <g>
    {p < 1 ? <g><Line d={g.line} c={e} w={w} p={p} /><Line d={g.line} c={c} w={w - 9} p={p} /></g> : <g><path d={g.line} fill="none" stroke={e} strokeWidth={w} strokeLinejoin="miter" /><path d={g.line} fill="none" stroke={c} strokeWidth={w - 9} strokeLinejoin="miter" /><path d={g.over} fill="none" stroke={e} strokeWidth={w} /><path d={g.over} fill="none" stroke={c} strokeWidth={w - 9} /></g>}
    {mid && <Line d={g.line} c={mid} w={3} o={0.7} p={p < 1 ? p : null} />}
  </g>
);
