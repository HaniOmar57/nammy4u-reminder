// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: a check sheet. Frame n shows item n (a motif, a theme, people) at its own time t.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "./theme.js";
import { Background } from "./Background.jsx";
import { Motif, sceneTheme } from "./motifs.jsx";

export const Gallery = ({ items }) => {
  const f = useCurrentFrame();
  const it = items[Math.min(f, items.length - 1)];
  const T = sceneTheme(theme(it.theme), it);
  return (
    <AbsoluteFill>
      <Background T={T} />
      <Motif name={it.motif} t={it.t ?? 2.6} T={T} k={"g" + f} figures={it.people || null} flat={!!it.flat} props={it.props || null} place={it.place || null} dur={it.dur ?? 6} />
      <div style={{ position: "absolute", bottom: 120, width: "100%", textAlign: "center", color: T.text, fontSize: 64, fontFamily: "sans-serif" }}>{it.label || `${it.motif} · ${it.theme}`}</div>
    </AbsoluteFill>
  );
};
