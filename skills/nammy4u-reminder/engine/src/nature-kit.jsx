// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: sky, clouds, trees and hills, shared by the motifs and the places.
import React from "react";
import { archPath, blobs, box, f1, W } from "./shapes.js";
import { hue, HUES, INK, isLight, mix, shadeC } from "./colours.js";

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
export const G = 1066, TOP = -110, BOT = 1810;
// sky
// a slim crescent: a disc less a smaller one set off to its upper side
const hilal = (x, y, r) => {
  const b = r * 0.86, d = r * 0.34, a = -0.5, u = (r * r - b * b + d * d) / (2 * d), v = Math.sqrt(r * r - u * u), c = Math.cos(a), s = Math.sin(a);
  const p = (q) => `${f1(x + u * c - q * s)} ${f1(y + u * s + q * c)}`;
  return `M${p(-v)} A${f1(r)} ${f1(r)} 0 1 0 ${p(v)} A${f1(b)} ${f1(b)} 0 1 1 ${p(-v)} Z`;
};
export const Moon = ({ x, y, r, T, k, crescent = false }) => (
  <g>
    <Glow id={k + "mg"} color={T.glow} cx={x} cy={y} r={r * 5} o={0.5} />
    <Glow id={k + "mg2"} color={T.text} cx={x} cy={y} r={r * 2} o={0.25} />
    {crescent ? (
      <path d={hilal(x, y, r * 1.1)} fill={isLight(T) ? mix(T.gold, "#fff3c4", 0.5) : mix(T.text, T.gold, 0.35)} />
    ) : (
      <>
        <circle cx={x} cy={y} r={r} fill={isLight(T) ? mix(T.gold, "#fff3c4", 0.65) : mix(T.text, T.gold, 0.2)} />
        <path d={blobs([[x - r * 0.32, y - r * 0.18, r * 0.24], [x + r * 0.3, y + r * 0.32, r * 0.17], [x + r * 0.22, y - r * 0.46, r * 0.12], [x - r * 0.2, y + r * 0.46, r * 0.1]])} fill={T.soft} opacity="0.2" />
      </>
    )}
  </g>
);
export const Sun = ({ x, y, r, T, k }) => {
  const L = isLight(T), c = L ? mix("#efbe5b", T.sky[1], 0.12) : mix(T.gold, T.text, 0.35);
  return (
    <g>
      <Glow id={k + "sg"} color={L ? "#f8cc78" : T.gold} cx={x} cy={y} r={r * 6.5} o={L ? 0.5 : 0.45} />
      {L && <circle cx={x} cy={y} r={r * 1.45} fill={c} opacity="0.28" />}
      <circle cx={x} cy={y} r={r} fill={c} />
    </g>
  );
};
const CLOUD = "M-104 20 C-132 20 -134 -14 -100 -18 C-100 -50 -56 -62 -38 -38 C-22 -74 34 -72 44 -34 C72 -50 106 -28 98 -4 C124 -4 124 20 100 20 Z";
const CLOUD_LOW = "M-104 20 C-124 20 -130 2 -116 -8 C-78 8 -20 -2 24 6 C60 12 92 -6 112 -1 C118 8 114 20 100 20 Z";
export const Puff = ({ x, y, s = 1, T, o = 0.9, c = "#ffffff", c2 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})`}>
    <path d={CLOUD} fill={isLight(T) ? c : mix(T.sky[2], T.soft, 0.16)} opacity={o} />
    <path d={CLOUD_LOW} fill={isLight(T) ? c2 || mix(T.sky[2], T.soft, 0.16) : T.sky[1]} opacity={o * (c2 ? 0.8 : 0.38)} />
  </g>
);
// a soft band of mist, thickest at its middle
export const Mist = ({ T, k, y, h, c, o = 0.5 }) => {
  const a = c || (isLight(T) ? "#ffffff" : T.soft);
  return <g><defs><linearGradient id={k + "mi"} gradientUnits="userSpaceOnUse" x1="0" y1={y} x2="0" y2={y + h}><stop offset="0" stopColor={a} stopOpacity="0" /><stop offset="0.5" stopColor={a} stopOpacity={isLight(T) ? o : o * 0.3} /><stop offset="1" stopColor={a} stopOpacity="0" /></linearGradient></defs><rect x={-80} y={y} width={W + 160} height={h} fill={`url(#${k}mi)`} /></g>;
};
// a mosque: dome on a drum, arched windows, two minarets with balconies, crescent finials. d = how near it is
const CRES = "M-10 -482 a10 10 0 1 0 14 -10 a7 7 0 1 1 -14 10";
export const MosqueSil = ({ x, y = G, s = 1, d = 0.3, T, k = "", t, lit = true }) => {
  const L = isLight(T), c = hue(T, "cream", d), dk = shadeC(T, c, L ? 0.16 : 0.22), lt = L ? mix(c, "#ffffff", 0.4) : mix(c, T.text, 0.06), dm = L ? hue(T, "dome", d) : mix(c, T.gold, 0.07), gl = L ? hue(T, "navy", d) : T.gold, gold = L ? mix(T.gold, HUES.gold, 0.4) : T.gold;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-1, 1].map((q) => (
        <g key={q} transform={`translate(${q * 250} 0)`}>
          <path d="M-19 0 L-17 -520 L17 -520 L19 0 Z" fill={c} /><path d="M-19 0 L-17 -520 L-6 -520 L-7 0 Z" fill={dk} />
          <path d={box(-30, -402, 60, 9) + box(-28, -522, 56, 9)} fill={lt} /><path d={box(-25, -393, 50, 10) + box(-24, -513, 48, 9) + box(-18, -300, 36, 14) + box(-18, -180, 36, 14)} fill={dm} />
          <path d="M-18 -522 Q-16 -560 0 -594 Q16 -560 18 -522 Z" fill={dm} /><rect x={-2} y={-620} width={4} height={30} fill={gold} />
          <path d="M-10 -628 a10 10 0 1 0 14 -10 a7 7 0 1 1 -14 10" fill={gold} />
          <path d={archPath(-7, 7, -430, -462, -474) + " Z " + archPath(-7, 7, -330, -362, -374) + " Z"} fill={gl} opacity={L ? 0.8 : 0.6} />
        </g>
      ))}
      <rect x={-200} y={-200} width={400} height={200} fill={c} /><rect x={-200} y={-200} width={70} height={200} fill={dk} opacity="0.5" />
      <rect x={-208} y={-210} width={416} height={14} fill={lt} /><rect x={-200} y={-190} width={400} height={16} fill={dm} opacity={L ? 0.75 : 1} />
      <rect x={-130} y={-252} width={260} height={44} fill={c} /><rect x={-138} y={-258} width={276} height={10} fill={lt} />
      <path d="M-120 -256 C-134 -340 -52 -384 0 -440 C52 -384 134 -340 120 -256 Z" fill={dm} />
      <path d="M20 -416 C70 -378 112 -340 110 -262 L84 -262 C92 -330 62 -374 20 -416 Z" fill="#ffffff" opacity={L ? 0.28 : 0.05} />
      <path d="M-118 -262 C-128 -336 -66 -372 -20 -422 C-54 -372 -96 -334 -92 -262 Z" fill={L ? INK : "#000000"} opacity={L ? 0.14 : 0.2} />
      <rect x={-3} y={-480} width={6} height={44} fill={gold} /><path d={CRES} fill={gold} />
      <path d={[-3, -2, -1, 0, 1, 2, 3].map((i) => archPath(i * 52 - 19, i * 52 + 19, -34, -110, -138) + " Z").join(" ")} fill={lt} />
      {lit || L ? <path d={[-3, -2, -1, 0, 1, 2, 3].map((i) => archPath(i * 52 - 14, i * 52 + 14, -34, -108, -130) + " Z").join(" ")} fill={gl} opacity={L ? 0.85 : 0.62 + 0.2 * Math.sin(t * 1.2)} /> : <path d={[-3, -2, -1, 0, 1, 2, 3].map((i) => archPath(i * 52 - 14, i * 52 + 14, -34, -108, -130) + " Z").join(" ")} fill={dk} />}
      {(lit || L) && <path d={[-2, -1, 0, 1, 2].map((i) => archPath(i * 46 - 9, i * 46 + 9, -214, -230, -242) + " Z").join(" ")} fill={gl} opacity={L ? 0.85 : 0.7} />}
    </g>
  );
};
// a date palm: feathered fronds in two layers that sway apart, a ringed trunk, bunches of dates
const frond = (a, len, droop) => {
  const A = (a * Math.PI) / 180, ex = Math.cos(A) * len, ey = Math.sin(A) * len * 0.62 + droop, cx = ex * 0.52, cy = ey * 0.2 - len * 0.32, sg = ex < 0 ? -1 : 1, n = 10;
  const at = (u) => [2 * u * (1 - u) * cx + u * u * ex, 2 * u * (1 - u) * cy + u * u * ey];
  let top = "", low = "";
  for (let i = 0; i <= n; i++) { const [x, y] = at(i / n); top += ` L${f1(x)} ${f1(y - 3 * (1 - i / n))}`; }
  for (let i = n; i > 1; i--) { const u = i / n, [x, y] = at(u), [px, py] = at(u - 0.55 / n), l = len * 0.24 * Math.sin(Math.PI * (0.12 + u * 0.8)) + 3; low += ` L${f1(x + sg * l * 0.42)} ${f1(y + l)} L${f1(px)} ${f1(py + 3)}`; }
  return "M0 0" + top + low + " Z";
};
const FROND_A = [[-176, 158, 62], [-150, 150, 30], [-116, 128, 10], [-86, 122, 6], [-60, 132, 12], [-28, 152, 32], [-4, 158, 62]].map((q) => frond(...q)).join(" ");
const FROND_B = [[-196, 128, 84], [-164, 156, 44], [-133, 142, 18], [-101, 118, 4], [-72, 126, 8], [-44, 146, 20], [-14, 156, 46], [16, 128, 84]].map((q) => frond(...q)).join(" ");
const RINGS = Array.from({ length: 15 }, (_, i) => { const u = i / 15, y = -14 - u * 300, x = -8 * Math.sin(u * Math.PI) - 1; return `M${f1(x - 11 + u * 3)} ${f1(y)} Q${f1(x)} ${f1(y + 7)} ${f1(x + 11 - u * 3)} ${f1(y)}`; }).join(" ");
export const Palm = ({ x, y = G, s = 1, fill, T, d = 0.8, t, i = 0, dates = true }) => {
  const sw = Math.sin(t * 0.9 + i) * 1.6, sb = Math.sin(t * 1.1 + i * 1.7 + 1) * 2.2, own = !fill;
  const tr = own ? hue(T, "trunk", d) : fill, la = own ? hue(T, "leafD", d) : fill, lb = own ? hue(T, "leaf", d) : fill;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`skewX(${f1(-sw * 0.35)})`}>
        <path d="M-15 0 Q-22 -160 -9 -326 L9 -326 Q-4 -160 15 0 Z" fill={tr} />
        <path d={RINGS} fill="none" stroke={own ? shadeC(T, tr, 0.35) : fill} strokeWidth="3" opacity={own ? 0.8 : 0} />
        <g transform={`translate(0 -326) rotate(${f1(sb)})`}><path d={FROND_A} fill={la} /></g>
        {dates && <g transform="translate(0 -326)"><path d="M-6 4 Q-20 16 -20 34 M6 4 Q18 16 18 36" fill="none" stroke={own ? hue(T, "gold", d) : fill} strokeWidth="4" /><path d={blobs([[-24, 32, 8], [-14, 38, 8], [-22, 46, 7], [14, 34, 8], [23, 40, 8], [16, 48, 7]])} fill={own ? hue(T, "roof", d) : fill} /></g>}
        <g transform={`translate(0 -326) rotate(${f1(sw)})`}><path d={FROND_B} fill={lb} /></g>
      </g>
    </g>
  );
};
// a round tree: a branching trunk, leaves in three shades with the light from the right
const TRUNK = "M-14 0 Q-8 -8 -8 -60 L-8 -118 L-42 -172 L-34 -178 L-3 -140 L-3 -206 L6 -206 L8 -142 L38 -184 L46 -176 L11 -118 L11 -60 Q11 -8 18 0 Z";
const LEAF_A = blobs([[0, -246, 82], [-66, -204, 58], [68, -202, 58], [-36, -302, 54], [38, -300, 54], [0, -186, 52]]);
const LEAF_B = blobs([[14, -262, 68], [-46, -222, 42], [74, -212, 46], [-20, -308, 42], [44, -308, 42], [16, -200, 40]]);
const LEAF_C = blobs([[30, -292, 32], [58, -316, 20], [84, -226, 24], [-24, -326, 20], [40, -238, 16], [-44, -240, 14], [4, -336, 14], [100, -204, 11]]);
export const Tree = ({ x, y = G, s = 1, fill, T, d = 0.7, t, i = 0, c = ["leafD", "leaf", "leafL"] }) => {
  const sw = Math.sin(t * 0.8 + i) * 1.4, own = !fill;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={TRUNK} fill={own ? hue(T, "trunk", d) : fill} />
      <g transform={`rotate(${f1(sw)} 0 -150)`}>
        <path d={LEAF_A} fill={own ? hue(T, c[0], d) : fill} />
        {own && <g transform={`translate(${f1(sw * 1.6)} 0)`}><path d={LEAF_B} fill={hue(T, c[1], d)} /><path d={LEAF_C} fill={hue(T, c[2], isLight(T) ? d : Math.max(0, d - 0.12))} /></g>}
      </g>
    </g>
  );
};
export const Cypress = ({ x, y = G, s = 1, T, d = 0.7, t, i = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${f1(Math.sin(t * 0.9 + i) * 0.9)})`}>
    <rect x={-6} y={-40} width={12} height={40} fill={hue(T, "trunk", d)} />
    <path d="M0 -380 C34 -300 46 -150 30 -50 Q20 -26 0 -26 Q-20 -26 -30 -50 C-46 -150 -34 -300 0 -380 Z" fill={hue(T, "leafD", d)} />
    <path d="M4 -360 C32 -290 42 -150 27 -54 Q20 -36 8 -34 C22 -130 20 -270 4 -360 Z" fill={hue(T, "leaf", d)} />
  </g>
);
export const Bush = ({ x, y = G, s = 1, T, d = 0.75, c }) => (
  <g transform={"translate(" + x + " " + y + ") scale(" + s + ")"}>
    <path d={blobs([[-28, -20, 26], [4, -34, 34], [36, -20, 26]]) + " " + box(-50, -20, 108, 20)} fill={hue(T, c || "leafD", d)} />
    <path d={blobs([[-20, -24, 18], [12, -40, 24], [42, -24, 17]])} fill={hue(T, c ? mix(HUES[c] || c, "#ffffff", 0.15) : "leaf", d)} />
  </g>
);
// rolling land. c = its colour (hill, sand, hillD…)
export const Hills = ({ T, y, amp = 60, d = 0.1, k, seed = 0, c = "hill" }) => {
  let p = `M-80 ${BOT} L-80 ${f1(y)}`;
  for (let x = -80; x <= W + 80; x += 40) p += ` L${x} ${f1(y - Math.sin(x / 210 + seed) * amp - Math.sin(x / 90 + seed * 2) * amp * 0.25)}`;
  const own = hue(T, c, d), id = k + "hg" + Math.round(y) + Math.round(seed * 10);
  return (
    <g>
      <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1={y - amp} x2="0" y2={y + 190}><stop offset="0" stopColor={own} /><stop offset="1" stopColor={isLight(T) ? mix(own, mix(T.sky[2], T.sky[1], 0.4), 0.55) : mix(own, T.sky[2], 0.18)} /></linearGradient></defs>
      <path d={p + ` L${W + 80} ${BOT} Z`} fill={`url(#${id})`} />
    </g>
  );
};
// mountains: every peak has a lit side and a shaded side, and snow on the high ones
export const Peaks = ({ T, y, d = 0.08, pts, snow = true, c = "mount" }) => {
  const L = isLight(T), own = hue(T, c, d), dk = shadeC(T, own, L ? 0.14 : 0.24);
  const low = (a, b) => [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) * 0.42];
  let face = `M-80 ${BOT} L-80 ${y - 40}`, dark = "", cap = "";
  pts.forEach((p, i) => {
    const l = i ? low(pts[i - 1], p) : [p[0] - 90, p[1] * 0.5], r = pts[i + 1] ? low(p, pts[i + 1]) : [p[0] + 90, p[1] * 0.5], h = p[1], X = p[0];
    face += ` L${f1(l[0])} ${f1(y - l[1])} L${X} ${y - h} L${f1(r[0])} ${f1(y - r[1])}`;
    dark += `M${f1(l[0])} ${f1(y - l[1])} L${X} ${y - h} L${f1(X - h * 0.05)} ${f1(y - h * 0.7)} L${f1(X + h * 0.07)} ${f1(y - h * 0.42)} L${f1(X - h * 0.06)} ${y} L${f1(l[0] - 20)} ${y} Z `;
    if (snow && h > 260) {
      const u = 0.3, a = [X + (l[0] - X) * u, y - h + (h - l[1]) * u], b = [X + (r[0] - X) * u, y - h + (h - r[1]) * u], m = (q, z) => `${f1(a[0] + (b[0] - a[0]) * q)} ${f1(a[1] + (b[1] - a[1]) * q + z)}`;
      cap += `M${f1(a[0])} ${f1(a[1])} L${X} ${y - h} L${f1(b[0])} ${f1(b[1])} L${m(0.82, -14)} L${m(0.66, 16)} L${m(0.5, -8)} L${m(0.34, 20)} L${m(0.18, -8)} Z `;
    }
  });
  return (
    <g>
      <path d={face + ` L${W + 80} ${y - 40} L${W + 80} ${BOT} Z`} fill={own} />
      <path d={dark} fill={dk} opacity="0.75" />
      {cap && <path d={cap} fill={L ? "#ffffff" : T.text} opacity={L ? 0.95 : 0.72} />}
    </g>
  );
};
