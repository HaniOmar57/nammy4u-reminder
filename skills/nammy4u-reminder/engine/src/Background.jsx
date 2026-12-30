// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the living background. A gradient sky, a slow geometric lattice, drifting light motes, a vignette.
import React from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { octa } from "./shapes.js";

const TILE = 180;
const H = TILE / 2;
// one tile of the lattice: an eight-pointed star in the middle, quarter stars in the corners, and the lines that join them
const tileStar = octa(H, H, 58);
const cornerStars = [[0, 0], [TILE, 0], [0, TILE], [TILE, TILE]].map(([x, y]) => octa(x, y, 30, Math.PI / 8)).join(" ");
const joins = (() => {
  let d = "";
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 4;
    const x1 = H + 58 * Math.cos(a), y1 = H + 58 * Math.sin(a);
    const x2 = H + (i % 2 === 0 ? H : H * 1.414 - 30) * Math.cos(a), y2 = H + (i % 2 === 0 ? H : H * 1.414 - 30) * Math.sin(a);
    d += `M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} `;
  }
  return d;
})();

export const Background = ({ T, patternOpacity = 0.15, id = "n4u" }) => {
  const f = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = f / fps;
  const motes = Array.from({ length: 46 }, (_, i) => {
    const x = random("mx" + i) * width;
    const sp = 14 + random("ms" + i) * 30;
    const y = height - ((random("my" + i) * height + t * sp) % (height + 80)) + 40;
    const r = 1.2 + random("mr" + i) * 2.6;
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (0.6 + random("mt" + i)) + i));
    return <circle key={i} cx={x + Math.sin(t * 0.5 + i) * 12} cy={y} r={r} fill={i % 5 === 0 ? T.gold : T.soft} opacity={0.5 * tw} />;
  });
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${T.sky[0]} 0%, ${T.sky[1]} 58%, ${T.sky[2]} 100%)` }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 45% at 50% 34%, ${T.glow}66 0%, transparent 70%)`, opacity: 0.75 + 0.18 * Math.sin(t * 0.7) }} />
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id={id + "-lattice"} width={TILE} height={TILE} patternUnits="userSpaceOnUse" patternTransform={`rotate(${(t * 0.9).toFixed(3)} ${width / 2} ${height / 2}) translate(${(t * 5).toFixed(2)} ${(-t * 3).toFixed(2)})`}>
            <path d={tileStar} fill="none" stroke={T.line} strokeWidth="1.5" />
            <path d={cornerStars} fill="none" stroke={T.line} strokeWidth="1.2" />
            <path d={joins} fill="none" stroke={T.line} strokeWidth="1" />
          </pattern>
          <radialGradient id={id + "-fade"} cx="50%" cy="42%" r="62%">
            <stop offset="0" stopColor="#fff" stopOpacity="0.25" />
            <stop offset="0.55" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.15" />
          </radialGradient>
          <mask id={id + "-mask"}><rect width={width} height={height} fill={`url(#${id}-fade)`} /></mask>
        </defs>
        <rect width={width} height={height} fill={`url(#${id}-lattice)`} mask={`url(#${id}-mask)`} opacity={patternOpacity} />
        {motes}
      </svg>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 70% at 50% 45%, transparent 55%, ${T.deep}cc 100%)` }} />
    </AbsoluteFill>
  );
};
