// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the storybook extras. The coin counter (for a hadith that counts: four dinars, seven, three...),
// its closing ranking, and the progress bar with the source along the bottom.
import React from "react";
import { clamp01, easeOut, octa } from "./shapes.js";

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

// counter = { n, labels?, best? }; each scene may have count (which coin is spoken of now, 1..n) or rank: true
export const Counter = ({ c, scene, ts, T, y, font, k = "cn" }) => {
  if (!c || !c.n || !scene) return null;
  const n = Math.min(9, c.n), labels = c.labels || [], best = (c.best || n) - 1;
  const a = easeOut(ts / 0.6);
  const defs = (
    <defs>
      <radialGradient id={k + "cf"} cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ffe9a8" /><stop offset="0.6" stopColor="#e2b04a" /><stop offset="1" stopColor="#b98126" /></radialGradient>
      <radialGradient id={k + "cg"}><stop offset="0" stopColor="#ffd36a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffd36a" stopOpacity="0" /></radialGradient>
    </defs>
  );
  if (scene.rank) {
    const gap = Math.min(230, 900 / n), x0 = 540 + ((n - 1) * gap) / 2; // right to left, as the words are read
    return (
      <svg width={1080} height={420} style={{ position: "absolute", left: 0, top: y - 110, overflow: "visible" }}>
        {defs}
        {Array.from({ length: n }, (_, j) => {
          const x = x0 - j * gap, win = j === best, g = easeOut((ts - 0.5) / 0.8);
          const r = 34 * (win ? 1 + 0.75 * g : 1), lift = win ? -26 * g : 0;
          return (
            <g key={j} opacity={(win ? 1 : 1 - 0.45 * g) * a}>
              <Coin x={x} y={110 + lift} r={r} T={T} k={k} glow={win ? g * (0.8 + 0.2 * Math.sin(ts * 4)) : 0} />
              {labels[j] && (
                <foreignObject x={x - gap / 2} y={110 + 52 + (win ? 22 * g : 0)} width={gap} height={110}>
                  <div style={{ fontFamily: font, fontSize: win ? 38 + 8 * g : 34, fontWeight: 700, textAlign: "center", direction: "rtl", color: win ? T.accent || T.gold : T.text, background: win ? `${T.glow}f2` : `${T.glow}d9`, boxShadow: `0 2px 0 ${T.line}66`, borderRadius: 12, padding: "4px 6px" }}>{labels[j]}</div>
                </foreignObject>
              )}
            </g>
          );
        })}
      </svg>
    );
  }
  const cur = scene.count ? scene.count - 1 : -1, gap = 120, x0 = 540 + ((n - 1) * gap) / 2;
  return (
    <svg width={1080} height={200} style={{ position: "absolute", left: 0, top: y - 100, overflow: "visible" }}>
      {defs}
      {Array.from({ length: n }, (_, j) => {
        const x = x0 - j * gap;
        if (j < cur) return <Coin key={j} x={x} y={100} r={30} T={T} k={k} ghost />;
        if (j === cur) {
          const drop = easeOut(ts / 0.5), out = clamp01((ts - 0.9) / 0.5);
          return <g key={j} opacity={1}><Coin x={x} y={100 - 30 * (1 - drop) + Math.sin(ts * 3) * 3} r={30 * (1 + 0.3 * drop)} T={T} k={k} glow={0.9 * drop} spin={ts * 2.2 * (1 - out)} /></g>;
        }
        return <Coin key={j} x={x} y={100} r={30} T={T} k={k} />;
      })}
    </svg>
  );
};

// a thin bar at the bottom that fills as the film runs, with the source on one side and the signature on the other
export const Progress = ({ t, total, T, source, signature, font, latin, light }) => {
  const p = clamp01(t / total);
  return (
    <div style={{ position: "absolute", left: 80, right: 80, bottom: 70 }}>
      {(source || signature) && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18, direction: "rtl" }}>
          <span style={{ fontFamily: font, fontSize: 36, fontWeight: 700, color: T.soft, opacity: 0.9 }}>{source || ""}</span>
          <span style={{ direction: "ltr", unicodeBidi: "isolate", fontFamily: latin, fontSize: 30, letterSpacing: 3, color: T.soft, opacity: 0.75 }}>{signature || ""}</span>
        </div>
      )}
      <div style={{ position: "relative", height: 8, borderRadius: 4, background: light ? `${T.line}55` : `${T.soft}33` }}>
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: `${(p * 100).toFixed(2)}%`, borderRadius: 4, background: T.accent || T.gold }} />
        <div style={{ position: "absolute", top: -5, right: `calc(${(p * 100).toFixed(2)}% - 9px)`, width: 18, height: 18, borderRadius: 9, background: T.accent || T.gold, boxShadow: `0 0 10px ${T.gold}` }} />
      </div>
    </div>
  );
};
