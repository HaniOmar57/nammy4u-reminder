// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the seven motifs. Each one is drawn in a 1080 x 1100 box above the words, from the scene's own time t (seconds).
import React from "react";
import { random } from "remotion";
import { clamp01, ease, easeOut, octa, starPath, twinkle } from "./shapes.js";

import { W, H, Glow, draw, archPath } from "./common.jsx";
import { NATURE } from "./motifs-nature.jsx";
import { OBJECTS } from "./motifs-objects.jsx";
import { GEOMETRY } from "./motifs-geometry.jsx";
import { Figures } from "./figures.jsx";
import { Props } from "./Props.jsx";
import { EXTRA } from "./motifs-extra.jsx";
import { MORE } from "./motifs-more.jsx";
import { Place, placeScale } from "./places.jsx";

// 1) star: a great eight-pointed star drawing itself, with turning rings
const Star = ({ t, T, k }) => {
  const p = ease(t / 1.6);
  const pulse = 0.55 + 0.25 * Math.sin(t * 2);
  return (
    <g>
      <Glow id={k + "g"} color={T.gold} cx={540} cy={540} r={380} o={0.32 * p} />
      <g transform={`rotate(${t * 7} 540 540)`}>
        <circle cx={540} cy={540} r={360} fill="none" stroke={T.line} strokeWidth="2" strokeDasharray="4 14" opacity={0.6 * p} />
      </g>
      <g transform={`rotate(${-t * 5} 540 540)`}>
        <circle cx={540} cy={540} r={300} fill="none" stroke={T.line} strokeWidth="1.5" opacity={0.5 * p} />
        <path d={octa(540, 540, 300, Math.PI / 8)} fill="none" stroke={T.line} strokeWidth="2" opacity="0.5" {...draw(p)} />
      </g>
      <g transform={`rotate(${t * 9} 540 540)`}>
        <path d={octa(540, 540, 250)} fill="none" stroke={T.gold} strokeWidth="4" {...draw(p * 1.1)} />
        <path d={octa(540, 540, 150, Math.PI / 8)} fill={T.gold} opacity={0.18 * p} stroke={T.gold} strokeWidth="2" />
      </g>
      <path d={octa(540, 540, 60)} fill={T.gold} opacity={pulse * p} />
    </g>
  );
};

// 2) arch: a pointed mihrab arch drawing itself, a lamp hanging from its top
const Arch = ({ t, T, k }) => {
  const p = ease(t / 1.8);
  const sw = Math.sin(t * 1.4) * 4;
  const lampY = 470 + (1 - easeOut(t / 1.2)) * -200;
  return (
    <g>
      <defs>
        <linearGradient id={k + "in"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={T.glow} stopOpacity="0.35" />
          <stop offset="1" stopColor={T.glow} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={archPath(330, 750, 1060, 560, 250) + " Z"} fill={`url(#${k}in)`} opacity={p} />
      <path d={archPath(290, 790, 1080, 560, 200)} fill="none" stroke={T.line} strokeWidth="3" {...draw(p)} />
      <path d={archPath(330, 750, 1080, 560, 250)} fill="none" stroke={T.gold} strokeWidth="5" {...draw(p * 1.05)} />
      <path d={archPath(370, 710, 1080, 565, 300)} fill="none" stroke={T.line} strokeWidth="1.5" opacity="0.6" {...draw(p * 0.95)} />
      {[300, 780].map((x) => <rect key={x} x={x - 24} y={540} width={48} height={22} rx={4} fill="none" stroke={T.line} strokeWidth="2" opacity={p} />)}
      <g transform={`rotate(${sw} 540 250)`} opacity={easeOut(t / 1.2)}>
        <line x1={540} y1={250} x2={540} y2={lampY - 40} stroke={T.line} strokeWidth="2" />
        <Glow id={k + "l"} color={T.gold} cx={540} cy={lampY} r={150} o={0.55 + 0.15 * Math.sin(t * 5.3)} />
        <path d={`M505 ${lampY - 40} L575 ${lampY - 40} L595 ${lampY + 10} L560 ${lampY + 55} L520 ${lampY + 55} L485 ${lampY + 10} Z`} fill={T.gold} opacity="0.85" />
        <path d={octa(540, lampY + 8, 18)} fill={T.deep} opacity="0.55" />
      </g>
    </g>
  );
};

// 3) crescent: a crescent rising among twinkling stars
const Crescent = ({ t, T, k }) => {
  const p = easeOut(t / 2);
  const cy = 470 - 90 * p;
  const stars = Array.from({ length: 30 }, (_, i) => {
    const x = 60 + random(k + "sx" + i) * 960, y = 40 + random(k + "sy" + i) * 760;
    const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * (1 + random(k + "st" + i) * 2) + i * 1.7));
    return <path key={i} d={twinkle(x, y, 6 + random(k + "sr" + i) * 12)} fill={i % 4 ? T.soft : T.gold} opacity={tw * p} />;
  });
  return (
    <g>
      <defs>
        <mask id={k + "m"}>
          <rect width={W} height={H} fill="#000" />
          <circle cx={620} cy={cy} r={170} fill="#fff" />
          <circle cx={686} cy={cy - 42} r={146} fill="#000" />
        </mask>
      </defs>
      {stars}
      <Glow id={k + "g"} color={T.gold} cx={600} cy={cy} r={330} o={0.35 * p} />
      <rect width={W} height={H} fill={T.gold} mask={`url(#${k}m)`} opacity={p} />
      <path d={octa(400, cy - 150, 26)} fill={T.gold} opacity={p * (0.6 + 0.4 * Math.sin(t * 3))} />
    </g>
  );
};

// 4) rays: light falling from above, turning slowly
const Rays = ({ t, T, k }) => {
  const p = easeOut(t / 1.5);
  const rays = Array.from({ length: 13 }, (_, i) => {
    const a = (-60 + i * 10 + Math.sin(t * 0.4 + i) * 2.5) * (Math.PI / 180);
    const w = (3 + random(k + "w" + i) * 4) * (Math.PI / 180);
    const L = 1300;
    const x0 = 540, y0 = -120;
    const p1 = [x0 + L * Math.sin(a - w / 2), y0 + L * Math.cos(a - w / 2)];
    const p2 = [x0 + L * Math.sin(a + w / 2), y0 + L * Math.cos(a + w / 2)];
    return <path key={i} d={`M${x0} ${y0} L${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]} Z`} fill={`url(#${k}r)`} opacity={(0.35 + 0.4 * Math.abs(Math.sin(t * 0.8 + i * 1.3))) * p} />;
  });
  return (
    <g>
      <defs>
        <linearGradient id={k + "r"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={T.gold} stopOpacity="0.55" />
          <stop offset="1" stopColor={T.gold} stopOpacity="0" />
        </linearGradient>
      </defs>
      {rays}
      <Glow id={k + "g"} color={T.gold} cx={540} cy={0} r={420} o={0.6 * p} />
    </g>
  );
};

// 5) lanterns: three lanterns hanging on cords, swinging, their light breathing
const Lantern = ({ x, len, t, i, T, k, p }) => {
  const a = Math.sin(t * 1.25 + i * 1.9) * 5;
  const y = len * (0.25 + 0.75 * p);
  const fl = 0.55 + 0.2 * Math.sin(t * 6 + i * 2) + 0.1 * Math.sin(t * 13 + i);
  return (
    <g transform={`rotate(${a} ${x} 0)`}>
      <line x1={x} y1={0} x2={x} y2={y} stroke={T.line} strokeWidth="2" opacity="0.8" />
      <Glow id={k + "l" + i} color={T.gold} cx={x} cy={y + 95} r={170} o={0.5 * fl} />
      <path d={`M${x - 30} ${y + 20} L${x} ${y} L${x + 30} ${y + 20} Z`} fill={T.line} />
      <path d={`M${x - 46} ${y + 32} L${x + 46} ${y + 32} L${x + 58} ${y + 95} L${x + 40} ${y + 160} L${x - 40} ${y + 160} L${x - 58} ${y + 95} Z`} fill={T.gold} opacity={0.35 + 0.5 * fl} stroke={T.line} strokeWidth="3" />
      <path d={`M${x} ${y + 32} L${x} ${y + 160} M${x - 58} ${y + 95} L${x + 58} ${y + 95}`} stroke={T.line} strokeWidth="2" opacity="0.7" />
      <path d={octa(x, y + 95, 22)} fill={T.deep} opacity="0.5" />
      <path d={`M${x - 26} ${y + 160} L${x + 26} ${y + 160} L${x} ${y + 190} Z`} fill={T.line} />
    </g>
  );
};
const Lanterns = ({ t, T, k }) => {
  const p = easeOut(t / 1.6);
  return (
    <g>
      {[[260, 330], [540, 520], [820, 280]].map(([x, len], i) => <Lantern key={i} x={x} len={len} t={t} i={i} T={T} k={k} p={clamp01(p * 1.3 - i * 0.15)} />)}
    </g>
  );
};

// 6) drops: a rain of light, with rings where it lands
const Drops = ({ t, T, k }) => {
  const p = easeOut(t / 1.2);
  const n = 46;
  const streaks = Array.from({ length: n }, (_, i) => {
    const x = random(k + "dx" + i) * W;
    const sp = 700 + random(k + "ds" + i) * 600;
    const len = 50 + random(k + "dl" + i) * 110;
    const y = ((random(k + "dy" + i) * 1400 + t * sp) % 1400) - 200;
    return <line key={i} x1={x - y * 0.06} y1={y} x2={x - (y + len) * 0.06} y2={y + len} stroke={i % 6 ? T.soft : T.gold} strokeWidth={1.5 + random(k + "dw" + i) * 1.5} strokeLinecap="round" opacity={0.45 * p} />;
  });
  const rings = Array.from({ length: 7 }, (_, i) => {
    const per = 1.4 + random(k + "rp" + i);
    const ph = ((t + random(k + "ro" + i) * per) % per) / per;
    const x = 120 + random(k + "rx" + i) * 840;
    return <ellipse key={i} cx={x} cy={1020 + random(k + "ry" + i) * 50} rx={20 + ph * 110} ry={(20 + ph * 110) * 0.22} fill="none" stroke={T.line} strokeWidth="2" opacity={(1 - ph) * 0.6 * p} />;
  });
  return <g>{streaks}{rings}</g>;
};

// 7) dome: a skyline of domes and minarets rising, its windows lighting
const Dome = ({ t, T, k }) => {
  const p = ease(t / 1.8);
  const dy = (1 - p) * 260;
  const win = (i) => clamp01((t - 0.8 - i * 0.18) / 0.4);
  const fill = T.deep;
  return (
    <g transform={`translate(0 ${dy})`} opacity={p}>
      <Glow id={k + "g"} color={T.glow} cx={540} cy={640} r={460} o={0.45} />
      {/* minarets */}
      {[200, 880].map((x, i) => (
        <g key={x}>
          <rect x={x - 26} y={420} width={52} height={680} fill={fill} stroke={T.line} strokeWidth="2" />
          <rect x={x - 40} y={560} width={80} height={18} fill={fill} stroke={T.line} strokeWidth="2" />
          <path d={`M${x - 26} 420 L${x} 340 L${x + 26} 420 Z`} fill={fill} stroke={T.line} strokeWidth="2" />
          <rect x={x - 8} y={460} width={16} height={40} rx={8} fill={T.gold} opacity={win(i)} />
        </g>
      ))}
      {/* side domes */}
      {[330, 750].map((x) => <path key={x} d={`M${x - 95} 860 C${x - 95} 760 ${x - 20} 735 ${x} 700 C${x + 20} 735 ${x + 95} 760 ${x + 95} 860 Z`} fill={fill} stroke={T.line} strokeWidth="2" />)}
      {/* main dome */}
      <path d="M330 760 C330 560 470 520 540 430 C610 520 750 560 750 760 Z" fill={fill} stroke={T.gold} strokeWidth="3" />
      <line x1={540} y1={430} x2={540} y2={370} stroke={T.gold} strokeWidth="3" />
      <circle cx={540} cy={360} r={9} fill={T.gold} />
      <rect x={230} y={760} width={620} height={340} fill={fill} stroke={T.line} strokeWidth="2" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={archPath(290 + i * 110, 350 + i * 110, 900, 845, 815)} fill={T.gold} opacity={0.75 * win(i + 2)} />)}
    </g>
  );
};

export const MOTIFS = { star: Star, arch: Arch, crescent: Crescent, rays: Rays, lanterns: Lanterns, drops: Drops, dome: Dome, ...NATURE, ...OBJECTS, ...GEOMETRY, ...MORE, ...EXTRA };

// the motif, and over it the people of the scene (if any)
export const Motif = ({ name, t, T, k, figures = null, place = null, dur = 6, flat = false, props = null }) => {
  const C = MOTIFS[name] || Star;
  // in a place the camera drifts in slowly toward the ground line, so the world feels deep
  // without a place the camera still breathes: a slow push toward the motif's heart and a faint sideways drift
  const push = place ? 1 + 0.045 * (1 - Math.exp(-t / 5)) : 1 + 0.035 * (1 - Math.exp(-t / 4));
  const cy = place ? 1066 : 560, drift = place ? 0 : Math.sin(t * 0.3) * 8;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 110, overflow: "visible" }}>
      <defs>
        <linearGradient id={k + "fade"} gradientUnits="userSpaceOnUse" x1="0" y1="880" x2="0" y2="1095">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={k + "pfade"} gradientUnits="userSpaceOnUse" x1="0" y1="1050" x2="0" y2="1100">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={k + "pmask"}><rect x={-200} y={-400} width={W + 400} height={H + 400} fill={`url(#${k}pfade)`} /></mask>
        <mask id={k + "mask"}><rect x={-200} y={-400} width={W + 400} height={H + 400} fill={`url(#${k}fade)`} /></mask>
      </defs>
      <g transform={`translate(${(540 + drift).toFixed(2)} ${cy}) scale(${push.toFixed(4)}) translate(-540 -${cy})`}>
        {place && <Place name={place} t={t} T={T} k={k} />}
        {name !== "none" && <g mask={`url(#${k}mask)`}><C t={t} T={T} k={k} /></g>}
        <Props list={props} t={t} T={T} k={k + "pb"} scale={placeScale(place)} flat={flat} />
        {figures && figures.length > 0 && <Figures list={figures} t={t} T={T} k={k + "f"} scale={placeScale(place)} dur={dur} flat={flat} />}
        <Props list={props} t={t} T={T} k={k + "pf"} scale={placeScale(place)} flat={flat} front />
      </g>
    </svg>
  );
};
export { starPath };
