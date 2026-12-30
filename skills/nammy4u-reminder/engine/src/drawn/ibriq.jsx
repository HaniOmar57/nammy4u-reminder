// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «ibriq» (إبريق وضوء).
import React from "react";
import { box, ease, f1, octa, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Foot, Halo, lit, metal, Motes, ob, own } from "../motif-kit.jsx";

const Ewer = ({ T }) => {
  const M = metal(T), cop = own(T, "#c67c45", 0.45), copD = own(T, "#8f4f28", 0.35), copL = own(T, "#efb585", 0.5);
  return (
    <g>
      <path d="M-44 -316 C-160 -344 -204 -178 -104 -86" fill="none" stroke={copD} strokeWidth="19" strokeLinecap="round" /><path d="M-46 -320 C-156 -344 -198 -184 -108 -92" fill="none" stroke={copL} strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <path d="M88 -110 C152 -116 148 -204 176 -254 Q190 -284 222 -296 L230 -276 Q208 -262 198 -232 C178 -156 174 -70 80 -58 Z" fill={cop} /><path d="M80 -58 C174 -70 178 -156 198 -232 Q208 -262 230 -276 L228 -284 Q202 -270 190 -240 C168 -166 158 -84 84 -76 Z" fill={copD} opacity="0.6" />
      <path d="M-62 0 L62 0 L46 -24 L-46 -24 Z" fill={copD} /><path d="M-46 -24 C-136 -62 -140 -192 -50 -238 L50 -238 C140 -192 136 -62 46 -24 Z" fill={cop} /><path d="M-46 -24 C-136 -62 -140 -192 -50 -238 L-22 -238 C-94 -190 -92 -66 -20 -24 Z" fill={copD} opacity="0.5" /><path d="M62 -214 C108 -176 108 -96 66 -52 C84 -100 84 -168 48 -214 Z" fill={copL} opacity="0.75" />
      <path d="M-50 -238 C-30 -264 -28 -302 -40 -332 L40 -332 C28 -302 30 -264 50 -238 Z" fill={cop} /><path d="M-50 -238 C-30 -264 -28 -302 -40 -332 L-22 -332 C-12 -302 -14 -264 -26 -238 Z" fill={copD} opacity="0.5" />
      <path d="M-48 -332 L48 -332 Q42 -374 0 -388 Q-42 -374 -48 -332 Z" fill={cop} /><path d="M16 -380 Q38 -368 42 -338 L28 -338 Q28 -364 16 -380 Z" fill={copL} opacity="0.7" /><circle cx={0} cy={-398} r={12} fill={M.a} /><path d="M-50 -340 L50 -340 L50 -330 L-50 -330 Z M-54 -244 L54 -244 L54 -233 L-54 -233 Z" fill={M.a} />
      <path d="M-111 -146 Q0 -118 111 -146 L111 -116 Q0 -88 -111 -116 Z" fill={M.a} opacity="0.95" /><path d={seq(7, (i) => octa(-84 + i * 28, -117 + (1 - ((i - 3) / 3) ** 2) * 14, 9)).join(" ")} fill={copD} />
    </g>
  );
};
const Ibriq = ({ t, T, k }) => {
  const L = isLight(T), tilt = 32 * ease((t - 0.3) / 1.1) + Math.sin(t * 1.1) * 0.8, r = (tilt * Math.PI) / 180, bx = 318, by = 640, tx = bx + 1.06 * (226 * Math.cos(r) + 288 * Math.sin(r)), ty = by + 1.06 * (226 * Math.sin(r) - 288 * Math.cos(r)), go = ease((t - 1.05) / 0.5), M = metal(T), cop = own(T, "#c67c45", 0.45), copD = own(T, "#8f4f28", 0.35), copL = own(T, "#efb585", 0.5), wat = L ? "#8fc9d8" : mix(ob(T, "#9bd3e4", -0.3), "#9bd3e4", 0.35), watL = lit(wat, 0.6), by2 = 846, lv = by2 - 2;
  const xe = tx + 44, yend = ty + (lv - ty) * go, sx = (u) => tx + (xe - tx) * Math.sqrt(u), st = seq(9, (i) => { const u = (i / 8) * go; return [sx(u), ty + (lv - ty) * u]; });
  return (
    <g>
      <Halo T={T} k={k} x={560} y={540} r={520} /><path d={box(-90, 930, 1260, 300)} fill={own(T, "#e6d6b2", 0.12)} /><path d={seq(13, (i) => octa(-6 + i * 92, 972, 33)).join(" ")} fill={own(T, "#4f8f86", 0.25)} opacity="0.75" /><path d={seq(13, (i) => octa(-6 + i * 92, 972, 14)).join(" ")} fill={own(T, "#f6e8c8", 0.3)} /><path d={box(-90, 922, 1260, 12)} fill={own(T, "#fbf1da", 0.25)} />
      <Foot x={690} y={934} rx={200} ry={16} />
      <path d={`M496 ${by2} Q512 922 620 934 L760 934 Q868 922 884 ${by2} Z`} fill={cop} /><path d={`M496 ${by2} Q512 922 620 934 L668 934 Q566 916 556 ${by2} Z`} fill={copD} opacity="0.55" /><path d={`M828 ${by2} Q824 906 760 930 Q856 916 866 ${by2} Z`} fill={copL} opacity="0.65" /><ellipse cx={690} cy={by2} rx={196} ry={31} fill={copD} /><ellipse cx={690} cy={by2 + 1} rx={180} ry={25} fill={wat} /><path d={`M512 ${by2 + 4} A180 25 0 0 0 868 ${by2 + 4} A190 30 0 0 1 512 ${by2 + 4} Z`} fill={watL} opacity="0.4" />
      <ellipse cx={690} cy={by2} rx={196} ry={31} fill="none" stroke={M.a} strokeWidth="6" />
      {go > 0.9 && seq(3, (i) => { const ph = (t * 1.1 + i / 3) % 1; return <ellipse key={i} cx={f1(xe)} cy={by2} rx={f1(14 + ph * 118)} ry={f1(2.5 + ph * 15)} fill="none" stroke="#ffffff" strokeWidth="3.4" opacity={f1((1 - ph) * 8) / 10} />; })}
      {go > 0.02 && <g><path d={`M${st.map(([x, y], i) => `${f1(x - 8 - Math.sin(y / 20 - t * 14) * 1.6)} ${f1(y)}`).join(" L")} L${st.slice().reverse().map(([x, y]) => `${f1(x + 8 + Math.sin(y / 24 - t * 13) * 1.6)} ${f1(y)}`).join(" L")} Z`} fill={wat} /><path d={"M" + st.map(([x, y]) => `${f1(x + 2 + Math.sin(y / 22 - t * 14) * 2)} ${f1(y)}`).join(" L")} fill="none" stroke={watL} strokeWidth="4" strokeDasharray="42 26" strokeDashoffset={f1(-t * 420)} strokeLinecap="round" /></g>}
      {go > 0.95 && seq(8, (i) => { const u = (t * 1.5 + i / 8) % 1, a = -1 + (i % 4) * 0.66, h = Math.sin(u * Math.PI); return <circle key={i} cx={f1(xe + a * u * 74)} cy={f1(by2 - 6 - h * (34 + (i % 3) * 16))} r={f1(5 * (1 - u * 0.5))} fill={i % 2 ? wat : watL} />; })}
      <g transform={`translate(${bx} ${by}) rotate(${f1(tilt)}) scale(1.06)`}><Ewer T={T} /></g>
      <Motes T={T} k={k} t={t} y={820} w={820} h={600} n={16} o={0.55} />
    </g>
  );
};

export default Ibriq;
