// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: object motifs (18). Drawn in the 1080 x 1100 motif box from the scene's time t.
import React from "react";
import { random } from "remotion";
import { clamp01, ease, easeOut, octa, starPath, twinkle } from "./shapes.js";
import { W, H, Glow, draw, archPath, poly, deg } from "./common.jsx";

const rise = (k, t, T, n = 18, cx = 540, cy = 600, spread = 300) =>
  Array.from({ length: n }, (_, i) => {
    const ph = (t * 0.35 + random(k + "rp" + i)) % 1;
    return <circle key={"r" + i} cx={cx + (random(k + "rx" + i) - 0.5) * spread + Math.sin(t + i) * 10} cy={cy - ph * 520} r={2.5 + random(k + "rr" + i) * 3} fill={T.gold} opacity={(1 - ph) * 0.8} />;
  });

// an open mushaf on its stand, light rising from its pages
const Quran = ({ t, T, k }) => {
  const o = ease((t - 0.2) / 1.4);
  const lift = 1 - o;
  const page = (side) => {
    const s = side;
    const tip = 540 + s * 300 * (0.15 + 0.85 * o);
    return <path d={`M540 640 Q${540 + s * 150} ${600 - 30 * o} ${tip} ${620 - 40 * o + lift * 40} L${tip} ${820 - 30 * o + lift * 40} Q${540 + s * 150} ${790 - 20 * o} 540 830 Z`} fill={T.text} stroke={T.gold} strokeWidth="4" />;
  };
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={640} r={460} o={0.55 * o} />
      {Array.from({ length: 9 }, (_, i) => { const a = deg(-60 + i * 15); return <line key={i} x1={540} y1={680} x2={540 + Math.sin(a) * 700} y2={680 - Math.cos(a) * 700} stroke={T.gold} strokeWidth="18" opacity={0.08 * o} />; })}
      <path d="M380 1000 L700 840 M700 1000 L380 840" stroke={T.line} strokeWidth="18" strokeLinecap="round" />
      {page(-1)}{page(1)}
      {[0, 1, 2, 3, 4].map((i) => [-1, 1].map((s) => <line key={i + "" + s} x1={540 + s * 40} y1={680 + i * 26} x2={540 + s * (40 + 200 * o)} y2={672 + i * 26 - 20 * o} stroke={T.deep} strokeWidth="3" opacity={0.35 * o} />))}
      <line x1={540} y1={640} x2={540} y2={830} stroke={T.gold} strokeWidth="4" />
      {rise(k, t, T, 18, 540, 640, 380).map((c) => React.cloneElement(c, { opacity: c.props.opacity * o }))}
    </g>
  );
};

// prayer beads in a ring, one bead sliding at a time
const Tasbih = ({ t, T, k }) => {
  const p = easeOut(t / 1.2);
  const n = 33, R = 300, cur = Math.floor(t * 5) % n, frac = (t * 5) % 1;
  return (
    <g transform={`rotate(${t * 4} 540 520)`} opacity={p}>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={520} r={380} o={0.35} />
      <circle cx={540} cy={520} r={R} fill="none" stroke={T.line} strokeWidth="2" opacity="0.6" />
      {Array.from({ length: n }, (_, i) => {
        const a = deg(90 + (i + (i > cur ? 0.6 : i === cur ? 0.6 * easeOut(frac) : 0)) * (339 / n));
        const lit = i <= cur;
        return <circle key={i} cx={540 + Math.cos(a) * R} cy={520 + Math.sin(a) * R} r={21} fill={lit ? T.gold : T.soft} opacity={lit ? 0.95 : 0.5} stroke={T.deep} strokeWidth="2" />;
      })}
      <g transform={`rotate(${-t * 4} 540 520)`}>
        <ellipse cx={540} cy={520 + R + 30} rx={22} ry={34} fill={T.gold} />
        <path d={`M540 ${520 + R + 60} l-28 120 M540 ${520 + R + 60} l0 126 M540 ${520 + R + 60} l28 120`} stroke={T.gold} strokeWidth="5" />
      </g>
    </g>
  );
};

// the Kaaba drawn as a simple geometric cube with its gold band, pilgrims' circles of light turning around it
const Kaaba = ({ t, T, k }) => {
  const p = ease(t / 1.6);
  const y0 = 760 + (1 - p) * 120;
  const top = [[540, y0 - 330], [760, y0 - 250], [540, y0 - 170], [320, y0 - 250]];
  const L = [[320, y0 - 250], [540, y0 - 170], [540, y0 + 130], [320, y0 + 50]];
  const R = [[540, y0 - 170], [760, y0 - 250], [760, y0 + 50], [540, y0 + 130]];
  const band = (a, b, c, d, f) => poly([[a[0], a[1] + (d[1] - a[1]) * f], [b[0], b[1] + (c[1] - b[1]) * f], [b[0], b[1] + (c[1] - b[1]) * (f + 0.1)], [a[0], a[1] + (d[1] - a[1]) * (f + 0.1)]], true);
  return (
    <g opacity={p}>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={y0 - 200} r={460} o={0.45} />
      {[0, 1, 2].map((r) => {
        const rx = 380 + r * 90, ry = 90 + r * 24;
        return (
          <g key={r}>
            <ellipse cx={540} cy={y0 + 90} rx={rx} ry={ry} fill="none" stroke={T.line} strokeWidth="1.5" opacity="0.4" />
            {Array.from({ length: 22 }, (_, i) => { const a = deg(i * (360 / 22) - t * (26 - r * 6)); return <circle key={i} cx={540 + Math.cos(a) * rx} cy={y0 + 90 + Math.sin(a) * ry} r={4} fill={T.text} opacity={Math.sin(a) > -0.2 || true ? 0.7 : 0} />; })}
          </g>
        );
      })}
      <path d={poly(L, true)} fill="#0b0b0c" stroke={T.line} strokeWidth="2" />
      <path d={poly(R, true)} fill="#141416" stroke={T.line} strokeWidth="2" />
      <path d={poly(top, true)} fill="#1c1c1f" stroke={T.line} strokeWidth="2" />
      <path d={band(L[0], L[1], L[2], L[3], 0.2)} fill={T.gold} />
      <path d={band(R[0], R[1], R[2], R[3], 0.2)} fill={T.gold} />
      <path d={poly([[600, y0 - 60], [660, y0 - 82], [660, y0 + 30], [600, y0 + 52]], true)} fill={T.gold} opacity="0.9" />
    </g>
  );
};

// a single minaret, its balcony lights flickering, stars around
const Minaret = ({ t, T, k }) => {
  const p = ease(t / 1.6);
  const dy = (1 - p) * 300;
  const win = (i) => 0.5 + 0.4 * Math.sin(t * 3 + i * 1.7);
  return (
    <g>
      {Array.from({ length: 24 }, (_, i) => <path key={i} d={twinkle(random(k + "x" + i) * W, random(k + "y" + i) * 700, 5 + random(k + "r" + i) * 9)} fill={T.soft} opacity={p * (0.3 + 0.7 * Math.abs(Math.sin(t * 1.5 + i)))} />)}
      <g transform={`translate(0 ${dy})`} opacity={p}>
        <Glow id={k + "g"} color={T.glow} cx={540} cy={500} r={420} o={0.4} />
        <path d="M490 1100 L500 520 L580 520 L590 1100 Z" fill={T.deep} stroke={T.line} strokeWidth="2" />
        <rect x={470} y={600} width={140} height={22} fill={T.deep} stroke={T.gold} strokeWidth="2" />
        <rect x={478} y={430} width={124} height={22} fill={T.deep} stroke={T.gold} strokeWidth="2" />
        <path d="M500 520 L510 452 L570 452 L580 520 Z" fill={T.deep} stroke={T.line} strokeWidth="2" />
        <path d="M505 430 L540 310 L575 430 Z" fill={T.deep} stroke={T.gold} strokeWidth="2" />
        <line x1={540} y1={310} x2={540} y2={270} stroke={T.gold} strokeWidth="3" />
        <circle cx={540} cy={258} r={10} fill={T.gold} />
        {[0, 1, 2].map((i) => <rect key={i} x={528 + (i - 1) * 0} y={660 + i * 120} width={24} height={50} rx={12} fill={T.gold} opacity={win(i)} />)}
        {[515, 540, 565].map((x, i) => <rect key={x} x={x - 6} y={470} width={12} height={34} rx={6} fill={T.gold} opacity={win(i + 3)} />)}
      </g>
    </g>
  );
};

// a great double door opening onto light
const Door = ({ t, T, k }) => {
  const o = ease((t - 0.5) / 1.6);
  const leaf = (side) => {
    const hinge = side < 0 ? 340 : 740, w = 200 * (1 - 0.8 * o);
    const x = side < 0 ? hinge : hinge - w;
    return (
      <g>
        <rect x={x} y={420} width={w} height={640} fill={T.sky[1]} stroke={T.gold} strokeWidth="3" />
        {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={x + w * (0.25 + (i % 3) * 0.25)} cy={480 + Math.floor(i / 3) * 150} r={6} fill={T.gold} opacity={0.8} />)}
      </g>
    );
  };
  return (
    <g>
      <path d={archPath(340, 740, 1060, 420, 240) + " Z"} fill={T.gold} opacity={0.15 + 0.7 * o} />
      <Glow id={k + "g"} color={T.text} cx={540} cy={640} r={200 + 380 * o} o={0.75 * o} />
      {Array.from({ length: 7 }, (_, i) => { const a = deg(-30 + i * 10); return <path key={i} d={`M540 700 L${540 + Math.sin(a - 0.05) * 900} ${700 + Math.cos(a - 0.05) * 900} L${540 + Math.sin(a + 0.05) * 900} ${700 + Math.cos(a + 0.05) * 900} Z`} fill={T.gold} opacity={0.12 * o} />; })}
      {leaf(-1)}{leaf(1)}
      <path d={archPath(310, 770, 1080, 420, 210)} fill="none" stroke={T.line} strokeWidth="10" />
      <path d={archPath(340, 740, 1080, 420, 240)} fill="none" stroke={T.gold} strokeWidth="4" />
    </g>
  );
};

// a latticed window, its light falling across the floor
const Window = ({ t, T, k }) => {
  const p = easeOut(t / 1.4);
  const b = 0.7 + 0.2 * Math.sin(t * 1.2);
  const cells = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) cells.push(<path key={r + "-" + c} d={octa(430 + c * 73 + (r % 2) * 36, 330 + r * 70, 26)} fill="none" stroke={T.gold} strokeWidth="3" />);
  return (
    <g opacity={p}>
      <defs><clipPath id={k + "c"}><path d={archPath(400, 680, 760, 320, 180) + " Z"} /></clipPath></defs>
      <path d={`M400 760 L680 760 L1000 1080 L300 1080 Z`} fill={T.gold} opacity={0.18 * b} />
      {Array.from({ length: 5 }, (_, i) => <line key={i} x1={450 + i * 55} y1={760} x2={420 + i * 140} y2={1080} stroke={T.deep} strokeWidth="8" opacity="0.25" />)}
      <Glow id={k + "g"} color={T.text} cx={540} cy={470} r={280} o={0.6 * b} />
      <g clipPath={`url(#${k}c)`}>
        <rect x={400} y={150} width={280} height={610} fill={T.gold} opacity={0.35 * b} />
        {cells}
      </g>
      <path d={archPath(380, 700, 780, 320, 160) + " Z"} fill="none" stroke={T.line} strokeWidth="14" />
    </g>
  );
};

// a prayer rug unrolling from top to bottom
const Rug = ({ t, T, k }) => {
  const p = ease(t / 1.6);
  const h = 760 * p;
  return (
    <g>
      <defs><clipPath id={k + "c"}><rect x={300} y={250} width={480} height={h} /></clipPath></defs>
      <Glow id={k + "g"} color={T.glow} cx={540} cy={620} r={460} o={0.35} />
      <g clipPath={`url(#${k}c)`}>
        <rect x={320} y={250} width={440} height={740} rx={10} fill={T.sky[1]} stroke={T.gold} strokeWidth="5" />
        <rect x={346} y={276} width={388} height={688} fill="none" stroke={T.line} strokeWidth="2" strokeDasharray="8 8" />
        <path d={archPath(380, 700, 930, 420, 310) + " Z"} fill={T.deep} opacity="0.55" stroke={T.gold} strokeWidth="3" />
        <path d={octa(540, 400, 22)} fill={T.gold} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={octa(400 + i * 56, 960, 12)} fill={T.gold} opacity="0.7" />)}
      </g>
      <rect x={300} y={250 + h - 20} width={480} height={40} rx={20} fill={T.line} opacity={p < 0.99 ? 1 : 0} />
      {p >= 0.99 && Array.from({ length: 22 }, (_, i) => <line key={i} x1={330 + i * 20} y1={990} x2={330 + i * 20 + Math.sin(t * 2 + i) * 3} y2={1030} stroke={T.line} strokeWidth="3" />)}
    </g>
  );
};

// a qibla compass, its needle swinging then settling
const Qibla = ({ t, T, k }) => {
  const p = easeOut(t / 1.2);
  const a = 140 * Math.exp(-t * 1.1) * Math.cos(t * 3.2);
  return (
    <g opacity={p}>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={540} r={400} o={0.35} />
      <circle cx={540} cy={540} r={320} fill={T.deep} stroke={T.gold} strokeWidth="6" />
      <circle cx={540} cy={540} r={290} fill="none" stroke={T.line} strokeWidth="2" />
      {Array.from({ length: 72 }, (_, i) => { const b = deg(i * 5); const L = i % 9 === 0 ? 30 : 12; return <line key={i} x1={540 + Math.cos(b) * 290} y1={540 + Math.sin(b) * 290} x2={540 + Math.cos(b) * (290 - L)} y2={540 + Math.sin(b) * (290 - L)} stroke={T.line} strokeWidth="2" />; })}
      <path d={octa(540, 540, 200)} fill="none" stroke={T.line} strokeWidth="2" opacity="0.5" />
      <rect x={522} y={200} width={36} height={36} fill="#111" stroke={T.gold} strokeWidth="3" />
      <rect x={522} y={208} width={36} height={6} fill={T.gold} />
      <g transform={`rotate(${a} 540 540)`}>
        <path d="M540 290 L566 540 L540 790 L514 540 Z" fill={T.soft} opacity="0.5" />
        <path d="M540 290 L566 540 L514 540 Z" fill={T.gold} />
      </g>
      <circle cx={540} cy={540} r={18} fill={T.gold} />
    </g>
  );
};

// an hourglass, sand running from top to bottom
const Hourglass = ({ t, T, k }) => {
  const p = easeOut(t / 1);
  const s = clamp01(t / 5);
  const topH = 200 * (1 - s), botH = 200 * s;
  return (
    <g opacity={p}>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={600} r={420} o={0.3} />
      <defs><clipPath id={k + "c"}><path d="M400 330 L680 330 Q680 480 556 600 Q680 720 680 870 L400 870 Q400 720 524 600 Q400 480 400 330 Z" /></clipPath></defs>
      <g clipPath={`url(#${k}c)`}>
        <rect x={380} y={590 - topH} width={320} height={topH} fill={T.gold} />
        <path d={`M380 870 L380 ${870 - botH * 0.5} Q540 ${870 - botH * 1.3} 700 ${870 - botH * 0.5} L700 870 Z`} fill={T.gold} />
        {s < 1 && <line x1={540} y1={600} x2={540} y2={870 - botH * 0.9} stroke={T.gold} strokeWidth={4 + Math.sin(t * 20)} />}
      </g>
      <path d="M400 330 L680 330 Q680 480 556 600 Q680 720 680 870 L400 870 Q400 720 524 600 Q400 480 400 330 Z" fill={T.soft} fillOpacity="0.08" stroke={T.line} strokeWidth="4" />
      <rect x={360} y={300} width={360} height={30} rx={8} fill={T.line} />
      <rect x={360} y={870} width={360} height={30} rx={8} fill={T.line} />
      {[380, 700].map((x) => <line key={x} x1={x} y1={330} x2={x} y2={870} stroke={T.line} strokeWidth="8" />)}
    </g>
  );
};

// a balance tipping, one pan heavy with light
const Mizan = ({ t, T, k }) => {
  const p = easeOut(t / 1.2);
  const a = -8 + 14 * Math.exp(-t * 0.8) * Math.cos(t * 2.6);
  const pan = (side) => {
    const x = 540 + side * 280 * Math.cos(deg(a)), y = 380 + side * 280 * Math.sin(deg(a));
    return (
      <g key={side}>
        <path d={`M${x} ${y} L${x - 90} ${y + 230} M${x} ${y} L${x + 90} ${y + 230}`} stroke={T.line} strokeWidth="3" />
        <path d={`M${x - 110} ${y + 230} Q${x} ${y + 300} ${x + 110} ${y + 230} Z`} fill={T.sky[1]} stroke={T.gold} strokeWidth="4" />
        {side < 0 && <><Glow id={k + "l"} color={T.gold} cx={x} cy={y + 215} r={110} o={0.8} /><circle cx={x} cy={y + 220} r={30} fill={T.gold} /></>}
      </g>
    );
  };
  return (
    <g opacity={p}>
      <path d="M540 380 L540 960 M420 960 L660 960" stroke={T.line} strokeWidth="14" strokeLinecap="round" />
      <path d={octa(540, 360, 30)} fill={T.gold} />
      <g transform={`rotate(${a} 540 380)`}><line x1={260} y1={380} x2={820} y2={380} stroke={T.gold} strokeWidth="10" strokeLinecap="round" /></g>
      {pan(-1)}{pan(1)}
    </g>
  );
};

// a road running to a glowing gate on the horizon
const Path = ({ t, T, k }) => {
  const p = ease(t / 1.4);
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={520} r={320 + 120 * p} o={0.6 * p} />
      <path d={archPath(500, 580, 560, 500, 450) + " Z"} fill={T.gold} opacity={p} />
      <path d="M300 1100 L520 560 L560 560 L780 1100 Z" fill={T.sky[1]} stroke={T.line} strokeWidth="2" opacity={p} />
      {Array.from({ length: 10 }, (_, i) => {
        const q = ((i / 10 + t * 0.25) % 1);
        const y = 560 + q * q * 540, w = 2 + q * 14, h = 6 + q * 46;
        return <rect key={i} x={540 - w / 2} y={y} width={w} height={h} fill={T.gold} opacity={0.85 * p} />;
      })}
      <line x1={0} y1={560} x2={W} y2={560} stroke={T.line} strokeWidth="2" opacity="0.6" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={random(k + "x" + i) * W} cy={random(k + "y" + i) * 520} r={2 + random(k + "r" + i) * 2} fill={T.soft} opacity={0.6 * p * Math.abs(Math.sin(t + i))} />)}
    </g>
  );
};

// a key turning in a lock, the lock opening, light bursting out
const Key = ({ t, T, k }) => {
  const app = ease(t / 1.1), turn = ease((t - 1.1) / 0.6), open = ease((t - 1.8) / 0.5), burst = clamp01((t - 2) / 1);
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={640} r={120 + 420 * burst} o={0.7 * burst} />
      {Array.from({ length: 12 }, (_, i) => { const a = deg(i * 30); return <line key={i} x1={540 + Math.cos(a) * 200} y1={640 + Math.sin(a) * 200} x2={540 + Math.cos(a) * (200 + 260 * burst)} y2={640 + Math.sin(a) * (200 + 260 * burst)} stroke={T.gold} strokeWidth="6" opacity={burst * (1 - burst * 0.5)} strokeLinecap="round" />; })}
      <path d={`M440 ${560 - 70 * open} L440 ${430 - 70 * open} A100 100 0 0 1 640 ${430 - 70 * open} L640 ${560 - 70 * open * 0}`} fill="none" stroke={T.line} strokeWidth="34" transform={`rotate(${-18 * open} 640 560)`} />
      <rect x={380} y={540} width={320} height={300} rx={30} fill={T.gold} />
      <path d={octa(540, 650, 40)} fill={T.deep} opacity="0.4" />
      <g transform={`translate(${(1 - app) * 380} 0)`}>
        <g transform={`rotate(${turn * 90} 540 720) `}>
          <rect x={540} y={712} width={260} height={16} rx={6} fill={T.text} />
          <rect x={560} y={728} width={20} height={26} fill={T.text} />
          <rect x={596} y={728} width={20} height={18} fill={T.text} />
          <circle cx={830} cy={720} r={46} fill="none" stroke={T.text} strokeWidth="16" />
        </g>
      </g>
    </g>
  );
};

// a scroll unrolling, lines of light appearing on it
const Scroll = ({ t, T, k }) => {
  const p = ease(t / 1.5);
  const w = 30 + 620 * p;
  return (
    <g>
      <Glow id={k + "g"} color={T.glow} cx={540} cy={600} r={460} o={0.35} />
      <rect x={540 - w / 2} y={360} width={w} height={480} fill={T.text} opacity="0.92" />
      {Array.from({ length: 7 }, (_, i) => <line key={i} x1={540 - w / 2 + 50} y1={430 + i * 52} x2={540 - w / 2 + 50 + (w - 100) * clamp01(t * 1.2 - 0.8 - i * 0.12)} y2={430 + i * 52} stroke={T.deep} strokeWidth="5" strokeLinecap="round" opacity="0.5" />)}
      {[-1, 1].map((s) => <g key={s}><rect x={540 + s * w / 2 - 22} y={330} width={44} height={540} rx={22} fill={T.gold} /><circle cx={540 + s * w / 2} cy={325} r={18} fill={T.line} /><circle cx={540 + s * w / 2} cy={875} r={18} fill={T.line} /></g>)}
      {p > 0.95 && <path d={octa(540, 840, 34 * easeOut((t - 1.5) / 0.4), 0)} fill={T.gold} stroke={T.deep} strokeWidth="2" />}
    </g>
  );
};

// a geometric heart beating with light
const Heart = ({ t, T, k }) => {
  const p = ease(t / 1.4);
  const beat = 1 + 0.05 * Math.max(0, Math.sin(t * 7)) * Math.max(0, Math.sin(t * 1.75));
  const d = "M540 860 C300 700 260 520 360 440 C450 370 520 420 540 480 C560 420 630 370 720 440 C820 520 780 700 540 860 Z";
  const cells = [];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 8; c++) cells.push(<path key={r + "-" + c} d={octa(320 + c * 64 + (r % 2) * 32, 420 + r * 64, 18)} fill="none" stroke={T.gold} strokeWidth="2" opacity="0.6" />);
  return (
    <g transform={`translate(540 640) scale(${beat}) translate(-540 -640)`}>
      <defs><clipPath id={k + "c"}><path d={d} /></clipPath></defs>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={620} r={420} o={0.45 * p} />
      <g clipPath={`url(#${k}c)`} opacity={p}><rect x={250} y={360} width={580} height={520} fill={T.sky[1]} />{cells}</g>
      <path d={d} fill="none" stroke={T.gold} strokeWidth="8" {...draw(p)} />
    </g>
  );
};

// a chain breaking in the middle, its halves falling away, light where it broke
const Chains = ({ t, T, k }) => {
  const br = ease((t - 1.2) / 1.2);
  const links = Array.from({ length: 13 }, (_, i) => {
    const side = i < 6 ? -1 : i > 6 ? 1 : 0;
    const dx = side * br * 140, dy = Math.abs(side) * br * br * 120, rot = side * br * 12;
    const x = 120 + i * 70;
    if (i === 6 && br > 0) return null;
    return <ellipse key={i} cx={x + dx} cy={560 + dy + (x - 540) * Math.sin(deg(rot)) * 0.3} rx={46} ry={24} fill="none" stroke={i % 2 ? T.line : T.gold} strokeWidth="12" transform={i % 2 ? `rotate(90 ${x + dx} ${560 + dy})` : undefined} />;
  });
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={560} r={80 + 420 * br} o={0.8 * br} />
      {Array.from({ length: 14 }, (_, i) => { const a = deg(i * 25.7), r = 60 + 300 * br; return <circle key={i} cx={540 + Math.cos(a) * r} cy={560 + Math.sin(a) * r} r={5} fill={T.gold} opacity={br * (1 - br)} />; })}
      {links}
    </g>
  );
};

// steps rising towards the light, lighting one by one
const Ladder = ({ t, T, k }) => {
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={880} cy={200} r={420} o={0.6} />
      {Array.from({ length: 9 }, (_, i) => {
        const q = clamp01(t * 1.8 - i * 0.25);
        const x = 140 + i * 88, y = 1000 - i * 92;
        return (
          <g key={i} opacity={easeOut(q)}>
            <rect x={x} y={y} width={200} height={26} rx={6} fill={q >= 1 ? T.gold : T.line} />
            <rect x={x} y={y + 26} width={200} height={1100 - y} fill={T.deep} opacity="0.5" />
          </g>
        );
      })}
    </g>
  );
};

// a glass filling with water, drops falling into it
const Cup = ({ t, T, k }) => {
  const p = easeOut(t / 1);
  const lvl = clamp01(t / 4.5);
  const wy = 960 - 330 * lvl;
  return (
    <g opacity={p}>
      <Glow id={k + "g"} color={T.soft} cx={540} cy={760} r={380} o={0.35} />
      <defs><clipPath id={k + "c"}><path d="M400 600 L680 600 L650 960 L430 960 Z" /></clipPath></defs>
      <g clipPath={`url(#${k}c)`}>
        <path d={poly([...Array.from({ length: 16 }, (_, i) => [390 + i * 20, wy + Math.sin(t * 4 + i * 0.7) * 6]), [700, 980], [390, 980]], true)} fill={T.soft} opacity="0.6" />
      </g>
      <path d="M400 600 L680 600 L650 960 L430 960 Z" fill="none" stroke={T.text} strokeWidth="6" />
      {Array.from({ length: 4 }, (_, i) => { const ph = (t * 0.9 + i / 4) % 1; return <path key={i} d={`M540 ${200 + ph * (wy - 200)} q14 22 0 32 q-14 -10 0 -32 Z`} fill={T.soft} opacity={1 - ph * 0.3} />; })}
      {[0, 1].map((i) => { const ph = (t * 0.9 + i / 2) % 1; return <ellipse key={i} cx={540} cy={wy} rx={20 + ph * 90} ry={(20 + ph * 90) * 0.2} fill="none" stroke={T.text} strokeWidth="2" opacity={1 - ph} />; })}
    </g>
  );
};

// one great fanous with coloured glass, swinging, its light breathing
const Fanous = ({ t, T, k }) => {
  const p = easeOut(t / 1.4);
  const a = Math.sin(t * 1.1) * 6;
  const fl = 0.6 + 0.2 * Math.sin(t * 6) + 0.1 * Math.sin(t * 14);
  const y = 200 + 120 * p;
  return (
    <g transform={`rotate(${a} 540 0)`}>
      <line x1={540} y1={0} x2={540} y2={y} stroke={T.line} strokeWidth="3" />
      <Glow id={k + "g"} color={T.gold} cx={540} cy={y + 330} r={430} o={0.55 * fl} />
      <circle cx={540} cy={y + 14} r={18} fill="none" stroke={T.line} strokeWidth="6" />
      <path d={`M470 ${y + 80} L540 ${y + 30} L610 ${y + 80} Z`} fill={T.line} />
      <path d={`M440 ${y + 90} L640 ${y + 90} L700 ${y + 230} L640 ${y + 470} L440 ${y + 470} L380 ${y + 230} Z`} fill={T.deep} stroke={T.gold} strokeWidth="5" />
      {[[-1, T.gold], [0, T.soft], [1, T.gold]].map(([s, c], i) => <path key={i} d={`M${540 + s * 90 - 40} ${y + 120} L${540 + s * 90 + 40} ${y + 120} L${540 + s * 90 + 40} ${y + 440} L${540 + s * 90 - 40} ${y + 440} Z`} fill={c} opacity={(0.35 + 0.45 * fl) * (s === 0 ? 1 : 0.8)} />)}
      {[0, 1, 2].map((i) => <path key={i} d={octa(540 + (i - 1) * 90, y + 280, 22)} fill={T.deep} opacity="0.55" />)}
      <path d={`M420 ${y + 470} L660 ${y + 470} L610 ${y + 540} L470 ${y + 540} Z`} fill={T.line} />
      <path d={`M510 ${y + 540} L570 ${y + 540} L540 ${y + 600} Z`} fill={T.gold} />
    </g>
  );
};

export const OBJECTS = { quran: Quran, tasbih: Tasbih, kaaba: Kaaba, minaret: Minaret, door: Door, window: Window, rug: Rug, qibla: Qibla, hourglass: Hourglass, mizan: Mizan, path: Path, key: Key, scroll: Scroll, heart: Heart, chains: Chains, ladder: Ladder, cup: Cup, fanous: Fanous };
