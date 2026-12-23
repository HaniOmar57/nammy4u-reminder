// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the closing source card, framed by stars at its corners.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { clamp01, ease, easeOut, octa } from "./shapes.js";

export const SourceCard = ({ T, lines, en = [], font, latin }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const p = ease(t / 0.8);
  const w = 860, h = 220 + lines.length * 88 + en.length * 56, x = (1080 - w) / 2, y = 960 - h / 2;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: p }}>
      <div style={{ position: "absolute", inset: -1600, background: `${T.deep}99` }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={x} y={y} width={w} height={h} rx={28} fill={T.sky[1]} fillOpacity="0.72" stroke={T.gold} strokeWidth="3" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - easeOut(t / 1.1)} />
        <rect x={x + 18} y={y + 18} width={w - 36} height={h - 36} rx={18} fill="none" stroke={T.line} strokeWidth="1.2" opacity={0.6 * p} />
        {[[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([cx, cy], i) => (
          <path key={i} d={octa(cx, cy, 26, t * 0.6)} fill={T.gold} opacity={p} />
        ))}
        <path d={octa(540, y, 40, t * 0.4)} fill={T.sky[1]} stroke={T.gold} strokeWidth="3" opacity={p} />
      </svg>
      <div style={{ position: "absolute", left: x + 50, width: w - 100, top: y + 70, direction: "rtl", textAlign: "center", fontFamily: font }}>
        {lines.map((l, i) => {
          const a = easeOut((t - 0.35 - i * 0.25) / 0.5);
          return <div key={i} style={{ color: i === lines.length - 1 ? T.gold : T.text, fontSize: i === lines.length - 1 ? 54 : 48, fontWeight: 700, lineHeight: 1.6, opacity: a, transform: `translateY(${(1 - a) * 16}px)` }}>{l}</div>;
        })}
        {en.map((l, i) => {
          const a = clamp01((t - 0.6 - (lines.length + i) * 0.25) / 0.5);
          return <div key={"en" + i} style={{ direction: "ltr", color: T.soft, fontFamily: latin, fontSize: 34, lineHeight: 1.5, opacity: a }}>{l}</div>;
        })}
      </div>
    </div>
  );
};

// the source pill: a small gold-edged label at the top while the words are spoken, «سورة البقرة · الآية ٢٦١» or «صحيح مسلم ٩٩٥ · صحيح»
export const SourcePill = ({ T, text, W = 1080, top = 70, font, t, until }) => {
  const a = Math.min(easeOut((t - 0.6) / 0.8), 1 - clamp01((t - until) / 0.4));
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", top, left: 0, width: W, display: "flex", justifyContent: "center", opacity: a, transform: `translateY(${(1 - a) * -10}px)` }}>
      <div style={{ direction: "rtl", fontFamily: font, fontSize: 34, fontWeight: 700, color: T.gold, padding: "10px 34px", borderRadius: 40, border: `2px solid ${T.gold}`, background: `${T.deep}cc`, boxShadow: `0 0 24px ${T.gold}33`, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};
