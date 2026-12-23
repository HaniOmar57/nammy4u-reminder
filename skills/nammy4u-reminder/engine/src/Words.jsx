// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the words. Each word rises out of a soft blur on its time; gold words glow and get a drawn underline.
import React from "react";
import { clamp01, easeOut } from "./shapes.js";

export const fontSizeFor = (text, scale = 1) => {
  const n = [...text.replace(/[ً-ْٰ]/g, "")].length;
  const base = n <= 18 ? 104 : n <= 32 ? 92 : n <= 50 ? 80 : n <= 75 ? 68 : 58;
  return Math.round(base * scale);
};

// reveal: rise (out of a soft blur, default) · ink (drawn in from the right like a pen) · glow (lights up gold, then settles)
export const Words = ({ words, t, T, size, font, still = false, brackets = false, reveal = "rise", box: over = null, flat = false }) => {
  const hi = flat ? T.accent || T.gold : T.gold;
  const box = {
    position: "absolute", left: 70, right: 70, top: 1190, height: 560,
    display: "flex", flexDirection: "row", flexWrap: "wrap", justifyContent: "center", alignContent: "center",
    direction: "rtl", columnGap: size * 0.28, rowGap: size * 0.18, fontFamily: font, fontSize: size, lineHeight: 1.55, fontWeight: 700,
    ...(over || {}),
  };
  if (still) {
    const a = easeOut(t / 0.9);
    return (
      <div style={{ ...box, opacity: a, transform: `translateY(${(1 - a) * 20}px)` }}>
        {brackets && <span style={{ color: T.gold }}>﴿</span>}
        {words.map((w, i) => <span key={i} style={{ color: T.text, textShadow: `0 0 24px ${T.deep}` }}>{w.w}</span>)}
        {brackets && <span style={{ color: T.gold }}>﴾</span>}
      </div>
    );
  }
  return (
    <div style={box}>
      {words.map((w, i) => {
        const a = easeOut((t - w.t + 0.06) / 0.34);
        const live = clamp01(1 - Math.abs(t - w.t - 0.15) / 0.45);
        const pop = w.gold ? 1 + 0.14 * (1 - a) * clamp01(a * 3) : 1;
        const ink = reveal === "ink", glow = reveal === "glow";
        const wipe = ink ? clamp01((t - w.t + 0.04) / 0.42) : 1;
        const flare = glow ? clamp01(1 - Math.abs(t - w.t - 0.12) / 0.5) : 0;
        return (
          <span key={i} style={{
            position: "relative", display: "inline-block",
            color: w.gold || flare > 0.5 ? hi : T.text,
            opacity: ink ? (wipe > 0 ? 1 : 0) : a,
            clipPath: ink ? `inset(-30% -10% -30% ${((1 - wipe) * 110 - 5).toFixed(1)}%)` : undefined,
            filter: ink || glow ? undefined : `blur(${((1 - a) * 9).toFixed(2)}px)`,
            transform: ink ? `scale(${pop.toFixed(3)})` : glow ? `scale(${(pop * (1 + 0.06 * (1 - a))).toFixed(3)})` : `translateY(${((1 - a) * 34).toFixed(1)}px) scale(${pop.toFixed(3)})`,
            textShadow: flat ? `0 3px 0 ${T.glow}` : flare > 0 ? `0 0 ${20 + 40 * flare}px ${T.gold}, 0 2px 0 ${T.deep}` : w.gold ? `0 0 ${18 + 22 * live}px ${T.gold}aa, 0 2px 0 ${T.deep}` : `0 0 ${10 + 16 * live}px ${T.soft}55, 0 2px 0 ${T.deep}`,
          }}>
            {w.w}
            {w.gold && <span style={{ position: "absolute", left: "8%", right: "8%", bottom: -size * 0.2, height: 4, borderRadius: 2, background: hi, transformOrigin: "right", transform: `scaleX(${easeOut((t - w.t - 0.2) / 0.5).toFixed(3)})`, boxShadow: flat ? undefined : `0 0 12px ${T.gold}` }} />}
          </span>
        );
      })}
    </div>
  );
};
