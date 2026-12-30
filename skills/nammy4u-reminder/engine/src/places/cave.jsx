// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «cave» (باب كهف).
import React from "react";
import { blobs, f1, seq, W } from "../shapes.js";
import { hue, isLight, pick } from "../colours.js";
import { BOT, Bush, G, Hills, TOP } from "../nature-kit.jsx";
import { Floor, sky, tone } from "../place-kit.jsx";

const Cave = ({ t, T, k }) => {
  const L = isLight(T), rim = `M180 ${G} C150 860 140 600 230 420 C300 260 420 170 560 180 C720 190 830 300 880 480 C930 660 920 880 900 ${G}`, hole = rim + " Z";
  const rock = L ? hue(T, "#8f7a64", 0.8) : tone(T, 0.92), mid = L ? hue(T, "#a8917a", 0.8) : tone(T, 0.8), web = (r) => seq(8, (i) => { const a = -0.86 + (i / 7) * 2.5; return [234 + Math.cos(a) * r, 424 + Math.sin(a) * r]; });
  return (
    <g>
      {sky(T, k, t, { stars: 90, moon: { x: 560, y: 420, r: 46, crescent: true }, sun: { x: 600, y: 440, r: 56 } })}
      <Hills T={T} y={850} amp={60} d={0.2} k={k} c="mount" /><Hills T={T} y={940} amp={40} d={0.44} k={k} seed={2} c="earth" />
      <path d={`M-80 ${TOP - 40} L${W + 80} ${TOP - 40} L${W + 80} ${BOT} L-80 ${BOT} Z ` + hole} fill={rock} fillRule="evenodd" />
      {/* the lit rim of the rock, then layers of stone */}
      <path d={`M180 ${G} C150 860 140 600 230 420 C300 260 420 170 560 180 C720 190 830 300 880 480 C930 660 920 880 900 ${G} L964 ${G} C986 880 982 640 926 462 C868 276 742 142 558 134 C392 128 262 226 190 396 C98 602 108 866 130 ${G} Z`} fill={mid} />
      <path d={rim} fill="none" stroke={L ? "#ffe9bd" : T.gold} strokeWidth={L ? 8 : 3} opacity={L ? 0.75 : 0.35} />
      <path d={`M-80 220 Q60 190 170 260 M-80 420 Q20 400 110 450 M-80 640 Q10 660 84 640 M-80 860 Q20 840 98 880 M1160 200 Q1010 170 900 250 M1160 420 Q1060 390 970 440 M1160 660 Q1070 690 1000 660 M1160 880 Q1060 850 990 890 M300 -60 Q360 40 480 60 M700 60 Q820 30 880 -70 M560 -110 Q540 -30 600 40`} fill="none" stroke={L ? hue(T, "#6f5b49", 0.8) : T.line} strokeWidth="7" strokeLinecap="round" opacity={L ? 0.5 : 0.1} />
      <path d={[[272, 330, 46, 20], [360, 226, 60, 22], [480, 176, 34, 16], [640, 176, 44, 18], [760, 250, 70, 22], [842, 366, 40, 18]].map(([x, y, h, w]) => `M${x - w} ${y - 14} Q${x - 4} ${f1(y + h * 0.4)} ${x} ${y + h} Q${x + 4} ${f1(y + h * 0.4)} ${x + w} ${y - 14} Z`).join(" ")} fill={mid} />
      <g stroke={pick(T, "#9a8468", T.text)} strokeWidth="1.8" fill="none" opacity={pick(T, 0.6, 0.55)}><path d={web(150).map(([x, y]) => `M234 424 L${f1(x)} ${f1(y)}`).join(" ")} /><path d={[34, 62, 90, 118, 142].map((r) => { const p = web(r); return "M" + p.map(([x, y], i) => (i ? `Q${f1((x + p[i - 1][0]) / 2 + (234 - (x + p[i - 1][0]) / 2) * 0.12)} ${f1((y + p[i - 1][1]) / 2 + (424 - (y + p[i - 1][1]) / 2) * 0.12)} ` : "") + `${f1(x)} ${f1(y)}`).join(" "); }).join(" ")} /></g>
      <Floor T={T} k={k} t={t} d={0.9} />
      {!L ? null : <path d={`M180 ${G} L900 ${G} L1010 ${G + 230} L60 ${G + 230} Z`} fill="#fff3cc" opacity="0.28" />}
      <path d={blobs([[60, G + 6, 74, 46], [128, G + 12, 44, 28], [1010, G + 8, 70, 42], [944, G + 12, 40, 24]])} fill={rock} /><path d={blobs([[72, G - 10, 44, 20], [134, G + 2, 24, 11], [1000, G - 8, 40, 18], [940, G + 4, 22, 10]])} fill={mid} />
      <Bush x={240} y={G} s={0.45} T={T} /><Bush x={860} y={G} s={0.5} T={T} />
    </g>
  );
};

export default { C: Cave };
