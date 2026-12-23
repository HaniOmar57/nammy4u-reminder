// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: small things that stand in a scene: a cart, clay jars, sacks, a beggar's mat, a low table with food…
// Each is drawn around its foot at (0, 0) on the ground, in person units (a grown man is about 400 tall indoors).
// In the storybook style they take their own colours with a soft brown line; in the classic style they are
// silhouettes like the people, edged in gold.
import React from "react";
import { random } from "remotion";

const f1 = (n) => (Math.round(n * 10) / 10).toString();
const REAL = {
  wood: "#b07a45", woodD: "#7d5230", clay: "#c8744a", clayD: "#9c5634", sack: "#d8c39a", sackD: "#b49a6c", leaf: "#6f9a5a", leafD: "#4f7a40",
  pot: "#c06a3c", cloth: "#2f6b4f", cloth2: "#b5532f", rug: "#8a3b2e", rug2: "#e0b25a", metal: "#9aa3a8", metalD: "#6b7378", gold: "#e2b04a",
  bread: "#e2a85a", breadD: "#b97a34", stone: "#cbbfa8", stoneD: "#a8997c", fabric: "#e9dcc0", awning: "#3f7a5c", awning2: "#f1e6cc", water: "#7fb6c8", glow: "#ffd36a",
};
const sil = (T) => new Proxy({}, { get: (_, key) => (key === "glow" || key === "gold" ? T.gold : "#0a0b10") });

// ---- the things ----
const Wheel = ({ x, y, r, C, t, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${f1(spin)})`}>
    <circle r={r} fill="none" stroke={C.woodD} strokeWidth={r * 0.18} />
    {[0, 45, 90, 135].map((a) => <rect key={a} x={-r} y={-r * 0.05} width={r * 2} height={r * 0.1} fill={C.woodD} transform={`rotate(${a})`} />)}
    <circle r={r * 0.2} fill={C.wood} stroke={C.woodD} strokeWidth="3" />
  </g>
);
const Jar = ({ x = 0, s = 1, C, tall = false }) => {
  const h = (tall ? 150 : 115) * s, w = 52 * s;
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={`M${-w * 0.45} ${-h} L${w * 0.45} ${-h} L${w * 0.38} ${-h * 0.88} C${w * 1.25} ${-h * 0.7} ${w * 1.15} ${-h * 0.12} ${w * 0.55} 0 L${-w * 0.55} 0 C${-w * 1.15} ${-h * 0.12} ${-w * 1.25} ${-h * 0.7} ${-w * 0.38} ${-h * 0.88} Z`} fill={C.clay} />
      <path d={`M${-w * 0.55} ${-h} L${w * 0.55} ${-h} L${w * 0.55} ${-h * 1.06} L${-w * 0.55} ${-h * 1.06} Z`} fill={C.clayD} />
      <path d={`M${-w * 0.9} ${-h * 0.55} Q0 ${-h * 0.47} ${w * 0.9} ${-h * 0.55}`} fill="none" stroke={C.clayD} strokeWidth={4 * s} />
      <ellipse cx={-w * 0.45} cy={-h * 0.6} rx={w * 0.14} ry={h * 0.16} fill="#fff" opacity="0.18" />
    </g>
  );
};
const Sack = ({ x = 0, s = 1, C }) => (
  <g transform={`translate(${x} 0) scale(${s})`}>
    <path d="M-50 0 C-66 -40 -54 -88 -30 -104 L-14 -118 L-22 -128 L22 -128 L14 -118 L30 -104 C54 -88 66 -40 50 0 Z" fill={C.sack} />
    <path d="M-20 -118 L20 -118" stroke={C.sackD} strokeWidth="6" />
    <path d="M-30 -60 Q0 -52 30 -62" fill="none" stroke={C.sackD} strokeWidth="3" opacity="0.7" />
  </g>
);
const Cart = ({ C, t }) => (
  <g>
    <path d="M-250 -150 L-330 -96" stroke={C.woodD} strokeWidth="10" strokeLinecap="round" />
    <g transform="translate(0 -150)"><Jar x={40} s={0.85} C={C} /><Jar x={140} s={0.7} C={C} tall /></g>
    <g transform="translate(-60 -150)"><Sack s={0.75} C={C} /></g>
    <path d="M-250 -150 L230 -150 L230 -84 L-250 -84 Z" fill={C.wood} />
    {[-200, -110, -20, 70, 160].map((x) => <line key={x} x1={x} y1={-150} x2={x} y2={-84} stroke={C.woodD} strokeWidth="4" />)}
    <path d="M-250 -150 L230 -150" stroke={C.woodD} strokeWidth="8" />
    <Wheel x={-140} y={-62} r={62} C={C} t={t} />
    <Wheel x={130} y={-62} r={62} C={C} t={t} />
  </g>
);
const Jars = ({ C }) => <g><Jar x={-70} C={C} tall /><Jar x={30} s={0.85} C={C} /><Jar x={110} s={0.65} C={C} /></g>;
const Sacks = ({ C }) => <g><Sack x={-90} C={C} /><Sack x={25} s={0.85} C={C} /><Sack x={125} s={0.65} C={C} /></g>;
const Plant = ({ C, t, k }) => {
  const sw = Math.sin(t * 1.3 + random(k) * 6) * 3;
  return (
    <g>
      <g transform={`rotate(${f1(sw)} 0 -90)`}>
        {[[-40, -190, -30], [40, -200, 30], [-10, -230, -5], [-60, -150, -55], [60, -150, 55]].map(([x, y, a], i) => (
          <path key={i} d={`M0 -90 Q${x * 0.4} ${(y - 90) / 2} ${x} ${y} Q${x * 0.9} ${y + 40} 0 -90 Z`} fill={i % 2 ? C.leafD : C.leaf} />
        ))}
      </g>
      <path d="M-44 -96 L44 -96 L34 0 L-34 0 Z" fill={C.pot} />
      <path d="M-50 -106 L50 -106 L48 -92 L-48 -92 Z" fill={C.clayD} />
    </g>
  );
};
const Mat = ({ C, t }) => (
  <g>
    <path d="M-150 0 L150 0 L130 -26 L-130 -26 Z" fill={C.rug} />
    <path d="M-120 -8 L120 -8" stroke={C.rug2} strokeWidth="4" strokeDasharray="14 10" />
    <g transform="translate(90 -26)">
      <path d="M-34 0 Q-34 -26 0 -28 Q34 -26 34 0 Z" fill={C.metal} />
      <ellipse cy={-28} rx={34} ry={7} fill={C.metalD} />
      <circle cx={-6} cy={-30} r={6} fill={C.gold} opacity={0.6 + 0.4 * Math.sin(t * 2)} />
    </g>
  </g>
);
const Bowl = ({ C }) => <g><path d="M-44 0 Q-46 -34 0 -36 Q46 -34 44 0 Z" fill={C.metal} /><ellipse cy={-36} rx={44} ry={9} fill={C.metalD} /></g>;
const Basket = ({ C }) => (
  <g>
    {[[-28, -72], [6, -80], [34, -70]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={26} ry={16} fill={i === 1 ? C.breadD : C.bread} />)}
    <path d="M-66 -62 L66 -62 L52 0 L-52 0 Z" fill={C.wood} />
    {[-40, -14, 12, 38].map((y, i) => <path key={i} d={`M${-62 + i * 3} ${-48 + i * 13} L${62 - i * 3} ${-48 + i * 13}`} stroke={C.woodD} strokeWidth="3" />)}
    <path d="M-60 -62 Q0 -150 60 -62" fill="none" stroke={C.woodD} strokeWidth="7" />
  </g>
);
const Sufra = ({ C, t }) => (
  <g>
    <ellipse cy={-6} rx={250} ry={34} fill={C.rug} />
    <ellipse cy={-10} rx={226} ry={26} fill={C.rug2} opacity="0.45" />
    <g transform="translate(-90 -14)"><Bowl C={C} /></g>
    <g transform="translate(20 -18)"><ellipse rx={60} ry={14} fill={C.metal} /><ellipse cy={-10} rx={44} ry={14} fill={C.bread} /></g>
    <g transform="translate(120 -14) scale(0.6)"><Basket C={C} /></g>
    {[-90, 20].map((x, i) => [0, 1, 2].map((j) => {
      const ph = (t * 0.6 + j / 3 + i * 0.5) % 1;
      return <path key={i + "s" + j} d={`M${x + (j - 1) * 12} ${-50 - ph * 70} q-8 -10 0 -20 q8 -10 0 -20`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity={Math.sin(ph * Math.PI) * 0.45} />;
    }))}
  </g>
);
const Table = ({ C, t }) => (
  <g>
    <path d="M-150 -70 L150 -70 L150 -58 L-150 -58 Z" fill={C.woodD} />
    <path d="M-160 -84 L160 -84 L150 -70 L-150 -70 Z" fill={C.wood} />
    {[-130, 120].map((x) => <rect key={x} x={x} y={-58} width={12} height={58} fill={C.woodD} />)}
    <g transform="translate(-60 -84) scale(0.7)"><Basket C={C} /></g>
    <g transform="translate(60 -84) scale(0.8)"><Bowl C={C} /></g>
  </g>
);
const Lamp = ({ C, t, k }) => {
  const fl = 0.75 + 0.2 * Math.sin(t * 7 + random(k) * 9) + 0.05 * Math.sin(t * 17);
  return (
    <g>
      <circle cx={30} cy={-470} r={110} fill={C.glow} opacity={0.22 * fl} />
      <rect x={-8} y={-480} width={16} height={480} fill={C.metalD} />
      <path d="M-30 0 L30 0 L18 -24 L-18 -24 Z" fill={C.metalD} />
      <path d="M0 -470 L42 -470" stroke={C.metalD} strokeWidth="8" />
      <path d="M24 -470 L60 -470 L54 -420 L30 -420 Z" fill={C.glow} opacity={fl} />
      <path d="M20 -476 L64 -476 L42 -500 Z" fill={C.metalD} />
    </g>
  );
};
const Chest = ({ C, t }) => (
  <g>
    <circle cy={-130} r={90} fill={C.glow} opacity={0.18 + 0.08 * Math.sin(t * 2)} />
    <path d="M-100 0 L100 0 L100 -110 L-100 -110 Z" fill={C.wood} />
    <path d="M-104 -110 Q0 -170 104 -110 Z" fill={C.woodD} />
    {[-70, 70].map((x) => <rect key={x} x={x - 7} y={-150} width={14} height={150} fill={C.metalD} />)}
    <rect x={-16} y={-96} width={32} height={30} rx={4} fill={C.gold} />
  </g>
);
const Stall = ({ C, t }) => (
  <g>
    {[-200, 200].map((x) => <rect key={x} x={x - 7} y={-360} width={14} height={360} fill={C.woodD} />)}
    <path d="M-230 -370 L230 -370 L250 -300 L-250 -300 Z" fill={C.awning} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-250 + i * 55.5} -300 l27.7 0 l-13.8 22 Z`} fill={i % 2 ? C.awning : C.awning2} />)}
    {Array.from({ length: 4 }, (_, i) => <path key={"s" + i} d={`M${-225 + i * 115} -370 l57 0 l10 70 l-57 0 Z`} fill={C.awning2} opacity="0.85" />)}
    <path d="M-210 -110 L210 -110 L210 0 L-210 0 Z" fill={C.wood} />
    <path d="M-220 -120 L220 -120 L210 -110 L-210 -110 Z" fill={C.woodD} />
    <g transform="translate(-110 -120) scale(0.8)"><Basket C={C} /></g>
    <g transform="translate(20 -120) scale(0.6)"><Jar C={C} /></g>
    <g transform="translate(120 -120) scale(0.6)"><Sack C={C} /></g>
  </g>
);
const Rug = ({ C }) => (
  <g>
    <path d="M-200 0 L200 0 L170 -40 L-170 -40 Z" fill={C.rug} />
    <path d="M-176 -6 L176 -6 L154 -34 L-154 -34 Z" fill="none" stroke={C.rug2} strokeWidth="4" />
    <path d="M-30 -20 L0 -32 L30 -20 L0 -8 Z" fill={C.rug2} />
  </g>
);
const Well = ({ C, t }) => (
  <g>
    <path d="M-110 0 L110 0 L110 -110 L-110 -110 Z" fill={C.stone} />
    {[-80, -40, 0, 40, 80].map((x, i) => [0, 1, 2].map((j) => <rect key={i + "-" + j} x={x - 18 + (j % 2) * 20} y={-104 + j * 36} width={36} height={30} rx={3} fill="none" stroke={C.stoneD} strokeWidth="3" />))}
    <ellipse cy={-110} rx={110} ry={20} fill={C.stoneD} />
    <ellipse cy={-110} rx={90} ry={13} fill="#3b4a52" />
    {[-96, 96].map((x) => <rect key={x} x={x - 7} y={-290} width={14} height={180} fill={C.woodD} />)}
    <path d="M-110 -290 L110 -290" stroke={C.woodD} strokeWidth="14" strokeLinecap="round" />
    <line x1={0} y1={-290} x2={0} y2={-180 + 20 * Math.sin(t * 0.8)} stroke={C.woodD} strokeWidth="3" />
    <path d={`M-20 ${-180 + 20 * Math.sin(t * 0.8)} l40 0 l-6 34 l-28 0 Z`} fill={C.wood} />
  </g>
);
const Bench = ({ C }) => (
  <g>
    <path d="M-160 -90 L160 -90 L160 -74 L-160 -74 Z" fill={C.wood} />
    <path d="M-160 -170 L160 -170 L160 -150 L-160 -150 Z" fill={C.wood} />
    {[-140, 130].map((x) => <g key={x}><rect x={x} y={-170} width={12} height={170} fill={C.woodD} /></g>)}
  </g>
);
const Crate = ({ C }) => (
  <g>
    <path d="M-70 0 L70 0 L70 -110 L-70 -110 Z" fill={C.wood} />
    <path d="M-70 -110 L70 0 M70 -110 L-70 0" stroke={C.woodD} strokeWidth="6" />
    <rect x={-70} y={-110} width={140} height={110} fill="none" stroke={C.woodD} strokeWidth="8" />
    {[[-30, -128], [10, -134], [44, -124]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={20} fill={i === 1 ? "#d9643a" : "#e8a33a"} />)}
  </g>
);
const Pouch = ({ C, t }) => (
  <g>
    <circle cx={0} cy={-60} r={60} fill={C.glow} opacity={0.25 + 0.1 * Math.sin(t * 3)} />
    <path d="M-40 0 C-60 -40 -40 -70 -14 -78 L-20 -92 L20 -92 L14 -78 C40 -70 60 -40 40 0 Z" fill={C.cloth} />
    <path d="M-16 -80 L16 -80" stroke={C.gold} strokeWidth="6" />
    {[[-50, -10], [50, -6], [30, -2]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={14} ry={5} fill={C.gold} />)}
  </g>
);
const Lantern = ({ C, t, k }) => {
  const fl = 0.8 + 0.2 * Math.sin(t * 6 + random(k) * 7);
  return (
    <g>
      <circle cy={-60} r={70} fill={C.glow} opacity={0.25 * fl} />
      <path d="M-26 0 L26 0 L30 -90 L-30 -90 Z" fill={C.glow} opacity={fl} />
      <path d="M-26 0 L26 0 L30 -90 L-30 -90 Z" fill="none" stroke={C.metalD} strokeWidth="6" />
      <line x1={0} y1={-90} x2={0} y2={0} stroke={C.metalD} strokeWidth="4" />
      <path d="M-36 -90 L36 -90 L0 -128 Z" fill={C.metalD} />
      <circle cy={-136} r={9} fill="none" stroke={C.metalD} strokeWidth="5" />
    </g>
  );
};
const Shelf = ({ C }) => (
  <g>
    <rect x={-140} y={-260} width={280} height={16} fill={C.woodD} />
    {[-110, -76, -48, -20, 10].map((x, i) => <rect key={i} x={x} y={-260 - (60 + (i % 3) * 12)} width={24} height={60 + (i % 3) * 12} fill={[C.cloth, C.cloth2, C.awning, C.rug, C.wood][i]} />)}
    <g transform="translate(90 -260) scale(0.5)"><Jar C={C} /></g>
  </g>
);
const Water = ({ C, t }) => (
  <g>
    <path d="M-36 0 L36 0 L30 -90 Q40 -110 20 -120 L-20 -120 Q-40 -110 -30 -90 Z" fill={C.clay} />
    <path d="M30 -100 Q70 -110 60 -70" fill="none" stroke={C.clayD} strokeWidth="8" />
    <ellipse cy={-120} rx={20} ry={5} fill={C.water} />
  </g>
);

export const PROPS = {
  cart: { C: Cart, ar: "عربانة خشب عليها أكياس وجرار" }, jars: { C: Jars, ar: "جرار فخار" }, jar: { C: (p) => <Jar {...p} tall />, ar: "جرّة فخار" },
  sacks: { C: Sacks, ar: "أكياس حبوب" }, sack: { C: Sack, ar: "كيس حبوب" }, plant: { C: Plant, ar: "زرع بسندانة" }, mat: { C: Mat, ar: "بساط مسكين ويّا طاسة" },
  bowl: { C: Bowl, ar: "طاسة" }, basket: { C: Basket, ar: "سلة خبز" }, sufra: { C: Sufra, ar: "سفرة أكل على الگاع يطلع منها بخار" },
  table: { C: Table, ar: "ميز عليه خبز وطاسة" }, lamp: { C: Lamp, ar: "عمود ضوه بالشارع" }, chest: { C: Chest, ar: "صندوق صدقة يلمع" },
  stall: { C: Stall, ar: "بسطة سوگ بمظلة" }, rug: { C: Rug, ar: "سجادة" }, well: { C: Well, ar: "بير بدلو" }, bench: { C: Bench, ar: "مصطبة خشب" },
  crate: { C: Crate, ar: "صندوق فواكه" }, pouch: { C: Pouch, ar: "صرّة فلوس تلمع" }, lantern: { C: Lantern, ar: "فانوس على الگاع" },
  shelf: { C: Shelf, ar: "رف كتب (يتعلگ على الحايط)" }, water: { C: Water, ar: "إبريق ماي فخار" },
};

// list = [{ what, x, s?, lift?, flip? }]; front: drawn in front of the people (a table, a sufra), else behind them
export const Props = ({ list, t, T, k, scale = 1, flat = false, front = false }) => {
  if (!list || !list.length) return null;
  const C = flat ? REAL : sil(T);
  const items = list.filter((p) => PROPS[p.what] && !!p.front === front);
  if (!items.length) return null;
  return (
    <g filter={flat ? `url(#${k}pink)` : `url(#${k}prim)`}>
      <defs>
        <filter id={k + "pink"} x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="2.2" result="d" />
          <feFlood floodColor="#3a2a1e" floodOpacity="0.8" />
          <feComposite in2="d" operator="in" result="line" />
          <feMerge><feMergeNode in="line" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id={k + "prim"} x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d" />
          <feFlood floodColor={T.gold} floodOpacity="0.7" />
          <feComposite in2="d" operator="in" result="line" />
          <feMerge><feMergeNode in="line" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {items.map((p, i) => {
        const P = PROPS[p.what].C, s = (+p.s || 1) * scale * 0.85, x = typeof p.x === "number" ? p.x : 540;
        return (
          <g key={i} transform={`translate(${f1(x)} ${f1(1066 - (+p.lift || 0))}) scale(${f1((p.flip ? -s : s) * 1000) / 1000} ${f1(s * 1000) / 1000})`}>
            <P C={C} t={t} k={k + i} />
          </g>
        );
      })}
    </g>
  );
};
