// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: helpers shared by every motif.
import React from "react";
import { clamp01 } from "./shapes.js";

export const W = 1080, H = 1100;

export const Glow = ({ id, color, cx, cy, r, o = 0.6 }) => (
  <>
    <defs>
      <radialGradient id={id}>
        <stop offset="0" stopColor={color} stopOpacity={o} />
        <stop offset="1" stopColor={color} stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} />
  </>
);

// a stroke that draws itself from 0 to p
export const draw = (p) => ({ pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - clamp01(p) });

// a pointed arch from x1 to x2, standing on yBase, springing at ySpring, apex at yApex
export const archPath = (x1, x2, yBase, ySpring, yApex) => {
  const m = (x1 + x2) / 2, w = (x2 - x1) / 2;
  return `M${x1} ${yBase} L${x1} ${ySpring} C${x1} ${ySpring - w * 0.9} ${m - w * 0.25} ${yApex + w * 0.25} ${m} ${yApex} C${m + w * 0.25} ${yApex + w * 0.25} ${x2} ${ySpring - w * 0.9} ${x2} ${ySpring} L${x2} ${yBase}`;
};

// a soft cloud made of overlapping round puffs, centred on 0,0
export const Cloud = ({ x, y, s = 1, fill, o = 1 }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`} opacity={o} fill={fill}>
    <ellipse cx={0} cy={0} rx={130} ry={42} />
    <circle cx={-60} cy={-22} r={48} />
    <circle cx={10} cy={-48} r={66} />
    <circle cx={78} cy={-16} r={44} />
  </g>
);

// a polyline path from points
export const poly = (pts, close = false) => pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ") + (close ? " Z" : "");
export const deg = (a) => (a * Math.PI) / 180;
