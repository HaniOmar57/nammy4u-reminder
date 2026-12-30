// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: puts a scene together. It knows no drawing by name: motifs.jsx hands it what the scene needs.
import React from "react";
import { Props } from "./prop-kit.jsx";
import { clamp01, easeOut, octa } from "./shapes.js";

// the place, the motif in its sky, the props, the people, and the props in front of them; the camera drifts in slowly.
// place = { C, inside }: people stand smaller outside (the world is bigger) and near full size in a room.
// Figures draws the people; things = { id: { C, air, shine, foot } } for the names in props.
// sky = { y, s }: where the motif sits when the frame shows only the lower part of the picture.
// clear: the coins of a counter are in the sky, so its sun and clouds stay out of their way.
// night: the moon, crescent or stars of the place's own sky. behind: the motif is drawn in that sky, behind the buildings
export const Picture = ({ Motif, t, T, k, place, Figures, people, things, props, dur, flat, sky, night, behind, clear }) => {
  const push = place ? 1 + 0.045 * (1 - Math.exp(-t / 5)) : 1 + 0.035 * (1 - Math.exp(-t / 4));
  const cy = place ? 1066 : 560, drift = place ? 0 : Math.sin(t * 0.3) * 8;
  const scale = !place ? 1 : place.inside ? 0.95 : 0.8;
  // the camera goes in towards the people; they come a little nearer than the place, and what is in the sky stays far
  const xs = people.map((p) => p.x).filter((x) => typeof x === "number");
  const cx = place && xs.length ? Math.max(300, Math.min(780, xs.reduce((a, b) => a + b, 0) / xs.length)) : 540;
  const layer = (s) => `translate(${cx.toFixed(1)} ${cy}) scale(${s.toFixed(5)}) translate(${(-cx).toFixed(1)} -${cy})`;
  const near = place ? 1 + 0.014 * (1 - Math.exp(-t / 5)) : 1, far = place ? (1 + 0.016 * (1 - Math.exp(-t / 5))) / push : 1;
  const motif = Motif && <g transform={`translate(${540 - 540 * sky.s} ${sky.y}) scale(${sky.s})`}><g mask={`url(#${k}mask)`}><Motif t={t} T={T} k={k} /></g></g>;
  // heaven: what is asked of the place's sky. over is drawn in it, in place of its own sun, moon and clouds.
  // flat: the storybook style at night, so its things keep their colours as its people do
  const heaven = { night, over: behind ? motif : clear && !night ? <g /> : null, y: sky.y, s: sky.s };
  return (
    <g transform={`translate(${(cx + drift).toFixed(2)} ${cy}) scale(${push.toFixed(5)}) translate(${(-cx).toFixed(1)} -${cy})`}>
      <defs>
        <linearGradient id={k + "fade"} gradientUnits="userSpaceOnUse" x1="0" y1={behind ? 640 : 880} x2="0" y2={behind ? 820 : 1095}><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <mask id={k + "mask"}><rect x={-400} y={-400} width={1880} height={1500} fill={`url(#${k}fade)`} /></mask>
      </defs>
      {place && <place.C t={t} T={{ ...T, heaven, flat }} k={k + "p"} />}
      {motif && !behind && <g transform={layer(far)}>{motif}</g>}
      <g transform={layer(near)}>
      <Props of={things} list={props} t={t} T={T} k={k + "pb"} scale={scale} flat={flat} />
      {Figures && people.length > 0 && <Figures list={people} t={t} T={T} k={k + "f"} scale={scale} dur={dur} flat={flat} />}
      <Props of={things} list={props} t={t} T={T} k={k + "pf"} scale={scale} flat={flat} front />
      </g>
    </g>
  );
};

const Coin = ({ x, y, r, T, k, glow = 0, ghost = false, spin = 0 }) => {
  if (ghost) return <circle cx={x} cy={y} r={r * 0.92} fill="none" stroke={T.gold} strokeWidth="3" strokeDasharray="6 7" opacity="0.45" />;
  const sx = Math.max(0.12, Math.abs(Math.cos(spin)));
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sx.toFixed(3)} 1)`}>
      {glow > 0 && <circle r={r * 2.2} fill={`url(#${k}cg)`} opacity={glow} />}
      <circle r={r} fill={`url(#${k}cf)`} stroke="#8a5a14" strokeWidth={r * 0.08} />
      <circle r={r * 0.74} fill="none" stroke="#9a6a1c" strokeWidth={r * 0.05} opacity="0.8" />
      <path d={octa(0, 0, r * 0.42)} fill="#a8741f" opacity="0.75" />
      <ellipse cx={-r * 0.32} cy={-r * 0.38} rx={r * 0.28} ry={r * 0.14} fill="#fff6d0" opacity="0.55" transform={`rotate(-30 ${-r * 0.32} ${-r * 0.38})`} />
    </g>
  );
};

// the row of coins, centred on 0,0, right to left as the words are read
export const coinX = (j, n, rank) => (((n - 1) / 2) - j) * (rank ? Math.min(230, 900 / n) : 120);
export const Coins = ({ n, best, count, rank, t, T, k }) => (
  <g>
    <defs>
      <radialGradient id={k + "cf"} cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ffe9a8" /><stop offset="0.6" stopColor="#e2b04a" /><stop offset="1" stopColor="#b98126" /></radialGradient>
      <radialGradient id={k + "cg"}><stop offset="0" stopColor="#ffd36a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffd36a" stopOpacity="0" /></radialGradient>
    </defs>
    {Array.from({ length: n }, (_, j) => {
      const x = coinX(j, n, rank);
      if (rank) {
        const win = j === best - 1, g = easeOut((t - 0.5) / 0.8);
        return <g key={j} opacity={(win ? 1 : 1 - 0.45 * g) * easeOut(t / 0.6)}><Coin x={x} y={win ? -26 * g : 0} r={34 * (win ? 1 + 0.75 * g : 1)} T={T} k={k} glow={win ? g * (0.8 + 0.2 * Math.sin(t * 4)) : 0} /></g>;
      }
      if (j < count - 1) return <Coin key={j} x={x} y={0} r={30} T={T} k={k} ghost />;
      if (j > count - 1) return <Coin key={j} x={x} y={0} r={30} T={T} k={k} />;
      const drop = easeOut(t / 0.5), out = clamp01((t - 0.9) / 0.5);
      return <Coin key={j} x={x} y={-30 * (1 - drop) + Math.sin(t * 3) * 3} r={30 * (1 + 0.3 * drop)} T={T} k={k} glow={0.9 * drop} spin={t * 2.2 * (1 - out)} />;
    })}
  </g>
);
