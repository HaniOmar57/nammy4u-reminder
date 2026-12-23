// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: geometric motifs (16). Drawn in the 1080 x 1100 motif box from the scene's time t.
import React from "react";
import { random } from "remotion";
import { clamp01, ease, easeOut, octa, starPath, twinkle } from "./shapes.js";
import { W, H, Glow, draw, archPath, poly, deg } from "./common.jsx";

const C = [540, 540];

// a rosette of n folds: star, petals, a ring of beads, all turning
const Rosette = (n, ratio, petals) => ({ t, T, k }) => {
  const p = ease(t / 1.6);
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={C[0]} cy={C[1]} r={420} o={0.35 * p} />
      <g transform={`rotate(${t * 6} 540 540)`}>
        <path d={starPath(540, 540, n, 330, 330 * ratio)} fill="none" stroke={T.gold} strokeWidth="4" {...draw(p)} />
        {Array.from({ length: n * 2 }, (_, i) => { const a = deg((i * 180) / n); return <circle key={i} cx={540 + Math.cos(a) * 370} cy={540 + Math.sin(a) * 370} r={7} fill={T.line} opacity={clamp01(p * 2 - 1)} />; })}
      </g>
      <g transform={`rotate(${-t * 9} 540 540)`}>
        {Array.from({ length: n }, (_, i) => <ellipse key={i} cx={540} cy={540 - 150} rx={petals} ry={140} fill={i % 2 ? T.gold : T.soft} opacity={0.3 * p} stroke={T.line} strokeWidth="2" transform={`rotate(${(i * 360) / n} 540 540)`} />)}
      </g>
      <path d={starPath(540, 540, n, 110, 110 * ratio, deg(t * 20))} fill={T.gold} opacity={0.8 * p} />
      <circle cx={540} cy={540} r={36} fill={T.deep} />
    </g>
  );
};

// girih: a ten-fold star with its pentagon ring turning against it
const Girih = ({ t, T, k }) => {
  const p = ease(t / 1.6);
  return (
    <g>
      <Glow id={k + "g"} color={T.glow} cx={540} cy={540} r={440} o={0.4} />
      <g transform={`rotate(${t * 5} 540 540)`}>
        <path d={starPath(540, 540, 10, 300, 200)} fill="none" stroke={T.gold} strokeWidth="5" {...draw(p)} />
        <path d={starPath(540, 540, 10, 200, 150, deg(18))} fill={T.gold} opacity={0.18 * p} stroke={T.gold} strokeWidth="2" />
      </g>
      <g transform={`rotate(${-t * 7} 540 540)`}>
        {Array.from({ length: 10 }, (_, i) => { const a = deg(i * 36); return <path key={i} d={starPath(540 + Math.cos(a) * 380, 540 + Math.sin(a) * 380, 5, 52, 52 * 0.81, a)} fill="none" stroke={T.line} strokeWidth="3" opacity={clamp01(p * 2 - 0.6 - i * 0.05)} />; })}
      </g>
      <circle cx={540} cy={540} r={440} fill="none" stroke={T.line} strokeWidth="1.5" strokeDasharray="3 10" opacity={0.6 * p} />
    </g>
  );
};

// a mandala: rings of petals opening outward, turning in turns
const Mandala = ({ t, T, k }) => {
  const rings = [[8, 90, 40], [12, 170, 46], [16, 250, 44], [24, 330, 38], [32, 400, 30]];
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={540} r={460} o={0.35} />
      {rings.map(([n, r, len], j) => {
        const q = easeOut(t * 1.2 - j * 0.25);
        return (
          <g key={j} transform={`rotate(${(j % 2 ? -1 : 1) * t * (6 + j * 2)} 540 540)`} opacity={q}>
            {Array.from({ length: n }, (_, i) => <ellipse key={i} cx={540} cy={540 - r * q} rx={len * 0.38} ry={len} fill={j % 2 ? T.gold : "none"} stroke={j % 2 ? "none" : T.gold} strokeWidth="3" opacity={j % 2 ? 0.55 : 0.9} transform={`rotate(${(i * 360) / n} 540 540)`} />)}
          </g>
        );
      })}
      <path d={octa(540, 540, 40)} fill={T.gold} />
    </g>
  );
};

// arabesque: spiral vines growing out from the centre, leaves along them
const Arabesque = ({ t, T, k }) => {
  const g = clamp01(t / 2.4);
  const arms = 4;
  return (
    <g>
      <Glow id={k + "g"} color={T.glow} cx={540} cy={540} r={460} o={0.35} />
      {Array.from({ length: arms }, (_, a) => {
        const pts = [], leaves = [];
        const steps = Math.floor(120 * g);
        for (let i = 0; i <= steps; i++) {
          const th = i * 0.06, r = 30 + i * 3.2;
          const ang = th + (a * 2 * Math.PI) / arms;
          const x = 540 + Math.cos(ang) * r, y = 540 + Math.sin(ang) * r;
          pts.push([x, y]);
          if (i % 14 === 7) leaves.push(<ellipse key={i} cx={x} cy={y} rx={20} ry={8} fill={T.gold} opacity="0.8" transform={`rotate(${(ang * 180) / Math.PI + 60} ${x} ${y})`} />);
        }
        return <g key={a}>{pts.length > 1 && <path d={poly(pts)} fill="none" stroke={T.line} strokeWidth="5" strokeLinecap="round" />}{leaves}</g>;
      })}
      <circle cx={540} cy={540} r={26} fill={T.gold} />
    </g>
  );
};

// a square maze frame drawing itself inwards, like a square kufic border (no letters)
const Maze = ({ t, T, k }) => {
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={540} r={420} o={0.3} />
      <g transform={`rotate(${45 * ease((t - 2) / 1.2)} 540 540)`}>
        {Array.from({ length: 7 }, (_, i) => {
          const s = 380 - i * 52, q = clamp01(t * 1.4 - i * 0.18);
          const g = 40;
          const d = `M${540 - s + g} ${540 - s} L${540 + s} ${540 - s} L${540 + s} ${540 + s} L${540 - s} ${540 + s} L${540 - s} ${540 - s + g * (i % 2 ? 2 : 1)}`;
          return <path key={i} d={d} fill="none" stroke={i % 2 ? T.line : T.gold} strokeWidth={i % 2 ? 6 : 12} strokeLinecap="square" {...draw(q)} transform={`rotate(${i * 90} 540 540)`} />;
        })}
      </g>
      <rect x={520} y={520} width={40} height={40} fill={T.gold} />
    </g>
  );
};

// muqarnas: rows of small niches lighting from the bottom up
const Muqarnas = ({ t, T, k }) => {
  const rows = [9, 7, 5, 3, 1];
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={420} r={460} o={0.35} />
      {rows.map((n, r) => {
        const w = 90, y = 900 - r * 130, q = easeOut(t * 1.4 - r * 0.3);
        return Array.from({ length: n }, (_, i) => {
          const x = 540 - (n * w) / 2 + i * w;
          return (
            <g key={r + "-" + i} opacity={q}>
              <path d={archPath(x + 6, x + w - 6, y + 120, y + 50, y)} fill={T.gold} fillOpacity={0.15 + 0.4 * clamp01(t - 1.2 - r * 0.2)} stroke={T.gold} strokeWidth="3" />
              <path d={octa(x + w / 2, y + 80, 10)} fill={T.line} opacity="0.7" />
            </g>
          );
        });
      })}
    </g>
  );
};

// a field of hexagons, a wave of light running out from the centre
const Hexwave = ({ t, T, k }) => {
  const cells = [];
  const R = 46, dx = R * 1.732, dy = R * 1.5;
  for (let r = -8; r <= 8; r++) for (let c = -7; c <= 7; c++) {
    const x = 540 + c * dx + (r % 2 ? dx / 2 : 0), y = 540 + r * dy;
    const d = Math.hypot(x - 540, y - 540);
    if (d > 520) continue;
    const v = Math.max(0, Math.sin(t * 3 - d / 70));
    const hex = poly(Array.from({ length: 6 }, (_, i) => [x + Math.cos(deg(60 * i + 30)) * R * 0.92, y + Math.sin(deg(60 * i + 30)) * R * 0.92]), true);
    cells.push(<path key={"h" + r + "-" + c} d={hex} fill={T.gold} fillOpacity={0.6 * v * v} stroke={T.line} strokeWidth="2" opacity={clamp01(t * 2 - d / 400)} />);
  }
  return <g>{cells}</g>;
};

// an orbit of light around a centre, turning anticlockwise like the tawaf
const Orbit = ({ t, T, k }) => {
  const p = easeOut(t / 1.2);
  return (
    <g opacity={p}>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={540} r={300} o={0.55} />
      <path d={octa(540, 540, 70, t * 0.3)} fill={T.gold} />
      {[[180, 12, 0.9], [280, 22, 0.6], [380, 34, 0.42]].map(([r, n, sp], j) => (
        <g key={j}>
          <circle cx={540} cy={540} r={r} fill="none" stroke={T.line} strokeWidth="1.5" opacity="0.4" />
          {Array.from({ length: n }, (_, i) => { const a = -t * sp + (i * 2 * Math.PI) / n; return <circle key={i} cx={540 + Math.cos(a) * r} cy={540 + Math.sin(a) * r} r={5 + j} fill={j === 0 ? T.gold : T.soft} opacity={0.5 + 0.5 * Math.abs(Math.sin(a * 2 + t))} />; })}
        </g>
      ))}
    </g>
  );
};

// ripples spreading from a point of light
const Ripple = ({ t, T, k }) => (
  <g>
    <Glow id={k + "g"} color={T.gold} cx={540} cy={540} r={200} o={0.8} />
    <circle cx={540} cy={540} r={26 + 4 * Math.sin(t * 4)} fill={T.gold} />
    {Array.from({ length: 6 }, (_, i) => { const ph = (t * 0.45 + i / 6) % 1; return <circle key={i} cx={540} cy={540} r={40 + ph * 480} fill="none" stroke={i % 2 ? T.gold : T.line} strokeWidth={4 * (1 - ph) + 1} opacity={(1 - ph) * 0.8} />; })}
  </g>
);

// bursts of light from the centre
const Burst = ({ t, T, k }) => {
  const ph = (t % 1.8) / 1.8;
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={540} r={360} o={0.6} />
      {Array.from({ length: 24 }, (_, i) => { const a = deg(i * 15 + t * 4), r1 = 80 + ph * 200, r2 = r1 + 80 + (i % 3) * 50; return <line key={i} x1={540 + Math.cos(a) * r1} y1={540 + Math.sin(a) * r1} x2={540 + Math.cos(a) * r2} y2={540 + Math.sin(a) * r2} stroke={i % 2 ? T.gold : T.text} strokeWidth="5" strokeLinecap="round" opacity={1 - ph} />; })}
      {Array.from({ length: 30 }, (_, i) => { const a = deg(random(k + "a" + i) * 360), r = 60 + ((t * 120 + random(k + "r" + i) * 400) % 460); return <circle key={"p" + i} cx={540 + Math.cos(a) * r} cy={540 + Math.sin(a) * r} r={3} fill={T.gold} opacity={1 - r / 520} />; })}
      <path d={octa(540, 540, 60, t * 0.5)} fill={T.gold} />
    </g>
  );
};

// stars joined one by one into a constellation
const Constellation = ({ t, T, k }) => {
  const pts = Array.from({ length: 12 }, (_, i) => [160 + random(k + "x" + i) * 760, 140 + random(k + "y" + i) * 760]);
  pts.sort((a, b) => a[0] - b[0]);
  return (
    <g>
      {Array.from({ length: 40 }, (_, i) => <circle key={"b" + i} cx={random(k + "bx" + i) * W} cy={random(k + "by" + i) * 1000} r={2} fill={T.soft} opacity={0.5 * Math.abs(Math.sin(t + i))} />)}
      {pts.slice(1).map((q, i) => { const a = pts[i]; const f = clamp01(t * 2 - i * 0.3); return <line key={i} x1={a[0]} y1={a[1]} x2={a[0] + (q[0] - a[0]) * f} y2={a[1] + (q[1] - a[1]) * f} stroke={T.line} strokeWidth="2" opacity="0.7" />; })}
      {pts.map(([x, y], i) => <g key={i} opacity={clamp01(t * 2 - i * 0.3 + 0.5)}><Glow id={k + "s" + i} color={T.gold} cx={x} cy={y} r={40} o={0.6} /><path d={twinkle(x, y, 16 + 4 * Math.sin(t * 3 + i))} fill={T.gold} /></g>)}
    </g>
  );
};

// a lattice of eight-pointed stars lighting in diagonal waves
const Lattice = ({ t, T, k }) => {
  const cells = [];
  for (let r = 0; r < 10; r++) for (let c = 0; c < 8; c++) {
    const x = 100 + c * 126 + (r % 2) * 63, y = 80 + r * 104;
    const v = Math.max(0, Math.sin(t * 2.4 - (c + r) * 0.45));
    cells.push(<path key={r + "-" + c} d={octa(x, y, 40, Math.PI / 8)} fill={T.gold} fillOpacity={0.55 * v} stroke={T.line} strokeWidth="2" opacity={clamp01(t * 2 - (c + r) * 0.08)} />);
  }
  return <g>{cells}</g>;
};

// a golden-angle spiral of dots unfolding
const Spiral = ({ t, T, k }) => {
  const n = Math.floor(260 * clamp01(t / 2.2));
  return (
    <g transform={`rotate(${t * 6} 540 540)`}>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={540} r={420} o={0.35} />
      {Array.from({ length: n }, (_, i) => { const a = i * 2.39996, r = 26 * Math.sqrt(i); return <circle key={i} cx={540 + Math.cos(a) * r} cy={540 + Math.sin(a) * r} r={2 + Math.sqrt(i) * 0.55} fill={i % 8 === 0 ? T.text : T.gold} opacity={0.85} />; })}
    </g>
  );
};

export const GEOMETRY = {
  rosette6: Rosette(6, 0.62, 34), rosette10: Rosette(10, 0.72, 26), rosette12: Rosette(12, 0.78, 22), rosette16: Rosette(16, 0.84, 16),
  girih: Girih, mandala: Mandala, arabesque: Arabesque, maze: Maze, muqarnas: Muqarnas, hexwave: Hexwave,
  orbit: Orbit, ripple: Ripple, burst: Burst, constellation: Constellation, lattice: Lattice, spiral: Spiral,
};
