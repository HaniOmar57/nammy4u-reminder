// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: what the small things share, and how they are put in a scene.
import React from "react";
import { random } from "./random.js";
import { blobs, f1, seq } from "./shapes.js";
import { isLight, mix } from "./colours.js";
import { Glow } from "./nature-kit.jsx";

const REAL = {
  wood: "#b98450", woodD: "#7d5230", woodL: "#d6a872", clay: "#c9774c", clayD: "#96502f", clayL: "#e6a57c", sack: "#dcc79d", sackD: "#a98d5e", sackL: "#efe2c4",
  leaf: "#6f9a5a", leafD: "#4b7540", leafL: "#9cc07e", cloth: "#2f6b4f", clothL: "#4c8c6c", cloth2: "#b5532f", rug: "#8f3d2f", rugD: "#6f2b22", rug2: "#e6bd68", cream: "#f6ead0",
  metal: "#a3adb1", metalD: "#646d72", metalL: "#d3dadb", iron: "#4f5254", brass: "#c79a42", brassD: "#8f6a24", brassL: "#edcb7d", gold: "#e6b64f", goldD: "#a9761f",
  bread: "#e4ac60", breadD: "#ad6c2c", stone: "#cfc3ab", stoneD: "#9c8f76", stoneL: "#e6ddca", water: "#86bdc9", glow: "#ffdb85", fruitA: "#eda03c", fruitB: "#d8603c", fruitC: "#9cb457", grain: "#e8c677", rice: "#fbf4e2", meat: "#9a5630",
  navy: "#46627c", red: "#b5532f", teal: "#4f8f86", hi: "#ffffff", shade: "#4a2c18", line: "#5b3a24", dark: "#3a2c24",
};
// silhouettes: one dark tone, lighter edges and gold lines so the inside can still be read
const made = new Map();
const sil = (T) => {
  const id = T.gold + T.text + T.sky[1];
  if (!made.has(id)) {
    const base = isLight(T) ? T.text : "#0a0b10", soft = mix(base, T.gold, 0.13), line = mix(base, T.gold, 0.5), own = {};
    for (const key of Object.keys(REAL)) own[key] = /^(glow|gold)$/.test(key) ? T.gold : /^(line|goldD|rug2|grain|brassL)$/.test(key) ? line : key === "hi" ? mix(base, T.gold, 0.6) : /^fruit/.test(key) ? mix(REAL[key], base, 0.35) : /(L|cream|rice|water|bread|stone|brass)$/.test(key) ? soft : base;
    made.set(id, own);
  }
  return made.get(id);
};
export const Line = ({ d, c, w = 3, o = 1 }) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
export const Jar = ({ x = 0, s = 1, C, tall = false }) => {
  const h = tall ? 152 : 118, y = (q) => f1(-h * q);
  return (
    <g transform={`translate(${x} 0) scale(${s})`}>
      <Line d={`M-20 ${y(0.93)} C-56 ${y(1)} -58 ${y(0.72)} -40 ${y(0.64)} M20 ${y(0.93)} C56 ${y(1)} 58 ${y(0.72)} 40 ${y(0.64)}`} c={C.clayD} w={8} />
      <path d={`M-20 ${y(1)} L20 ${y(1)} Q16 ${y(0.9)} 23 ${y(0.83)} C62 ${y(0.72)} 62 ${y(0.24)} 28 -5 L30 0 L-30 0 L-28 -5 C-62 ${y(0.24)} -62 ${y(0.72)} -23 ${y(0.83)} Q-16 ${y(0.9)} -20 ${y(1)} Z`} fill={C.clay} />
      <path d={`M-30 0 L-28 -5 C-62 ${y(0.24)} -62 ${y(0.72)} -23 ${y(0.83)} Q-16 ${y(0.9)} -20 ${y(1)} L-9 ${y(1)} Q-8 ${y(0.88)} -13 ${y(0.8)} C-40 ${y(0.64)} -36 ${y(0.22)} -8 0 Z`} fill={C.shade} opacity="0.2" />
      <Line d={`M35 ${y(0.66)} Q47 ${y(0.5)} 38 ${y(0.3)}`} c={C.clayL} w={6} o={0.9} />
      <Line d={`M-45 ${y(0.6)} Q0 ${y(0.52)} 45 ${y(0.6)} M-48 ${y(0.44)} Q0 ${y(0.36)} 48 ${y(0.44)}`} c={C.line} w={3} o={0.7} />
      <Line d={"M" + seq(9, (i) => { const u = -40 + i * 10, b = (Math.abs(u) / 45) ** 2 * 0.08; return `${u} ${y((i % 2 ? 0.52 : 0.44) + b * 0.9 - 0.02)}`; }).join(" L")} c={C.rug2} w={3} o={0.9} />
      <path d={`M-25 ${f1(-h - 8)} L25 ${f1(-h - 8)} Q31 ${f1(-h - 3)} 25 ${f1(-h + 2)} L-25 ${f1(-h + 2)} Q-31 ${f1(-h - 3)} -25 ${f1(-h - 8)} Z`} fill={C.clayD} /><Line d={`M-18 ${f1(-h - 6)} L18 ${f1(-h - 6)}`} c={C.clayL} w={2.4} o={0.8} />
    </g>
  );
};
export const Sack = ({ x = 0, s = 1, C }) => (
  <g transform={`translate(${x} 0) scale(${s})`}>
    <path d="M-16 -104 Q-32 -122 -27 -134 Q-13 -125 0 -133 Q13 -125 27 -134 Q32 -122 16 -104 Z" fill={C.sackL} /><Line d="M-8 -110 L-12 -124 M8 -110 L12 -124" c={C.sackD} w={2.4} />
    <path d="M-46 0 Q-61 -4 -58 -42 C-55 -80 -40 -98 -16 -107 L16 -107 C40 -98 55 -80 58 -42 Q61 -4 46 0 Z" fill={C.sack} />
    <path d="M-46 0 Q-61 -4 -58 -42 C-55 -80 -40 -98 -16 -107 L-6 -107 C-30 -88 -40 -40 -22 0 Z" fill={C.shade} opacity="0.16" />
    <Line d="M-8 -100 Q-22 -82 -26 -60 M8 -100 Q15 -84 13 -66 M18 -99 Q35 -82 40 -58 M-38 -10 Q-10 -18 12 -9" c={C.sackD} w={2.8} o={0.8} />
    <path d="M10 -48 L36 -51 L38 -26 L12 -23 Z" fill={C.sackL} /><Line d="M14 -44 l-5 -1 M14 -34 l-5 -1 M20 -46 l-1 -6 M30 -47 l-1 -6 M34 -42 l6 -1 M35 -32 l6 -1 M20 -27 l1 6 M30 -28 l1 6" c={C.line} w={2} o={0.8} />
    <Line d="M-18 -108 Q0 -99 18 -108" c={C.rug} w={7} /><Line d="M4 -103 Q14 -92 10 -82 M4 -103 Q22 -98 24 -88" c={C.rug} w={3.4} />
  </g>
);
export const OpenSack = ({ x = 0, s = 1, C }) => (
  <g transform={`translate(${x} 0) scale(${s})`}>
    <path d="M-44 0 Q-58 -4 -56 -44 L-50 -86 L50 -86 L56 -44 Q58 -4 44 0 Z" fill={C.sack} /><path d="M-44 0 Q-58 -4 -56 -44 L-50 -86 L-28 -86 Q-42 -40 -22 0 Z" fill={C.shade} opacity="0.16" />
    <Line d="M22 -70 Q34 -44 26 -14 M-6 -68 Q-12 -44 -4 -20" c={C.sackD} w={2.8} o={0.7} />
    <path d="M-48 -90 Q-26 -124 0 -126 Q28 -124 48 -90 Q0 -76 -48 -90 Z" fill={C.grain} /><path d={blobs([[-24, -98, 2.6], [-10, -110, 2.6], [6, -100, 2.6], [20, -108, 2.6], [30, -96, 2.6], [-2, -118, 2.6], [12, -90, 2.6], [-14, -92, 2.6]])} fill={C.goldD} opacity="0.7" />
    <path d="M-54 -92 Q-60 -78 -48 -74 Q0 -62 48 -74 Q60 -78 54 -92 Q50 -86 44 -84 Q0 -74 -44 -84 Q-50 -86 -54 -92 Z" fill={C.sackL} /><Line d="M-40 -78 Q0 -67 40 -78" c={C.sackD} w={2.4} o={0.7} />
  </g>
);
export const Loaf = ({ list, C }) => <g><path d={blobs(list)} fill={C.bread} /><path d={blobs(list.map(([x, y, r, q]) => [x - r * 0.16, y + q * 0.3, r * 0.7, q * 0.5]))} fill={C.breadD} opacity="0.22" /><Line d={list.map(([x, y, r, q]) => `M${f1(x - r * 0.46)} ${f1(y - q * 0.1)} l${f1(r * 0.22)} ${f1(-q * 0.5)} M${f1(x - r * 0.04)} ${f1(y - q * 0.15)} l${f1(r * 0.22)} ${f1(-q * 0.5)} M${f1(x + r * 0.36)} ${f1(y - q * 0.1)} l${f1(r * 0.2)} ${f1(-q * 0.45)}`).join(" ")} c={C.breadD} w={3} /></g>;
export const Basket = ({ C }) => (
  <g>
    <Line d="M-58 -62 Q-54 -148 0 -150 Q54 -148 58 -62" c={C.woodD} w={8} /><Line d="M-55 -72 Q-48 -140 0 -143 Q48 -140 55 -72" c={C.woodL} w={2.4} o={0.7} />
    <Loaf C={C} list={[[-30, -74, 28, 17], [32, -72, 28, 16], [2, -84, 30, 18]]} />
    <path d="M-67 -62 L67 -62 Q64 -20 51 0 L-51 0 Q-64 -20 -67 -62 Z" fill={C.wood} /><path d="M-67 -62 L-44 -62 Q-42 -20 -30 0 L-51 0 Q-64 -20 -67 -62 Z" fill={C.shade} opacity="0.2" />
    <Line d={seq(4, (r) => seq(9 - (r > 2 ? 1 : 0), (i) => { const w = 60 - r * 3.4, x = -w + ((i + (r % 2) * 0.5) * 2 * w) / 9; return x + 13 < w + 4 ? `M${f1(x)} ${-48 + r * 13} q6.6 7 13.2 0` : ""; }).join(" ")).join(" ")} c={C.line} w={3} o={0.6} />
    <path d="M-18 -64 L30 -64 L24 -36 L8 -26 L-12 -38 Z" fill={C.cream} /><Line d="M-10 -52 L26 -52 M-6 -44 L22 -44" c={C.red} w={3} o={0.9} />
    <path d="M-72 -70 Q0 -60 72 -70 L70 -56 Q0 -46 -70 -56 Z" fill={C.woodL} /><Line d={seq(12, (i) => `M${-64 + i * 11.4} ${f1(-66 + Math.sin((i / 11) * Math.PI) * 5)} l6 9`).join(" ")} c={C.woodD} w={2.6} o={0.75} />
  </g>
);
export const Bowl = ({ C, food }) => (
  <g>
    <path d="M-46 -36 Q-44 -5 -17 -3 L-19 0 L19 0 L17 -3 Q44 -5 46 -36 Z" fill={C.metal} /><path d="M-46 -36 Q-44 -5 -17 -3 L-19 0 L-4 0 Q-28 -10 -28 -34 Z" fill={C.shade} opacity="0.22" />
    <Line d="M-42 -24 Q0 -15 42 -24" c={C.line} w={2.2} o={0.6} />
    <ellipse cy={-36} rx={46} ry={9} fill={C.metalL} /><ellipse cy={-35.5} rx={39} ry={6.4} fill={food || C.metalD} />
    <Line d="M30 -26 Q28 -14 18 -9" c={C.hi} w={3.4} o={0.45} />
  </g>
);
export const Glass = ({ x = 0, y = 0, C }) => <g transform={`translate(${x} ${y})`}><path d="M-11 -34 L11 -34 L8 0 L-8 0 Z" fill={C.metalL} opacity="0.75" /><path d="M-10 -24 L10 -24 L8 0 L-8 0 Z" fill={C.water} /><Line d="M5 -28 L4 -6" c={C.hi} w={2} o={0.6} /></g>;
// a leaf from the pot to its tip through a bend
const leaf = ([tx, ty, bx, by, w]) => { const l = Math.hypot(tx, ty + 104) || 1, nx = (-(ty + 104) / l) * w, ny = (tx / l) * w; return `M-3 -100 Q${f1(bx - nx)} ${f1(by - ny)} ${tx} ${ty} Q${f1(bx + nx)} ${f1(by + ny)} 3 -100 Z`; };
const rib = ([tx, ty, bx, by]) => `M0 -102 Q${bx} ${by} ${f1(tx * 0.9 + bx * 0.1)} ${f1(ty * 0.9 + by * 0.1)}`;
const LEAF_1 = [[-68, -196, -52, -178, 17], [68, -200, 52, -180, 17], [-26, -250, -28, -186, 15], [30, -252, 30, -190, 15]], LEAF_2 = [[-54, -226, -40, -184, 16], [56, -222, 42, -182, 16], [2, -266, -4, -196, 15]], LEAF_3 = [[-72, -142, -50, -160, 14], [72, -146, 52, -162, 14], [-22, -198, -20, -160, 12], [24, -194, 22, -158, 12]];
const L1 = LEAF_1.map(leaf).join(" "), L2 = LEAF_2.map(leaf).join(" "), L3 = LEAF_3.map(leaf).join(" "), R1 = LEAF_1.map(rib).join(" "), R2 = LEAF_2.map(rib).join(" "), R3 = LEAF_3.map(rib).join(" ");
export const Plant = ({ C, t, k }) => {
  const q = random(k) * 6, sw = Math.sin(t * 1.2 + q) * 2, sb = Math.sin(t * 1.5 + q + 1) * 2.6;
  return (
    <g>
      <g transform={`rotate(${f1(sw)} 0 -100)`}><path d={L1} fill={C.leafD} /><Line d={R1} c={C.line} w={2} o={0.35} /></g>
      <g transform={`rotate(${f1(sb)} 0 -100)`}><path d={L2} fill={C.leaf} /><Line d={R2} c={C.leafL} w={2.2} o={0.8} /></g>
      <g transform={`rotate(${f1(-sw)} 0 -100)`}><path d={L3} fill={C.leafL} /><Line d={R3} c={C.leafD} w={2} o={0.7} /></g>
      <path d="M-42 -92 L42 -92 L32 -6 Q31 0 26 0 L-26 0 Q-31 0 -32 -6 Z" fill={C.clay} /><path d="M-42 -92 L-22 -92 L-16 0 L-26 0 Q-31 0 -32 -6 Z" fill={C.shade} opacity="0.2" /><Line d="M29 -80 L24 -22" c={C.clayL} w={5} o={0.8} />
      <Line d={"M" + seq(9, (i) => `${-34 + i * 8.5} ${i % 2 ? -42 : -54}`).join(" L")} c={C.cream} w={3} o={0.75} />
      <path d="M-49 -108 L49 -108 Q54 -99 48 -89 L-48 -89 Q-54 -99 -49 -108 Z" fill={C.clayD} /><Line d="M-40 -104 L42 -104" c={C.clayL} w={2.6} o={0.7} />
    </g>
  );
};
export const Fringe = (x, dir, h, n = 7) => seq(n, (i) => { const u = i / (n - 1), y = -2 - u * (h - 4); return `M${f1(x[0] + (x[1] - x[0]) * u)} ${f1(y)} l${dir * 11} ${f1((i % 2 ? 1.6 : -1.2))}`; }).join(" ");
export const Steam = ({ xs, y, t, C, h = 78 }) => <g>{xs.map((x, i) => { const ph = (t * 0.5 + i / xs.length) % 1; return <path key={i} d={`M${x} ${f1(y - ph * h)} q-8 -10 0 -20 q8 -10 0 -20`} fill="none" stroke={C.hi} strokeWidth="3.4" strokeLinecap="round" opacity={Math.sin(ph * Math.PI) * 0.6} />; })}</g>;
export const Fruit = ({ list, c, C }) => <g><path d={blobs(list)} fill={c} /><path d={blobs(list.map(([x, y, r]) => [x - r * 0.24, y + r * 0.3, r * 0.68, r * 0.6]))} fill={C.shade} opacity="0.12" /><path d={blobs(list.map(([x, y, r]) => [x + r * 0.34, y - r * 0.36, r * 0.22]))} fill={C.hi} opacity="0.5" /><Line d={list.map(([x, y, r]) => `M${f1(x)} ${f1(y - r * 0.8)} l2 ${f1(-r * 0.4)}`).join(" ")} c={C.leafD} w={2.6} /></g>;
// list = [{ what, x, s?, lift?, flip? }]; front: drawn in front of the people (a table, a sufra), else behind them
export const Props = ({ of, list, t, T, k, scale = 1, flat = false, front = false }) => {
  if (!list || !list.length) return null;
  const C = flat ? REAL : sil(T);
  const items = list.filter((p) => of[p.what] && !!p.front === front);
  if (!items.length) return null;
  // each thing lands in its place a moment after the one before it, with a small spring
  const land = (p) => { const u = Math.max(0, t - 0.08 - list.indexOf(p) * 0.12); return 1 - 0.13 * Math.exp(-7 * u) * Math.cos(11 * u); };
  const at = (p) => { const s = (+p.s || 1) * scale * 0.85 * land(p); return { s, x: typeof p.x === "number" ? p.x : 540, y: 1066 - (+p.lift || 0), q: `scale(${f1((p.flip ? -s : s) * 1000) / 1000} ${f1(s * 1000) / 1000})` }; };
  const feet = items.filter((p) => of[p.what].foot && !(+p.lift > 0)).map((p) => { const a = at(p); return [a.x, a.y, of[p.what].foot * a.s * 1.06, Math.min(13, 5 + of[p.what].foot * a.s * 0.05)]; });
  return (
    <g>
      {feet.length > 0 && <path d={blobs(feet)} fill="#000000" opacity={flat ? 0.16 : 0.4} />}
      {items.map((p, i) => { const G = of[p.what].shine, a = at(p); return G && <Glow key={"g" + i} id={k + "gl" + i} color={flat ? "#ffd27a" : T.gold} cx={a.x + G[4] * a.s * (p.flip ? -1 : 1)} cy={a.y + G[0] * a.s} r={G[1] * a.s} o={G[2] * (0.88 + 0.12 * Math.sin(t * G[3] + i))} />; })}
      <g filter={flat ? `url(#${k}pink)` : `url(#${k}prim)`}>
        <defs>
          <filter id={k + "pink"} x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="d" />
            <feFlood floodColor="#4a3323" floodOpacity="0.85" />
            <feComposite in2="d" operator="in" result="line" />
            <feMerge><feMergeNode in="line" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id={k + "prim"} x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="1.4" result="d" />
            <feFlood floodColor={T.gold} floodOpacity="0.62" />
            <feComposite in2="d" operator="in" result="line" />
            <feMerge><feMergeNode in="line" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {items.map((p, i) => { const P = of[p.what].C, a = at(p); return <g key={i} transform={`translate(${f1(a.x)} ${f1(a.y)}) ${a.q}`}><P C={C} t={t} k={k + i} /></g>; })}
      </g>
      {items.map((p, i) => { const A = of[p.what].air, a = at(p); return A && <g key={"a" + i} transform={`translate(${f1(a.x)} ${f1(a.y)}) ${a.q}`}><A C={C} t={t} /></g>; })}
    </g>
  );
};
