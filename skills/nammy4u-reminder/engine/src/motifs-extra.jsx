// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the second shelf of motifs (29 new), and new drawings of nine older ones that looked rough
// (hands, earth, river, chains, footsteps, lightning, girih, fire, birds). Same box (1080 x 1100), same rules:
// everything moves with t, nothing shows a face, a prophet or an angel, no writing of sacred text.
import React from "react";
import { random } from "remotion";
import { clamp01, ease, easeOut, starPath, twinkle } from "./shapes.js";
import { W, Glow, draw, archPath, poly, Cloud } from "./common.jsx";
import { isLight, tone, mix, Palm as KPalm } from "./place-kit.jsx";

const f1 = (v) => v.toFixed(1);
const R = Math.PI / 180;
const lerp = (a, b, f) => a + (b - a) * f;
const sstep = (x) => { const v = clamp01(x); return v * v * (3 - 2 * v); };
const GREEN = "#7fcf86";
// specks of light rising
const Specks = ({ k, T, t, n = 16, x0 = 340, x1 = 740, y0 = 820, rise = 520, r = 4, o = 1, c }) => (
  <g>{Array.from({ length: n }, (_, i) => { const ph = (t * 0.3 + random(k + "sp" + i)) % 1; return <circle key={i} cx={f1(x0 + random(k + "sx" + i) * (x1 - x0) + Math.sin(t * 1.3 + i) * 8)} cy={f1(y0 - ph * rise)} r={f1(r * (0.5 + random(k + "sr" + i)))} fill={c || T.gold} opacity={f1(Math.sin(ph * Math.PI) * o)} />; })}</g>
);
const Stars = ({ k, T, t, n = 40, y1 = 600, o = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={f1(random(k + "stx" + i) * W)} cy={f1(random(k + "sty" + i) * y1)} r={f1(1 + random(k + "str" + i) * 2.2)} fill={T.text} opacity={f1(o * (0.35 + 0.5 * (0.5 + 0.5 * Math.sin(t * (1 + random(k + "sts" + i) * 2) + i))))} />)}</g>
);
// a point on a cubic bezier and its direction
const bez = (P, u) => {
  const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u;
  const x = a * P[0][0] + b * P[1][0] + c * P[2][0] + d * P[3][0], y = a * P[0][1] + b * P[1][1] + c * P[2][1] + d * P[3][1];
  const dx = 3 * v * v * (P[1][0] - P[0][0]) + 6 * v * u * (P[2][0] - P[1][0]) + 3 * u * u * (P[3][0] - P[2][0]);
  const dy = 3 * v * v * (P[1][1] - P[0][1]) + 6 * v * u * (P[2][1] - P[1][1]) + 3 * u * u * (P[3][1] - P[2][1]);
  return [x, y, Math.atan2(dy, dx) / R];
};
const bezPath = (P) => `M${P[0][0]} ${P[0][1]} C${P[1][0]} ${P[1][1]} ${P[2][0]} ${P[2][1]} ${P[3][0]} ${P[3][1]}`;

// ================= nine redrawn =================

// two open hands raised in du'a: four fingers, a thumb, the light rising from them
const HAND = "M-52 0 C-60 -60 -64 -100 -62 -140 L-62 -200 C-62 -226 -33 -226 -32 -200 L-32 -240 C-32 -268 0 -268 0 -240 L0 -252 C0 -282 32 -282 32 -252 L32 -232 C32 -260 62 -260 62 -232 L62 -124 C74 -150 96 -176 110 -170 C124 -163 118 -136 106 -120 C92 -100 80 -72 68 -42 C62 -22 57 -8 52 0 Z";
const Hands = ({ t, T, k }) => {
  const r = easeOut(t / 1.2), up = (1 - r) * 110, sway = Math.sin(t * 1.1) * 1.2;
  const hand = (s) => (
    <g transform={`translate(${540 + s * 116} ${f1(905 + up)}) scale(${f1(s * 1.4)} 1.4) rotate(${f1(5 + sway)})`}>
      <path d={HAND} fill={T.deep} stroke={T.gold} strokeWidth="3.6" strokeLinejoin="round" />
      <path d="M-32 -200 L-32 -150 M0 -240 L0 -160 M32 -232 L32 -152" stroke={T.gold} strokeWidth="2.5" strokeLinecap="round" opacity="0.55" fill="none" />
      <path d="M-46 -70 C-20 -50 14 -54 44 -84 M-40 -112 C-10 -96 20 -100 50 -120" stroke={T.gold} strokeWidth="2" opacity="0.3" fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={470} r={380} o={0.6 * r} />
      <Specks k={k} T={T} t={t} n={22} x0={400} x1={680} y0={560} rise={470} o={r} />
      {hand(-1)}{hand(1)}
    </g>
  );
};

// the earth as a dotted globe turning on its tilted axis, Arabia facing us first
const LAND = [[15, 70, -125, -60], [50, 70, -165, -125], [8, 20, -105, -80], [-20, 12, -80, -35], [-55, -20, -75, -55], [60, 82, -55, -20], [36, 70, -10, 40], [5, 37, -17, 51], [-20, 5, 9, 42], [-35, -20, 13, 35], [12, 30, 35, 58], [20, 72, 40, 145], [5, 20, 70, 90], [5, 20, 95, 120], [-38, -12, 114, 153], [-8, 5, 95, 140]];
const DOTS = [];
for (let la = -60; la <= 80; la += 5) for (let lo = -180; lo < 180; lo += 5) if (LAND.some(([a, b, c, d]) => la >= a && la <= b && lo >= c && lo <= d)) DOTS.push([la, lo]);
const Earth = ({ t, T, k }) => {
  const cx = 540, cy = 600, Rr = 300, ctr = 40 - t * 9, a = easeOut(t / 1.2);
  const dots = [];
  for (const [la, lo] of DOTS) {
    const l = (lo - ctr) * R, c = Math.cos(la * R) * Math.cos(l);
    if (c <= 0.03) continue;
    dots.push(<circle key={la + "_" + lo} cx={f1(cx + Rr * Math.cos(la * R) * Math.sin(l))} cy={f1(cy - Rr * Math.sin(la * R))} r={f1(1.8 + 2.8 * c)} fill={T.gold} opacity={f1((0.25 + 0.75 * c) * a)} />);
  }
  const mer = [];
  for (let m = 0; m < 12; m++) {
    const l = (m * 30 - ctr) * R, s = Math.sin(l), c = Math.cos(l);
    if (c <= 0) continue;
    mer.push(<path key={m} d={`M${cx} ${cy - Rr} A${f1(Math.max(1, Math.abs(s) * Rr))} ${Rr} 0 0 ${s > 0 ? 1 : 0} ${cx} ${cy + Rr}`} fill="none" stroke={T.line} strokeWidth="1.2" opacity={f1(0.15 + 0.2 * c)} />);
  }
  return (
    <g>
      <Glow id={k + "at"} color={T.soft} cx={cx} cy={cy} r={Rr * 1.5} o={0.38} />
      <defs><radialGradient id={k + "sp"} cx="0.38" cy="0.35" r="0.75"><stop offset="0" stopColor={T.sky[1]} /><stop offset="1" stopColor={T.deep} /></radialGradient></defs>
      <g transform={`rotate(-16 ${cx} ${cy})`}>
        <circle cx={cx} cy={cy} r={Rr} fill={`url(#${k}sp)`} />
        {[-60, -30, 0, 30, 60].map((la) => { const y = cy - Rr * Math.sin(la * R), w = Rr * Math.cos(la * R); return <line key={la} x1={f1(cx - w)} y1={f1(y)} x2={f1(cx + w)} y2={f1(y)} stroke={T.line} strokeWidth="1.2" opacity="0.2" />; })}
        {mer}{dots}
      </g>
      <path d={`M${cx + 60} ${cy - 294} A${Rr} ${Rr} 0 0 1 ${cx + 60} ${cy + 294} A${Rr * 0.6} ${Rr} 0 0 0 ${cx + 60} ${cy - 294} Z`} fill="#000" opacity="0.3" />
      <circle cx={cx} cy={cy} r={Rr} fill="none" stroke={T.gold} strokeWidth="3" />
    </g>
  );
};

// a river winding out of the sunset toward us in true perspective: palms on its banks, light drifting on the water
const River = ({ t, T, k }) => {
  const hz = 520, a = easeOut(t / 1.4), sil = tone(T, 1);
  const at = (z) => [540 + (400 * Math.sin(1.6 * z - 2.01 + 0.05 * Math.sin(t * 0.4))) / z, hz + (1100 - hz) / z, 4 + 230 / z];
  const Lb = [], Rb = [];
  for (let z = 1; z <= 44; z += 0.08) { const [x, y, w] = at(z); Lb.push([x - w, y]); Rb.push([x + w, y]); }
  const wc = isLight(T) ? mix(T.sky[0], "#ffffff", 0.5) : mix(T.sky[2], T.soft, 0.55);
  const tuft = (x, y, s) => <path d={`M${f1(x)} ${f1(y)} q${f1(-14 * s)} ${f1(-30 * s)} ${f1(-26 * s)} ${f1(-48 * s)} M${f1(x)} ${f1(y)} q${f1(2 * s)} ${f1(-36 * s)} ${f1(-4 * s)} ${f1(-62 * s)} M${f1(x)} ${f1(y)} q${f1(12 * s)} ${f1(-26 * s)} ${f1(26 * s)} ${f1(-42 * s)}`} stroke={sil} strokeWidth={f1(Math.max(1.5, 4 * s))} fill="none" strokeLinecap="round" />;
  return (
    <g>
      <defs>
        <linearGradient id={k + "gr"} x1="0" y1={hz} x2="0" y2="1100" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone(T, 0.15)} /><stop offset="1" stopColor={tone(T, 0.72)} /></linearGradient>
        <linearGradient id={k + "w"} x1="0" y1={hz} x2="0" y2="1100" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={T.gold} stopOpacity="0.95" /><stop offset="0.2" stopColor={wc} stopOpacity="0.9" /><stop offset="1" stopColor={wc} stopOpacity="0.75" /></linearGradient>
      </defs>
      <Glow id={k + "sun"} color={T.gold} cx={540} cy={hz} r={440} o={0.6} />
      <circle cx={540} cy={hz + 6} r={62} fill={T.gold} opacity="0.9" />
      <rect x={-20} y={hz} width={W + 40} height={700} fill={`url(#${k}gr)`} />
      {Array.from({ length: 20 }, (_, i) => <KPalm key={"h" + i} x={30 + i * 54 + random(k + "hp" + i) * 26} y={hz + 3} s={0.11 + random(k + "hs" + i) * 0.07} fill={tone(T, 0.5)} t={t} i={i} dates={false} />)}
      <path d={poly([...Lb, ...Rb.slice().reverse()], true)} fill={`url(#${k}w)`} opacity={f1(0.35 + 0.65 * a)} />
      <path d={poly(Lb)} fill="none" stroke={T.text} strokeWidth="2" opacity="0.2" />
      <path d={poly(Rb)} fill="none" stroke={T.text} strokeWidth="2" opacity="0.2" />
      {Array.from({ length: 34 }, (_, j) => {
        const lane = (random(k + "l" + j) - 0.5) * 1.4, ph = (t * 0.07 + random(k + "p" + j)) % 1, z = 1 + 30 * (1 - ph) * (1 - ph);
        const [x0, y0, w0] = at(z), [x1, y1, w1] = at(Math.max(1, z * 0.93));
        return <line key={j} x1={f1(x0 + lane * w0)} y1={f1(y0)} x2={f1(x1 + lane * w1)} y2={f1(y1)} stroke={T.text} strokeWidth={f1(1 + 5 / z)} strokeLinecap="round" opacity={f1(0.6 * Math.sin(ph * Math.PI) * a)} />;
      })}
      {[1.25, 1.7, 2.3, 3.2, 4.4].map((z, i) => { const [x, y, w] = at(z), s = 1.3 / z; return <g key={"t" + i}>{tuft(x - w - 16 * s, y, s)}{tuft(x + w + 18 * s, y, s)}</g>; })}
      <KPalm x={358} y={681} s={0.36} fill={sil} t={t} i={5} />
      <KPalm x={822} y={743} s={0.5} fill={sil} t={t} i={6} />
      <KPalm x={985} y={965} s={1.2} fill={sil} t={t} i={7} />
      <KPalm x={110} y={1010} s={1.45} fill={sil} t={t} i={8} />
    </g>
  );
};

// a heavy chain across the dark that cracks in the middle and falls apart, light pouring through the break
const Chains = ({ t, T, k }) => {
  const n = 15, y0 = 520, sag = 70, brk = sstep((t - 1.6) / 1.3), flash = Math.exp(-Math.max(0, t - 1.6) * 3) * (t > 1.6 ? 1 : 0);
  const at = (i) => {
    const u = i / (n - 1), x = 40 + u * 1000, y = y0 + sag * (1 - Math.pow(2 * u - 1, 2)) + Math.sin(t * 1.3 + u * 3) * 5;
    return [x, y, Math.atan((-4 * sag * (2 * u - 1)) / 1000) / R];
  };
  const link = (i) => {
    const [x, y, a] = at(i);
    return (
      <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})`}>
        {i % 2 === 0
          ? <><rect x={-50} y={-27} width={100} height={54} rx={27} fill="none" stroke={T.line} strokeWidth="14" /><rect x={-50} y={-27} width={100} height={54} rx={27} fill="none" stroke={T.gold} strokeWidth="2.5" opacity="0.6" /></>
          : <><rect x={-53} y={-8} width={106} height={16} rx={8} fill={T.line} /><rect x={-48} y={-3} width={96} height={3} rx={1.5} fill={T.gold} opacity="0.55" /></>}
      </g>
    );
  };
  const mid = at(7);
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={mid[0]} cy={mid[1]} r={200 + 380 * brk} o={0.25 + 0.6 * brk} />
      <g transform={`rotate(${f1(brk * 38)} 40 ${y0})`}>{[0, 1, 2, 3, 4, 5, 6].map(link)}</g>
      <g transform={`rotate(${f1(-brk * 38)} 1040 ${y0})`}>{[8, 9, 10, 11, 12, 13, 14].map(link)}</g>
      <g opacity={f1(1 - brk)}>{link(7)}</g>
      {Array.from({ length: 18 }, (_, i) => { const a = random(k + "fa" + i) * 6.28, d = (t - 1.6) * (160 + random(k + "fd" + i) * 260); return t > 1.6 ? <circle key={i} cx={f1(mid[0] + Math.cos(a) * d)} cy={f1(mid[1] + Math.sin(a) * d + (t - 1.6) ** 2 * 120)} r={3.5} fill={T.gold} opacity={f1(clamp01(1.2 - (t - 1.6) * 0.8))} /> : null; })}
      <circle cx={mid[0]} cy={mid[1]} r={70} fill={T.text} opacity={f1(flash * 0.5)} />
    </g>
  );
};

// footprints walking up a path toward a lit gate, one step at a time
const SOLE = "M-20 66 C-32 40 -30 8 -33 -22 C-36 -52 -18 -70 6 -68 C30 -66 38 -40 31 -10 C25 20 22 46 15 66 C9 80 -14 80 -20 66 Z";
const TOES = [[-23, -86, 9.5], [-5, -96, 8], [11, -94, 7], [24, -86, 6], [34, -73, 5.2]];
const Footsteps = ({ t, T, k }) => {
  const n = 12, shown = 0.3 + t * 2.2;
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={290} r={340} o={0.7} />
      <path d={archPath(478, 602, 340, 262, 196) + " Z"} fill={T.gold} opacity="0.55" />
      <path d="M380 1100 C440 800 500 560 520 350 L560 350 C580 560 640 800 700 1100 Z" fill={T.text} opacity="0.05" />
      {Array.from({ length: n }, (_, i) => {
        const q = i / (n - 1), s = lerp(1, 0.26, Math.pow(q, 0.8)), y = lerp(1010, 370, 1 - Math.pow(1 - q, 1.4)), side = i % 2 ? 1 : -1;
        const x = 540 + Math.sin(q * 3.2) * 50 * (1 - q) + side * 44 * s, o = clamp01(shown - i), cur = Math.floor(shown) === i;
        return (
          <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(side * s)} ${f1(s * 0.92)}) rotate(6)`} opacity={f1(o * (cur ? 1 : 0.75))} fill={cur ? T.gold : T.text}>
            <path d={SOLE} />{TOES.map(([a, b, r], j) => <circle key={j} cx={a} cy={b} r={r} />)}
          </g>
        );
      })}
    </g>
  );
};

// a storm: lightning that forks out of the clouds again and again, rain slanting down
const BOLT = "M610 250 L560 420 L604 428 L520 600 L568 606 L472 800 L522 806 L440 1000";
const FORKS = ["M560 420 L500 470 L468 545", "M520 600 L598 676 L612 760", "M472 800 L410 850 L392 905"];
const FLASH = [0.6, 0.85, 2.3, 2.9, 4.2, 5.7, 6.0, 7.5, 9.1, 10.6, 12.2, 13.9];
const Lightning = ({ t, T, k }) => {
  let on = 0, ghost = 0;
  for (const f of FLASH) if (t >= f) { on = Math.max(on, Math.exp(-(t - f) * 5)); ghost = Math.max(ghost, Math.exp(-(t - f) * 1.3) * 0.28); }
  const b = Math.max(on, ghost);
  return (
    <g>
      <rect x={-20} y={-200} width={W + 40} height={1400} fill={T.text} opacity={f1(on * 0.16)} />
      <Glow id={k + "fl"} color={T.soft} cx={560} cy={320} r={560} o={f1(0.55 * on)} />
      <g stroke={T.gold} fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={BOLT} strokeWidth="30" opacity={f1(b * 0.25)} />
        {FORKS.map((d, i) => <path key={i} d={d} strokeWidth="14" opacity={f1(b * 0.2)} />)}
      </g>
      <g stroke={T.text} fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={BOLT} strokeWidth="8" opacity={f1(b)} />
        {FORKS.map((d, i) => <path key={i} d={d} strokeWidth="4" opacity={f1(b * 0.9)} />)}
      </g>
      {[0, 1, 2, 3, 4].map((i) => <Cloud key={i} x={80 + i * 230 + Math.sin(t * 0.4 + i) * 24} y={200 + (i % 2) * 60} s={1.3} fill={T.deep} o={0.97} />)}
      {[0, 1, 2, 3, 4].map((i) => <Cloud key={"l" + i} x={80 + i * 230 + Math.sin(t * 0.4 + i) * 24} y={200 + (i % 2) * 60} s={1.3} fill={T.soft} o={f1(on * 0.3)} />)}
      {Array.from({ length: 46 }, (_, i) => { const y = ((random(k + "y" + i) * 860 + t * 820) % 860) + 300, x = random(k + "x" + i) * (W + 100) - 50; return <line key={i} x1={f1(x)} y1={f1(y)} x2={f1(x - 12)} y2={f1(y + 56)} stroke={T.soft} strokeWidth="2" opacity="0.32" />; })}
    </g>
  );
};

// a ten-fold rosette in the girih manner: interlaced star polygons that draw themselves, then fill with gold
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const starPoly = (cx, cy, n, m, Rr, rot) => {
  const p = (i) => [cx + Rr * Math.cos(rot + (i * 2 * Math.PI) / n), cy + Rr * Math.sin(rot + (i * 2 * Math.PI) / n)];
  const g = gcd(n, m);
  let d = "";
  for (let s = 0; s < g; s++) for (let j = 0; j <= n / g; j++) { const q = p((s + j * m) % n); d += (j ? "L" : "M") + f1(q[0]) + " " + f1(q[1]) + " "; }
  return d;
};
const Girih = ({ t, T, k }) => {
  const cx = 540, cy = 560, p = ease(t / 2.6), f = easeOut((t - 2) / 1.2), rot = t * 0.04 - Math.PI / 2;
  const L = [[10, 3, 132, 0, T.gold, 4], [10, 4, 252, Math.PI / 10, T.line, 3], [10, 3, 340, 0, T.gold, 3.5], [20, 7, 440, Math.PI / 20, T.line, 2.2]];
  const pts = (Rr, o) => Array.from({ length: 10 }, (_, i) => [cx + Rr * Math.cos(rot + o + (i * Math.PI) / 5), cy + Rr * Math.sin(rot + o + (i * Math.PI) / 5)]);
  const inner = pts(132 * 0.7265, Math.PI / 10), mid = pts(252, Math.PI / 10);
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={cx} cy={cy} r={430} o={0.45 * f} />
      <path d={starPoly(cx, cy, 10, 3, 132, rot)} fill={T.gold} fillOpacity={f1(0.3 * f)} fillRule="evenodd" />
      <path d={starPoly(cx, cy, 10, 4, 252, rot + Math.PI / 10)} fill={T.gold} fillOpacity={f1(0.1 * f)} fillRule="evenodd" />
      {L.map(([n, m, Rr, o, c, w], i) => { const d = starPoly(cx, cy, n, m, Rr, rot + o), dr = draw(p * 1.35 - i * 0.12); return i === 3 ? <path key={i} d={d} fill="none" stroke={c} strokeWidth={w} opacity="0.5" strokeLinejoin="round" {...dr} /> : <g key={i}><path d={d} fill="none" stroke={c} strokeWidth={w + 7} strokeLinejoin="round" {...dr} /><path d={d} fill="none" stroke={T.deep} strokeWidth={Math.max(1.5, w - 0.5)} strokeLinejoin="round" {...dr} /></g>; })}
      <path d={inner.map((q, i) => `M${f1(q[0])} ${f1(q[1])} L${f1(mid[i][0])} ${f1(mid[i][1])}`).join(" ")} stroke={T.gold} strokeWidth="2.5" opacity={f1(0.8 * clamp01(p * 1.6 - 0.5))} />
      <circle cx={cx} cy={cy} r={468} fill="none" stroke={T.gold} strokeWidth="3" {...draw(p)} />
      <circle cx={cx} cy={cy} r={484} fill="none" stroke={T.line} strokeWidth="1.5" opacity="0.6" {...draw(p)} />
      <circle cx={cx} cy={cy} r={20} fill={T.gold} opacity={f1(f)} />
    </g>
  );
};

// a campfire: logs crossed under living tongues of flame that lean and lick, loose flames breaking off, embers rising
const Fire = ({ t, T, k }) => {
  const base = 880, N = 9;
  const tg = Array.from({ length: N }, (_, i) => {
    const u = i / (N - 1), c = 1 - Math.abs(u - 0.5) * 1.6, ph = random(k + "ph" + i) * 6.28;
    const h = (180 + 440 * Math.pow(c, 1.4)) * (0.8 + 0.25 * random(k + "fh" + i)) * (0.85 + 0.1 * Math.sin(t * (6 + (i % 3) * 1.7) + ph) + 0.05 * Math.sin(t * 13.3 + ph * 2));
    return { x: 540 + (u - 0.5) * 360 + (random(k + "fx" + i) - 0.5) * 24, h, w: 46 + 34 * c, sw: Math.sin(t * 2.7 + ph) * 30 + Math.sin(t * 4.9 + i) * 12, cu: Math.sin(t * 3.4 + ph) * 0.5 };
  });
  const tongue = ({ x, h, w, sw, cu }, s) => {
    const H = h * s, Wd = w * s, tx = x + sw * s, ty = base - H;
    return `M${f1(x - Wd)} ${base} C${f1(x - Wd * 1.15)} ${f1(base - H * 0.35)} ${f1(x - Wd * 0.2 + sw * 0.3)} ${f1(base - H * 0.55)} ${f1(x - Wd * 0.25 + sw * 0.7)} ${f1(base - H * 0.78)} Q${f1(tx - Wd * 0.3 * cu)} ${f1(ty + H * 0.1)} ${f1(tx)} ${f1(ty)} Q${f1(tx + Wd * 0.35)} ${f1(ty + H * 0.25)} ${f1(x + Wd * 0.35 + sw * 0.6)} ${f1(base - H * 0.6)} C${f1(x + Wd * 0.9)} ${f1(base - H * 0.42)} ${f1(x + Wd * 1.15)} ${f1(base - H * 0.25)} ${f1(x + Wd)} ${base} Z`;
  };
  const grad = (id, y2, stops) => <linearGradient id={k + id} x1="0" y1={base} x2="0" y2={y2} gradientUnits="userSpaceOnUse">{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a} />)}</linearGradient>;
  return (
    <g>
      <defs>
        {grad("o", 260, [[0, "#ff7a1a", 1], [0.5, "#e2471b", 0.9], [1, "#9a1f0e", 0]])}
        {grad("m", 420, [[0, "#ffd166", 1], [0.6, "#ff9a2e", 0.9], [1, "#ff7a1a", 0]])}
        {grad("c", 640, [[0, "#fff6d8", 1], [1, "#ffe08a", 0]])}
      </defs>
      <Glow id={k + "g"} color="#ff6a2a" cx={540} cy={760} r={560} o={0.55 + 0.1 * Math.sin(t * 9) + 0.05 * Math.sin(t * 23)} />
      {tg.map((q, i) => <path key={"o" + i} d={tongue(q, 1)} fill={`url(#${k}o)`} />)}
      {Array.from({ length: 5 }, (_, i) => {
        const ph = (t * 0.9 + random(k + "lf" + i)) % 1, x = 540 + (random(k + "lx" + i) - 0.5) * 220 + Math.sin(t * 3 + i) * 20, y = base - 330 - ph * 200, s = (1 - ph) * (0.35 + random(k + "ls" + i) * 0.4);
        return <path key={"l" + i} d={`M${f1(x)} ${f1(y - 50 * s)} C${f1(x + 22 * s)} ${f1(y - 10 * s)} ${f1(x + 18 * s)} ${f1(y + 26 * s)} ${f1(x)} ${f1(y + 30 * s)} C${f1(x - 18 * s)} ${f1(y + 26 * s)} ${f1(x - 22 * s)} ${f1(y - 10 * s)} ${f1(x)} ${f1(y - 50 * s)} Z`} fill="#ff9a2e" opacity={f1((1 - ph) * (1 - ph) * 0.7)} />;
      })}
      {tg.map((q, i) => <path key={"m" + i} d={tongue(q, 0.68)} fill={`url(#${k}m)`} />)}
      {tg.map((q, i) => i % 2 ? null : <path key={"c" + i} d={tongue(q, 0.38)} fill={`url(#${k}c)`} />)}
      <g stroke="#ffb15a" strokeWidth="3" strokeLinejoin="round">
        <path d="M330 900 L740 858 L752 892 L340 936 Z" fill="#2a160c" />
        <path d="M350 860 L760 904 L748 938 L338 894 Z" fill="#331a0e" />
      </g>
      <ellipse cx={540} cy={890} rx={200} ry={18} fill="#ffcf5a" opacity={f1(0.45 + 0.15 * Math.sin(t * 7))} />
      {Array.from({ length: 26 }, (_, i) => { const ph = (t * 0.5 + random(k + "e" + i)) % 1; return <circle key={i} cx={f1(420 + random(k + "x" + i) * 240 + Math.sin(t * 2.4 + i) * 30 * ph)} cy={f1(860 - ph * 760)} r={f1(2 + random(k + "r" + i) * 3)} fill="#ffcf5a" opacity={f1((1 - ph) * 0.9)} />; })}
    </g>
  );
};

// a flock of birds crossing toward the light, wings beating
const birdPath = (f) => {
  const ty = -32 * f, ey = -16 * f - 4;
  return `M0 -3 Q-28 ${f1(ey - 7)} -66 ${f1(ty)} Q-26 ${f1(ey + 6)} 0 7 Q26 ${f1(ey + 6)} 66 ${f1(ty)} Q28 ${f1(ey - 7)} 0 -3 Z`;
};
const Birds = ({ t, T, k }) => (
  <g>
    <Glow id={k + "g"} color={T.gold} cx={800} cy={330} r={420} o={0.55} />
    {Array.from({ length: 11 }, (_, i) => {
      const s = 1.0 + random(k + "s" + i) * 1.0, sp = 70 + s * 40;
      const x = ((random(k + "x" + i) * 1300 + t * sp) % 1400) - 160, y = 820 - (x + 160) * 0.42 + (random(k + "y" + i) - 0.5) * 300 + Math.sin(t * 1.2 + i) * 14;
      const f = Math.sin(t * (6 + random(k + "w" + i) * 2) + i * 1.7);
      return (
        <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(s)}) rotate(-12)`} fill={i === 3 ? T.gold : T.text} opacity={0.92}>
          <path d={birdPath(f)} /><ellipse cx={4} cy={2} rx={16} ry={6} /><circle cx={20} cy={-1} r={5} />
        </g>
      );
    })}
  </g>
);

// ================= new =================

// one grain that grows seven ears, each full of grain (al-Baqarah 261)
const Wheat = ({ t, T, k }) => {
  const g = ease(t / 2.4), sway = Math.sin(t * 1.2) * 2.5;
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={470} r={440} o={0.45 * g} />
      <path d="M380 912 Q540 890 700 912" stroke={T.line} strokeWidth="3" fill="none" opacity="0.5" />
      <ellipse cx={540} cy={905} rx={12} ry={18} fill={T.gold} opacity={f1(1 - g * 0.4)} />
      {[-50, -33, -16, 0, 16, 33, 50].map((a0, i) => {
        const a = (a0 * 0.82 + sway * (1 + i * 0.12)) * R, len = (440 - Math.abs(a0) * 2.4) * g;
        const tip = [540 + Math.sin(a) * len, 905 - Math.cos(a) * len], c = [540 + Math.sin(a * 0.4) * len * 0.5, 905 - len * 0.55];
        const ang = Math.atan2(tip[0] - c[0], c[1] - tip[1]) / R, ear = sstep((t - 1.4 - i * 0.08) / 1);
        return (
          <g key={i}>
            <path d={`M540 905 Q${f1(c[0])} ${f1(c[1])} ${f1(tip[0])} ${f1(tip[1])}`} stroke={T.gold} strokeWidth="4" fill="none" strokeLinecap="round" />
            <g transform={`translate(${f1(tip[0])} ${f1(tip[1])}) rotate(${f1(ang)}) scale(${f1(0.3 + 0.7 * ear)})`}>
              {Array.from({ length: 9 }, (_, j) => {
                const y = -12 - j * 16, s = clamp01(ear * 9 - j * 0.7);
                return (
                  <g key={j} opacity={f1(s)}>
                    {[-1, 1].map((d) => <g key={d}><ellipse cx={d * 8} cy={y} rx={7} ry={13} transform={`rotate(${d * 22} ${d * 8} ${y})`} fill={T.gold} /><line x1={d * 11} y1={y - 10} x2={d * 26} y2={y - 66} stroke={T.gold} strokeWidth="1.4" opacity="0.65" /></g>)}
                  </g>
                );
              })}
            </g>
          </g>
        );
      })}
      <Specks k={k} T={T} t={t} n={14} x0={260} x1={820} y0={460} rise={300} o={g} r={3} />
    </g>
  );
};

// a blessed olive branch, silver leaves and olives, a soft lamp-glow behind it (an-Nur 35)
const Olive = ({ t, T, k }) => {
  const P = [[150, 860], [330, 640], [640, 520], [950, 290]], p = ease(t / 1.8), sw = Math.sin(t * 0.8) * 1.4;
  const leaves = Array.from({ length: 18 }, (_, i) => { const u = 0.08 + i * 0.05, [x, y, a] = bez(P, u); return { x, y, a: a + (i % 2 ? 48 : -52) + Math.sin(t * 1.4 + i) * 4, s: clamp01((p - u) * 6), l: 96 - i * 2 }; });
  const olives = [0.22, 0.31, 0.47, 0.56, 0.7, 0.79, 0.9].map((u, i) => { const [x, y] = bez(P, u); return { x: x + (i % 2 ? 26 : -18), y: y + 44, s: clamp01((t - 1.6 - i * 0.15) / 0.5) }; });
  return (
    <g transform={`rotate(${f1(sw)} 150 860)`}>
      <Glow id={k + "g"} color={T.gold} cx={720} cy={420} r={420} o={0.55 + 0.08 * Math.sin(t * 2)} />
      <path d={bezPath(P)} stroke={T.line} strokeWidth="11" fill="none" strokeLinecap="round" {...draw(p)} />
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${f1(l.x)} ${f1(l.y)}) rotate(${f1(l.a)}) scale(${f1(l.s)})`}>
          <path d={`M0 0 C${l.l * 0.3} -15 ${l.l * 0.75} -13 ${l.l} 0 C${l.l * 0.75} 13 ${l.l * 0.3} 15 0 0 Z`} fill={i % 3 ? T.soft : T.line} opacity="0.92" />
          <path d={`M4 0 L${l.l - 8} 0`} stroke={T.gold} strokeWidth="1.5" opacity="0.7" />
        </g>
      ))}
      {olives.map((o, i) => (
        <g key={i} opacity={f1(o.s)}>
          <path d={`M${f1(o.x)} ${f1(o.y - 44)} L${f1(o.x)} ${f1(o.y - 20)}`} stroke={T.line} strokeWidth="3" />
          <ellipse cx={f1(o.x)} cy={f1(o.y)} rx={15} ry={21} fill={T.gold} />
          <ellipse cx={f1(o.x - 5)} cy={f1(o.y - 7)} rx={4} ry={6} fill={T.text} opacity="0.45" />
        </g>
      ))}
    </g>
  );
};

// a spider's web, the frailest of houses (al-'Ankabut 41): it spins itself, dew glints, the wind shakes it
const Web = ({ t, T, k }) => {
  const cx = 540, cy = 500, n = 14, p1 = ease(t / 1.2), p2 = ease((t - 0.9) / 1.8);
  const sp = Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI + (random(k + "a" + i) - 0.5) * 0.18; return [a, 340 + random(k + "r" + i) * 90]; });
  const wob = (r, a) => [cx + Math.cos(a) * r + Math.sin(t * 2.2 + r * 0.02) * r * 0.012, cy + Math.sin(a) * r + Math.sin(t * 1.7 + a * 3) * r * 0.02];
  let spiral = "";
  for (let r = 34, j = 0; r < 330; r += 2.6, j++) { const i = j % n, q = wob(r, sp[i][0]); spiral += (j ? "L" : "M") + f1(q[0]) + " " + f1(q[1]) + " "; }
  return (
    <g>
      <Glow id={k + "g"} color={T.soft} cx={cx} cy={cy} r={460} o={0.3} />
      {sp.map(([a, r], i) => { const q = wob(r, a); return <line key={i} x1={cx} y1={cy} x2={f1(cx + (q[0] - cx) * p1)} y2={f1(cy + (q[1] - cy) * p1)} stroke={T.text} strokeWidth="1.6" opacity="0.75" />; })}
      <path d={spiral} fill="none" stroke={T.text} strokeWidth="1.3" opacity="0.65" {...draw(p2)} />
      {Array.from({ length: 22 }, (_, i) => { const s = sp[i % n], r = 60 + random(k + "dr" + i) * 260, q = wob(Math.min(r, s[1]), s[0]); return <circle key={i} cx={f1(q[0])} cy={f1(q[1])} r={f1(3 + random(k + "ds" + i) * 2.5)} fill={T.gold} opacity={f1(p2 * (0.45 + 0.55 * Math.max(0, Math.sin(t * 2 + i))))} />; })}
      <g transform={`translate(${cx + 6} ${cy + 4})`} stroke={T.text} strokeWidth="2" opacity={f1(p2)}>
        {[-1, 1].map((s) => [0, 1, 2, 3].map((j) => <path key={s + "" + j} d={`M0 0 L${s * 14} ${-10 + j * 8} L${s * 24} ${-2 + j * 9}`} fill="none" />))}
        <ellipse cx={0} cy={0} rx={6} ry={8} fill={T.text} stroke="none" />
      </g>
    </g>
  );
};

// a leaf lets go of its branch and drifts down; not one falls but He knows it (al-An'am 59)
const LEAF = "M0 -60 C30 -40 34 20 0 60 C-34 20 -30 -40 0 -60 Z";
const Leaf = ({ t, T, k }) => {
  const u = Math.max(0, t - 0.6), land = 4.8, d = Math.min(u, land);
  const y = 250 + d * 128, x = 640 + Math.sin(d * 2.1) * 140 * (1 - d / 8), rot = u < land ? Math.sin(d * 2.1 + 0.7) * 48 : Math.sin(land * 2.1 + 0.7) * 48;
  const leafG = (key, px, py, a, s, c) => (
    <g key={key} transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(a)}) scale(${s})`}>
      <path d={LEAF} fill={c} /><path d="M0 -54 L0 58 M0 -20 L16 -34 M0 0 L18 -12 M0 20 L16 10 M0 -20 L-16 -34 M0 0 L-18 -12 M0 20 L-16 10" stroke={T.deep} strokeWidth="2" opacity="0.5" fill="none" />
    </g>
  );
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={600} cy={160} r={460} o={0.5} />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${560 + i * 40} 40 L${380 + i * 110} 1000`} stroke={T.gold} strokeWidth="30" opacity="0.04" />)}
      <path d="M-20 170 C200 190 420 200 700 232" stroke={T.line} strokeWidth="12" fill="none" strokeLinecap="round" />
      {[[120, 200, 160, 1], [260, 214, 200, 0.9], [420, 222, 150, 0.95], [540, 236, 205, 0.85]].map(([px, py, a, s], i) => leafG(i, px, py + 40, a + Math.sin(t * 1.3 + i) * 5, s, i % 2 ? T.soft : T.line))}
      {leafG("f", x, y, rot, 1.05, T.gold)}
      {u > land - 0.3 && <ellipse cx={x} cy={890} rx={f1(60 * clamp01((u - land + 0.3) * 2))} ry={8} fill={T.gold} opacity={f1(0.3 * clamp01(2 - (u - land)))} />}
    </g>
  );
};

// dead, cracked earth: rain comes, the cracks close and green rises everywhere (Fussilat 39)
const Revive = ({ t, T, k }) => {
  const rain = clamp01(t / 0.8) * (1 - sstep((t - 4.2) / 1)), g = sstep((t - 1.6) / 2.2);
  return (
    <g>
      <rect x={-20} y={740} width={W + 40} height={400} fill={T.deep} />
      <path d="M-20 740 Q540 720 1100 740" stroke={T.line} strokeWidth="3" fill="none" />
      <g stroke={T.line} strokeWidth="2.5" fill="none" opacity={f1(0.6 * (1 - g))}>
        {Array.from({ length: 14 }, (_, i) => { const x = 40 + i * 76 + random(k + "cx" + i) * 30, y = 770 + random(k + "cy" + i) * 220; return <path key={i} d={`M${f1(x)} ${f1(y)} l${f1(30 + random(k + "a" + i) * 30)} ${f1(14 - random(k + "b" + i) * 28)} l${f1(26)} ${f1(18 - random(k + "c" + i) * 36)} m-26 0 l-8 ${f1(34)}`} />; })}
      </g>
      {[0, 1, 2, 3].map((i) => <Cloud key={i} x={130 + i * 270 + Math.sin(t * 0.5 + i) * 20} y={170 + (i % 2) * 40} s={1.2} fill={T.soft} o={0.55 * clamp01(t / 0.6)} />)}
      {Array.from({ length: 60 }, (_, i) => { const y = ((random(k + "ry" + i) * 560 + t * 900) % 560) + 210, x = random(k + "rx" + i) * W; return <line key={i} x1={f1(x)} y1={f1(y)} x2={f1(x - 6)} y2={f1(y + 40)} stroke={T.soft} strokeWidth="2.2" opacity={f1(0.45 * rain)} />; })}
      {Array.from({ length: 34 }, (_, i) => {
        const row = i % 3, x = 30 + ((i * 97) % 1020), y = 760 + row * 70, s = (0.6 + row * 0.25) * g * (0.7 + 0.3 * random(k + "gs" + i)), sw = Math.sin(t * 1.5 + i) * 4;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${f1(s)})`}>
            <path d={`M0 0 Q${f1(sw)} -30 ${f1(sw * 1.5)} -60`} stroke={GREEN} strokeWidth="4" fill="none" strokeLinecap="round" />
            <ellipse cx={f1(sw * 1.5 - 14)} cy={-56} rx={15} ry={6} transform={`rotate(-30 ${f1(sw * 1.5 - 14)} -56)`} fill={GREEN} />
            <ellipse cx={f1(sw * 1.5 + 14)} cy={-60} rx={15} ry={6} transform={`rotate(30 ${f1(sw * 1.5 + 14)} -60)`} fill={GREEN} />
          </g>
        );
      })}
      <Glow id={k + "g"} color={GREEN} cx={540} cy={760} r={560} o={0.25 * g} />
    </g>
  );
};

// a fingertip's ridges, drawn one by one under a scanning light (al-Qiyamah 4): a whorl of broken loops inside the fingertip's outline
const Fingerprint = ({ t, T, k }) => {
  const cx = 540, cy = 560, p = ease(t / 2.4), sy = 120 + ((t * 230) % 880);
  const P = [];
  for (let i = 0; i < 24; i++) {
    const r = 14 + i * 16, gaps = [[random(k + "g" + i) * 360, i < 1 ? 0 : 12 + random(k + "w" + i) * 22], [random(k + "h" + i) * 360, i > 4 && random(k + "q" + i) > 0.45 ? 10 + random(k + "v" + i) * 16 : 0]];
    let d = "", pen = false;
    for (let j = 0; j <= 120; j++) {
      const deg = j * 3, a = deg * R;
      if (gaps.some(([g0, gw]) => gw && Math.abs(((deg - g0 + 540) % 360) - 180) < gw / 2)) { pen = false; continue; }
      const w = 1 + 0.025 * Math.sin(3 * a + i * 0.7);
      d += (pen ? "L" : "M") + f1(cx + Math.cos(a) * r * 0.8 * w) + " " + f1(cy + Math.sin(a) * r * w * (Math.sin(a) < 0 ? 1.12 : 0.95)) + " ";
      pen = true;
    }
    P.push(d);
  }
  const ridges = (stroke, o) => P.map((d, i) => <path key={i} d={d} fill="none" stroke={stroke} strokeWidth="5" strokeLinecap="round" opacity={o} {...draw(p * 1.45 - i * 0.018)} />);
  return (
    <g>
      <defs>
        <clipPath id={k + "tip"}><ellipse cx={cx} cy={cy} rx={330} ry={420} /></clipPath>
        <clipPath id={k + "sc"}><rect x={0} y={-200} width={W} height={f1(sy + 200)} /></clipPath>
      </defs>
      <Glow id={k + "g"} color={T.gold} cx={cx} cy={cy} r={440} o={0.3} />
      <g clipPath={`url(#${k}tip)`}>
        {ridges(T.line, 0.5)}
        <g clipPath={`url(#${k}sc)`}>{ridges(T.gold, 1)}</g>
      </g>
      <rect x={200} y={f1(sy - 2)} width={680} height={4} fill={T.gold} opacity="0.9" />
      <rect x={200} y={f1(sy - 40)} width={680} height={40} fill={T.gold} opacity="0.08" />
    </g>
  );
};

// a single tear gathers, falls onto still water and blooms into rings of light
const DROP = "M0 -70 C14 -40 40 -8 40 22 C40 50 22 70 0 70 C-22 70 -40 50 -40 22 C-40 -8 -14 -40 0 -70 Z";
const Tear = ({ t, T, k }) => {
  const c = t % 3.6, form = sstep(c / 1), fall = clamp01((c - 1) / 0.7), y = c < 1 ? 250 + Math.sin(c * 9) * 4 * form : 250 + fall * fall * 570, rip = c - 1.7, sc = 1.5 * (0.3 + 0.7 * form), wy = 826;
  return (
    <g>
      <defs><linearGradient id={k + "d"} x1="0" y1="-70" x2="0" y2="70" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={T.text} /><stop offset="1" stopColor={T.gold} /></linearGradient></defs>
      <ellipse cx={540} cy={wy} rx={440} ry={56} fill={T.soft} opacity="0.08" />
      <ellipse cx={540} cy={wy} rx={440} ry={56} fill="none" stroke={T.soft} strokeWidth="1.5" opacity="0.25" />
      <Glow id={k + "g"} color={T.gold} cx={540} cy={wy} r={300 + (rip > 0 ? rip * 150 : 0)} o={rip > 0 ? 0.6 * clamp01(1.6 - rip) : 0.15} />
      {c < 1.7 && <g transform={`translate(540 ${f1(y)}) scale(${f1(sc)} ${f1(sc * (1 + fall * 0.25))})`}><path d={DROP} fill={`url(#${k}d)`} /><ellipse cx={-14} cy={10} rx={7} ry={16} fill={T.text} opacity="0.55" /></g>}
      {rip > 0 && [0, 1, 2, 3].map((j) => { const r = rip - j * 0.25; return r > 0 ? <ellipse key={j} cx={540} cy={wy} rx={f1(50 + r * 300)} ry={f1(12 + r * 44)} fill="none" stroke={T.gold} strokeWidth={f1(4.5 - j)} opacity={f1(clamp01(1 - r / 1.8))} /> : null; })}
      {rip > 0 && Array.from({ length: 11 }, (_, i) => { const a = (-165 + i * 15) * R, d = rip * 240; return <circle key={i} cx={f1(540 + Math.cos(a) * d)} cy={f1(wy - 10 + Math.sin(a) * d * 0.9 + rip * rip * 280)} r={4.5} fill={T.gold} opacity={f1(clamp01(1 - rip))} />; })}
    </g>
  );
};

// the phases of the moon in an arc, one after another: the months turning
const moonLit = (p, r) => {
  const c = Math.cos(2 * Math.PI * p), rx = Math.max(0.5, Math.abs(c) * r);
  return `M0 ${-r} A${r} ${r} 0 0 1 0 ${r} A${f1(rx)} ${r} 0 0 ${c > 0 ? 0 : 1} 0 ${-r} Z`;
};
const Moonphases = ({ t, T, k }) => {
  const n = 8, cur = Math.floor(t * 1.1) % n;
  return (
    <g>
      <Stars k={k} T={T} t={t} n={50} y1={1000} />
      {Array.from({ length: n }, (_, i) => {
        const u = i / (n - 1), a = (200 + u * 140) * R, x = 540 + Math.cos(a) * 430, y = 760 + Math.sin(a) * 420, p = (i + 0.5) / n, s = easeOut((t - i * 0.18) / 0.6), on = i === cur;
        return (
          <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(s * (on ? 1.15 : 1))})`}>
            {on && <circle r={78} fill={T.gold} opacity="0.18" />}
            <circle r={52} fill={T.deep} stroke={T.line} strokeWidth="2" />
            <g transform={p > 0.5 ? "scale(-1 1)" : undefined}><path d={moonLit(p > 0.5 ? 1 - p : p, 52)} fill={T.gold} /></g>
          </g>
        );
      })}
    </g>
  );
};

// seven skies, one above another, opening in turn (al-Mulk 3)
const SevenSkies = ({ t, T, k }) => (
  <g>
    <Glow id={k + "g"} color={T.gold} cx={540} cy={430} r={520} o={0.35} />
    {Array.from({ length: 7 }, (_, j) => {
      const i = 6 - j, rx = 150 + i * 62, ry = rx * 1.08, s = sstep((t - i * 0.32) / 0.7);
      return (
        <g key={i} opacity={f1(s)}>
          <path d={`M${540 - rx} 900 A${rx} ${ry} 0 0 1 ${540 + rx} 900 Z`} fill={i % 2 ? T.sky[1] : T.sky[2]} opacity="0.55" />
          <path d={`M${540 - rx} 900 A${rx} ${ry} 0 0 1 ${540 + rx} 900`} fill="none" stroke={T.gold} strokeWidth={f1(3.5 - i * 0.3)} opacity={f1(0.95 - i * 0.08)} />
          {Array.from({ length: 5 + i }, (_, q) => { const a = (200 + random(k + "a" + i + q) * 140) * R, rr = rx - 31; return <circle key={q} cx={f1(540 + Math.cos(a) * rr)} cy={f1(900 + Math.sin(a) * rr * 1.08)} r={2.2} fill={T.text} opacity={f1(0.5 + 0.5 * Math.sin(t * 2 + q + i))} />; })}
        </g>
      );
    })}
    <path d="M100 900 L980 900" stroke={T.gold} strokeWidth="3" />
  </g>
);

// a minaret calling: rings of voice spreading out from its balcony over the roofs (no music)
const Adhan = ({ t, T, k }) => {
  const d = ease(t / 1.6);
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={400} r={480} o={0.4} />
      {Array.from({ length: 6 }, (_, j) => {
        const r = ((t * 130 + j * 100) % 600) + 50, o = clamp01(1 - r / 640) * d;
        return [-1, 1].map((s) => <path key={j + "" + s} d={`M${f1(540 + s * r * Math.cos(55 * R))} ${f1(400 - r * Math.sin(55 * R))} A${f1(r)} ${f1(r)} 0 0 ${s > 0 ? 1 : 0} ${f1(540 + s * r * Math.cos(55 * R))} ${f1(400 + r * Math.sin(55 * R))}`} fill="none" stroke={T.gold} strokeWidth="4" strokeLinecap="round" opacity={f1(o * 0.8)} />);
      })}
      <g fill={T.deep} stroke={T.gold} strokeWidth="4" strokeLinejoin="round">
        <path d="M500 1000 L500 540 L580 540 L580 1000 Z" />
        <path d="M466 520 L614 520 L600 548 L480 548 Z" />
        <path d="M512 520 L512 372 L568 372 L568 520 Z" />
        <path d="M490 356 L590 356 L578 380 L502 380 Z" />
        <path d="M518 356 L540 250 L562 356 Z" />
      </g>
      {[420, 470].map((y) => <path key={y} d={archPath(528, 552, y + 34, y + 10, y)} fill={T.gold} opacity="0.85" />)}
      <path d="M531 240 a14 14 0 1 0 20 -12 a10 10 0 1 1 -20 12" fill={T.gold} />
      <path d="M-20 1000 L-20 860 L120 860 L120 820 C160 780 220 780 260 820 L260 860 L400 860 L400 900 L680 900 L680 840 C720 790 800 790 840 840 L840 880 L960 880 L960 830 L1100 830 L1100 1000 Z" fill={T.deep} />
    </g>
  );
};

// a wudu ewer leans forward and pours a clear stream into a basin
const Ibriq = ({ t, T, k }) => {
  const tilt = 38 + Math.sin(t * 0.9) * 3, pour = clamp01((t - 0.5) / 0.5), S = 1.45, ox = 350, oy = 440, bx = 680, by = 840;
  const tip = (() => { const a = tilt * R, x = 156 * S, y = -108 * S; return [ox + x * Math.cos(a) - y * Math.sin(a), oy + x * Math.sin(a) + y * Math.cos(a)]; })();
  const stream = `M${f1(tip[0])} ${f1(tip[1])} Q${f1(tip[0] + 66)} ${f1(tip[1] + 4)} ${bx} ${f1(tip[1] + (by - 4 - tip[1]) * pour)}`;
  return (
    <g>
      <Glow id={k + "g"} color={T.soft} cx={bx} cy={by - 60} r={380} o={0.45} />
      <path d={stream} stroke={T.soft} strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.85" />
      <path d={stream} stroke={T.text} strokeWidth="2.5" fill="none" strokeDasharray="10 26" strokeDashoffset={f1(-t * 160)} opacity="0.8" />
      <g transform={`translate(${ox} ${oy}) rotate(${f1(tilt)}) scale(${S})`} fill={T.deep} stroke={T.gold} strokeWidth="3.5" strokeLinejoin="round">
        <path d="M-72 -60 C-136 -60 -136 34 -74 34" fill="none" strokeWidth="6.5" />
        <path d="M66 0 C110 -20 130 -70 150 -112 L162 -104 C140 -60 118 -6 74 22 Z" />
        <path d="M-60 60 C-92 20 -82 -60 -40 -90 L-26 -130 L26 -130 L40 -90 C82 -60 92 20 60 60 Z" />
        <path d="M-40 60 L40 60 L52 82 L-52 82 Z" />
        <path d="M-30 -130 L30 -130 L22 -150 L-22 -150 Z" />
        <circle cx={0} cy={-160} r={9} />
        <path d="M-70 -20 C-30 -6 30 -6 70 -20" fill="none" strokeWidth="1.8" opacity="0.7" />
      </g>
      <path d={`M${bx - 150} ${by} C${bx - 150} ${by + 66} ${bx + 150} ${by + 66} ${bx + 150} ${by} Z`} fill={T.deep} stroke={T.gold} strokeWidth="4" />
      {[0, 1, 2].map((j) => { const r = (t * 0.9 + j / 3) % 1; return <ellipse key={j} cx={bx} cy={by + 2} rx={f1(16 + r * 110)} ry={f1(4 + r * 14)} fill="none" stroke={T.soft} strokeWidth="2" opacity={f1(pour * (1 - r))} />; })}
      {Array.from({ length: 8 }, (_, i) => { const ph = (t * 1.6 + random(k + "s" + i)) % 1, a = (-150 + random(k + "a" + i) * 120) * R; return <circle key={i} cx={f1(bx + Math.cos(a) * ph * 70)} cy={f1(by - 10 + Math.sin(a) * ph * 60 + ph * ph * 40)} r={3} fill={T.soft} opacity={f1(pour * (1 - ph))} />; })}
    </g>
  );
};

// iftar: a crescent appears, dates fill a bowl, a glass of water beside it
const Dates = ({ t, T, k }) => {
  const m = easeOut(t / 0.9), w = clamp01((t - 1.4) / 1.2);
  const DATES = [[440, 806, -30], [490, 800, 10], [540, 796, -12], [590, 800, 24], [640, 806, -40], [470, 770, 40], [520, 764, -24], [570, 766, 18], [620, 772, -8], [500, 734, -50], [560, 730, 30]];
  return (
    <g>
      <defs><linearGradient id={k + "dt"} x1="0" y1="-40" x2="0" y2="40" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#c27a3a" /><stop offset="1" stopColor="#5e2a12" /></linearGradient></defs>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={300} r={340} o={0.6 * m} />
      <path d="M520 200 a90 90 0 1 0 70 -150 a70 70 0 1 1 -70 150" fill={T.gold} opacity={f1(m)} />
      {DATES.map(([x, y, a], i) => { const s = easeOut((t - 0.5 - i * 0.12) / 0.35); return <g key={i} transform={`translate(${x} ${f1(y - (1 - s) * 60)}) rotate(${a}) scale(${f1(s)})`}><ellipse rx={24} ry={42} fill={`url(#${k}dt)`} /><ellipse cx={-8} cy={-14} rx={5} ry={14} fill="#f6d7a7" opacity="0.4" /></g>; })}
      <path d="M380 800 C380 880 700 880 700 800 L690 790 L390 790 Z" fill={T.deep} stroke={T.gold} strokeWidth="5" strokeLinejoin="round" />
      <path d="M396 812 C430 846 650 846 684 812" fill="none" stroke={T.gold} strokeWidth="2" opacity="0.6" />
      <g transform="translate(800 690)">
        <path d="M-40 -110 L40 -110 L32 120 L-32 120 Z" fill={T.soft} opacity="0.18" stroke={T.text} strokeWidth="3" />
        <path d={`M${f1(-38 + 0.06 * 230 * (1 - w))} ${f1(120 - 220 * w)} L${f1(38 - 0.06 * 230 * (1 - w))} ${f1(120 - 220 * w)} L32 120 L-32 120 Z`} fill={T.soft} opacity="0.55" />
      </g>
    </g>
  );
};

// an Arabic coffee pot leans forward and pours into a small cup; steam rises: welcome and generosity
const Dallah = ({ t, T, k }) => {
  const tilt = 36 + Math.sin(t * 0.8) * 2, pour = clamp01((t - 0.7) / 0.6), ox = 400, oy = 540, cx = 800, cy = 860;
  const tip = (() => { const a = tilt * R, x = 176, y = -214; return [ox + x * Math.cos(a) - y * Math.sin(a), oy + x * Math.sin(a) + y * Math.cos(a)]; })();
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={560} cy={560} r={460} o={0.4} />
      <path d={`M${f1(tip[0])} ${f1(tip[1])} Q${f1(tip[0] + 70)} ${f1(tip[1] - 6)} ${cx} ${f1(tip[1] + (cy - 44 - tip[1]) * pour)}`} stroke="#7a4a22" strokeWidth="7" fill="none" strokeLinecap="round" opacity={f1(pour)} />
      <g transform={`translate(${ox} ${oy}) rotate(${f1(tilt)})`} fill={T.deep} stroke={T.gold} strokeWidth="5" strokeLinejoin="round">
        <path d="M-62 -130 C-152 -130 -152 40 -96 60" fill="none" strokeWidth="12" />
        <path d="M50 -50 C110 -60 140 -120 176 -214 L160 -212 C130 -140 100 -92 54 -80 Z" />
        <path d="M-90 150 C-122 90 -112 10 -60 -10 L60 -10 C112 10 122 90 90 150 Z" />
        <path d="M-60 -10 L-40 -40 L40 -40 L60 -10 Z" />
        <path d="M-40 -40 C-60 -80 -70 -120 -60 -150 L60 -150 C70 -120 60 -80 40 -40 Z" />
        <path d="M-60 -150 C-50 -198 50 -198 60 -150 Z" />
        <path d="M0 -188 L0 -224" strokeWidth="6" /><circle cx={0} cy={-230} r={9} />
        <path d="M-100 150 L100 150 L88 172 L-88 172 Z" />
        <path d="M-96 60 C-40 76 40 76 96 60 M-62 -120 C-20 -112 20 -112 62 -120" fill="none" strokeWidth="2.5" opacity="0.7" />
      </g>
      <g transform={`translate(${cx} ${cy})`} fill={T.deep} stroke={T.gold} strokeWidth="4">
        <path d="M-50 -40 L50 -40 C46 10 30 30 0 30 C-30 30 -46 10 -50 -40 Z" />
        <ellipse cx={0} cy={-40} rx={50} ry={9} fill="#7a4a22" />
      </g>
      {[0, 1, 2].map((j) => { const ph = (t * 0.4 + j / 3) % 1; return <path key={j} d={`M${cx - 14 + j * 14} ${f1(cy - 60 - ph * 200)} q-14 -20 0 -40 q14 -20 0 -40`} stroke={T.soft} strokeWidth="4" fill="none" strokeLinecap="round" opacity={f1(Math.sin(ph * Math.PI) * 0.6)} />; })}
    </g>
  );
};

// an incense burner, its smoke curling up in long slow ribbons
const Bukhoor = ({ t, T, k }) => {
  const wisp = (j) => {
    let d = "";
    for (let i = 0; i <= 40; i++) { const u = i / 40, y = 690 - u * 560, amp = 8 + u * 70; d += (i ? "L" : "M") + f1(540 + (j - 1.5) * 10 + Math.sin(u * 7 - t * 1.6 + j * 1.9) * amp) + " " + f1(y) + " "; }
    return d;
  };
  return (
    <g>
      <defs><linearGradient id={k + "sm"} x1="0" y1="690" x2="0" y2="130" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={T.soft} stopOpacity="0.8" /><stop offset="1" stopColor={T.soft} stopOpacity="0" /></linearGradient></defs>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={700} r={300} o={0.5 + 0.1 * Math.sin(t * 3)} />
      {[0, 1, 2, 3].map((j) => <path key={j} d={wisp(j)} stroke={`url(#${k}sm)`} strokeWidth={f1(7 - j)} fill="none" strokeLinecap="round" />)}
      <g fill={T.deep} stroke={T.gold} strokeWidth="5" strokeLinejoin="round">
        <path d="M430 700 C440 760 640 760 650 700 Z" />
        <path d="M470 748 L610 748 L594 790 L486 790 Z" />
        <path d="M510 790 L570 790 L560 880 L520 880 Z" />
        <path d="M440 880 L640 880 L660 960 L420 960 Z" />
        <path d="M460 910 L620 910 M452 935 L628 935" fill="none" strokeWidth="2.5" opacity="0.7" />
      </g>
      <ellipse cx={540} cy={702} rx={96} ry={10} fill={T.gold} opacity={f1(0.6 + 0.3 * Math.sin(t * 4))} />
    </g>
  );
};

// a reed pen sweeps one long flourish from right to left (a stroke, not words): the cut nib leaves thick and thin
const qalamPt = (s) => [880 - 680 * s, 600 + 110 * Math.sin(3 * Math.PI * s) * Math.pow(1 - s, 1.3) - 170 * Math.pow(s, 7)];
const Qalam = ({ t, T, k }) => {
  const p = ease(t / 3), N = 240, n = Math.max(1, Math.floor(N * p));
  const nibAt = (s) => { const w = 18 * (0.25 + 0.75 * Math.min(1, s * 10, (1 - s) * 5)); return [Math.cos(-75 * R) * w, Math.sin(-75 * R) * w]; };
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = qalamPt(i / N), b = qalamPt((i + 1) / N), na = nibAt(i / N), nb = nibAt((i + 1) / N);
    let q = [[a[0] + na[0], a[1] + na[1]], [b[0] + nb[0], b[1] + nb[1]], [b[0] - nb[0], b[1] - nb[1]], [a[0] - na[0], a[1] - na[1]]];
    const cr = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0]);
    if (cr < 0) q = q.reverse();
    d += "M" + q.map((v) => f1(v[0]) + " " + f1(v[1])).join(" L") + " Z ";
  }
  const e = qalamPt(n / N);
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={580} r={460} o={0.35} />
      <path d={d} fill={T.gold} />
      <g transform={`translate(${f1(e[0])} ${f1(e[1])}) rotate(40)`}>
        <path d="M0 0 L-11 -36 L-11 -300 L11 -300 L11 -36 Z" fill={T.line} stroke={T.gold} strokeWidth="2.5" />
        <path d="M-11 -262 L11 -262 M-11 -244 L11 -244 M0 -36 L0 -12" stroke={T.gold} strokeWidth="2.5" />
      </g>
      <g transform="translate(900 860)"><path d="M-46 -40 L46 -40 L56 40 L-56 40 Z" fill={T.deep} stroke={T.gold} strokeWidth="4" /><ellipse cx={0} cy={-40} rx={46} ry={10} fill={T.line} /></g>
    </g>
  );
};

// a phone fills with notifications, then they dissolve and its dark glass shows the quiet moon
const Phone = ({ t, T, k }) => {
  const off = sstep((t - 2.6) / 1), moon = sstep((t - 3.4) / 1);
  return (
    <g>
      <Glow id={k + "g"} color={T.soft} cx={540} cy={560} r={420} o={0.5 * (1 - off) + 0.25 * moon} />
      <rect x={380} y={250} width={320} height={640} rx={44} fill={T.deep} stroke={T.gold} strokeWidth="5" />
      <rect x={398} y={276} width={284} height={588} rx={30} fill={T.soft} opacity={f1(0.22 * (1 - off) + 0.04)} />
      <rect x={500} y={262} width={80} height={10} rx={5} fill={T.line} />
      {Array.from({ length: 6 }, (_, j) => {
        const s = sstep((t - 0.3 - j * 0.32) / 0.35), up = off * (60 + j * 20);
        return (
          <g key={j} transform={`translate(${f1(410 + (1 - s) * 40)} ${f1(300 + j * 86 - up)})`} opacity={f1(s * (1 - off))}>
            <rect width={260} height={68} rx={16} fill={T.text} opacity="0.9" />
            <circle cx={34} cy={34} r={18} fill={T.gold} />
            <rect x={64} y={20} width={150} height={10} rx={5} fill={T.deep} opacity="0.6" />
            <rect x={64} y={40} width={110} height={8} rx={4} fill={T.deep} opacity="0.35" />
          </g>
        );
      })}
      <g opacity={f1(moon)}>
        <path d="M560 470 a70 70 0 1 0 50 -120 a56 56 0 1 1 -50 120" fill={T.gold} />
        {[[460, 420], [620, 560], [500, 640], [590, 380]].map(([x, y], i) => <path key={i} d={twinkle(x, y, 9)} fill={T.text} opacity={f1(0.6 + 0.4 * Math.sin(t * 3 + i))} />)}
      </g>
    </g>
  );
};

// arches passing by as we move through a tunnel toward the light at its end
const Tunnel = ({ t, T, k }) => {
  const n = 9;
  const arches = Array.from({ length: n }, (_, i) => { const z = ((i - t * 0.55) % n + n) % n + 0.6; return { z, s: 1.4 / z }; }).sort((a, b) => b.z - a.z);
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={600} r={300} o={0.95} />
      <path d={archPath(500, 580, 700, 560, 510) + " Z"} fill={T.text} opacity="0.85" />
      {arches.map(({ z, s }, i) => (
        <g key={i} transform={`translate(540 600) scale(${f1(s * 100) / 100})`} opacity={f1(clamp01((n + 0.6 - z) / 2) * clamp01(z - 0.6) )}>
          <path d={archPath(-450, 450, 520, -120, -470)} fill="none" stroke={T.line} strokeWidth={f1(16 / Math.max(0.4, s))} />
          <path d={archPath(-450, 450, 520, -120, -470)} fill="none" stroke={T.gold} strokeWidth={f1(3 / Math.max(0.4, s))} opacity="0.7" />
        </g>
      ))}
    </g>
  );
};

// two roads part: one runs into the dark, the other into the light
const Crossroads = ({ t, T, k }) => {
  const g = ease(t / 2);
  return (
    <g>
      <Glow id={k + "gr"} color={T.gold} cx={820} cy={520} r={420} o={0.7 * g} />
      <rect x={-20} y={560} width={W + 40} height={600} fill={T.deep} />
      <Glow id={k + "dk"} color={isLight(T) ? T.text : "#000"} cx={290} cy={560} r={330} o={isLight(T) ? 0.3 : 0.65} />
      <path d="M360 1100 L480 800 L300 560 L330 560 L540 790 L760 560 L800 560 L600 800 L720 1100 Z" fill={T.line} opacity="0.55" />
      <path d="M540 790 L760 560 L800 560 L600 800 L720 1100 L560 1100 Z" fill={T.gold} opacity={f1(0.55 * g)} />
      {Array.from({ length: 10 }, (_, i) => { const ph = (t * 0.25 + i / 10) % 1, x = lerp(640, 780, ph), y = lerp(1060, 580, ph); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(5 - ph * 3)} fill={T.text} opacity={f1(g * Math.sin(ph * Math.PI))} />; })}
      <g stroke={T.gold} strokeWidth="5" fill={T.deep} strokeLinejoin="round">
        <path d="M540 790 L540 600" fill="none" strokeWidth="8" />
        <path d="M540 620 L640 620 L668 642 L640 664 L540 664 Z" fill={T.gold} fillOpacity={f1(0.4 + 0.4 * g)} />
        <path d="M540 680 L440 680 L412 702 L440 724 L540 724 Z" />
      </g>
    </g>
  );
};

// a rope of light let down from above, twisting as it comes (Al 'Imran 103)
const Rope = ({ t, T, k }) => {
  const xAt = (y) => 540 + Math.sin(y * 0.006 + t * 0.8) * 34 * (y / 1000);
  let d = "";
  for (let y = 60; y <= 1000; y += 20) d += (y === 60 ? "M" : "L") + f1(xAt(y)) + " " + y + " ";
  const marks = [];
  for (let j = 0; j < 40; j++) { const y = 70 + ((j * 26 + t * 60) % 930); marks.push(<line key={j} x1={f1(xAt(y) - 16)} y1={f1(y + 10)} x2={f1(xAt(y - 22) + 16)} y2={f1(y - 12)} stroke={T.deep} strokeWidth="5" opacity="0.45" strokeLinecap="round" />); }
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={60} r={520} o={0.9} />
      <path d={d} stroke={T.gold} strokeWidth="38" fill="none" strokeLinecap="round" opacity="0.25" />
      <path d={d} stroke={T.gold} strokeWidth="30" fill="none" strokeLinecap="round" />
      {marks}
      <Specks k={k} T={T} t={t} n={18} x0={420} x1={660} y0={1000} rise={900} o={0.8} />
    </g>
  );
};

// a seed under the soil splits: a root goes down, a shoot comes up and opens two leaves toward the sun
const Seedling = ({ t, T, k }) => {
  const sp = sstep((t - 0.6) / 0.6), root = sstep((t - 0.9) / 1.6), shoot = sstep((t - 1.3) / 1.6), open = sstep((t - 2.8) / 0.9), sw = Math.sin(t * 1.3) * 3 * open;
  const top = 758 - 250 * shoot, tx = 540 + sw * 1.5;
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={900} cy={160} r={460} o={0.6} />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={900} y1={160} x2={f1(900 - 700 * Math.cos((24 + i * 8) * R))} y2={f1(160 + 700 * Math.sin((24 + i * 8) * R))} stroke={T.gold} strokeWidth="22" opacity="0.05" />)}
      <rect x={-20} y={700} width={W + 40} height={420} fill={T.deep} />
      {[760, 830, 910, 990].map((y, i) => <path key={i} d={`M-20 ${y} Q540 ${y + (i % 2 ? 14 : -10)} 1100 ${y}`} stroke={T.line} strokeWidth="1.5" opacity="0.3" fill="none" />)}
      <path d="M-20 700 Q540 690 1100 700" stroke={T.line} strokeWidth="3" fill="none" />
      <g transform="translate(540 700) scale(1.5) translate(-540 -700)">
        <path d={`M540 784 C530 814 554 844 536 ${f1(784 + 150 * root)}`} stroke={T.text} strokeWidth="3" fill="none" opacity="0.7" {...draw(root)} />
        <path d="M538 812 L512 836 M541 842 L566 862" stroke={T.text} strokeWidth="1.8" fill="none" opacity={f1(0.6 * root)} />
        <g transform={`rotate(${f1(-sp * 18)} 540 774)`}><path d="M540 758 C512 758 508 790 540 790 Z" fill={T.gold} /></g>
        <g transform={`rotate(${f1(sp * 18)} 540 774)`}><path d="M540 758 C568 758 572 790 540 790 Z" fill={T.gold} /></g>
        {shoot > 0 && <path d={`M540 772 Q${f1(540 + sw)} ${f1((772 + top) / 2)} ${f1(tx)} ${f1(top)}`} stroke={GREEN} strokeWidth="5" strokeLinecap="round" fill="none" />}
        {open > 0 && [-1, 1].map((s) => <ellipse key={s} cx={f1(tx + s * 26 * open)} cy={f1(top - 6)} rx={f1(28 * open)} ry={f1(11 * open)} transform={`rotate(${f1(-s * 22)} ${f1(tx + s * 26 * open)} ${f1(top - 6)})`} fill={GREEN} />)}
      </g>
    </g>
  );
};

// coins dropping one by one onto three stacks that rise: what is given grows
const Coins = ({ t, T, k }) => {
  const coin = (x, y, key, o = 1) => (
    <g key={key} transform={`translate(${f1(x)} ${f1(y)})`} opacity={o}>
      <path d="M-70 0 L-70 14 A70 20 0 0 0 70 14 L70 0 Z" fill={T.line} />
      <ellipse cx={0} cy={0} rx={70} ry={20} fill={T.gold} />
      <ellipse cx={0} cy={0} rx={52} ry={13} fill="none" stroke={T.deep} strokeWidth="2" opacity="0.35" />
    </g>
  );
  const items = [];
  for (let j = 0; j < 21; j++) {
    const tj = 0.2 + j * 0.24, f = clamp01((t - tj) / 0.45);
    if (f <= 0) break;
    const col = j % 3, lvl = Math.floor(j / 3), x = 360 + col * 180, ty = 860 - lvl * 22;
    const y = f < 1 ? lerp(-80, ty, f * f) : ty - Math.max(0, Math.sin((t - tj - 0.45) * 14)) * 8 * Math.exp(-(t - tj - 0.45) * 6);
    items.push(coin(x, y, j));
  }
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={700} r={420} o={0.45} />
      {items}
      <rect x={-200} y={0} width={140} height={1100} fill={T.text} opacity="0.12" transform={`translate(${f1(((t * 400) % 1700) - 100)} 0) skewX(-20)`} />
    </g>
  );
};

// a house at night; its windows light one by one and the door spills warm light
const Home = ({ t, T, k }) => {
  const w = (i) => sstep((t - 0.5 - i * 0.4) / 0.4);
  return (
    <g>
      <Stars k={k} T={T} t={t} n={45} y1={520} />
      <path d="M800 210 a70 70 0 1 0 50 -120 a56 56 0 1 1 -50 120" fill={T.gold} opacity="0.9" />
      <path d={`M440 900 L640 900 L760 1100 L320 1100 Z`} fill={T.gold} opacity={f1(0.18 * w(3))} />
      <g fill={T.deep} stroke={T.gold} strokeWidth="4" strokeLinejoin="round">
        <path d="M290 900 L290 570 L790 570 L790 900 Z" />
        <path d="M620 570 L620 450 L790 450 L790 570" />
        <path d="M280 570 L800 570 M610 450 L800 450" fill="none" strokeWidth="8" />
      </g>
      {[300, 340, 380, 420, 460, 500, 540, 580].map((x) => <rect key={x} x={x} y={548} width={22} height={18} fill={T.deep} stroke={T.gold} strokeWidth="2" />)}
      {[[345, 625, 0], [665, 625, 1], [680, 480, 2]].map(([x, y, i]) => <path key={i} d={archPath(x, x + 70, y + 80, y + 24, y)} fill={T.gold} opacity={f1(0.15 + 0.85 * w(i))} stroke={T.gold} strokeWidth="3" />)}
      <path d={archPath(480, 600, 900, 760, 700)} fill={T.gold} opacity={f1(0.15 + 0.85 * w(3))} stroke={T.gold} strokeWidth="4" />
      {[0, 1, 2].map((i) => <Glow key={i} id={k + "w" + i} color={T.gold} cx={[380, 700, 715][i]} cy={[660, 660, 515][i]} r={110} o={0.5 * w(i)} />)}
      <g transform="translate(640 740)"><line x1={0} y1={-30} x2={0} y2={0} stroke={T.gold} strokeWidth="3" /><rect x={-10} y={0} width={20} height={30} rx={4} fill={T.gold} opacity={f1(0.6 + 0.4 * Math.sin(t * 5))} /></g>
      <KPalm x={180} y={900} s={0.95} fill={T.deep} t={t} i={1} />
    </g>
  );
};

// eid: strings of lights come on along two garlands, lanterns sway, a crescent and star shine
const Eid = ({ t, T, k }) => {
  const garland = (y0, sag, n, off) => Array.from({ length: n }, (_, i) => {
    const u = i / (n - 1), x = -10 + u * 1100, y = y0 + sag * (1 - Math.pow(2 * u - 1, 2)), on = clamp01((t * 6 - i - off) / 1) * (0.55 + 0.45 * Math.sin(t * 4 + i * 1.3));
    return <g key={i}><circle cx={f1(x)} cy={f1(y)} r={10} fill={i % 2 ? T.gold : T.soft} opacity={f1(0.25 + 0.75 * on)} /><circle cx={f1(x)} cy={f1(y)} r={22} fill={T.gold} opacity={f1(0.12 * on)} /></g>;
  });
  const lantern = (x, len, i) => {
    const sw = Math.sin(t * 1.4 + i) * 5;
    return (
      <g key={i} transform={`rotate(${f1(sw)} ${x} 0)`}>
        <line x1={x} y1={0} x2={x} y2={len} stroke={T.line} strokeWidth="2" />
        <g transform={`translate(${x} ${len})`} fill={T.deep} stroke={T.gold} strokeWidth="3.5" strokeLinejoin="round">
          <path d="M-20 0 L20 0 L30 22 L-30 22 Z" /><path d="M-30 22 L30 22 L24 92 L-24 92 Z" /><path d="M-24 92 L24 92 L0 124 Z" />
          <path d={archPath(-12, 12, 84, 46, 32) + " Z"} fill={T.gold} opacity={f1(0.6 + 0.4 * Math.sin(t * 3 + i))} stroke="none" />
        </g>
      </g>
    );
  };
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={600} r={400} o={0.5} />
      <path d="M-10 170 Q540 330 1090 170 M-10 260 Q540 420 1090 260" stroke={T.line} strokeWidth="2" fill="none" />
      {garland(170, 160, 19, 0)}{garland(260, 160, 19, 3)}
      {[[220, 380, 0], [860, 420, 1], [540, 330, 2]].map(([x, l, i]) => lantern(x, l, i))}
      <path d="M560 760 a110 110 0 1 0 80 -190 a88 88 0 1 1 -80 190" fill={T.gold} />
      <path d={starPath(650, 640, 5, 26, 11)} fill={T.gold} />
      {Array.from({ length: 12 }, (_, i) => { const ph = (t * 0.7 + random(k + "tw" + i)) % 1; return <path key={i} d={twinkle(120 + random(k + "x" + i) * 840, 420 + random(k + "y" + i) * 480, 6 + 8 * Math.sin(ph * Math.PI))} fill={T.text} opacity={f1(Math.sin(ph * Math.PI))} />; })}
    </g>
  );
};

// the Dome of the Rock in al-Aqsa: it draws itself, then its golden dome catches the light
const Aqsa = ({ t, T, k }) => {
  const p = ease(t / 2), l = easeOut((t - 1.6) / 1), sh = ((t * 0.35) % 1.6) - 0.3;
  return (
    <g>
      <defs><linearGradient id={k + "dm"} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={T.gold} stopOpacity="0.75" /><stop offset={f1(clamp01(sh))} stopColor={T.text} stopOpacity="0.95" /><stop offset="1" stopColor={T.gold} stopOpacity="0.75" /></linearGradient></defs>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={520} r={480} o={0.45 * l} />
      <path d="M400 540 C400 420 470 350 540 330 C610 350 680 420 680 540 Z" fill={`url(#${k}dm)`} opacity={f1(l)} />
      <g fill="none" stroke={T.gold} strokeWidth="5" strokeLinejoin="round">
        <path d="M400 540 C400 420 470 350 540 330 C610 350 680 420 680 540" {...draw(p)} />
        <path d="M390 540 L690 540 L690 620 L390 620 Z" {...draw(p)} />
        <path d="M250 620 L830 620 L830 900 L250 900 Z" {...draw(p)} />
        <path d="M240 640 L840 640 M250 880 L830 880" strokeWidth="3" {...draw(p)} />
      </g>
      <path d="M390 540 L690 540 L690 620 L390 620 Z M250 620 L830 620 L830 900 L250 900 Z" fill={T.deep} opacity={f1(0.6 * l)} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={archPath(282 + i * 76, 324 + i * 76, 840, 720, 690)} fill={T.gold} opacity={f1(l * (0.45 + 0.3 * Math.sin(t * 1.4 + i)))} />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={archPath(416 + i * 44, 440 + i * 44, 606, 576, 560)} fill={T.gold} opacity={f1(l * 0.6)} />)}
      <path d="M540 330 L540 272" stroke={T.gold} strokeWidth="4" />
      <path d="M531 262 a14 14 0 1 0 20 -12 a10 10 0 1 1 -20 12" fill={T.gold} opacity={f1(l)} />
    </g>
  );
};

// the green dome of the Prophet's Mosque in Madinah, with a minaret beside it (the building only)
const GreenDome = ({ t, T, k }) => {
  const p = ease(t / 2), l = easeOut((t - 1.5) / 1);
  return (
    <g>
      <defs><linearGradient id={k + "gd"} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1f6b45" /><stop offset="0.45" stopColor="#3fa66b" /><stop offset="1" stopColor="#1a5a3a" /></linearGradient></defs>
      <Glow id={k + "g"} color={T.gold} cx={560} cy={520} r={480} o={0.4 * l} />
      <g fill={T.deep} stroke={T.gold} strokeWidth="4" strokeLinejoin="round">
        <path d="M200 900 L200 330 L240 330 L240 900 Z" />
        <path d="M188 520 L252 520 L246 540 L194 540 Z M188 380 L252 380 L246 398 L194 398 Z" />
        <path d="M204 330 L220 230 L236 330 Z" />
        <path d="M290 900 L290 690 L830 690 L830 900 Z" />
        <path d="M450 690 L450 590 L670 590 L670 690 Z" />
      </g>
      <path d="M446 590 C446 470 500 410 560 392 C620 410 674 470 674 590 Z" fill={`url(#${k}gd)`} stroke={T.gold} strokeWidth="4" opacity={f1(0.2 + 0.8 * l)} />
      {[-70, -35, 0, 35, 70].map((dx) => <path key={dx} d={`M${560 + dx * 1.6} 590 Q${560 + dx * 1.1} 470 560 394`} stroke={T.gold} strokeWidth="1.5" fill="none" opacity={f1(0.4 * l)} />)}
      <path d="M560 392 L560 336" stroke={T.gold} strokeWidth="4" />
      <path d="M551 326 a14 14 0 1 0 20 -12 a10 10 0 1 1 -20 12" fill={T.gold} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={archPath(316 + i * 72, 360 + i * 72, 880, 760, 728)} fill={T.gold} opacity={f1(0.15 + 0.6 * l)} {...(l < 0.05 ? draw(p) : {})} />)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={archPath(474 + i * 48, 498 + i * 48, 676, 640, 622)} fill={T.gold} opacity={f1(0.6 * l)} />)}
    </g>
  );
};

// bees weaving loops around a honeycomb; honey gathers and drips (an-Nahl 68-69)
const hexPath = (x, y, r) => Array.from({ length: 6 }, (_, i) => { const a = (60 * i + 30) * R; return (i ? "L" : "M") + f1(x + r * Math.cos(a)) + " " + f1(y + r * Math.sin(a)); }).join(" ") + " Z";
const Bee = ({ t, T, k }) => {
  const cells = [];
  for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++) { if (Math.abs(q + r) > 2) continue; const x = 600 + 48 * Math.sqrt(3) * (q + r / 2), y = 560 + 72 * r; cells.push([x, y, q, r]); }
  const drip = (t % 2.4) / 2.4;
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={600} cy={560} r={420} o={0.5} />
      {cells.map(([x, y, q, r], i) => <path key={i} d={hexPath(x, y, 46)} fill={T.gold} fillOpacity={f1(random(k + "c" + i) > 0.4 ? 0.85 * clamp01((t - i * 0.06) / 0.4) : 0.1)} stroke={T.gold} strokeWidth="4" />)}
      <path d={`M600 ${f1(764)} Q586 ${f1(790 + drip * 40)} 600 ${f1(800 + drip * 70)} Q614 ${f1(790 + drip * 40)} 600 764 Z`} fill={T.gold} opacity={f1(1 - drip * 0.3)} />
      {drip > 0.7 && <circle cx={600} cy={f1(870 + (drip - 0.7) * 600)} r={9} fill={T.gold} opacity={f1(1 - (drip - 0.7) / 0.3)} />}
      {Array.from({ length: 5 }, (_, i) => {
        const ph = t * 0.9 + i * 1.3, x = 540 + 330 * Math.sin(ph), y = 560 + 230 * Math.sin(ph * 1.7 + i * 2.1);
        const vx = 330 * Math.cos(ph), vy = 230 * 1.7 * Math.cos(ph * 1.7 + i * 2.1), a = Math.atan2(vy, vx) / R, wg = 0.4 + 0.6 * Math.abs(Math.sin(t * 40 + i));
        return (
          <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(1.7)`}>
            <ellipse cx={-4} cy={-12} rx={14} ry={f1(9 * wg)} fill={T.text} opacity="0.55" />
            <ellipse cx={0} cy={0} rx={18} ry={11} fill={T.gold} />
            <path d="M-6 -10 L-6 10 M3 -11 L3 11" stroke={T.deep} strokeWidth="4" />
            <circle cx={18} cy={0} r={6} fill={T.deep} />
          </g>
        );
      })}
    </g>
  );
};

// a caravan of camels walking along a dune crest at sunset, a star guiding them
const CAMEL = "M-70 -70 C-74 -100 -40 -128 -10 -118 C10 -152 42 -148 52 -112 C70 -104 80 -92 78 -74 C70 -60 -60 -58 -70 -70 Z M66 -98 C96 -110 104 -150 112 -176 L126 -176 C122 -146 112 -100 82 -72 Z M108 -182 C112 -196 140 -196 152 -184 C158 -176 150 -168 140 -169 L116 -166 Z M-70 -84 C-84 -80 -88 -60 -84 -44 L-80 -44 C-82 -60 -78 -74 -68 -78 Z";
const Caravan = ({ t, T, k }) => (
  <g>
    <Glow id={k + "sun"} color={T.gold} cx={540} cy={720} r={560} o={0.7} />
    <circle cx={540} cy={712} r={110} fill={T.gold} opacity="0.85" />
    <path d={twinkle(780, 240, 26)} fill={T.text} />
    <circle cx={780} cy={240} r={40} fill={T.text} opacity="0.12" />
    <path d="M-20 760 C200 700 360 690 560 716 C760 742 900 700 1100 690 L1100 1100 L-20 1100 Z" fill={T.deep} />
    <path d="M-20 860 C240 820 520 880 760 850 C900 832 1000 840 1100 850 L1100 1100 L-20 1100 Z" fill={T.line} opacity="0.35" />
    {Array.from({ length: 4 }, (_, i) => {
      const x = ((t * 34 + i * 190) % 1400) - 220, y = 712 + Math.sin((x + 20) * 0.006) * 14 - 2, ph = t * 3.2 + i;
      return (
        <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(0.82)`} fill={T.deep} stroke={T.deep}>
          <path d={CAMEL} stroke="none" />
          {[[-52, 0], [-36, Math.PI], [48, Math.PI], [64, 0]].map(([lx, o], j) => { const a = Math.sin(ph + o) * 14; return <line key={j} x1={lx} y1={-66} x2={f1(lx + Math.sin(a * R) * 66)} y2={f1(-66 + Math.cos(a * R) * 66)} strokeWidth="9" strokeLinecap="round" />; })}
          {i > 0 && <path d="M110 -150 Q140 -150 165 -150" fill="none" strokeWidth="2" />}
        </g>
      );
    })}
  </g>
);

// a solar eclipse: the moon slides over the sun, the sky darkens, the corona and stars come out
const Eclipse = ({ t, T, k }) => {
  const mx = 540 + (t - 2.6) * 150, cover = clamp01(1 - Math.abs(mx - 540) / 300), tot = sstep((cover - 0.88) / 0.1);
  return (
    <g>
      <rect x={-20} y={-200} width={W + 40} height={1400} fill="#000" opacity={f1(0.55 * cover)} />
      <Stars k={k} T={T} t={t} n={60} y1={1000} o={tot} />
      <Glow id={k + "g"} color={T.gold} cx={540} cy={520} r={460} o={0.75 * (1 - cover * 0.7)} />
      <Glow id={k + "co"} color={T.text} cx={540} cy={520} r={300} o={0.7 * tot} />
      {Array.from({ length: 16 }, (_, i) => { const a = (i * 22.5 + t * 3) * R, l = 190 + random(k + "c" + i) * 120; return <line key={i} x1={f1(540 + Math.cos(a) * 150)} y1={f1(520 + Math.sin(a) * 150)} x2={f1(540 + Math.cos(a) * l)} y2={f1(520 + Math.sin(a) * l)} stroke={T.text} strokeWidth="3" opacity={f1(0.35 * tot)} strokeLinecap="round" />; })}
      <circle cx={540} cy={520} r={150} fill={T.gold} />
      <circle cx={f1(mx)} cy={520} r={154} fill={T.deep} />
      <circle cx={f1(mx)} cy={520} r={154} fill="none" stroke={T.text} strokeWidth="2.5" opacity={f1(0.4 + 0.6 * tot)} />
      {cover > 0.9 && cover < 0.99 && <circle cx={f1(540 + (mx < 540 ? 148 : -148))} cy={520} r={14} fill={T.text} opacity="0.95" />}
    </g>
  );
};

// a tear-off calendar: page after page flies away, the days counting down
const AR_DIG = "٠١٢٣٤٥٦٧٨٩";
const arNum = (n) => String(n).split("").map((d) => AR_DIG[+d]).join("");
const Calendar = ({ t, T, k }) => {
  const per = 0.75, n = Math.floor(t / per), f = (t % per) / per, day = Math.max(1, 30 - n);
  const page = (num, key, extra) => (
    <g key={key} {...extra}>
      <rect x={350} y={330} width={380} height={470} rx={16} fill={T.text} />
      <rect x={350} y={330} width={380} height={90} rx={16} fill={T.gold} />
      <rect x={350} y={400} width={380} height={20} fill={T.gold} />
      <text x={540} y={680} textAnchor="middle" fontSize="230" fontFamily="serif" fill={T.deep}>{arNum(num)}</text>
    </g>
  );
  const fly = sstep(f / 0.8);
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={560} r={440} o={0.4} />
      <rect x={334} y={318} width={412} height={500} rx={20} fill={T.deep} stroke={T.gold} strokeWidth="4" />
      {page(Math.max(1, day - 1), "under")}
      {day > 1 && page(day, "top", { transform: `translate(${f1(fly * 520)} ${f1(fly * fly * 700)}) rotate(${f1(fly * 50)} 540 330)`, opacity: f1(1 - fly) })}
      {[430, 650].map((x) => <rect key={x} x={x - 10} y={296} width={20} height={56} rx={10} fill={T.line} stroke={T.gold} strokeWidth="3" />)}
    </g>
  );
};

export const EXTRA = {
  hands: Hands, earth: Earth, river: River, chains: Chains, footsteps: Footsteps, lightning: Lightning, girih: Girih, fire: Fire, birds: Birds,
  wheat: Wheat, olive: Olive, web: Web, leaf: Leaf, revive: Revive, fingerprint: Fingerprint, tear: Tear, moonphases: Moonphases, seven_skies: SevenSkies,
  adhan: Adhan, ibriq: Ibriq, dates: Dates, dallah: Dallah, bukhoor: Bukhoor, qalam: Qalam, phone: Phone, tunnel: Tunnel, crossroads: Crossroads,
  rope: Rope, seedling: Seedling, coins: Coins, home: Home, eid: Eid, aqsa: Aqsa, green_dome: GreenDome, bee: Bee, caravan: Caravan, eclipse: Eclipse, calendar: Calendar,
};
