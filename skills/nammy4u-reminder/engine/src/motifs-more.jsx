// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: more motifs (15). Each draws in the 1080 x 1100 box and moves with t (seconds into the scene).
import React from "react";
import { random } from "remotion";
import { clamp01, ease, easeOut, octa, starPath, twinkle } from "./shapes.js";
import { W, H, Glow, draw, archPath, poly, deg, Cloud } from "./common.jsx";

// a mosque with two minarets that draws itself, then its windows light
const Mosque = ({ t, T, k }) => {
  const p = ease(t / 2.2), l = easeOut((t - 2) / 1);
  const outline = "M300 1000 L300 640 L780 640 L780 1000 M380 640 C380 470 470 420 540 360 C610 420 700 470 700 640 M540 360 L540 300";
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={560} r={460} o={0.35 * l} />
      {[200, 880].map((x, i) => (
        <g key={i} fill={T.gold} fillOpacity={0.12 * l}>
          <path d={`M${x - 26} 1000 L${x - 26} 420 L${x + 26} 420 L${x + 26} 1000 M${x - 36} 600 L${x + 36} 600 M${x - 36} 430 L${x + 36} 430 M${x - 22} 420 L${x} 330 L${x + 22} 420`} fill="none" stroke={T.line} strokeWidth="5" {...draw(p * 1.1)} />
        </g>
      ))}
      <path d={outline} fill="none" stroke={T.line} strokeWidth="6" strokeLinejoin="round" {...draw(p)} />
      <path d="M380 640 C380 470 470 420 540 360 C610 420 700 470 700 640 Z" fill={T.gold} opacity={0.18 * l} />
      <path d="M528 300 a16 16 0 1 0 24 -14 a12 12 0 1 1 -24 14" fill={T.gold} opacity={l} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={archPath(345 + i * 105, 395 + i * 105, 820, 760, 730) + " Z"} fill={T.gold} opacity={l * (0.55 + 0.3 * Math.sin(t * 1.6 + i))} />)}
      <path d={archPath(500, 580, 1000, 900, 860) + " Z"} fill={T.gold} opacity={0.85 * l} />
    </g>
  );
};
// two open hands raised in dua, light gathering above them
const Hands = ({ t, T, k }) => {
  const r = easeOut(t / 1.2), up = (1 - r) * 120;
  const hand = (s) => (
    <g transform={`translate(${540 + s * 92} ${720 + up}) scale(${s} 1) rotate(-12)`}>
      <path d="M-70 160 L-80 20 C-84 -10 -60 -20 -50 4 L-48 -60 C-48 -84 -22 -84 -20 -60 L-18 -84 C-18 -108 10 -108 10 -84 L12 -66 C12 -90 40 -90 40 -66 L40 -30 C40 -50 64 -50 64 -30 L62 70 C60 120 30 150 10 160 Z" fill={T.deep} stroke={T.gold} strokeWidth="5" strokeLinejoin="round" />
    </g>
  );
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={500} r={340} o={0.55 * r} />
      {Array.from({ length: 14 }, (_, i) => { const ph = (t * 0.35 + random(k + "p" + i)) % 1; return <circle key={i} cx={420 + random(k + "x" + i) * 240} cy={620 - ph * 520} r={3 + random(k + "r" + i) * 5} fill={T.gold} opacity={(1 - ph) * r} />; })}
      {hand(-1)}{hand(1)}
    </g>
  );
};
// footprints appearing one after another up a winding path
const Footsteps = ({ t, T, k }) => {
  const n = 14, shown = t * 3.2;
  return (
    <g>
      <path d="M540 1100 C300 950 820 780 540 620 C320 500 700 380 540 200" fill="none" stroke={T.line} strokeWidth="2" strokeDasharray="6 14" opacity="0.4" />
      {Array.from({ length: n }, (_, i) => {
        const q = i / (n - 1), y = 1060 - q * 840, x = 540 + Math.sin(q * 7.5) * 170 * (1 - q * 0.5) + (i % 2 ? 28 : -28) * (1 - q * 0.5);
        const o = clamp01(shown - i), s = 1 - q * 0.55;
        return <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.cos(q * 7.5) * -30})`} opacity={o} fill={i === Math.floor(shown) ? T.gold : T.text}>
          <ellipse cx={0} cy={0} rx={18} ry={30} /><ellipse cx={0} cy={40} rx={13} ry={14} />
        </g>;
      })}
    </g>
  );
};
// a cage whose door swings open and a bird flies out to the light
const Cage = ({ t, T, k }) => {
  const d = ease((t - 0.6) / 0.8), f = clamp01((t - 1.3) / 2.2);
  const bx = 540 + f * 360, by = 720 - f * 520 - Math.sin(f * 9) * 20, flap = Math.sin(t * 16) * 22;
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={900} cy={200} r={300} o={0.5} />
      <line x1={540} y1={200} x2={540} y2={420} stroke={T.line} strokeWidth="4" />
      <path d="M380 940 L380 560 C380 420 700 420 700 560 L700 940 Z" fill="none" stroke={T.line} strokeWidth="6" />
      {Array.from({ length: 7 }, (_, i) => <line key={i} x1={420 + i * 40} y1={455 + Math.abs(i - 3) * 12} x2={420 + i * 40} y2={940} stroke={T.line} strokeWidth="3" />)}
      <rect x={370} y={940} width={340} height={20} fill={T.line} />
      <g transform={`rotate(${-d * 100} 700 760)`}><rect x={700} y={660} width={6} height={200} fill={T.gold} /><rect x={700} y={660} width={100} height={200} fill="none" stroke={T.gold} strokeWidth="5" /></g>
      <g transform={`translate(${bx} ${by})`} fill={T.gold}>
        <ellipse cx={0} cy={0} rx={34} ry={20} /><circle cx={30} cy={-12} r={13} /><path d="M42 -12 L58 -8 L42 -4 Z" />
        <path d={`M-6 -4 Q-30 ${-40 - flap} -66 ${-30 - flap} Q-36 -6 -6 6 Z`} /><path d="M-30 4 L-66 18 L-34 -6 Z" />
      </g>
    </g>
  );
};
// a stone well, a bucket rising full of water
const Well = ({ t, T, k }) => {
  const b = 0.5 + 0.5 * Math.sin(t * 0.9 - 1.6), y = 900 - b * 260;
  return (
    <g>
      <rect x={340} y={420} width={20} height={480} fill={T.line} /><rect x={720} y={420} width={20} height={480} fill={T.line} />
      <path d="M300 440 L540 330 L780 440 Z" fill={T.deep} stroke={T.line} strokeWidth="4" />
      <rect x={350} y={470} width={380} height={18} rx={9} fill={T.line} />
      <circle cx={540} cy={479} r={34} fill="none" stroke={T.gold} strokeWidth="4" transform={`rotate(${t * 60} 540 479)`} strokeDasharray="20 10" />
      <line x1={540} y1={479} x2={540} y2={y} stroke={T.text} strokeWidth="3" />
      <path d={`M500 ${y} L580 ${y} L570 ${y + 70} L510 ${y + 70} Z`} fill={T.deep} stroke={T.gold} strokeWidth="4" />
      <ellipse cx={540} cy={y + 4} rx={36} ry={8} fill={T.sky[2]} opacity={b} />
      {b > 0.6 && Array.from({ length: 3 }, (_, i) => { const ph = (t * 1.5 + i / 3) % 1; return <circle key={i} cx={515 + i * 25} cy={y + 70 + ph * 80} r={5} fill={T.soft} opacity={1 - ph} />; })}
      <path d="M260 900 L820 900 L800 1060 L280 1060 Z" fill={T.deep} stroke={T.line} strokeWidth="4" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={280 + (i % 6) * 90 + (Math.floor(i / 6) ? 45 : 0)} y1={900 + Math.floor(i / 6) * 80} x2={280 + (i % 6) * 90 + (Math.floor(i / 6) ? 45 : 0)} y2={980 + Math.floor(i / 6) * 80} stroke={T.line} strokeWidth="2" opacity="0.5" />)}
      <line x1={270} y1={980} x2={810} y2={980} stroke={T.line} strokeWidth="2" opacity="0.5" />
    </g>
  );
};
// a bridge drawing itself across a dark gap toward light
const Bridge = ({ t, T, k }) => {
  const p = ease(t / 2.4);
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={1000} cy={640} r={360} o={0.5} />
      <path d="M-20 700 L220 700 L260 1100 L-20 1100 Z" fill={T.deep} /><path d="M860 700 L1100 700 L1100 1100 L820 1100 Z" fill={T.deep} />
      <path d="M220 700 C420 610 660 610 860 700" fill="none" stroke={T.gold} strokeWidth="8" {...draw(p)} />
      <path d="M220 700 L860 700" fill="none" stroke={T.line} strokeWidth="10" {...draw(p)} />
      {Array.from({ length: 13 }, (_, i) => { const x = 240 + i * 50, q = (x - 220) / 640, y = 700 - Math.sin(q * Math.PI) * 68; return <line key={i} x1={x} y1={700} x2={x} y2={y} stroke={T.line} strokeWidth="3" opacity={clamp01(p * 13 - i)} />; })}
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${260 + random(k + i) * 560} ${1100 - ((t * 30 + i * 60) % 300)} q10 -20 0 -40`} fill="none" stroke={T.soft} strokeWidth="2" opacity="0.25" />)}
    </g>
  );
};
// the oil lamp in a niche: light upon light
const Misbah = ({ t, T, k }) => {
  const fl = 1 + 0.08 * Math.sin(t * 9) + 0.05 * Math.sin(t * 21), a = easeOut(t / 1.2);
  return (
    <g>
      <path d={archPath(330, 750, 1000, 520, 300) + " Z"} fill={T.deep} stroke={T.line} strokeWidth="6" />
      <Glow id={k + "g"} color={T.gold} cx={540} cy={680} r={360 * fl} o={0.7 * a} />
      <path d="M470 640 C440 700 450 780 540 800 C630 780 640 700 610 640 Z" fill={T.text} opacity="0.35" stroke={T.gold} strokeWidth="4" />
      <g transform={`translate(540 720) scale(${fl * a})`}><path d="M0 -110 C30 -60 30 -20 0 0 C-30 -20 -30 -60 0 -110 Z" fill={T.gold} /><path d="M0 -70 C14 -44 12 -14 0 0 C-12 -14 -14 -44 0 -70 Z" fill={T.text} /></g>
      <path d="M440 820 L640 820 L600 880 L480 880 Z" fill={T.gold} opacity="0.85" /><rect x={500} y={880} width={80} height={60} fill={T.line} /><rect x={460} y={940} width={160} height={16} fill={T.line} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={twinkle(540 + Math.cos(t * 0.6 + i) * 150, 600 + Math.sin(t * 0.6 + i) * 90, 9)} fill={T.gold} opacity={0.6 * a} />)}
    </g>
  );
};
// a folded letter that opens and lets out light
const Letter = ({ t, T, k }) => {
  const o = ease((t - 0.5) / 1), s = easeOut(t / 0.8);
  return (
    <g transform={`translate(540 720) scale(${0.7 + 0.3 * s})`}>
      <Glow id={k + "g"} color={T.gold} cx={0} cy={-120} r={340} o={0.6 * o} />
      <rect x={-220} y={-260 * o} width={440} height={300 * o} fill={T.text} opacity="0.9" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={-170} y1={-220 * o + i * 55 * o} x2={170 - (i === 3 ? 120 : 0)} y2={-220 * o + i * 55 * o} stroke={T.deep} strokeWidth="6" opacity={o} />)}
      <rect x={-260} y={-20} width={520} height={260} fill={T.deep} stroke={T.gold} strokeWidth="5" />
      <path d="M-260 240 L0 80 L260 240" fill="none" stroke={T.gold} strokeWidth="4" />
      <path d={`M-260 -20 L0 ${-20 + 170 * (1 - 2 * o)} L260 -20 Z`} fill={T.deep} stroke={T.gold} strokeWidth="5" />
      <path d={octa(0, -20 + 150 * (1 - 2 * o), 26)} fill={T.gold} opacity={1 - o} />
    </g>
  );
};
// a clock face, the hands turning fast: time running out
const Clock = ({ t, T, k }) => {
  const m = t * 360, h = t * 30;
  return (
    <g transform="translate(540 640)">
      <Glow id={k + "g"} color={T.gold} cx={0} cy={0} r={420} o={0.3} />
      <circle r={300} fill={T.deep} stroke={T.gold} strokeWidth="10" />
      <circle r={270} fill="none" stroke={T.line} strokeWidth="2" />
      {Array.from({ length: 60 }, (_, i) => { const a = deg(i * 6); const L = i % 5 ? 12 : 34; return <line key={i} x1={Math.sin(a) * 262} y1={-Math.cos(a) * 262} x2={Math.sin(a) * (262 - L)} y2={-Math.cos(a) * (262 - L)} stroke={i % 5 ? T.line : T.gold} strokeWidth={i % 5 ? 2 : 6} />; })}
      <path d={octa(0, 0, 60)} fill="none" stroke={T.line} strokeWidth="2" opacity="0.5" />
      <line x1={0} y1={20} x2={0} y2={-160} stroke={T.text} strokeWidth="12" strokeLinecap="round" transform={`rotate(${h})`} />
      <line x1={0} y1={30} x2={0} y2={-235} stroke={T.gold} strokeWidth="6" strokeLinecap="round" transform={`rotate(${m})`} />
      <circle r={14} fill={T.gold} />
    </g>
  );
};
// a tree growing with deep roots: the good word
const Roots = ({ t, T, k }) => {
  const g = ease(t / 2.4);
  const br = ["M540 760 C540 640 540 520 540 400", "M540 560 C480 500 420 470 360 440", "M540 520 C610 460 680 430 740 400", "M540 450 C500 380 460 330 430 280", "M540 440 C590 370 630 330 670 270"];
  const rt = ["M540 760 C540 860 540 940 540 1040", "M540 800 C480 860 400 900 300 930", "M540 800 C600 870 690 900 790 930", "M540 860 C500 940 440 990 380 1060", "M540 860 C590 940 650 990 720 1060", "M540 900 C520 980 480 1030 460 1090"];
  return (
    <g>
      <rect x={-20} y={760} width={W + 40} height={400} fill={T.deep} opacity="0.75" />
      <line x1={-20} y1={760} x2={W + 20} y2={760} stroke={T.line} strokeWidth="3" />
      {rt.map((d, i) => <path key={"r" + i} d={d} fill="none" stroke={T.gold} strokeWidth={i ? 7 : 16} strokeLinecap="round" opacity="0.8" {...draw(g * 1.2 - i * 0.05)} />)}
      {br.map((d, i) => <path key={"b" + i} d={d} fill="none" stroke={T.line} strokeWidth={i ? 12 : 26} strokeLinecap="round" {...draw(g * 1.3 - i * 0.08)} />)}
      {Array.from({ length: 26 }, (_, i) => { const a = random(k + "a" + i) * Math.PI * 2, r = 60 + random(k + "r" + i) * 200; const o = clamp01((t - 1.6) * 2 - i * 0.04); return <ellipse key={i} cx={540 + Math.cos(a) * r} cy={360 + Math.sin(a) * r * 0.55} rx={26} ry={14} transform={`rotate(${a * 57 + Math.sin(t * 2 + i) * 8} ${540 + Math.cos(a) * r} ${360 + Math.sin(a) * r * 0.55})`} fill={i % 4 ? T.soft : T.gold} opacity={o * 0.85} />; })}
    </g>
  );
};
// a small boat on big waves under a stormy sky, a light ahead
const Boat = ({ t, T, k }) => {
  const wave = (y, a, f, ph) => { const pts = []; for (let x = -20; x <= 1100; x += 20) pts.push([x, y + Math.sin(x / f + t * 1.6 + ph) * a]); return poly(pts) + ` L1100 1100 L-20 1100 Z`; };
  const by = 760 + Math.sin(540 / 120 + t * 1.6) * 40, rot = Math.cos(540 / 120 + t * 1.6) * 12;
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={920} cy={360} r={280} o={0.5} />
      {[0, 1].map((i) => <Cloud key={i} x={260 + i * 420 + Math.sin(t * 0.4 + i) * 30} y={260 + i * 60} s={1.2} fill={T.deep} o={0.85} />)}
      <path d={wave(820, 50, 140, 1)} fill={T.sky[1]} opacity="0.7" />
      <g transform={`translate(540 ${by}) rotate(${rot})`}>
        <path d="M-120 0 L120 0 L90 50 L-90 50 Z" fill={T.deep} stroke={T.gold} strokeWidth="4" />
        <line x1={0} y1={0} x2={0} y2={-200} stroke={T.line} strokeWidth="6" /><path d="M6 -190 L100 -20 L6 -20 Z" fill={T.text} opacity="0.85" />
      </g>
      <path d={wave(840, 40, 120, 0)} fill={T.deep} />
    </g>
  );
};
// lightning over dark clouds
const Lightning = ({ t, T, k }) => {
  const c = t % 2.2, on = c > 1.2 && c < 1.45 ? 1 - (c - 1.2) / 0.25 : 0;
  const bolt = "M600 300 L520 520 L590 520 L470 780 L560 780 L420 1060";
  return (
    <g>
      <rect x={-20} y={-200} width={W + 40} height={1400} fill={T.text} opacity={on * 0.18} />
      <path d={bolt} fill="none" stroke={T.text} strokeWidth="10" strokeLinejoin="round" opacity={on} />
      <path d={bolt} fill="none" stroke={T.gold} strokeWidth="26" strokeLinejoin="round" opacity={on * 0.35} />
      {[0, 1, 2, 3].map((i) => <Cloud key={i} x={170 + i * 250 + Math.sin(t * 0.5 + i) * 26} y={250 + (i % 2) * 70} s={1.3} fill={T.deep} o={0.95} />)}
      {Array.from({ length: 40 }, (_, i) => { const y = ((random(k + "y" + i) * 900 + t * 800) % 900) + 300, x = random(k + "x" + i) * W; return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 50} stroke={T.soft} strokeWidth="2" opacity="0.35" />; })}
    </g>
  );
};
// flames rising: a warning
const Fire = ({ t, T, k }) => (
  <g>
    <Glow id={k + "g"} color="#ff6a2a" cx={540} cy={900} r={520} o={0.55} />
    {Array.from({ length: 9 }, (_, i) => {
      const x = 180 + i * 90, h = 260 + random(k + "h" + i) * 260, w = 70 + random(k + "w" + i) * 40;
      const s = 1 + 0.12 * Math.sin(t * (6 + i) + i), sw = Math.sin(t * 4 + i * 1.7) * 18;
      return <g key={i} transform={`translate(${x} 1060) scale(1 ${s})`}>
        <path d={`M${-w} 0 C${-w} ${-h * 0.4} ${sw - 10} ${-h * 0.6} ${sw} ${-h} C${sw + 20} ${-h * 0.6} ${w} ${-h * 0.4} ${w} 0 Z`} fill="#c2410c" opacity="0.85" />
        <path d={`M${-w * 0.55} 0 C${-w * 0.55} ${-h * 0.3} ${sw * 0.6} ${-h * 0.45} ${sw * 0.6} ${-h * 0.7} C${sw * 0.6 + 14} ${-h * 0.45} ${w * 0.55} ${-h * 0.3} ${w * 0.55} 0 Z`} fill="#f59e0b" />
        <path d={`M${-w * 0.25} 0 C${-w * 0.25} ${-h * 0.15} 0 ${-h * 0.25} 0 ${-h * 0.4} C6 ${-h * 0.25} ${w * 0.25} ${-h * 0.15} ${w * 0.25} 0 Z`} fill="#fde68a" />
      </g>;
    })}
    {Array.from({ length: 24 }, (_, i) => { const ph = (t * 0.6 + random(k + "e" + i)) % 1; return <circle key={i} cx={200 + random(k + "x" + i) * 680 + Math.sin(t * 3 + i) * 20} cy={1000 - ph * 800} r={3 + random(k + "r" + i) * 4} fill="#fbbf24" opacity={1 - ph} />; })}
  </g>
);
// a tall ornate gate whose doors open on light and a garden
const Gate = ({ t, T, k }) => {
  const o = ease((t - 0.6) / 1.6);
  return (
    <g>
      <path d={archPath(300, 780, 1060, 480, 260) + " Z"} fill={T.gold} opacity={0.15 + 0.6 * o} />
      <Glow id={k + "g"} color={T.gold} cx={540} cy={700} r={420} o={0.8 * o} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${400 + i * 56} 1060 q-10 -60 ${Math.sin(t + i) * 10} -110`} fill="none" stroke={T.soft} strokeWidth="5" opacity={o} />)}
      <g transform={`translate(300 0) scale(${1 - o * 0.85} 1)`}><rect x={0} y={480} width={240} height={580} fill={T.deep} stroke={T.gold} strokeWidth="4" /><path d={octa(120, 700, 60)} fill="none" stroke={T.gold} strokeWidth="3" /><path d={octa(120, 900, 60)} fill="none" stroke={T.gold} strokeWidth="3" /></g>
      <g transform={`translate(780 0) scale(${-(1 - o * 0.85)} 1)`}><rect x={0} y={480} width={240} height={580} fill={T.deep} stroke={T.gold} strokeWidth="4" /><path d={octa(120, 700, 60)} fill="none" stroke={T.gold} strokeWidth="3" /><path d={octa(120, 900, 60)} fill="none" stroke={T.gold} strokeWidth="3" /></g>
      <path d={archPath(260, 820, 1060, 480, 220)} fill="none" stroke={T.line} strokeWidth="40" />
      <path d={archPath(260, 820, 1060, 480, 220)} fill="none" stroke={T.gold} strokeWidth="4" />
    </g>
  );
};
// the earth turning slowly with light on its edge
const Earth = ({ t, T, k }) => {
  const sh = (t * 40) % 600;
  return (
    <g>
      <Glow id={k + "g"} color={T.soft} cx={540} cy={640} r={460} o={0.4} />
      <defs><clipPath id={k + "c"}><circle cx={540} cy={640} r={300} /></clipPath></defs>
      <circle cx={540} cy={640} r={300} fill={T.sky[2]} />
      <g clipPath={`url(#${k}c)`} fill={T.deep}>
        {[-600, 0].map((o) => <g key={o} transform={`translate(${sh + o} 0)`}>
          <path d="M260 480 C320 420 420 450 440 520 C470 600 380 640 340 720 C300 790 230 700 240 620 Z" />
          <path d="M560 420 C640 380 720 430 700 500 C680 560 600 560 580 620 C560 700 640 760 600 840 C520 820 500 700 520 620 C540 540 500 470 560 420 Z" />
          <path d="M760 620 C820 600 880 640 860 700 C840 760 770 740 760 690 Z" />
        </g>)}
      </g>
      <circle cx={540} cy={640} r={300} fill="none" stroke={T.gold} strokeWidth="4" />
      <path d="M540 340 A300 300 0 0 1 540 940 A220 300 0 0 0 540 340 Z" fill="#000" opacity="0.3" />
      {Array.from({ length: 3 }, (_, i) => <ellipse key={i} cx={540} cy={640} rx={380 + i * 40} ry={70 + i * 14} fill="none" stroke={T.line} strokeWidth="1.5" opacity="0.3" transform={`rotate(${-18 + t * 4} 540 640)`} strokeDasharray="4 12" />)}
    </g>
  );
};

export const MORE = { mosque: Mosque, hands: Hands, footsteps: Footsteps, cage: Cage, well: Well, bridge: Bridge, misbah: Misbah, letter: Letter, clock: Clock, roots: Roots, boat: Boat, lightning: Lightning, fire: Fire, gate: Gate, earth: Earth };
