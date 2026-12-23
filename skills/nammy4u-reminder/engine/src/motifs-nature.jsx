// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: nature motifs (15). Drawn in the 1080 x 1100 motif box from the scene's time t.
import React from "react";
import { random } from "remotion";
import { clamp01, ease, easeOut, octa, starPath, twinkle } from "./shapes.js";
import { W, H, Glow, draw, Cloud, poly, deg } from "./common.jsx";

// clouds drifting, light breaking through behind them
const Clouds = ({ t, T, k }) => {
  const p = easeOut(t / 1.6);
  const cl = [[180, 300, 1.2, 14, 0.35], [820, 220, 1, -10, 0.3], [520, 470, 1.5, 9, 0.45], [120, 620, 1.1, 12, 0.3], [900, 560, 1.3, -12, 0.4]];
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={400} r={250 + 160 * p} o={0.55 * p} />
      {Array.from({ length: 9 }, (_, i) => {
        const a = deg(-80 + i * 20 + Math.sin(t * 0.5) * 3);
        return <line key={i} x1={540} y1={400} x2={540 + 900 * Math.sin(a)} y2={400 + 900 * Math.cos(a)} stroke={T.gold} strokeWidth={14} opacity={0.08 * p} />;
      })}
      {cl.map(([x, y, s, v, o], i) => <Cloud key={i} x={x + v * t} y={y} s={s} fill={i % 2 ? T.soft : T.text} o={o * p} />)}
    </g>
  );
};

// a tree growing branch by branch, leaves lighting at the tips
const Tree = ({ t, T, k }) => {
  const segs = [], leaves = [];
  const grow = (x, y, a, len, d, id) => {
    const pd = clamp01(t * 1.5 - d * 0.28);
    if (pd <= 0) return;
    const sway = Math.sin(t * 1.1 + d) * d * 0.6;
    const aa = deg(a + sway);
    const x2 = x + Math.sin(aa) * len * pd, y2 = y - Math.cos(aa) * len * pd;
    segs.push(<line key={id} x1={x} y1={y} x2={x2} y2={y2} stroke={T.line} strokeWidth={Math.max(1.5, 16 - d * 2.2)} strokeLinecap="round" />);
    if (d >= 6) { if (pd >= 1) leaves.push(<circle key={"l" + id} cx={x2} cy={y2} r={7 + 3 * Math.sin(t * 2 + d)} fill={T.gold} opacity={0.75} />); return; }
    if (pd < 1) return;
    const j = (random(k + id) - 0.5) * 14;
    grow(x2, y2, a - 24 + j, len * 0.74, d + 1, id + "a");
    grow(x2, y2, a + 24 + j, len * 0.74, d + 1, id + "b");
  };
  grow(540, 1060, 0, 210, 0, "r");
  return <g><Glow id={k + "g"} color={T.glow} cx={540} cy={520} r={480} o={0.35} />{segs}{leaves}</g>;
};

// a palm swaying, its fronds unfolding
const Palm = ({ t, T, k }) => {
  const p = ease(t / 1.4);
  const sw = Math.sin(t * 0.9) * 3;
  const top = [560, 400];
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={420} r={420} o={0.35} />
      <path d={`M520 1080 Q500 760 ${top[0]} ${top[1]}`} fill="none" stroke={T.line} strokeWidth="30" strokeLinecap="round" {...draw(p)} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={505 + i * 2} y1={1040 - i * 55} x2={535 + i * 2} y2={1030 - i * 55} stroke={T.deep} strokeWidth="3" opacity={p > i / 12 ? 0.6 : 0} />)}
      <g transform={`rotate(${sw} ${top[0]} ${top[1]})`}>
        {Array.from({ length: 10 }, (_, i) => {
          const a = deg(-170 + i * 36 + Math.sin(t * 1.3 + i) * 4);
          const q = clamp01(t * 1.2 - 0.9 - i * 0.05);
          const L = 300 * easeOut(q);
          const ex = top[0] + Math.cos(a) * L, ey = top[1] + Math.sin(a) * L * 0.75 + L * 0.35;
          const cx = top[0] + Math.cos(a) * L * 0.5, cy = top[1] + Math.sin(a) * L * 0.5 - 60;
          return <path key={i} d={`M${top[0]} ${top[1]} Q${cx} ${cy} ${ex} ${ey}`} fill="none" stroke={i % 2 ? T.gold : T.line} strokeWidth="14" strokeLinecap="round" opacity={0.9} />;
        })}
        {[[-30, 40], [10, 55], [40, 35]].map(([dx, dy], i) => <circle key={i} cx={top[0] + dx} cy={top[1] + dy} r={16} fill={T.gold} opacity={clamp01(t - 1.6)} />)}
      </g>
    </g>
  );
};

// the sun rising over the horizon, its reflection on the ground
const Sun = ({ t, T, k }) => {
  const p = easeOut(t / 2.2);
  const cy = 900 - 330 * p;
  return (
    <g>
      <defs><clipPath id={k + "c"}><rect x={0} y={0} width={W} height={820} /></clipPath></defs>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={cy} r={520} o={0.6 * p} />
      <g clipPath={`url(#${k}c)`}>
        {Array.from({ length: 16 }, (_, i) => {
          const a = deg(i * 22.5 + t * 6);
          return <line key={i} x1={540 + Math.cos(a) * 190} y1={cy + Math.sin(a) * 190} x2={540 + Math.cos(a) * 290} y2={cy + Math.sin(a) * 290} stroke={T.gold} strokeWidth="6" strokeLinecap="round" opacity={0.6 * p} />;
        })}
        <circle cx={540} cy={cy} r={160} fill={T.gold} />
        {[0, 1, 2].map((i) => { const ph = ((t * 0.5 + i / 3) % 1); return <circle key={i} cx={540} cy={cy} r={170 + ph * 260} fill="none" stroke={T.gold} strokeWidth="2" opacity={(1 - ph) * 0.5} />; })}
      </g>
      <line x1={0} y1={820} x2={W} y2={820} stroke={T.line} strokeWidth="2" opacity="0.8" />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={540 - (130 - i * 12) + Math.sin(t * 3 + i) * 10} y1={840 + i * 26} x2={540 + (130 - i * 12) + Math.sin(t * 3 + i) * 10} y2={840 + i * 26} stroke={T.gold} strokeWidth="5" strokeLinecap="round" opacity={0.55 * p * (1 - i / 10)} />)}
    </g>
  );
};

// a full moon with a halo, clouds passing over it
const Moon = ({ t, T, k }) => {
  const p = easeOut(t / 1.8);
  return (
    <g>
      <defs>
        <radialGradient id={k + "m"} cx="40%" cy="38%"><stop offset="0" stopColor={T.text} /><stop offset="1" stopColor={T.gold} /></radialGradient>
      </defs>
      <Glow id={k + "g"} color={T.soft} cx={540} cy={440} r={460} o={0.45 * p} />
      {[260, 300, 350].map((r, i) => <circle key={r} cx={540} cy={440} r={r} fill="none" stroke={T.soft} strokeWidth="1.5" opacity={(0.35 - i * 0.08) * p} />)}
      <circle cx={540} cy={440} r={200} fill={`url(#${k}m)`} opacity={p} />
      {[[480, 390, 34], [600, 480, 26], [560, 360, 16], [470, 500, 20]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={T.deep} opacity={0.1 * p} />)}
      <Cloud x={-200 + ((t * 70) % 1500)} y={520} s={1.4} fill={T.deep} o={0.55} />
      <Cloud x={1250 - ((t * 45) % 1600)} y={330} s={1} fill={T.deep} o={0.4} />
    </g>
  );
};

// a field of stars and a shooting star every few seconds
const Stars = ({ t, T, k }) => {
  const p = easeOut(t / 1.2);
  const ph = (t % 2.6) / 2.6;
  const sx = 900 - ph * 900, sy = 120 + ph * 450;
  return (
    <g>
      <defs><linearGradient id={k + "s"} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={T.text} /><stop offset="1" stopColor={T.text} stopOpacity="0" /></linearGradient></defs>
      {Array.from({ length: 70 }, (_, i) => {
        const x = random(k + "x" + i) * W, y = random(k + "y" + i) * 900;
        const tw = 0.25 + 0.75 * Math.abs(Math.sin(t * (0.8 + random(k + "t" + i) * 2.5) + i));
        const r = 2 + random(k + "r" + i) * 9;
        return r > 7 ? <path key={i} d={twinkle(x, y, r)} fill={i % 3 ? T.soft : T.gold} opacity={tw * p} /> : <circle key={i} cx={x} cy={y} r={r / 3} fill={T.text} opacity={tw * p} />;
      })}
      {ph < 0.45 && <line x1={sx} y1={sy} x2={sx + 220} y2={sy - 110} stroke={`url(#${k}s)`} strokeWidth="4" strokeLinecap="round" opacity={1 - ph / 0.45} />}
    </g>
  );
};

// mountains in layers, mist drifting between them
const Mountains = ({ t, T, k }) => {
  const p = ease(t / 1.6);
  const layer = (n, base, amp, seed, shift) => {
    const pts = [[-100, 1100]];
    for (let i = 0; i <= n; i++) pts.push([-100 + (i * 1300) / n + shift, base - (i % 2 ? amp * (0.6 + random(k + seed + i) * 0.4) : amp * 0.15 * random(k + seed + "v" + i))]);
    pts.push([1300, 1100]);
    return poly(pts, true);
  };
  return (
    <g transform={`translate(0 ${(1 - p) * 200})`} opacity={p}>
      <Glow id={k + "g"} color={T.gold} cx={720} cy={420} r={300} o={0.5} />
      <circle cx={720} cy={420} r={70} fill={T.gold} opacity={0.85} />
      <path d={layer(6, 760, 380, "a", -t * 4)} fill={T.soft} opacity={0.25} />
      <ellipse cx={300 + Math.sin(t * 0.4) * 80} cy={760} rx={420} ry={40} fill={T.text} opacity={0.12} />
      <path d={layer(8, 880, 300, "b", -t * 8)} fill={T.sky ? T.sky[1] : T.deep} stroke={T.line} strokeWidth="2" />
      <ellipse cx={760 - Math.sin(t * 0.3) * 90} cy={900} rx={460} ry={36} fill={T.text} opacity={0.1} />
      <path d={layer(10, 1000, 220, "c", -t * 14)} fill={T.deep} stroke={T.line} strokeWidth="2" opacity="0.95" />
    </g>
  );
};

// the sea: waves moving under a moon, a path of light on the water
const Sea = ({ t, T, k }) => {
  const p = easeOut(t / 1.4);
  const wave = (y, a, f, sp, ph) => {
    const pts = [];
    for (let x = -20; x <= 1100; x += 20) pts.push([x, y + Math.sin(x / f + t * sp + ph) * a]);
    return poly([...pts, [1100, 1100], [-20, 1100]], true);
  };
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={300} r={360} o={0.5 * p} />
      <circle cx={540} cy={300} r={90} fill={T.gold} opacity={p} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={wave(640 + i * 95, 14 + i * 4, 70 + i * 18, 1.4 - i * 0.18, i)} fill={i % 2 ? T.sky[1] : T.deep} stroke={T.line} strokeWidth="1.5" opacity={(0.55 + i * 0.1) * p} />)}
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={540 - 70 + Math.sin(t * 4 + i * 2) * 40} y1={660 + i * 34} x2={540 + 70 + Math.sin(t * 4 + i * 2) * 40} y2={660 + i * 34} stroke={T.gold} strokeWidth="5" strokeLinecap="round" opacity={0.5 * p * Math.abs(Math.sin(t * 2 + i))} />)}
    </g>
  );
};

// sand dunes at dusk, a trail of footprints crossing them
const Dunes = ({ t, T, k }) => {
  const p = ease(t / 1.6);
  const dune = (y, a, f, ph) => { const pts = []; for (let x = -20; x <= 1100; x += 25) pts.push([x, y - Math.sin(x / f + ph) * a]); return poly([...pts, [1100, 1100], [-20, 1100]], true); };
  const steps = Array.from({ length: 14 }, (_, i) => {
    const q = i / 13, x = 980 - q * 880, y = 1010 - q * 190 + Math.sin(q * 6) * 30;
    return <ellipse key={i} cx={x + (i % 2 ? 10 : -10)} cy={y} rx={9} ry={5} fill={T.deep} opacity={clamp01(t * 2 - i * 0.18) * 0.7} />;
  });
  return (
    <g transform={`translate(0 ${(1 - p) * 160})`} opacity={p}>
      <Glow id={k + "g"} color={T.gold} cx={300} cy={540} r={380} o={0.55} />
      <circle cx={300} cy={540} r={120} fill={T.gold} opacity={0.9} />
      <path d={dune(720, 60, 210, 0.5)} fill={T.soft} opacity="0.35" />
      <path d={dune(820, 80, 260, 2)} fill={T.gold} opacity="0.35" />
      <path d={dune(920, 70, 190, 4)} fill={T.sky[2]} opacity="0.9" stroke={T.line} strokeWidth="2" />
      {steps}
    </g>
  );
};

// a river winding down, its water flowing
const River = ({ t, T, k }) => {
  const p = ease(t / 1.6);
  const d = "M560 120 C380 260 760 380 520 520 C300 650 820 760 560 1100";
  return (
    <g>
      <Glow id={k + "g"} color={T.glow} cx={540} cy={560} r={500} o={0.35} />
      <path d={d} fill="none" stroke={T.soft} strokeWidth="120" strokeLinecap="round" opacity={0.18} {...draw(p)} />
      <path d={d} fill="none" stroke={T.soft} strokeWidth="60" strokeLinecap="round" opacity={0.3} {...draw(p)} />
      <path d={d} fill="none" stroke={T.gold} strokeWidth="5" strokeDasharray="26 60" strokeDashoffset={-t * 140} strokeLinecap="round" opacity={0.8 * p} />
      <path d={d} fill="none" stroke={T.text} strokeWidth="3" strokeDasharray="10 90" strokeDashoffset={-t * 200 + 40} strokeLinecap="round" opacity={0.6 * p} transform="translate(18 0)" />
      {Array.from({ length: 18 }, (_, i) => { const x = random(k + "gx" + i) * W, y = 200 + random(k + "gy" + i) * 880; return <path key={i} d={`M${x} ${y} l-8 -22 M${x} ${y} l0 -28 M${x} ${y} l8 -22`} stroke={T.line} strokeWidth="2" opacity={0.5 * p} />; })}
    </g>
  );
};

// geometric flowers opening one by one
const Flower = ({ x, y, n, R, q, T, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${easeOut(q)})`}>
    {Array.from({ length: n }, (_, i) => <ellipse key={i} cx={0} cy={-R * 0.55} rx={R * 0.22} ry={R * 0.55} fill={i % 2 ? T.gold : T.soft} opacity={0.75} transform={`rotate(${(i * 360) / n})`} />)}
    <circle r={R * 0.2} fill={T.gold} />
    <path d={octa(0, 0, R * 0.14)} fill={T.deep} opacity={0.5} />
  </g>
);
const Flowers = ({ t, T, k }) => {
  const fl = [[540, 520, 12, 150], [270, 700, 8, 100], [810, 680, 10, 110], [400, 900, 6, 80], [700, 920, 8, 85]];
  return (
    <g>
      <Glow id={k + "g"} color={T.glow} cx={540} cy={600} r={480} o={0.35} />
      {fl.map(([x, y, n, R], i) => {
        const q = clamp01(t * 1.2 - i * 0.3);
        return (
          <g key={i}>
            <path d={`M${x} ${y} Q${x + 20} ${y + 120} ${x - 10} 1100`} fill="none" stroke={T.line} strokeWidth="5" {...draw(q * 1.5)} />
            <Flower x={x} y={y} n={n} R={R} q={clamp01(q * 1.4 - 0.3)} T={T} rot={t * (i % 2 ? 8 : -8)} />
          </g>
        );
      })}
    </g>
  );
};

// a flock of birds crossing the sky, wings beating
const Birds = ({ t, T, k }) => {
  const p = easeOut(t / 1.2);
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={560} r={420} o={0.45 * p} />
      <circle cx={540} cy={560} r={130} fill={T.gold} opacity={0.5 * p} />
      {Array.from({ length: 15 }, (_, i) => {
        const row = Math.floor(Math.sqrt(i * 2)), off = i - (row * (row + 1)) / 2;
        const x = 1040 - t * 150 + row * 70 + (random(k + "bx" + i) - 0.5) * 30;
        const y = 380 + (off - row / 2) * 80 + Math.sin(t * 1.5 + i) * 12;
        const f = Math.sin(t * 9 + i * 1.3) * 16;
        const s = 1 - row * 0.06;
        return <path key={i} d={`M${x - 30 * s} ${y - f * s} Q${x - 12 * s} ${y - 8 * s} ${x} ${y} Q${x + 12 * s} ${y - 8 * s} ${x + 30 * s} ${y - f * s}`} fill="none" stroke={T.text} strokeWidth="5" strokeLinecap="round" opacity={0.9 * p} />;
      })}
    </g>
  );
};

// a seed in the ground sprouting into a plant
const Seed = ({ t, T, k }) => {
  const g = clamp01((t - 0.4) / 2.2);
  const stemTop = 880 - 420 * easeOut(g);
  const leaf = (y, side, q) => <path d={`M540 ${y} q${side * 70} -50 ${side * 150} -10 q${-side * 70} 50 ${-side * 150} 10 Z`} fill={T.gold} opacity={0.8} transform={`translate(540 ${y}) scale(${easeOut(q)}) translate(-540 ${-y})`} />;
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={stemTop} r={260} o={0.4 * g} />
      <path d="M0 900 Q540 860 1080 900 L1080 1100 L0 1100 Z" fill={T.deep} stroke={T.line} strokeWidth="2" />
      <ellipse cx={540} cy={905} rx={26} ry={16} fill={T.gold} />
      <path d={`M540 900 Q520 ${(900 + stemTop) / 2} 540 ${stemTop}`} fill="none" stroke={T.line} strokeWidth="8" strokeLinecap="round" />
      {g > 0.3 && leaf(760, 1, (g - 0.3) * 3)}
      {g > 0.5 && leaf(640, -1, (g - 0.5) * 3)}
      {g > 0.75 && leaf(520, 1, (g - 0.75) * 4)}
      {Array.from({ length: 16 }, (_, i) => { const ph = ((t * 0.4 + random(k + "p" + i)) % 1); return <circle key={i} cx={540 + (random(k + "x" + i) - 0.5) * 500} cy={900 - ph * 700} r={3} fill={T.gold} opacity={(1 - ph) * 0.7 * g} />; })}
    </g>
  );
};

// soft snow falling, each flake a six-fold star
const Snow = ({ t, T, k }) => {
  const p = easeOut(t / 1.2);
  return (
    <g>
      <Glow id={k + "g"} color={T.soft} cx={540} cy={500} r={520} o={0.35 * p} />
      {Array.from({ length: 55 }, (_, i) => {
        const sp = 50 + random(k + "s" + i) * 90, r = 5 + random(k + "r" + i) * 12;
        const y = ((random(k + "y" + i) * 1200 + t * sp) % 1200) - 80;
        const x = random(k + "x" + i) * W + Math.sin(t * 0.8 + i) * 30;
        return <path key={i} d={starPath(x, y, 6, r, r * 0.35, deg(t * 30 + i * 20))} fill={T.text} opacity={0.75 * p} />;
      })}
      <path d="M0 1020 Q270 990 540 1015 T1080 1005 L1080 1100 L0 1100 Z" fill={T.text} opacity={0.25 * p} />
    </g>
  );
};

// a candle burning, its flame breathing
const Candle = ({ t, T, k }) => {
  const p = easeOut(t / 1.2);
  const fl = 1 + 0.08 * Math.sin(t * 9) + 0.05 * Math.sin(t * 23);
  const sw = Math.sin(t * 2.3) * 3;
  return (
    <g opacity={p}>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={560} r={420 * fl} o={0.55} />
      <rect x={480} y={640} width={120} height={380} rx={14} fill={T.text} opacity={0.9} />
      <path d="M500 640 q10 50 0 90 q-10 30 0 60" fill="none" stroke={T.soft} strokeWidth="10" strokeLinecap="round" opacity="0.6" />
      <rect x={430} y={1010} width={220} height={26} rx={10} fill={T.line} />
      <line x1={540} y1={640} x2={540} y2={612} stroke={T.deep} strokeWidth="5" />
      <g transform={`translate(540 612) rotate(${sw}) scale(${fl}) translate(-540 -612)`}>
        <path d="M540 470 C590 540 580 600 540 615 C500 600 490 540 540 470 Z" fill={T.gold} />
        <path d="M540 530 C560 565 556 595 540 605 C524 595 520 565 540 530 Z" fill={T.text} />
      </g>
    </g>
  );
};

export const NATURE = { clouds: Clouds, tree: Tree, palm: Palm, sun: Sun, moon: Moon, stars: Stars, mountains: Mountains, sea: Sea, dunes: Dunes, river: River, flowers: Flowers, birds: Birds, seed: Seed, snow: Snow, candle: Candle };
