// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the tools of the motifs (a tree, a moon, a sea, a mushaf…): light, lines, leaves, wood, metal.
// The kit of the free-standing motifs. A motif is drawn in a 1080 x 1100 box; its bottom melts into the page from y = 880.
// In the light themes things take natural colours and night scenes become a round picture with a gold edge;
// in the dark themes the same drawing stands in the light of a lamp or the moon.
import React from "react";
import { random } from "./random.js";
import { archPath, blobs, box, clamp01, deg, easeOut, f1, octa, seq, twinkle } from "./shapes.js";
import { hue, HUES, inn, isLight, mix, pick } from "./colours.js";
import { Glow, Hills } from "./nature-kit.jsx";

// 0 → 1 from second `from`, easing out
export const grow = (t, from = 0, dur = 0.9) => easeOut((t - from) / dur);
// the same with a small overshoot, for things that pop up
export const pop = (t, from = 0, dur = 0.7) => { const v = clamp01((t - from) / dur) - 1; return 1 + 2.4 * v * v * v + 1.4 * v * v; };
export const at = (x, y, s = 1, r = 0) => `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${Math.max(0, s).toFixed(3)})`;
export const Line = ({ d, c, w = 3, o = 1, p }) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} {...(p == null ? {} : { pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - clamp01(p) })} />;
// the colour of a thing held in the hand or standing on a table: lamplight in the dark themes
export const ob = (T, name, d = -0.28) => inn(T, name, d);
// the theme as it lights the subject of the picture: in the dark themes a warm lamp stands before it, so its colours can be read
const lamps = new WeakMap();
export const hero = (T) => {
  if (isLight(T)) return T;
  let h = lamps.get(T);
  if (!h) lamps.set(T, (h = { ...T, sky: [T.sky[0], T.sky[1], mix(T.sky[2], T.soft, 0.42)], soft: mix(T.soft, "#ffeed0", 0.6), deep: mix(T.deep, T.sky[2], 0.55) }));
  return h;
};
// a thing with a colour of its own, seen by lamplight in the dark themes (f = how much of its own colour stays)
export const own = (T, c, f = 0.35) => (isLight(T) ? HUES[c] || c : mix(ob(T, c, -0.3), HUES[c] || c, f));
export const metal = (T) => ({ a: own(T, "#d3993f", 0.5), l: own(T, "#f7dc93", 0.6), d: own(T, "#9a6526", 0.4), line: own(T, "#7a4d1c", 0.3) });
// darker and lighter by a little, whatever the theme
export const dim = (c, f = 0.2) => mix(c, "#2e1f14", f);
export const lit = (c, f = 0.3) => mix(c, "#fff8e6", f);
// a leaf or a petal: its foot at (x, y), pointing at angle a (0 = up, clockwise), l long, w half as wide
const spin = (x, y, a) => { const c = Math.cos(deg(a)), s = Math.sin(deg(a)); return (u, v) => `${f1(x + u * c + v * s)} ${f1(y + u * s - v * c)}`; };
export const blade = (x, y, a, l, w) => { const p = spin(x, y, a); return `M${p(0, 0)} C${p(w, l * 0.25)} ${p(w * 0.85, l * 0.72)} ${p(0, l)} C${p(-w * 0.85, l * 0.72)} ${p(-w, l * 0.25)} ${p(0, 0)} Z`; };
export const halfBlade = (x, y, a, l, w) => { const p = spin(x, y, a); return `M${p(0, 0)} C${p(w, l * 0.25)} ${p(w * 0.85, l * 0.72)} ${p(0, l)} Q${p(w * 0.12, l * 0.5)} ${p(0, 0)} Z`; };
export const rib = (x, y, a, l) => { const p = spin(x, y, a); return `M${p(0, 0)} L${p(0, l * 0.86)}`; };
// a petal, round at its tip
export const petal = (x, y, a, l, w) => { const p = spin(x, y, a); return `M${p(0, 0)} C${p(w * 0.5, l * 0.3)} ${p(w * 1.25, l * 0.95)} ${p(0, l)} C${p(-w * 1.25, l * 0.95)} ${p(-w * 0.5, l * 0.3)} ${p(0, 0)} Z`; };
// a moon with a bite of radius r taken out at (ox, oy)
export const bite = (R, r, ox, oy) => {
  const d = Math.hypot(ox, oy), a = (R * R - r * r + d * d) / (2 * d), h = Math.sqrt(Math.max(0, R * R - a * a)), ux = ox / d, uy = oy / d;
  return `M${f1(a * ux - h * uy)} ${f1(a * uy + h * ux)} A${R} ${R} 0 1 1 ${f1(a * ux + h * uy)} ${f1(a * uy - h * ux)} A${r} ${r} 0 1 0 ${f1(a * ux - h * uy)} ${f1(a * uy + h * ux)} Z`;
};
export const DROP = "M0 -30 C9 -12 18 0 18 13 A18 18 0 0 1 -18 13 C-18 0 -9 -12 0 -30 Z";
// waves: a filled band whose top edge rolls
export const wave = (y, amp, len, ph, step = 30) => { let d = `M-90 1300 L-90 ${f1(y)}`; for (let x = -90; x <= 1170; x += step) d += ` L${x} ${f1(y - Math.sin(x / len + ph) * amp - Math.sin(x / (len * 0.43) + ph * 1.7) * amp * 0.3)}`; return d + " L1170 1300 Z"; };
export const crest = (y, amp, len, ph, x0 = -90, x1 = 1170, step = 30) => { let d = ""; for (let x = x0; x <= x1; x += step) d += `${d ? "L" : "M"}${x} ${f1(y - Math.sin(x / len + ph) * amp - Math.sin(x / (len * 0.43) + ph * 1.7) * amp * 0.3)} `; return d; };
// a wash of colour behind a picture: nothing at y0, full at y1, nothing again at y2
export const Wash = ({ k, y0, y1, y2, c, o = 1 }) => (
  <g>
    <defs><linearGradient id={k + "ws"} gradientUnits="userSpaceOnUse" x1="0" y1={y0} x2="0" y2={y2 ?? y1}><stop offset="0" stopColor={c} stopOpacity="0" /><stop offset={y2 ? (y1 - y0) / (y2 - y0) : 1} stopColor={c} stopOpacity={o} />{y2 != null && <stop offset="1" stopColor={c} stopOpacity="0" />}</linearGradient></defs>
    <rect x={-90} y={y0} width={1260} height={(y2 ?? y1) - y0} fill={`url(#${k}ws)`} />
  </g>
);
// a night of its own for the light themes
const NIGHT = { sky: ["#13233d", "#1d3a5c", "#3a6784"], glow: "#8ab8d4", line: "#d9ae55", text: "#fbf3df", gold: "#f1c865", soft: "#a9c6dc", deep: "#0d1a30" };
export const Night = ({ T, k, t, r = 400, cy = 560, children }) => {
  if (!isLight(T)) return <g>{children(T)}</g>;
  const g = mix(T.gold, "#e6b95a", 0.45);
  return (
    <g transform={`translate(540 ${cy}) scale(${pop(t, 0, 0.9).toFixed(3)}) translate(-540 ${-cy})`}>
      <defs>
        <clipPath id={k + "npc"}><circle cx={540} cy={cy} r={r} /></clipPath>
        <linearGradient id={k + "npg"} gradientUnits="userSpaceOnUse" x1="0" y1={cy - r} x2="0" y2={cy + r}><stop offset="0" stopColor={NIGHT.sky[0]} /><stop offset="0.55" stopColor={NIGHT.sky[1]} /><stop offset="1" stopColor={NIGHT.sky[2]} /></linearGradient>
      </defs>
      <circle cx={540} cy={cy} r={r + 30} fill={mix(T.sky[0], "#ffffff", 0.45)} stroke={g} strokeWidth="2.5" />
      <path d={seq(24, (i) => octa(540 + Math.cos((i * Math.PI) / 12) * (r + 16), cy + Math.sin((i * Math.PI) / 12) * (r + 16), 6)).join(" ")} fill={g} />
      <g clipPath={`url(#${k}npc)`}><rect x={540 - r - 4} y={cy - r - 4} width={2 * r + 8} height={2 * r + 8} fill={`url(#${k}npg)`} />{children(NIGHT)}</g>
      <circle cx={540} cy={cy} r={r} fill="none" stroke={g} strokeWidth="6" />
    </g>
  );
};
export const StarField = ({ T, k, t, n = 60, big = 7, y0 = 40, y1 = 860, o = 1 }) => {
  const spot = (i, s) => [random(k + s + "x" + i) * 1080, y0 + random(k + s + "y" + i) * (y1 - y0)];
  return (
    <g fill={T.text}>
      {[0, 1, 2, 3].map((g) => <path key={g} d={blobs(seq(Math.ceil(n / 4), (i) => { const [x, y] = spot(i * 4 + g, "s"); return [x, y, 1 + random(k + "r" + i + g) * 2]; }))} opacity={f1(10 * o * (0.62 + 0.36 * Math.sin(t * (0.9 + g * 0.35) + g * 2))) / 10} />)}
      {seq(big, (i) => { const [x, y] = spot(i, "b"), q = 0.45 + 0.55 * Math.abs(Math.sin(t * (0.7 + random(k + "bt" + i)) + i * 1.9)); return <path key={"b" + i} d={twinkle(x, y, (9 + random(k + "br" + i) * 12) * (0.8 + 0.2 * q))} fill={i % 2 ? T.gold : T.text} opacity={f1(q * o * 10) / 10} />; })}
    </g>
  );
};
export const Gulls = ({ T, k, t, n = 4, y = 300, spread = 160, s = 1, o = 0.55, c }) => (
  <Line d={seq(n, (i) => { const x = ((random(k + "gx" + i) * 900 + t * 34) % 1300) - 110, Y = y + random(k + "gy" + i) * spread + Math.sin(t * 0.8 + i) * 12, f = Math.sin(t * 8 + i * 2) * 8 * s, w = (15 + (i % 3) * 4) * s; return `M${f1(x - w)} ${f1(Y - f)} Q${f1(x - w * 0.4)} ${f1(Y - 7 * s)} ${f1(x)} ${f1(Y)} Q${f1(x + w * 0.4)} ${f1(Y - 7 * s)} ${f1(x + w)} ${f1(Y - f)}`; }).join(" ")} c={c || pick(T, "#6b5a48", T.soft)} w={3.2 * s} o={o} />
);
// tufts of grass along y
export const Tufts = ({ T, k, t, y, n = 26, d = 0.7, x0 = 0, x1 = 1080, h = 26, c = "leaf" }) => <path d={seq(n, (i) => { const x = x0 + ((i + random(k + "tf" + i)) / n) * (x1 - x0), Y = y + random(k + "ty" + i) * 18, H = h * (0.6 + random(k + "th" + i) * 0.7), w = Math.sin(t * 1.2 + i) * 2.5; return blade(x, Y, -20 + w, H * 0.8, 3) + " " + blade(x + 4, Y, 2 + w, H, 3) + " " + blade(x + 8, Y, 22 + w, H * 0.75, 3); }).join(" ")} fill={hue(T, c, d)} />;
// a pine in three tiers
const PINE_A = "M0 -300 L46 -206 Q30 -202 24 -206 L66 -120 Q44 -112 36 -118 L86 -26 Q44 -8 0 -8 Q-44 -8 -86 -26 L-36 -118 Q-44 -112 -66 -120 L-24 -206 Q-30 -202 -46 -206 Z", PINE_B = "M0 -300 L46 -206 Q30 -202 24 -206 L66 -120 Q44 -112 36 -118 L86 -26 Q44 -8 10 -8 Q30 -150 0 -300 Z", PINE_S = "M0 -300 L30 -238 Q14 -226 2 -236 Q-12 -226 -30 -238 Z M-24 -206 L-52 -148 Q-30 -136 -16 -152 Q0 -134 18 -152 Q34 -138 52 -148 L24 -206 Q0 -196 -24 -206 Z M-36 -118 L-70 -56 Q-48 -40 -28 -58 Q-6 -36 14 -58 Q36 -40 70 -56 L36 -118 Q0 -104 -36 -118 Z";
export const Pine = ({ x, y, s = 1, T, d = 0.6, snow = false, t = 0, i = 0 }) => (
  <g transform={at(x, y, s, Math.sin(t * 0.8 + i) * 0.7)}><rect x={-9} y={-20} width={18} height={22} fill={hue(T, "trunk", d)} /><path d={PINE_A} fill={hue(T, "leafD", d)} /><path d={PINE_B} fill={hue(T, "leaf", d)} opacity="0.75" />{snow && <path d={PINE_S} fill={pick(T, "#ffffff", mix(HUES.snow, T.soft, 0.35))} />}</g>
);
// the light round a subject (none when it lies over a video), and the shadow at its foot
export const Halo = ({ T, k, x = 540, y = 480, r = 450, o = 1 }) => T.bare ? null : <Glow id={k + "ha"} color={pick(T, "#ffe2a0", T.gold)} cx={x} cy={y} r={r} o={pick(T, 0.95, 0.42) * o} />;
export const Foot = ({ x = 540, y, rx, ry, o = 0.16 }) => <ellipse cx={f1(x)} cy={f1(y)} rx={f1(rx)} ry={f1(ry ?? rx * 0.1)} fill="#000000" opacity={o} />;
// specks of light, rising (v > 0) or falling
export const Motes = ({ T, k, t, x = 540, y = 700, w = 460, h = 520, n = 26, v = 40, c, o = 0.85, r = 4 }) => <path d={blobs(seq(n, (i) => { const u = (random(k + "mo" + i) + (t * v * (0.6 + random(k + "mv" + i) * 0.8)) / h + 40) % 1, q = Math.sin(Math.PI * u); return [x + (random(k + "mx" + i) - 0.5) * w + Math.sin(t * 0.8 + i) * 12, y - u * h, (1 + random(k + "mr" + i) * r) * q]; }))} fill={c || pick(T, "#e6a93a", T.gold)} opacity={o} />;
// a table of planks that runs out of the picture below
export const Table = ({ T, y = 850, c = "#b98450" }) => {
  const a = own(T, c, 0.12), dk = own(T, "#7d5230", 0.08);
  return <g><path d={box(-90, y, 1260, 1300 - y)} fill={a} /><path d={box(-90, y, 1260, 9)} fill={lit(a, pick(T, 0.4, 0.18))} /><Line d={`M-90 ${y + 62} L1170 ${y + 62} M-90 ${y + 138} L1170 ${y + 138}`} c={dk} w={3} o={0.45} /><Line d={seq(9, (i) => `M${40 + i * 128 + (i % 2) * 30} ${y + 26 + (i % 3) * 38} q40 -8 86 0`).join(" ")} c={dk} w={2.4} o={0.35} /></g>;
};
export const water = (T, u) => mix(hue(T, "water", 0.35), hue(T, "waterD", 0.75), u);
export const Mound = ({ T, k, t, y = 930, c = "grass", d = 0.62 }) => <g><Hills T={T} y={y + 14} amp={12} d={d} k={k + "md"} seed={1.35} c={c} /><Tufts T={T} k={k + "mt"} t={t} y={y + 26} n={20} d={d + 0.1} h={34} /></g>;
export const Leaf2 = ({ x, y, a, l, w, c, c2 }) => <g><path d={blade(x, y, a, l, w)} fill={c} /><path d={halfBlade(x, y, a, l, w)} fill={c2} /><Line d={rib(x, y, a, l)} c={dim(c, 0.25)} w={3} o={0.6} /></g>;
const beam = (cx, cy, a, r1, r2, w1, w2) => { const P = (q, r) => `${f1(cx + Math.sin((q * Math.PI) / 180) * r)} ${f1(cy - Math.cos((q * Math.PI) / 180) * r)}`; return `M${P(a - w1, r1)} L${P(a - w2, r2)} L${P(a + w2, r2)} L${P(a + w1, r1)} Z`; };
export const Beams = ({ T, x, y, r1, r2, n = 12, a0 = 0, step = 30, o = 0.55, t, w = 3 }) => <path d={seq(n, (i) => beam(x, y, a0 + i * step + Math.sin(t * 0.4 + i) * 1.6, r1, r2, w * 0.45, w)).join(" ")} fill={pick(T, "#ffe3a0", T.gold)} opacity={f1(pick(T, o, o * 0.24) * 100) / 100} />;
// a sparrow in flight, facing right; f = wing beat -1..1
export const Bird = ({ T, f, c = "#fdf8ec", c2 = "#cdbfa4", beak = "#dd8a3c" }) => (
  <g>
    <path d={`M8 -10 C-4 ${f1(-52 * f - 8)} -34 ${f1(-92 * f - 10)} -78 ${f1(-104 * f - 6)} C-62 ${f1(-62 * f - 4)} -52 ${f1(-30 * f - 4)} -24 -6 Z`} fill={c2} transform="translate(16 -2)" /><path d="M-54 4 L-116 -12 L-106 4 L-118 20 L-50 15 Z" fill={c2} />
    <path d="M-62 6 C-42 -14 -8 -24 20 -20 C32 -36 58 -34 63 -16 C64 4 26 26 -14 21 C-34 19 -48 14 -62 6 Z" fill={c} /><path d="M-62 6 C-48 14 -34 19 -14 21 C26 26 64 4 63 -16 C52 4 12 12 -62 6 Z" fill={c2} opacity="0.7" /><path d="M61 -22 L82 -13 L62 -10 Z" fill={beak} />
    <path d={`M12 -8 C2 ${f1(-58 * f - 6)} -30 ${f1(-104 * f - 8)} -88 ${f1(-122 * f - 4)} C-72 ${f1(-74 * f - 2)} -58 ${f1(-34 * f - 2)} -28 -2 Z`} fill={c} stroke={c2} strokeWidth="2.4" /><path d={`M-10 ${f1(-26 * f - 6)} C-26 ${f1(-52 * f - 6)} -44 ${f1(-78 * f - 6)} -70 ${f1(-94 * f - 4)} M-18 ${f1(-14 * f - 4)} C-34 ${f1(-36 * f - 4)} -48 ${f1(-52 * f - 4)} -64 ${f1(-62 * f - 2)}`} fill="none" stroke={c2} strokeWidth="3" strokeLinecap="round" />
  </g>
);
export const arc = (x1, x2, yb, ys, ya) => archPath(x1, x2, yb, ys, ya).replace(/-?\d+\.\d+/g, (v) => f1(+v));
export const Lantern = ({ x, y, s = 1, T, k, t, i = 0 }) => { const M = metal(T), a = 0.86 + 0.14 * Math.sin(t * 2.3 + i * 1.7); return <g transform={at(x, y, s)}><Glow id={k + "ln" + i} color="#ffc766" cx={0} cy={50} r={120} o={0.75 * a} /><Line d="M0 -26 L0 0" c={M.d} w={5} /><path d="M-26 12 Q-20 -6 0 -10 Q20 -6 26 12 Z M-30 12 L30 12 L30 19 L-30 19 Z M-24 78 L24 78 L30 88 L-30 88 Z" fill={M.a} /><path d="M-24 19 L24 19 L20 78 L-20 78 Z" fill={mix("#ffcf6e", "#fff0c0", a)} /><Line d="M-24 19 L-20 78 M24 19 L20 78 M-8 19 L-7 78 M8 19 L7 78" c={M.d} w={3.4} /></g>; };
export const PotPlant = ({ x, y, s = 1, T, t, i = 0, c = "#e2857a" }) => <g transform={at(x, y, s)}><Foot x={2} y={0} rx={46} ry={7} /><g transform={`rotate(${f1(Math.sin(t + i) * 1.4)} 0 -56)`}><path d={blobs([[0, -108, 40], [-34, -84, 28], [34, -84, 28], [0, -76, 30]])} fill={hue(hero(T), "leafD", 0.6)} /><path d={blobs([[8, -118, 28], [-24, -92, 18], [38, -92, 18]])} fill={hue(hero(T), "leaf", 0.6)} /><path d={blobs([[-18, -122, 7], [16, -132, 8], [38, -104, 7], [-38, -92, 6], [4, -100, 7]])} fill={own(T, c, 0.45)} /></g><path d="M-36 -58 L36 -58 L26 0 L-26 0 Z" fill={own(T, "#b8653f", 0.3)} /><path d="M-36 -58 L-14 -58 L-10 0 L-26 0 Z" fill={own(T, "#8a4527", 0.25)} opacity="0.6" /><path d="M-40 -64 L40 -64 L40 -52 L-40 -52 Z" fill={own(T, "#cf8058", 0.3)} /></g>;
// light lying on the ground before a doorway
export const Spill = ({ k, x0, x1, y, o, wide = 200, h = 230 }) => <g><defs><linearGradient id={k + "sp"} gradientUnits="userSpaceOnUse" x1="0" y1={y} x2="0" y2={y + h}><stop offset="0" stopColor="#fff0be" stopOpacity={f1(o * 100) / 100} /><stop offset="1" stopColor="#fff0be" stopOpacity="0" /></linearGradient></defs><path d={`M${x0} ${y} L${x1} ${y} L${x1 + wide} ${y + h} L${x0 - wide} ${y + h} Z`} fill={`url(#${k}sp)`} /></g>;
export const arNum = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);
export const P = (r, a) => [Math.sin(deg(a)) * r, -Math.cos(deg(a)) * r];
export const pt = (p) => `${f1(p[0])} ${f1(p[1])}`;
export const o1 = (v) => f1(clamp01(v) * 10) / 10;
export const around = (n, x, y, rx, ry, f, a0 = 0) => seq(n, (i) => { const a = deg(a0 + (i * 360) / n); return f(x + Math.sin(a) * rx, y - Math.cos(a) * ry, a0 + (i * 360) / n, i); });
// stars of light that come and go around a thing
export const Glints = ({ list, t, c }) => <g>{list.map(([x, y, r], i) => { const q = Math.max(0, Math.sin(t * 1.5 + i * 2.1)); return q > 0.05 && <path key={i} d={twinkle(x, y, r * (0.5 + 0.5 * q))} fill={c} opacity={f1(q * 10) / 10} />; })}</g>;
