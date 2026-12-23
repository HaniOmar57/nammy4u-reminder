// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: draws the people that body.js moves. Faceless silhouettes in profile, lit from above on one edge,
// with true proportions, hands with a thumb, shoes, and clothes that follow the legs (a thobe hangs from the waist over
// whatever the legs are doing). Ordinary people of today only: never a prophet, companion or angel.
import React from "react";
import { easeOut } from "./shapes.js";
import { L, add, sub, dirv, skeleton, lowest, motion, gaitX, GAITS, HEAD_SIDE, HEAD_FRONT, TORSO_M, TORSO_W } from "./body.js";

// ---- who: build, clothes, headwear, extras (hs: a child's bigger head; slow: walks slowly) ----
export const PEOPLE = {
  man:            { ar: "رجّال بثوب",              s: 1.45, robe: "thobe", head: "cap" },
  man_shemagh:    { ar: "رجّال بثوب وشماغ",        s: 1.45, robe: "thobe", head: "shemagh" },
  man_modern:     { ar: "رجّال بملابس عادية",      s: 1.45, robe: null, head: "bare" },
  young_man:      { ar: "شاب",                     s: 1.4, robe: null, head: "bare" },
  old_man:        { ar: "شايب بعصا",               s: 1.38, robe: "thobe", head: "shemagh", beard: true, cane: true, stoop: 14, slow: true },
  woman:          { ar: "مرة بعباية وحجاب",        s: 1.36, robe: "abaya", head: "hijab" },
  young_woman:    { ar: "بنت شابة بحجاب",          s: 1.32, robe: "abaya", head: "hijab" },
  old_woman:      { ar: "عجوز بعصا",               s: 1.3, robe: "abaya", head: "hijab", cane: true, stoop: 16, slow: true },
  boy:            { ar: "ولد",                     s: 0.92, robe: "thobe", head: "cap", hs: 1.16 },
  girl:           { ar: "بنية بحجاب",              s: 0.88, robe: "dress", head: "hijab", hs: 1.16 },
  child:          { ar: "طفل صغير",                s: 0.68, robe: null, head: "bare", hs: 1.28 },
  student:        { ar: "طالب علم بكتاب",          s: 1.4, robe: "thobe", head: "shemagh", book: true },
  worker:         { ar: "عامل",                    s: 1.45, robe: null, head: "cap", sack: true },
  traveler:       { ar: "مسافر بعصا وكيس",         s: 1.42, robe: "thobe", head: "shemagh", cane: true, bag: true },
  pilgrim:        { ar: "حاج بإحرام",              s: 1.45, robe: "ihram", head: "bare" },
  imam:           { ar: "إمام ببشت",               s: 1.46, robe: "thobe", head: "shemagh", bisht: true, beard: true },
  mother_baby:    { ar: "أم شايلة طفلها",          s: 1.36, robe: "abaya", head: "hijab", baby: true },
  niqabi:         { ar: "مرة بنقاب وخمار",         s: 1.36, robe: "abaya", head: "niqab" },
  teen_boy:       { ar: "مراهق بحقيبة ظهر",        s: 1.22, robe: null, head: "bare", backpack: true, hs: 1.05 },
  teen_girl:      { ar: "مراهقة بحجاب",            s: 1.18, robe: "abaya", head: "hijab", backpack: true, hs: 1.05 },
  schoolboy:      { ar: "تلميذ بحقيبة",            s: 0.95, robe: null, head: "bare", backpack: true, hs: 1.14 },
  schoolgirl:     { ar: "تلميذة بحجاب وحقيبة",     s: 0.91, robe: "dress", head: "hijab", backpack: true, hs: 1.14 },
  grandpa:        { ar: "جد بملابس عادية وعصا",    s: 1.38, robe: null, head: "cap", cane: true, beard: true, stoop: 10, slow: true },
  farmer:         { ar: "فلاح بمسحاة وقبعة",       s: 1.44, robe: "thobe", head: "hat", hoe: true },
  fisherman:      { ar: "صياد بسنارة",             s: 1.44, robe: null, head: "hat", rod: true },
  doctor:         { ar: "طبيب بصدرية",             s: 1.44, robe: "coat", head: "bare" },
  builder:        { ar: "عامل بناء بخوذة",         s: 1.46, robe: null, head: "helmet" },
  man_suit:       { ar: "موظف ببدلة",              s: 1.45, robe: "jacket", head: "bare" },
  wheelchair:     { ar: "رجّال على كرسي متحرك",    s: 1.42, robe: null, head: "bare", chair: true },
  toddler:        { ar: "طفل يحبو ويمشي",          s: 0.54, robe: null, head: "bare", hs: 1.38 },
};

// ---- what they do. A pose can also be a chain of actions: "walk>dua", "walk:2>stand>lookup" (seconds after the colon) ----
// the storybook style: each person in flat colours, the face left plain (no eyes, no mouth). One kind of person keeps
// the same colours and skin in every scene, so a hero can walk through the whole film. f.colors overrides any part.
const SKINS = ["#e9bd94", "#c99068", "#a8714c", "#f1cba6", "#8c5a3c"];
const DRESS = {
  man: { cloth: "#2f6b4f", head: "#f4efe4", legs: "#2e3a35" }, man_shemagh: { cloth: "#f1ece2", head: "#c4534a", legs: "#3a3a3a" },
  man_modern: { cloth: "#4f7fa6", legs: "#3d4a5c" }, young_man: { cloth: "#d08a3c", legs: "#34495e" },
  old_man: { cloth: "#8a7a66", head: "#f1ece2", hair: "#e8e4dc" }, woman: { cloth: "#9c6f86", head: "#7d4f66" },
  young_woman: { cloth: "#5f8f8a", head: "#3f6b66" }, old_woman: { cloth: "#6f6a7d", head: "#f0ead8" },
  boy: { cloth: "#e8dcc4", head: "#2f6b4f" }, girl: { cloth: "#d97c6a", head: "#f2c46d" }, child: { cloth: "#e0a040", legs: "#4f7fa6" },
  student: { cloth: "#f1ece2", head: "#c4534a" }, worker: { cloth: "#7a8a5a", head: "#d9a441", legs: "#4a4a4a", acc: "#a0825a" },
  traveler: { cloth: "#b0895a", head: "#efe6d2", acc: "#6d4c2f" }, pilgrim: { cloth: "#fbfaf6", legs: "#fbfaf6" },
  imam: { cloth: "#f1ece2", cloth2: "#3b2f25", head: "#f4efe4", hair: "#3a2e26" }, mother_baby: { cloth: "#6c5b7b", head: "#9a86a8", cloth2: "#f4d9a6" },
  niqabi: { cloth: "#2f2a33", head: "#2f2a33" }, teen_boy: { cloth: "#3f88c5", legs: "#2c3e50", acc: "#c0392b" },
  teen_girl: { cloth: "#7fa38f", head: "#d9b8c4", acc: "#8e44ad" }, schoolboy: { cloth: "#f5f5f0", legs: "#2c4a6e", acc: "#e67e22" },
  schoolgirl: { cloth: "#5d7fa3", head: "#f5f5f0", acc: "#e74c3c" }, grandpa: { cloth: "#7c8b9a", legs: "#4a4a4a", head: "#5a4a3a", hair: "#e8e4dc" },
  farmer: { cloth: "#a6884f", head: "#d9b45a", wood: "#7a5230" }, fisherman: { cloth: "#4f7fa6", legs: "#3d4a5c", head: "#d9b45a" },
  doctor: { cloth: "#f8f8f8", legs: "#4f6d8a" }, builder: { cloth: "#e67e22", legs: "#3d4a5c", head: "#f1c40f" },
  man_suit: { cloth: "#34495e", legs: "#2c3e50" }, wheelchair: { cloth: "#5f8f8a", legs: "#3d4a5c", wood: "#5a5a5a" }, toddler: { cloth: "#f2c46d", legs: "#e8dcc4" },
};
const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const c = (v) => Math.max(0, Math.min(255, Math.round(v * (1 + k)))); return "#" + [c(n >> 16 & 255), c(n >> 8 & 255), c(n & 255)].map((v) => v.toString(16).padStart(2, "0")).join(""); };
const hashOf = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
export const paletteOf = (f) => {
  const d = { ...(DRESS[f.who] || DRESS.man), ...(f.colors || {}) };
  const cloth = d.cloth, skin = typeof f.skin === "number" ? SKINS[f.skin % SKINS.length] : d.skin || SKINS[hashOf(f.who || "man") % 4];
  return { cloth, clothB: shade(cloth, -0.16), cloth2: d.cloth2 || shade(cloth, -0.3), head: d.head || cloth, legs: d.legs || shade(cloth, -0.35), legsB: shade(d.legs || shade(cloth, -0.35), -0.15),
    skin, skinB: shade(skin, -0.12), hair: d.hair || "#2b2420", acc: d.acc || "#8a6a4a", wood: d.wood || "#6d4c2f", shoe: "#4a3a2e" };
};

export const POSES = {
  stand: "واقف",
  walk: "يمشي (خطوة حقيقية بلا تزحلق)",
  walk_slow: "يمشي على مهله",
  run: "يركض",
  jump: "يقفز ويلعب (أطفال)",
  carry: "شايل حمل ثقيل على ظهره ويمشي",
  lookup: "يرفع راسه للسما",
  look_down: "ينظر للگاع",
  sad: "حزين راسه نازل",
  bow_head: "خاشع راسه نازل وإيديه مضمومة",
  salah: "يصلي ركعة كاملة: تكبير، قيام، ركوع، رفع، سجود، جلسة، سجود",
  takbir: "يكبّر تكبيرة الإحرام ويضم إيديه",
  qiyam: "واقف بالصلاة إيديه على صدره",
  ruku: "راكع وإيديه على ركبه",
  sujood: "ساجد: الجبهة والكفين والركب والأصابع على الگاع",
  sit: "جالس بين السجدتين",
  tashahhud: "جالس بالتشهد ويأشّر بإصبعه",
  tasleem: "يسلّم يمين ويسار",
  pray_chair: "يصلي قاعد على كرسي",
  dua: "يرفع إيديه بالدعاء",
  sit_dua: "قاعد يدعي",
  wipe_face: "يدعي ويمسح وجهه",
  read: "يقرا قرآن ويقلّب الصفحات",
  tasbih: "يسبّح بالمسبحة",
  give: "يتصدق وتنزل منه عملة",
  open_hands: "يمد إيديه بعطاء",
  hand_heart: "إيده على صدره",
  wave: "يسلّم بإيده",
  point: "يأشّر لگدّام",
  reach_up: "يمد إيديه للسما",
  weep: "يبچي وإيديه على وجهه",
  hold: "شايل شي بحضنه",
  hug: "يحضن (حط اثنين متقابلين)",
  handshake: "يصافح (حط اثنين متقابلين)",
  knock: "يدگ الباب",
  sit_think: "قاعد يتفكر",
  sit_listen: "قاعد يسمع",
  sit_chair: "قاعد على كرسي",
  kneel: "راكي على ركبة",
  head_in_hands: "قاعد وراسه بين إيديه",
  hug_knees: "قاعد ضام ركبه",
  lie: "نايم على ظهره",
  rise: "يگوم من گعدته",
  eat: "ياكل قاعد على السفرة",
  drink: "يشرب",
  cook: "يطبخ ويحرّك القدر",
  sweep: "يكنس",
  write: "يكتب على مكتب",
  plant: "گاعد يزرع شتلة",
  tired: "تعبان منحني إيديه على ركبه",
};

const f1 = (v) => v.toFixed(1);
const Cap = ({ a, b, ra, rb }) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  return (
    <>
      <path d={`M${f1(a[0] + nx * ra)} ${f1(a[1] + ny * ra)} L${f1(b[0] + nx * rb)} ${f1(b[1] + ny * rb)} L${f1(b[0] - nx * rb)} ${f1(b[1] - ny * rb)} L${f1(a[0] - nx * ra)} ${f1(a[1] - ny * ra)} Z`} />
      <circle cx={f1(a[0])} cy={f1(a[1])} r={ra} /><circle cx={f1(b[0])} cy={f1(b[1])} r={rb} />
    </>
  );
};
const smooth = (pts) => {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const p = pts[i], q = pts[(i + 1) % n];
    if (i === 0) { const pm = pts[n - 1]; d += `M${f1((pm[0] + p[0]) / 2)} ${f1((pm[1] + p[1]) / 2)} `; }
    d += `Q${f1(p[0])} ${f1(p[1])} ${f1((p[0] + q[0]) / 2)} ${f1((p[1] + q[1]) / 2)} `;
  }
  return d + "Z";
};
// the convex hull of points, as a path (stroked thick with round joins it becomes a padded, rounded shape)
const hull = (pts) => {
  const p = pts.map((q) => [q[0], q[1]]).sort((u, v) => u[0] - v[0] || u[1] - v[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], hi = [];
  for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (hi.length >= 2 && cross(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
  return lo.slice(0, -1).concat(hi.slice(0, -1)).map((q, i) => (i ? "L" : "M") + f1(q[0]) + " " + f1(q[1])).join(" ") + " Z";
};
const headPath = (turn) => { const u = Math.min(1, Math.abs(turn)); return smooth(HEAD_SIDE.map((p, i) => [p[0] + (HEAD_FRONT[i][0] - p[0]) * u, p[1] + (HEAD_FRONT[i][1] - p[1]) * u])); };

// headwear: the part on the head turns with it; the drape over the shoulders follows the body (torso coordinates)
const HEADWEAR = {
  cap: { head: "M-19 -12 C-20 -33 17 -35 19 -12 C8 -16 -8 -16 -19 -12 Z" },
  shemagh: { head: "M22 -9 C23 -32 2 -38 -12 -35 C-25 -32 -29 -16 -27 0 L-24 26 L-6 24 L4 32 L17 36 L19 18 C17 8 19 -1 22 -9 Z", drape: [[-26, 126], [-31, 98], [-29, 70], [-15, 72], [-9, 100], [-2, 122]] },
  hijab: { head: "M-22 -10 C-24 -36 14 -38 18 -20 L14 -12 C11 2 11 14 8 24 C2 30 -12 30 -20 20 Z", drape: [[-24, 108], [-27, 84], [-8, 76], [22, 80], [28, 100], [16, 124], [-10, 128]] },
  niqab: { head: "M-22 -10 C-24 -38 22 -40 25 -10 L27 22 C20 30 -10 32 -20 20 Z", drape: [[-28, 112], [-30, 56], [-6, 50], [30, 56], [32, 100], [20, 124], [-10, 130]] },
  hat: { head: "M-44 -14 C-40 -22 40 -22 44 -14 C40 -8 -40 -8 -44 -14 Z M-18 -16 C-18 -42 18 -42 18 -16 Z" },
  helmet: { head: "M-24 -10 C-24 -42 26 -42 26 -10 Z M-26 -14 L34 -14 L34 -8 L-26 -8 Z" },
  bare: null,
};

// a hand: palm, fingers and a thumb on the front side; a fist; or a fist with the index finger out
const Hand = ({ w, h }) => {
  const d = dirv(h.a), n = [d[1], -d[0]], l = h.l;
  const at = (u, v) => [w[0] + d[0] * u + n[0] * v, w[1] + d[1] * u + n[1] * v];
  if (h.k === "fist") return <g><Cap a={at(1, 0)} b={at(12 * l + 2, 1)} ra={6.8} rb={7.4} /><Cap a={at(4, 4)} b={at(10, 7.5)} ra={3.2} rb={3} /></g>;
  if (h.k === "point") return <g><Cap a={at(1, 0)} b={at(12, 1)} ra={6.8} rb={7.2} /><Cap a={at(10, 3)} b={at(10 + 17 * l, 3)} ra={2.8} rb={2.3} /></g>;
  return <g><Cap a={at(0, 0)} b={at(15 * l, 0.5)} ra={6.6} rb={6.4} /><Cap a={at(15 * l, 0.5)} b={at(L.hand * l, 0.8)} ra={5.6} rb={3.6} /><Cap a={at(3, 4)} b={at(9 + 4 * l, 9.5)} ra={3.3} rb={2.6} /></g>;
};
const Foot = ({ f }) => <path d={smooth([f.at(-8, -4), f.at(-12, 6), f.at(-8, L.ankle), f.at(34, L.ankle), f.at(38, 5), f.at(22, -1), f.at(6, -7)])} />;
const Leg = ({ S, side, wide }) => (
  <g>
    <Cap a={[0, 0]} b={S["kn" + side]} ra={wide ? 20 : 15.5} rb={wide ? 15 : 11.5} />
    <Cap a={S["kn" + side]} b={S["an" + side]} ra={wide ? 14 : 11} rb={wide ? 9 : 7} />
    <Foot f={S["foot" + side]} />
  </g>
);
const shinUp = (S, s) => { const a = S["an" + s], k = S["kn" + s]; return Math.max(0, Math.min(1, (35 - Math.abs(Math.atan2(a[0] - k[0], a[1] - k[1]) * 57.3)) / 15)); };
// clothes as padded hulls, so they hang right in any pose
const robeOf = (S, W, q) => {
  const k = W.robe;
  // sitting on the floor, the cloth spreads over the folded legs and hides the feet
  if (q.seat && (k === "thobe" || k === "abaya" || k === "dress")) {
    const pts = [S.T(-16, 30), S.T(14, 30), S.knF, S.knB, S.anF, S.anB];
    for (const f of [S.footF, S.footB]) pts.push(f.heel, f.ball);
    return { d: hull(pts), pad: k === "abaya" ? 9 : 7 };
  }
  if (k === "thobe" || k === "abaya" || k === "dress") {
    // the cloth starts at the torso's own width (no step at the waist) and hangs to the ankle when the shin is upright;
    // when the shin lies back (sujood, kneeling, a swinging leg) it only reaches part way, so the foot shows
    const flare = k === "abaya" ? 16 : k === "dress" ? 12 : 8, pad = k === "abaya" ? 9 : k === "dress" ? 8 : 7;
    const pts = k === "abaya" ? [S.T(-18, 30), S.T(16, 30)] : [S.T(-14, 30), S.T(12, 30)];
    pts.push(S.knF, S.knB);
    for (const s of ["F", "B"]) {
      const an = S["an" + s], kn = S["kn" + s], up = shinUp(S, s);
      const f = k === "dress" ? 0.5 : 0.55 + 0.45 * up, a = [kn[0] + (an[0] - kn[0]) * f, kn[1] + (an[1] - kn[1]) * f];
      const w = flare * up;
      pts.push(a, [a[0] + w, a[1] + 2], [a[0] - w, a[1] + 2]);
    }
    return { d: hull(pts), pad };
  }
  if (k === "coat") return { d: hull([S.T(-25, 96), S.T(23, 96), S.T(-26, 0), S.T(22, 0), add(S.knF, [0, 6]), add(S.knB, [0, 6])]), pad: 5 };
  if (k === "jacket") return { d: hull([S.T(-25, 100), S.T(24, 100), S.T(-24, -16), S.T(22, -16)]), pad: 4 };
  if (k === "ihram") return { d: hull([S.T(-24, 10), S.T(21, 10), add(S.knF, [0, 8]), add(S.knB, [0, 8])]), pad: 7 };
  return null;
};

const Person = ({ it, c, pal = null }) => {
  const { S, q, W, hs, low } = it;
  const P = pal || {};
  const ab = W.robe === "abaya";
  const back = [], mid = [], front = [];
  const arm = (s) => (
    <g key={"arm" + s} fill={s === "B" ? P.clothB : P.cloth}>
      <Cap a={S.sh} b={S["e" + s]} ra={ab ? 13.5 : 10.5} rb={ab ? 12 : 9} />
      <Cap a={S["e" + s]} b={S["w" + s]} ra={ab ? 11.5 : 8.6} rb={ab ? 9.5 : 6.6} />
      <g fill={s === "B" ? P.skinB : P.skin}><Hand w={S["w" + s]} h={q["h" + s]} /></g>
    </g>
  );
  // furniture behind the body
  if (W.chair) {
    const cx = -8, cy = low - 62;
    back.push(
      <g key="wc" fill="none" stroke={c} strokeLinejoin="round" strokeLinecap="round">
        <circle cx={cx} cy={f1(cy)} r={58} strokeWidth="8" />
        {[0, 45, 90, 135].map((a) => { const u = dirv(a, 55); return <line key={a} x1={f1(cx + u[0])} y1={f1(cy + u[1])} x2={f1(cx - u[0])} y2={f1(cy - u[1])} strokeWidth="2.5" />; })}
        <path d={`M-40 22 L84 22 L92 ${f1(low - 14)} M-40 22 L-48 -96 L-64 -98`} strokeWidth="9" />
        <circle cx={92} cy={f1(low - 13)} r={13} fill={c} stroke="none" />
      </g>
    );
  } else if (q.prop === "chair") {
    back.push(<path key="ch" d={`M-36 22 L66 22 M66 22 L66 ${f1(low)} M-30 ${f1(low)} L-36 -120`} fill="none" stroke={c} strokeWidth="9" strokeLinecap="round" />);
  }
  back.push(arm("B"));
  back.push(<g key="lB" fill={P.legsB}><Leg S={S} side="B" wide={W.robe === "ihram"} /></g>);
  mid.push(<g key="lF" fill={P.legs}><Leg S={S} side="F" wide={W.robe === "ihram"} /></g>);
  const robe = robeOf(S, W, q);
  if (robe) mid.push(<path key="robe" d={robe.d} fill={P.cloth} stroke={P.cloth || c} strokeWidth={robe.pad * 2} strokeLinejoin="round" />);
  if (robe && W.robe !== "coat" && W.robe !== "jacket" && !q.seat) mid.push(<g key="ft" fill={P.shoe}><Foot f={S.footB} /><Foot f={S.footF} /></g>);
  mid.push(<path key="torso" fill={P.cloth} d={smooth((ab ? TORSO_W : TORSO_M).map(([a, b]) => S.T(a, b)))} />);
  if (W.bisht) {
    // the open cloak hangs to the shins when he stands; bent or down, it lies over the back and thighs
    const pts = it.upright ? [S.T(-28, 112), S.T(14, 112), S.T(-31, 50), add(S.anF, [18, -22]), add(S.anB, [-32, -18]), add(S.knB, [-30, 0])] : [S.T(-28, 112), S.T(14, 112), S.T(-32, 30), S.T(-30, -14), S.T(16, -14), S.knF, S.knB];
    mid.push(<path key="bisht" d={hull(pts)} fill={P.cloth2} stroke={P.cloth2 || c} strokeWidth="8" strokeLinejoin="round" />);
  }
  if (W.backpack) mid.push(<path key="bp" fill={P.acc} d={smooth([S.T(-18, 104), S.T(-46, 98), S.T(-48, 40), S.T(-18, 34)])} />);
  if (W.bag) { const b = S.T(-30, 6); mid.push(<ellipse key="bag" fill={P.acc} cx={f1(b[0])} cy={f1(b[1])} rx={22} ry={30} />); }
  if (W.sack || q.prop === "sack") { const b = S.T(-56, 80); mid.push(<ellipse key="sack" fill={P.acc} cx={f1(b[0])} cy={f1(b[1])} rx={44} ry={56} transform={`rotate(${f1(q.torso)} ${f1(b[0])} ${f1(b[1])})`} />); }
  mid.push(<g key="neck" fill={P.skin}><Cap a={S.nb} b={S.nt} ra={9.5} rb={9} /></g>);
  const hw = HEADWEAR[W.head];
  if (hw && hw.drape) mid.push(<path key="drape" fill={P.head} d={smooth(hw.drape.map(([a, b]) => S.T(a, b)))} />);
  mid.push(
    <g key="head" transform={`translate(${f1(S.headC[0])} ${f1(S.headC[1])}) rotate(${f1(S.ha)}) scale(${hs})`}>
      <path d={headPath(q.turn)} fill={P.skin} />
      {hw && hw.head && <path fill={P.head} d={hw.head} transform={q.turn ? `scale(${(1 - 0.2 * Math.min(1, Math.abs(q.turn))).toFixed(3)} 1)` : undefined} />}
      {W.beard && <path fill={P.hair} d={q.turn ? "M-2 16 C0 34 12 38 16 20 L14 10 Z" : "M2 16 C6 36 18 38 22 20 L20 10 Z"} />}
    </g>
  );
  if (it.cradle) { const bc = S.T(42, 72), bh = S.T(74, 84); front.push(<g key="baby"><ellipse fill={P.cloth2} cx={f1(bc[0])} cy={f1(bc[1])} rx={33} ry={17} transform={`rotate(${f1(-q.torso - 14)} ${f1(bc[0])} ${f1(bc[1])})`} /><circle cx={f1(bh[0])} cy={f1(bh[1])} r={13.5} fill={P.skin} /></g>); }
  front.push(arm("F"));
  // tools in the hand
  const w = S.wF;
  if (W.cane && it.upright) {
    const tip = q.gait ? [S.anB[0] + 30, low] : [w[0] + 22, low];
    front.push(<path key="cane" d={`M${f1(w[0] - 6)} ${f1(w[1] - 10)} Q${f1(w[0] + 2)} ${f1(w[1] - 18)} ${f1(w[0] + 4)} ${f1(w[1] - 4)} L${f1(tip[0])} ${f1(tip[1])}`} stroke={P.wood || c} strokeWidth="7" strokeLinecap="round" fill="none" />);
  }
  if (W.hoe && it.upright) {
    const g = [w[0] + 58, low - 4], d = sub(g, w), l = Math.hypot(d[0], d[1]) || 1, u = [d[0] / l, d[1] / l];
    front.push(<g key="hoe" stroke={P.wood || c} strokeLinecap="round" fill="none"><path d={`M${f1(w[0] - u[0] * 46)} ${f1(w[1] - u[1] * 46)} L${f1(g[0])} ${f1(g[1])}`} strokeWidth="7" /><path d={`M${f1(g[0] - 4)} ${f1(g[1] - 4)} L${f1(g[0] + 22)} ${f1(g[1] + 2)}`} strokeWidth="9" /></g>);
  }
  if (W.rod && it.upright) front.push(<g key="rod" fill="none" stroke={c}><path d={`M${f1(w[0])} ${f1(w[1])} Q${f1(w[0] + 110)} ${f1(w[1] - 230)} ${f1(w[0] + 220)} ${f1(w[1] - 250)}`} strokeWidth="5" /><path d={`M${f1(w[0] + 220)} ${f1(w[1] - 250)} L${f1(w[0] + 226)} ${f1(low)}`} strokeWidth="1.2" /></g>);
  if (q.prop === "broom") {
    const a = S.wB, d = sub(w, a), l = Math.hypot(d[0], d[1]) || 1, u = [d[0] / l, d[1] / l];
    const k = Math.max(20, (low - 6 - a[1]) / (u[1] || 0.01)), tip = [a[0] + u[0] * k, a[1] + u[1] * k];
    front.push(<g key="broom"><path d={`M${f1(a[0] - u[0] * 16)} ${f1(a[1] - u[1] * 16)} L${f1(tip[0])} ${f1(tip[1])}`} stroke={c} strokeWidth="6" strokeLinecap="round" /><path d={`M${f1(tip[0] - 10)} ${f1(tip[1] - 4)} L${f1(tip[0] + 14)} ${f1(tip[1] - 4)} L${f1(tip[0] + 24)} ${f1(low)} L${f1(tip[0] - 20)} ${f1(low)} Z`} /></g>);
  }
  if (q.prop === "spoon") {
    // stirring a pot on a stove: the pot stays put while the hand circles
    const p = S.T(70, 60), P = (dx, dy) => `${f1(p[0] + dx)} ${f1(p[1] + dy)}`;
    front.push(<path key="spoon" d={`M${f1(w[0])} ${f1(w[1])} L${f1(w[0] + 8)} ${f1(w[1] + 34)}`} stroke={c} strokeWidth="5" strokeLinecap="round" />);
    front.push(<path key="pot" d={`M${P(-30, 18)} L${P(48, 18)} L${P(42, 56)} Q${P(9, 64)} ${P(-24, 56)} Z M${P(-20, 60)} L${P(72, 60)} L${f1(p[0] + 72)} ${f1(low)} L${f1(p[0] - 20)} ${f1(low)} Z`} />);
  }
  if (it.seg === "write") {
    // a desk under the hands, with one leg and a side panel clear of the knees
    const p = S.T(80, 58), P = (dx, dy) => `${f1(p[0] + dx)} ${f1(p[1] + dy)}`;
    mid.push(<path key="desk" d={`M${P(-50, 4)} L${P(104, 4)} L${P(104, 14)} L${P(-50, 14)} Z M${P(80, 14)} L${P(100, 14)} L${f1(p[0] + 100)} ${f1(low)} L${f1(p[0] + 80)} ${f1(low)} Z`} />);
  }
  return <g fill={c}>{back}{mid}{front}</g>;
};

// the golden things: the Quran's pages, a coin, beads, a plate, a cup, a seedling, and the light of a du'a
const Gold = ({ it, T, t }) => {
  const { S, q, W, low } = it;
  const g = [];
  const w = S.wF;
  if (q.prop === "book") {
    const c = [(S.wF[0] + S.wB[0]) / 2 + 10, (S.wF[1] + S.wB[1]) / 2 - 12];
    const P = (dx, dy) => `${f1(c[0] + dx)} ${f1(c[1] + dy)}`;
    g.push(<path key="bk" d={`M${P(0, 6)} L${P(-36, -8)} L${P(-36, 16)} L${P(0, 28)} L${P(36, 16)} L${P(36, -8)} Z`} fill={T.gold} />);
    g.push(<path key="sp" d={`M${P(0, 6)} L${P(0, 28)}`} stroke={T.deep} strokeWidth="2" opacity="0.5" />);
    const ph = (t % 3.2) / 0.7;
    if (ph < 1) { const x = 34 * Math.cos(Math.PI * ph), y = 10 * Math.sin(Math.PI * ph); g.push(<path key="pg" d={`M${P(0, 6)} L${P(x, -8 - y)} L${P(x, 16 - y)} L${P(0, 28)} Z`} fill={T.soft} opacity="0.9" />); }
  }
  if (W.book && it.upright && !q.prop) g.push(<rect key="bk2" x={f1(w[0] - 12)} y={f1(w[1] - 4)} width={26} height={34} rx={3} fill={T.gold} />);
  if (q.prop === "coin") { const ph = (t * 0.7) % 1; g.push(<circle key="coin" cx={f1(w[0] + 24)} cy={f1(w[1] + 16 + ph * 150)} r={10} fill={T.gold} opacity={1 - ph} />); }
  if (q.prop === "beads") {
    const cur = Math.floor(t * 3) % 11;
    for (let k = 0; k < 11; k++) { const a = (k / 11) * Math.PI * 2; g.push(<circle key={"b" + k} cx={f1(w[0] + 8 + Math.sin(a) * 11)} cy={f1(w[1] + 26 - Math.cos(a) * 22)} r={k === cur ? 5 : 3.6} fill={T.gold} />); }
  }
  if (q.prop === "plate") { const p = [S.knF[0] + 48, low - 5]; g.push(<g key="pl"><ellipse cx={f1(p[0])} cy={f1(p[1])} rx={34} ry={7} fill={T.gold} />{[-14, 0, 13].map((dx) => <ellipse key={dx} cx={f1(p[0] + dx)} cy={f1(p[1] - 6)} rx={7} ry={5} fill={T.gold} opacity="0.85" />)}</g>); }
  if (q.prop === "cup") g.push(<path key="cup" d={`M${f1(w[0] + 2)} ${f1(w[1] - 14)} l14 0 l-2 20 l-10 0 Z`} fill={T.gold} />);
  if (q.prop === "sprout") {
    const p = [S.anF[0] + 64, low], h = 26 + 10 * Math.sin(t * 0.8);
    g.push(<g key="spr" stroke={T.gold} strokeLinecap="round" fill={T.gold}><path d={`M${f1(p[0])} ${f1(p[1])} L${f1(p[0])} ${f1(p[1] - h)}`} strokeWidth="3" fill="none" /><ellipse cx={f1(p[0] + 9)} cy={f1(p[1] - h + 4)} rx={9} ry={4} transform={`rotate(-30 ${f1(p[0] + 9)} ${f1(p[1] - h + 4)})`} /><ellipse cx={f1(p[0] - 9)} cy={f1(p[1] - h + 8)} rx={8} ry={3.6} transform={`rotate(30 ${f1(p[0] - 9)} ${f1(p[1] - h + 8)})`} /><ellipse cx={f1(p[0])} cy={f1(p[1])} rx={22} ry={5} opacity="0.5" stroke="none" /></g>);
  }
  if (q.prop === "spoon") {
    const p = S.T(70, 60);
    [-8, 12, 32].forEach((dx, j) => {
      const ph = (t * 0.45 + j * 0.33) % 1, x = p[0] + dx, y = p[1] + 10 - ph * 70;
      g.push(<path key={"st" + j} d={`M${f1(x)} ${f1(y + 26)} q${f1(-8)} -9 0 -13 q8 -4 0 -13`} stroke={T.gold} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity={Math.sin(ph * Math.PI) * 0.7} />);
    });
  }
  if (it.seg === "write") {
    const p = S.T(80, 58);
    g.push(<path key="paper" d={`M${f1(p[0] - 30)} ${f1(p[1] + 3)} L${f1(p[0] + 40)} ${f1(p[1] + 3)} L${f1(p[0] + 46)} ${f1(p[1])} L${f1(p[0] - 24)} ${f1(p[1])} Z`} fill={T.soft} opacity="0.9" />);
    g.push(<path key="pen" d={`M${f1(w[0] + 4)} ${f1(w[1] - 6)} L${f1(w[0] + 14)} ${f1(w[1] + 10)}`} stroke={T.gold} strokeWidth="3" strokeLinecap="round" />);
  }
  return g.length ? <g>{g}</g> : null;
};

const lum = (hex) => { const n = parseInt(hex.slice(1), 16); return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255; };
const SPOTS = { 1: [540], 2: [400, 690], 3: [290, 540, 790], 4: [220, 420, 650, 860], 5: [170, 340, 540, 740, 910] };
const GAIT_OF = { walk: "walk", walk_slow: "slow", run: "run", carry: "slow" };

export const Figures = ({ list, t, T, k, scale = 1, dur = 4, flat = false }) => {
  const light = lum(T.sky[1]) > 0.55;
  const fill = light ? T.text : "#05060a";
  const n = Math.min(list.length, 5);
  const a = easeOut(t / 0.8);
  const items = list.slice(0, 5).map((f, i) => {
    const W = PEOPLE[f.who] || PEOPLE.man;
    const from = +f.from || 0, hs = W.hs || 1;
    const s = W.s * scale, dir = f.dir === -1 ? -1 : 1;
    // a lone walker crosses its spot at mid-scene; in a long scene it walks in and stops on its spot instead of leaving
    let pose = String(f.pose || "stand");
    const g = GAIT_OF[pose] && (W.slow && pose === "walk" ? "slow" : GAIT_OF[pose]);
    if (g) { const v = gaitX(g, 1) * GAITS[g].c * s; if (v * dur > 1300) pose = `${pose}:${Math.max(1.5, 820 / v).toFixed(1)}>stand`; }
    const m = motion(pose, t + from, i, from + dur / 2, W);
    const q = m.P, S = skeleton(q, hs), low = lowest(S, q, hs);
    const x = typeof f.x === "number" ? f.x : SPOTS[n][i];
    const gy = 1066 - (+f.lift || 0);
    const pts = [S.footF.heel, S.footF.toe, S.footB.heel, S.footB.toe, add(S.knF, [0, 11]), add(S.knB, [0, 11]), S.wF, S.wB, S.T(-16, -24)].filter((p) => p[1] > low - 24).map((p) => p[0]);
    const lx = pts.length ? (Math.min(...pts) + Math.max(...pts)) / 2 : 0, spread = pts.length ? Math.max(...pts) - Math.min(...pts) : 60;
    return { f, i, W, q, S, low, hs, s, dir, x, gy, X: m.X, seg: m.seg, upright: m.upright, cradle: m.cradle, sx: x + dir * s * (m.X + q.ox + lx), sw: (spread / 2 + 46) * s };
  });
  const place = (it) => `translate(${f1(it.x)} ${it.gy}) scale(${(it.dir * it.s).toFixed(3)} ${it.s.toFixed(3)}) translate(${f1(it.X + it.q.ox)} ${f1(-it.low - it.q.air)})`;
  return (
    <g opacity={a} transform={`translate(0 ${(1 - a) * 30})`}>
      <defs>
        <filter id={k + "rim"} x="-20%" y="-20%" width="140%" height="140%">
          <feOffset in="SourceAlpha" dx="1.6" dy="3.2" result="sh" />
          <feComposite in="SourceAlpha" in2="sh" operator="out" result="edge" />
          <feFlood floodColor={T.gold} floodOpacity="0.95" />
          <feComposite in2="edge" operator="in" result="rim" />
          <feGaussianBlur in="rim" stdDeviation="0.6" result="rimS" />
          <feMorphology in="SourceAlpha" operator="dilate" radius="0.6" result="d" />
          <feFlood floodColor={T.gold} floodOpacity={light ? 0.08 : 0.14} />
          <feComposite in2="d" operator="in" result="halo" />
          <feGaussianBlur in="halo" stdDeviation="6" result="haloS" />
          <feMerge><feMergeNode in="haloS" /><feMergeNode in="SourceGraphic" /><feMergeNode in="rimS" /></feMerge>
        </filter>
        <filter id={k + "ink"} x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="2.4" result="d" />
          <feFlood floodColor="#3a2a1e" floodOpacity="0.85" />
          <feComposite in2="d" operator="in" result="line" />
          <feMerge><feMergeNode in="line" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <radialGradient id={k + "sh"}><stop offset="0" stopColor="#000" stopOpacity="0.5" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        <radialGradient id={k + "dg"}><stop offset="0" stopColor={T.gold} stopOpacity="0.55" /><stop offset="1" stopColor={T.gold} stopOpacity="0" /></radialGradient>
      </defs>
      {items.map((it) => <ellipse key={"s" + it.i} cx={f1(it.sx)} cy={it.gy - 2} rx={f1(it.sw)} ry={f1(13 * it.s)} fill={`url(#${k}sh)`} opacity={Math.max(0, 1 - it.q.air / 90)} />)}
      {items.map((it) => it.q.prop === "glow" ? <g key={"g" + it.i} transform={place(it)}><circle cx={f1(it.S.wF[0] + 24)} cy={f1(it.S.wF[1] - 22)} r={40} fill={`url(#${k}dg)`} opacity={0.75 + 0.25 * Math.sin(t * 3 + it.i)} /></g> : null)}
      {flat
        ? <g filter={`url(#${k}ink)`}>{items.map((it) => <g key={"p" + it.i} transform={place(it)}><Person it={it} c={fill} pal={paletteOf(it.f)} /></g>)}</g>
        : <g filter={`url(#${k}rim)`}>{items.map((it) => <g key={"p" + it.i} transform={place(it)}><Person it={it} c={fill} /></g>)}</g>}
      {items.map((it) => <g key={"o" + it.i} transform={place(it)}><Gold it={it} T={T} t={t} /></g>)}
    </g>
  );
};
