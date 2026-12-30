// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: draws the people that body.js moves. Faceless figures in profile with true proportions, hands with a
// thumb, shoes, and clothes that follow the legs (a thobe hangs from the waist over whatever the legs are doing).
// Two looks from one drawing: storybook colours with an ink line, or dark silhouettes lit in gold on one edge.
// Ordinary people of today only: never a prophet, companion or angel. No eyes and no mouth, ever.
import React from "react";
import { easeOut, twinkle } from "./shapes.js";
import { L, add, sub, dirv, skeleton, lowest, motion, res, gaitSpeed, GAIT_OF, CHAIR_LOW, HEAD_SIDE, HEAD_FRONT, TORSO_M, TORSO_W } from "./body.js";

// ---- who: build, clothes, headwear, extras (hs: a child's bigger head; slow: walks slowly; hair, beard: 1 full, 0.5 stubble;
// sleeve: long when absent; feet: shoe when absent) ----
export const PEOPLE = {
  man:            { ar: "رجّال بثوب",              s: 1.45, robe: "thobe", head: "cap", hair: "nape", beard: 1, feet: "sandal" },
  man_shemagh:    { ar: "رجّال بثوب وشماغ",        s: 1.45, robe: "thobe", head: "shemagh", agal: true, beard: 1, feet: "sandal" },
  man_modern:     { ar: "رجّال بملابس عادية",      s: 1.45, robe: null, head: "bare", hair: "short", beard: 0.5, collar: true },
  young_man:      { ar: "شاب",                     s: 1.4, robe: null, head: "bare", hair: "quiff", feet: "sneaker" },
  old_man:        { ar: "شايب بعصا",               s: 1.38, robe: "thobe", head: "shemagh", agal: true, beard: 1, cane: true, stoop: 14, slow: true, feet: "sandal" },
  woman:          { ar: "مرة بعباية وحجاب",        s: 1.36, robe: "abaya", head: "hijab" },
  young_woman:    { ar: "بنت شابة بحجاب",          s: 1.32, robe: "abaya", head: "hijab" },
  old_woman:      { ar: "عجوز بعصا",               s: 1.3, robe: "abaya", head: "hijab", cane: true, stoop: 16, slow: true },
  boy:            { ar: "ولد",                     s: 0.92, robe: "thobe", head: "cap", hair: "nape", hs: 1.16, feet: "sandal" },
  girl:           { ar: "بنية بحجاب",              s: 0.88, robe: "dress", head: "hijab", hs: 1.16 },
  child:          { ar: "طفل صغير",                s: 0.68, robe: null, head: "bare", hair: "curly", sleeve: "short", hs: 1.28, feet: "sneaker" },
  student:        { ar: "طالب علم بكتاب",          s: 1.4, robe: "thobe", head: "shemagh", beard: 0.5, book: true, feet: "sandal" },
  worker:         { ar: "عامل",                    s: 1.45, robe: null, head: "brim", hair: "nape", beard: 0.5, sleeve: "roll", sack: true },
  traveler:       { ar: "مسافر بعصا وكيس",         s: 1.42, robe: "thobe", head: "shemagh", beard: 1, cane: true, bag: true, feet: "sandal" },
  pilgrim:        { ar: "حاج بإحرام",              s: 1.45, robe: "ihram", head: "bare", hair: "buzz", beard: 1, sleeve: "wrap", feet: "sandal" },
  imam:           { ar: "إمام ببشت",               s: 1.46, robe: "thobe", head: "shemagh", bisht: true, beard: 1, feet: "sandal" },
  mother_baby:    { ar: "أم شايلة طفلها",          s: 1.36, robe: "abaya", head: "hijab", baby: true },
  niqabi:         { ar: "مرة بنقاب وخمار",         s: 1.36, robe: "abaya", head: "niqab" },
  teen_boy:       { ar: "مراهق بحقيبة ظهر",        s: 1.22, robe: null, head: "bare", hair: "curly", sleeve: "short", backpack: true, hs: 1.05, feet: "sneaker" },
  teen_girl:      { ar: "مراهقة بحجاب",            s: 1.18, robe: "abaya", head: "hijab", backpack: true, hs: 1.05 },
  schoolboy:      { ar: "تلميذ بحقيبة",            s: 0.95, robe: null, head: "bare", hair: "fringe", collar: true, backpack: true, hs: 1.14, feet: "sneaker" },
  schoolgirl:     { ar: "تلميذة بحجاب وحقيبة",     s: 0.91, robe: "dress", head: "hijab", backpack: true, hs: 1.14 },
  grandpa:        { ar: "جد بملابس عادية وعصا",    s: 1.38, robe: null, head: "cap", hair: "nape", collar: true, cane: true, beard: 1, stoop: 10, slow: true },
  farmer:         { ar: "فلاح بمسحاة وقبعة",       s: 1.44, robe: "thobe", head: "hat", hair: "nape", beard: 1, hoe: true, feet: "sandal" },
  fisherman:      { ar: "صياد بسنارة",             s: 1.44, robe: null, head: "hat", hair: "nape", beard: 0.5, sleeve: "roll", rod: true },
  doctor:         { ar: "طبيب بصدرية",             s: 1.44, robe: "coat", head: "bare", hair: "side", beard: 0.5 },
  builder:        { ar: "عامل بناء بخوذة",         s: 1.46, robe: null, head: "helmet", hair: "nape", beard: 0.5, vest: true },
  man_suit:       { ar: "موظف ببدلة",              s: 1.45, robe: "jacket", head: "bare", hair: "side", beard: 0.5 },
  wheelchair:     { ar: "رجّال على كرسي متحرك",    s: 1.42, robe: null, head: "bare", hair: "short", collar: true, chair: true },
  toddler:        { ar: "طفل يحبو ويمشي",          s: 0.54, robe: null, head: "bare", hair: "tuft", sleeve: "short", hs: 1.38, feet: "bare" },
};

// the storybook style: each person in flat colours, the face left plain (no eyes, no mouth). One kind of person keeps
// the same colours and skin in every scene, so a hero can walk through the whole film. f.colors overrides any part.
const SKINS = ["#e9bd94", "#c99068", "#a8714c", "#f1cba6", "#8c5a3c"];
const DRESS = {
  man: { cloth: "#2f6b4f", head: "#f4efe4", legs: "#2e3a35" }, man_shemagh: { cloth: "#f1ece2", head: "#f6efe4", check: "#c0392f", legs: "#3a3a3a" },
  man_modern: { cloth: "#4f7fa6", legs: "#3d4a5c", shoe: "#5d4030" }, young_man: { cloth: "#d08a3c", legs: "#34495e", hair: "#2a201b", shoe: "#f1ece2" },
  old_man: { cloth: "#8a7a66", head: "#f1ece2", hair: "#ebe7df" }, woman: { cloth: "#9c6f86", head: "#7d4f66" },
  young_woman: { cloth: "#5f8f8a", head: "#3f6b66" }, old_woman: { cloth: "#6f6a7d", head: "#f0ead8" },
  boy: { cloth: "#e8dcc4", head: "#2f6b4f" }, girl: { cloth: "#d97c6a", head: "#f2c46d", shoe: "#8a3b2e" }, child: { cloth: "#e0a040", legs: "#4f7fa6", hair: "#3b2a20", shoe: "#c0392b" },
  student: { cloth: "#f1ece2", head: "#f6efe4", check: "#c0392f", acc: "#2f6b4f" }, worker: { cloth: "#7a8a5a", head: "#d9a441", legs: "#4a4a4a", acc: "#b3946a" },
  traveler: { cloth: "#b0895a", head: "#f1ece0", check: "#3f3a36", acc: "#6d4c2f" }, pilgrim: { cloth: "#fbfaf6", legs: "#fbfaf6" },
  imam: { cloth: "#f1ece2", cloth2: "#3b2f25", head: "#f4efe4", hair: "#3a2e26" }, mother_baby: { cloth: "#6c5b7b", head: "#9a86a8", cloth2: "#f4d9a6" },
  niqabi: { cloth: "#2f2a33", head: "#2f2a33" }, teen_boy: { cloth: "#3f88c5", legs: "#2c3e50", acc: "#c0392b", shoe: "#f1ece2" },
  teen_girl: { cloth: "#7fa38f", head: "#d9b8c4", acc: "#8e6a9e" }, schoolboy: { cloth: "#f5f5f0", legs: "#2c4a6e", acc: "#e67e22", hair: "#3b2a20", shoe: "#3a3f48" },
  schoolgirl: { cloth: "#5d7fa3", head: "#f5f5f0", acc: "#d9583f", shoe: "#3a3f48" }, grandpa: { cloth: "#7c8b9a", legs: "#4a4a4a", head: "#5a4a3a", hair: "#ebe7df" },
  farmer: { cloth: "#a6884f", head: "#e0bd66", wood: "#7a5230" }, fisherman: { cloth: "#4f7fa6", legs: "#3d4a5c", head: "#e0bd66" },
  doctor: { cloth: "#f8f8f8", legs: "#4f6d8a", shirt: "#8fb8c4" }, builder: { cloth: "#4f7fa6", vest: "#e67e22", legs: "#3d4a5c", head: "#f1c40f" },
  man_suit: { cloth: "#34495e", legs: "#2c3e50", shirt: "#f5f1e8", acc: "#b5532f", shoe: "#2a2420" }, wheelchair: { cloth: "#5f8f8a", legs: "#3d4a5c", wood: "#5a5a5a" }, toddler: { cloth: "#f2c46d", legs: "#8fb8c4", hair: "#5a3d28" },
};
const INK = "#3a2a1e";
const rgbOf = (hex) => { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const hexOf = (v) => "#" + v.map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, "0")).join("");
const mixC = (a, b, f) => { const B = rgbOf(b); return hexOf(rgbOf(a).map((v, i) => v + (B[i] - v) * f)); };
const shade = (hex, k) => (k < 0 ? mixC(hex, "#2b1a22", -k * 0.95) : mixC(hex, "#fff6e4", k));
const lumC = (hex) => { const v = rgbOf(hex); return (0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]) / 255; };
const hashOf = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
export const paletteOf = (f) => {
  const d = { ...(DRESS[f.who] || DRESS.man), ...(f.colors || {}) };
  const cloth = d.cloth, skin = typeof f.skin === "number" ? SKINS[f.skin % SKINS.length] : d.skin || SKINS[hashOf(f.who || "man") % 4];
  const legs = d.legs || shade(cloth, -0.35), hair = d.hair || "#2b2420", head = d.head || cloth;
  return {
    flat: true, cloth, clothB: shade(cloth, -0.24), clothL: shade(cloth, 0.14), cloth2: d.cloth2 || shade(cloth, -0.3), head, headB: shade(head, -0.2), check: d.check, legs, legsB: shade(legs, -0.22), legsL: shade(legs, 0.1),
    skin, skinB: shade(skin, -0.18), hair, stubble: mixC(skin, hair, 0.5), acc: d.acc || "#8a6a4a", vest: d.vest, shirt: d.shirt || "#f5f1e8", wood: d.wood || "#7a5230", shoe: d.shoe || "#4a3a2e", trim: "#d9a93f",
    line: (c, o = 0.62) => (lumC(c) < 0.2 ? mixC(c, "#d8cfdc", o * 0.5) : mixC(c, INK, o)),
  };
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
  kiss_hand: "يقبّل يد أمه أو أبيه (قدّامه give_hand)",
  give_hand: "يمد يده وهو على كرسي",
  wait_call: "قاعد ينتظر مكالمة",
  wudu: "يتوضأ من حنفية: يغسل وجهه وذراعه",
  phone: "واقف يقلّب جواله",
  pat_head: "يمسح على راس طفل قدّامه",
  pick_up: "ينحني ويرفع غصن شوك عن الطريق",
  refuse: "يرفض بكفّه",
  give_gift: "يقدّم هدية بإيديه",
  pour: "يصب ماي من إبريق",
  wake: "نايم ويگعد ويتمطّى",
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
const pt = (p) => f1(p[0]) + " " + f1(p[1]);
const lerp = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
// a tapered limb as one closed outline, so it can be filled and edged
const capD = (a, b, ra, rb) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  return `M${f1(a[0] + nx * ra)} ${f1(a[1] + ny * ra)} A${ra} ${ra} 0 0 1 ${f1(a[0] - nx * ra)} ${f1(a[1] - ny * ra)} L${f1(b[0] - nx * rb)} ${f1(b[1] - ny * rb)} A${rb} ${rb} 0 0 1 ${f1(b[0] + nx * rb)} ${f1(b[1] + ny * rb)} Z`;
};
// the same limb without the line at its start, so two joined parts show no seam
const limbD = (a, b, ra, rb) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  return `M${f1(a[0] - nx * ra)} ${f1(a[1] - ny * ra)} L${f1(b[0] - nx * rb)} ${f1(b[1] - ny * rb)} A${rb} ${rb} 0 0 1 ${f1(b[0] + nx * rb)} ${f1(b[1] + ny * rb)} L${f1(a[0] + nx * ra)} ${f1(a[1] + ny * ra)}`;
};
const Cap = ({ a, b, ra, rb, ...rest }) => <path d={capD(a, b, ra, rb)} {...rest} />;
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
const headPath = (u) => smooth(HEAD_SIDE.map((p, i) => [p[0] + (HEAD_FRONT[i][0] - p[0]) * u, p[1] + (HEAD_FRONT[i][1] - p[1]) * u]));

// ---- hair, in the head's own frame (0,0 its middle; the face looks to +x). front: the same head seen from the front ----
const HAIR = {
  short: "M19 -11 C20 -25 9 -33 -4 -32 C-18 -31 -25 -20 -23 -5 C-22 4 -20 10 -16 14 C-14 10 -12 6 -9 3 C-8 -2 -4 -5 1 -4 C3 -2 4 1 5 5 C7 0 8 -5 9 -10 C12 -12 16 -12 19 -11 Z",
  side: "M20 -10 C22 -26 10 -34 -4 -33 C-19 -32 -25 -20 -23 -5 C-22 4 -20 10 -16 14 C-14 10 -12 6 -9 3 C-8 -2 -4 -5 1 -4 C3 -2 4 1 5 6 C7 0 7 -8 7 -13 C12 -12 16 -12 20 -10 Z",
  quiff: "M22 -14 C27 -24 20 -34 9 -33 C2 -39 -13 -37 -19 -28 C-26 -19 -25 -5 -22 4 C-20 10 -18 13 -15 15 C-14 10 -12 6 -9 3 C-8 -2 -4 -5 1 -4 C3 -2 4 1 5 5 C7 0 8 -7 9 -12 C13 -13 18 -11 22 -14 Z",
  fringe: "M21 -7 C24 -26 10 -35 -4 -34 C-20 -33 -26 -18 -24 -3 C-23 5 -20 10 -16 12 C-14 9 -12 5 -9 3 C-8 -2 -4 -4 0 -3 L4 3 C8 -3 14 -7 21 -7 Z",
  buzz: "M18 -12 C17 -24 8 -29 -3 -29 C-16 -28 -22 -18 -21 -5 C-20 3 -19 8 -15 12 C-13 9 -11 6 -9 3 C-8 -2 -4 -5 1 -4 C3 -2 4 1 5 4 C7 0 8 -6 9 -11 C12 -12 15 -12 18 -12 Z",
  nape: "M9 -13 C4 -9 2.6 -3 3 4 C1 2 0 -2 -3 -4 C-7 -5 -9 -2 -9 3 C-12 6 -14 10 -16 14 C-21 8 -23 -2 -22 -10 C-17 -14 -6 -14 9 -13 Z",
  tuft: "M10 -26 C12 -34 4 -38 -1 -32 C-6 -38 -13 -34 -11 -28 C-22 -24 -25 -10 -21 0 C-18 -8 -14 -14 -8 -17 C0 -20 6 -22 10 -26 Z",
};
const CURLS = [[15, -17], [9, -26], [-2, -30], [-13, -25], [-20, -15], [-21, -3], [-16, 6]];
const HAIR_FRONT = "M-15 -4 C-18 -26 -9 -34 2 -34 C14 -34 20 -25 17 -4 C15 -10 13 -14 9 -16 C0 -13 -8 -15 -11 -14 C-13 -11 -14 -8 -15 -4 Z";
const BEARD = "M3 2 C4 9 8 12.5 15 11.5 L21 10 C23 17 18 26.5 9 29 C-1 30 -8 23 -9 14 C-4 13 1 9 3 2 Z";
const BEARD_FRONT = "M-13 4 C-10 12 -5 13 2 11 C9 13 13 12 16 4 C18 17 13 29 2 30 C-10 29 -15 17 -13 4 Z";

// headwear: the part on the head turns with it; the drape over the shoulders follows the body (torso coordinates)
const HEADWEAR = {
  cap: { head: "M-21 -10 C-24 -35 19 -37 20 -12 C8 -17 -9 -16 -21 -10 Z", lines: ["M-21.5 -15 C-8 -21 9 -22 20 -17"], dots: [[-14, -22], [-5, -25], [5, -25], [14, -22]] },
  brim: { head: "M-22 -9 C-25 -36 18 -38 20 -13 C28 -12 36 -9 37 -5 C32 -6 24 -7 18 -7 C6 -13 -9 -13 -22 -9 Z", lines: ["M20 -13 C8 -17 -9 -16 -22 -11", "M0 -33 C-4 -26 -5 -20 -5 -15"] },
  shemagh: { head: "M20 -13 C22 -31 4 -38 -10 -36 C-25 -33 -31 -18 -29 0 C-29 12 -29 22 -27 34 L0 36 C1 24 1 10 5 0 C8 -8 13 -11 20 -13 Z", drape: [[-24, 126], [-35, 104], [-38, 66], [-30, 50], [-17, 58], [-8, 84], [9, 90], [17, 106], [8, 122]], lines: ["M16 -14 C6 -10 -2 2 -4 32", "M9 -27 C-6 -22 -16 -6 -17 30"] },
  hijab: { head: "M-23 -8 C-26 -37 14 -40 19 -20 C19 -16 17 -13 15 -11 C11 -2 11 13 14 23 C6 34 -14 34 -23 24 C-26 14 -25 2 -23 -8 Z", cape: { back: [-37, 50], hem: [-4, 36], front: [31, 48], side: [31, 90] }, lines: ["M13 -14 C5 -6 4 14 6 27", "M6 -30 C-10 -24 -15 -4 -13 26"], folds: [[[14, 114], [2, 96], [-18, 86]], [[-20, 100], [-27, 76], [-28, 54]], [[24, 104], [27, 80], [22, 52]]] },
  niqab: { head: "M-23 -8 C-26 -38 22 -41 25 -11 C27 2 28 14 27 24 C16 34 -12 34 -23 24 C-26 14 -25 2 -23 -8 Z", cape: { back: [-39, 34], hem: [-4, 18], front: [33, 32], side: [33, 88] }, slit: "M13 -9 C18 -10.5 23 -10 25 -8.5 L26 -3 C21 -4 17 -4 13 -3.5 Z", lines: ["M4 -32 C-10 -24 -15 -4 -13 26"], folds: [[[14, 114], [2, 94], [-18, 82]], [[-22, 98], [-29, 70], [-29, 38]], [[26, 102], [29, 72], [24, 36]]] },
  hat: { head: "M-45 -12 C-40 -21 40 -23 45 -13 C40 -6 -40 -5 -45 -12 Z M-19 -15 C-20 -43 19 -43 19 -16 Z", band: "M-19.5 -19 C-8 -15 8 -15 19 -19 L19 -26 C8 -22 -8 -22 -19.5 -26 Z", lines: [] },
  helmet: { head: "M-25 -9 C-26 -43 27 -43 27 -10 Z M-27 -13 L36 -13 C38 -10 37 -8 35 -7 L-27 -7 Z", lines: ["M-8 -35 C-12 -28 -13 -20 -13 -13", "M9 -35 C13 -28 14 -20 14 -13"] },
  bare: null,
};

// a cloth over the shoulders with a real hem (a khimar, the pilgrim's rida, a bisht): its front edge hangs down when he bends
const capeD = (S, c, hang, sw) => {
  const at = (p, g) => pt(add(S.T(p[0], p[1]), [sw, g * hang])), m = S.T(c.hem[0], c.hem[1]);
  return `M${at([-16, 123], 0)} Q${at([c.back[0] - 1, 104], 0)} ${at(c.back, 0)} Q${pt(add(m, [sw * 1.4, 12 * hang]))} ${at(c.front, 16)} Q${at(c.side, 6)} ${at([14, 122], 0)} Z`;
};
// the part of that cloth that lies over the near upper arm and moves with it
const capeArm = (S, f, ra, rb) => {
  const e = lerp(S.sh, S.eF, f), dx = e[0] - S.sh[0], dy = e[1] - S.sh[1], l = Math.hypot(dx, dy) || 1, d = [dx / l, dy / l], n = [-d[1], d[0]];
  const P = (o, k, u) => pt([o[0] + n[0] * k + d[0] * u, o[1] + n[1] * k + d[1] * u]);
  return { d: `M${P(S.sh, ra, -4)} L${P(e, rb, -2)} Q${P(e, 0, 9)} ${P(e, -rb, 2)} L${P(S.sh, -ra, -4)} Q${P(S.sh, 0, -16)} ${P(S.sh, ra, -4)} Z`, hem: `M${P(e, rb, -2)} Q${P(e, 0, 9)} ${P(e, -rb, 2)}` };
};
const RIDA = { back: [-35, 12], hem: [-6, 0], front: [21, 26], side: [29, 84] };
// a hand: palm, fingers and a thumb on the front side; a fist; or a fist with the index finger out
const Hand = ({ w, h, ln }) => {
  const d = dirv(h.a), n = [d[1], -d[0]], l = h.l;
  const at = (u, v) => [w[0] + d[0] * u + n[0] * v, w[1] + d[1] * u + n[1] * v];
  if (h.k === "fist") return <g><Cap a={at(1, 0)} b={at(12 * l + 2, 1)} ra={6.8} rb={7.4} /><Cap a={at(4, 4)} b={at(10, 7.5)} ra={3.2} rb={3} /></g>;
  if (h.k === "point") return <g><Cap a={at(1, 0)} b={at(12, 1)} ra={6.8} rb={7.2} /><Cap a={at(10, 3)} b={at(10 + 17 * l, 3)} ra={2.8} rb={2.3} /></g>;
  return <g><Cap a={at(0, 0)} b={at(15 * l, 0.5)} ra={6.6} rb={6.4} /><Cap a={at(15 * l, 0.5)} b={at(L.hand * l, 0.8)} ra={5.6} rb={3.6} /><Cap a={at(3, 4)} b={at(9 + 4 * l, 9.5)} ra={3.3} rb={2.6} />{ln && l > 0.7 && <path d={`M${pt(at(16 * l, 1.6))} L${pt(at((L.hand - 2) * l, 1.4))}`} stroke={ln} strokeWidth="1" strokeLinecap="round" fill="none" />}</g>;
};
// a foot: a shoe with its sole, a sandal with a strap, or bare
const Foot = ({ f, P, kind, dark }) => {
  const d = smooth([f.at(-8, -4), f.at(-12, 6), f.at(-8, L.ankle), f.at(34, L.ankle), f.at(39, 5), f.at(24, -2), f.at(6, -8)]);
  if (!P.flat) return <path d={d} />;
  const sole = (c, w) => <path d={`M${pt(f.at(-9, L.ankle - 1))} L${pt(f.at(35, L.ankle - 1))}`} stroke={c} strokeWidth={w} strokeLinecap="round" fill="none" />;
  if (kind === "bare") return <path d={d} fill={dark ? P.skinB : P.skin} />;
  if (kind === "sandal") return <g><path d={d} fill={dark ? P.skinB : P.skin} />{sole("#5d4030", 4)}<path d={`M${pt(f.at(14, -5))} L${pt(f.at(25, 8))} M${pt(f.at(20, -3))} L${pt(f.at(12, 8))}`} stroke="#5d4030" strokeWidth="3.6" strokeLinecap="round" fill="none" /></g>;
  const c = dark ? shade(P.shoe, -0.22) : P.shoe;
  return <g><path d={d} fill={c} />{sole(kind === "sneaker" ? "#fffaf0" : shade(P.shoe, -0.45), kind === "sneaker" ? 4 : 3)}{kind === "sneaker" && <path d={`M${pt(f.at(10, -5))} L${pt(f.at(17, 0))} M${pt(f.at(15, -4))} L${pt(f.at(22, 1))}`} stroke={P.line(P.shoe, 0.45)} strokeWidth="1.8" strokeLinecap="round" fill="none" />}</g>;
};
const Leg = ({ S, side, P, wide, bare, foot }) => {
  const kn = S["kn" + side], an = S["an" + side], dark = side === "B", c = dark ? P.legsB : P.legs, ln = P.line && P.line(P.legs, 0.55);
  const up = capD([0, 0], kn, wide ? 20 : 16, wide ? 15 : 12), lo = capD(kn, an, wide ? 14 : 11.5, wide ? 9 : 8.4);
  return (
    <g fill={c}>
      <Foot f={S["foot" + side]} P={P} kind={foot} dark={dark} />
      {ln && !dark && <g fill="none" stroke={ln} strokeWidth="3.4"><path d={up} /><path d={lo} /></g>}
      <path d={up} /><path d={lo} fill={bare ? (dark ? P.skinB : P.skin) : c} />
    </g>
  );
};
const shinUp = (S, s) => { const a = S["an" + s], k = S["kn" + s]; return Math.max(0, Math.min(1, (35 - Math.abs(Math.atan2(a[0] - k[0], a[1] - k[1]) * 57.3)) / 15)); };
const HANGS = new Set(["thobe", "abaya", "dress", "ihram"]);
// clothes as padded hulls, so they hang right in any pose
const robeOf = (S, W, q, hem = [0, 0]) => {
  const k = W.robe;
  // sitting on the floor, the cloth spreads over the folded legs and hides the feet
  if (q.seat && HANGS.has(k)) {
    const pts = [S.T(-16, 30), S.T(14, 30), S.knF, S.knB, S.anF, S.anB];
    for (const f of [S.footF, S.footB]) pts.push(f.heel, f.ball);
    return { d: hull(pts), pad: k === "abaya" ? 9 : 7 };
  }
  if (HANGS.has(k)) {
    // the cloth starts at the torso's own width (no step at the waist) and hangs to the ankle when the shin is upright;
    // when the shin lies back (sujood, kneeling, a swinging leg) it only reaches part way, so the foot shows
    const flare = k === "abaya" ? 17 : k === "dress" ? 13 : 9, pad = k === "abaya" ? 9 : k === "dress" ? 8 : 7;
    const pts = k === "abaya" ? [S.T(-18, 30), S.T(16, 30)] : [S.T(-14, 30), S.T(12, 30)], low = [];
    pts.push(S.knF, S.knB);
    for (const s of ["F", "B"]) {
      const an = S["an" + s], kn = S["kn" + s], up = shinUp(S, s);
      const f = k === "dress" ? 0.5 : k === "ihram" ? 0.42 + 0.28 * up : 0.55 + 0.45 * up, a = [kn[0] + (an[0] - kn[0]) * f, kn[1] + (an[1] - kn[1]) * f];
      const w = flare * up;
      pts.push(a, [a[0] + w + hem[0] * up, a[1] + 2 + hem[1] * up], [a[0] - w + hem[0] * up, a[1] + 2 + hem[1] * up]);
      low.push([a[0] + hem[0] * up, a[1] + 2 + hem[1] * up, w + pad, up]);
    }
    return { d: hull(pts), pad, low };
  }
  // a coat and a jacket: the torso gives the shoulders, this is the part below the waist
  if (k === "coat") { const up = Math.abs(S.knF[0]) < 60 && S.knF[1] > 40; return { d: hull([S.T(-20, 40), S.T(17, 40), ...(up ? [add(S.knF, [15, -4]), add(S.knF, [-12, -2]), add(S.knB, [-17, -4]), add(S.knB, [10, -2])] : [S.T(-22, -8), add(S.knF, [2, 6]), add(S.knB, [-4, 6])])]), pad: 4 }; }
  if (k === "jacket") return { d: hull([S.T(-19, 40), S.T(16, 40), S.T(-22, -16), S.T(19, -16)]), pad: 4 };
  return null;
};

// k: a name for this person's gradients
const Person = ({ it, c, pal, k, T }) => {
  const { S, q, W, hs, low } = it;
  // the silhouette look: one dark fill, and thin gold lines where a fold or an arm crosses the body
  const P = pal || { cloth: c, clothB: c, clothL: c, cloth2: c, head: c, headB: c, legs: c, legsB: c, skin: c, skinB: c, hair: c, stubble: c, acc: c, shirt: c, wood: c, shoe: c, trim: T.gold };
  const flat = !!pal, ab = W.robe === "abaya", hangs = HANGS.has(W.robe);
  const ln = (col, o) => (flat ? P.line(col, o) : T.gold), lo = flat ? 1 : 0.34;
  const wood = flat ? P.wood : c, woodD = flat ? shade(P.wood, -0.3) : c;
  const back = [], mid = [], front = [];
  if (it.bed !== null) {
    // the mattress he wakes on stays where he slept, whatever he does after
    const x = it.bed, y = low, B1 = (dx, dy) => `${f1(x + dx)} ${f1(y + dy)}`;
    back.push(<g key="bed"><path d={`M${B1(-236, -12)} Q${B1(-246, 0)} ${B1(-236, 12)} L${B1(204, 12)} Q${B1(214, 0)} ${B1(204, -12)} Z`} fill={flat ? "#e9ddc2" : c} /><path d={`M${B1(-60, -12)} L${B1(204, -12)} Q${B1(214, 0)} ${B1(204, 12)} L${B1(-60, 12)} Z`} fill={flat ? "#7f9fb0" : c} /><path d={`M${B1(-240, -14)} Q${B1(-246, -34)} ${B1(-214, -34)} L${B1(-172, -32)} Q${B1(-154, -28)} ${B1(-162, -12)} Z`} fill={flat ? "#fbf6ea" : c} />{flat && <path d={`M${B1(-60, -8)} L${B1(-60, 10)} M${B1(-44, -8)} L${B1(-44, 10)}`} stroke="#f3ead2" strokeWidth="5" />}</g>);
  }
  const feet = it.barefoot ? "bare" : W.feet || "shoe";

  // ---- arms: sleeve, cuff and hand; the near arm is edged so it reads against the body ----
  const R = ab ? [13.5, 12, 11.5, 10] : hangs ? [11.5, 10.5, 10, 8.8] : [11, 9.4, 9, 7.4];
  const sleeve = W.sleeve || "long";
  const upper = (s) => {
    const col = s === "B" ? P.clothB : P.cloth, sk = s === "B" ? P.skinB : P.skin;
    const mid1 = lerp(S.sh, S["e" + s], 0.62), a = S.sh, b = S["e" + s];
    if (sleeve === "wrap") return <Cap a={a} b={b} ra={9.6} rb={7.8} fill={sk} stroke={s === "F" ? ln(P.skin, 0.5) : "none"} strokeWidth="2.4" strokeOpacity={lo} />;
    if (sleeve === "short") return <g><Cap a={a} b={b} ra={9.4} rb={7.6} fill={sk} stroke={s === "F" ? ln(P.skin, 0.5) : "none"} strokeWidth="2.4" strokeOpacity={lo} /><Cap a={a} b={mid1} ra={11.5} rb={11.5} fill={col} stroke={s === "F" ? ln(P.cloth) : "none"} strokeWidth="2.6" strokeOpacity={lo} /></g>;
    return <Cap a={a} b={b} ra={R[0]} rb={R[1]} fill={col} stroke={s === "F" ? ln(P.cloth) : "none"} strokeWidth="2.6" strokeOpacity={lo} />;
  };
  const fore = (s) => {
    const near = s === "F", e = W.bisht ? lerp(S["e" + s], S["w" + s], 0.16) : S["e" + s], w = S["w" + s], col = near ? P.cloth : P.clothB, sk = near ? P.skin : P.skinB, bare = sleeve !== "long";
    const ra = bare ? 7.8 : R[2], rb = bare ? 6.2 : R[3], cuff = lerp(e, w, 0.86), roll = sleeve === "roll" && [e, lerp(e, w, 0.2)];
    return (
      <g>
        <g fill={sk} stroke={near ? ln(P.skin, 0.55) : "none"} strokeWidth="2.2" strokeOpacity={lo} strokeLinejoin="round"><Hand w={w} h={q["h" + s]} /></g>
        <g fill={sk}><Hand w={w} h={q["h" + s]} ln={flat ? P.line(P.skin, 0.4) : null} /></g>
        {near && <path d={limbD(e, w, ra, rb)} fill="none" stroke={ln(bare ? P.skin : P.cloth)} strokeWidth="2.6" strokeOpacity={lo} />}
        <path d={W.bisht ? limbD(e, w, ra, rb) + " Z" : capD(e, w, ra, rb)} fill={bare ? sk : col} />
        {roll && near && <path d={limbD(...roll, R[1], R[1] + 0.6)} fill="none" stroke={ln(P.cloth)} strokeWidth="2.6" strokeOpacity={lo} />}
        {roll && <path d={capD(...roll, R[1], R[1] + 0.6)} fill={near ? P.cloth : P.clothB} />}
        {!bare && near && <path d={`M${pt(add(cuff, dirv(S["fa" + s] + 90, R[3] - 0.5)))} L${pt(add(cuff, dirv(S["fa" + s] - 90, R[3] - 0.5)))}`} stroke={ln(P.cloth, 0.4)} strokeWidth="2" strokeOpacity={flat ? 0.8 : 0.3} fill="none" />}
      </g>
    );
  };

  // ---- furniture behind the body ----
  if (W.chair) {
    const cx = -8, cy = low - 62, m = flat ? "#6b7378" : c, md = flat ? "#4c5358" : c;
    back.push(
      <g key="wc" fill="none" stroke={m} strokeLinejoin="round" strokeLinecap="round">
        {flat && <path d="M-44 -92 L-40 18" stroke="#3f6b66" strokeWidth="16" />}
        <path d={`M-40 22 L84 22 L92 ${f1(low - 14)} M-40 22 L-48 -96 L-64 -98`} strokeWidth="8" />
        {flat && <path d="M-36 16 L78 16" stroke="#3f6b66" strokeWidth="12" />}
        <circle cx={cx} cy={f1(cy)} r={58} stroke={md} strokeWidth="8" />
        <circle cx={cx} cy={f1(cy)} r={48} strokeWidth="2.5" opacity="0.7" />
        {[0, 45, 90, 135].map((a) => { const u = dirv(a + it.X * 0.9, 55); return <line key={a} x1={f1(cx + u[0])} y1={f1(cy + u[1])} x2={f1(cx - u[0])} y2={f1(cy - u[1])} strokeWidth="2.5" />; })}
        <circle cx={cx} cy={f1(cy)} r={6} fill={md} stroke="none" />
        <circle cx={92} cy={f1(low - 13)} r={13} fill={md} stroke="none" />
      </g>
    );
  } else if (it.chair !== null) {
    // the chair keeps its place while he comes to it, sits, or leaves
    const cl = CHAIR_LOW;
    back.push(
      <g key="ch" fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${f1(it.chair)} ${f1(low - cl)})`}>
        {flat && <path d={`M-22 28 L-18 ${f1(cl - 4)} M54 28 L52 ${f1(cl - 4)}`} stroke={woodD} strokeWidth="8" />}
        <path d={`M-38 -122 L-30 ${f1(cl)} M64 26 L66 ${f1(cl)}`} stroke={wood} strokeWidth="9.5" />
        <path d={`M-31 ${f1(cl * 0.55)} L65 ${f1(cl * 0.55)}`} stroke={woodD} strokeWidth="5" opacity={flat ? 1 : 0.7} />
        <path d="M-34 26 L66 26" stroke={wood} strokeWidth="11" />
        {flat && <path d="M-37 -112 L-34 -44" stroke="#b5532f" strokeWidth="12" />}
        {flat && <path d="M-26 17 L58 17" stroke="#b5532f" strokeWidth="11" />}
      </g>
    );
  }

  // ---- the far arm, the legs, the robe ----
  back.push(<g key="armB">{upper("B")}{fore("B")}</g>);
  const legs = (s) => <Leg key={"l" + s} S={S} side={s} P={P} wide={false} bare={W.robe === "ihram"} foot={feet} />;
  if (!hangs) back.push(legs("B"));
  else if (W.robe === "ihram" || W.robe === "dress") { back.push(legs("B")); mid.push(legs("F")); }
  else if (!q.seat) mid.push(<g key="ft" fill={P.shoe}><Leg S={S} side="B" P={{ ...P, legs: P.clothB, legsB: P.clothB, line: null }} foot={feet} /><Leg S={S} side="F" P={{ ...P, legs: P.clothB, line: null }} foot={feet} /></g>);
  if (!hangs) mid.push(legs("F"));
  const robe = robeOf(S, W, q, it.hem);
  const gid = k + "c", rid = k + "r", tA = S.T(-27, 60), tB = S.T(27, 60);
  const bodyFill = flat ? `url(#${gid})` : c, straight = !!(robe && it.upright && !q.seat && !W.chair && q.prop !== "chair"), robeFill = !flat ? c : straight ? `url(#${rid})` : P.cloth;
  const w0c = S.T(0, 20), hemC = robe && robe.low ? lerp(robe.low[0], robe.low[1], 0.5) : lerp(S.knF, S.knB, 0.5), ax = lerp(w0c, hemC, 0.5), axL = Math.hypot(hemC[0] - w0c[0], hemC[1] - w0c[1]) || 1, nx = [(hemC[1] - w0c[1]) / axL, -(hemC[0] - w0c[0]) / axL];
  if (flat) {
    // light comes from the front: the back third of the cloth is in shade, from the shoulders down to the hem
    const stops = [[0, P.clothB], [0.24, P.clothB], [0.36, P.cloth], [0.8, P.cloth], [1, P.clothL]];
    mid.push(
      <defs key="gr">
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={f1(tA[0])} y1={f1(tA[1])} x2={f1(tB[0])} y2={f1(tB[1])}>{stops.map(([o, s]) => <stop key={o} offset={o} stopColor={s} />)}</linearGradient>
        <linearGradient id={rid} gradientUnits="userSpaceOnUse" x1={f1(ax[0] - nx[0] * 29)} y1={f1(ax[1] - nx[1] * 29)} x2={f1(ax[0] + nx[0] * 29)} y2={f1(ax[1] + nx[1] * 29)}>{stops.map(([o, s]) => <stop key={o} offset={o} stopColor={s} />)}</linearGradient>
      </defs>
    );
  }
  const open = W.robe === "jacket" || W.robe === "coat";
  if (robe) mid.push(<path key="robe" d={robe.d} fill={robeFill} stroke={robeFill} strokeWidth={robe.pad * 2} strokeLinejoin="round" />);
  // ---- the torso ----
  mid.push(<path key="torso" fill={bodyFill} d={smooth((ab ? TORSO_W : TORSO_M).map(([a, b]) => S.T(a, b)))} />);
  if (robe && robe.low && it.upright && !q.seat) {
    // folds from the waist to the hem, following each leg
    const [f, b] = robe.low, w0 = S.T(8, 20), w1 = S.T(-6, 14);
    mid.push(<g key="fold" fill="none" stroke={ln(P.cloth, 0.34)} strokeOpacity={flat ? 0.75 : 0.2} strokeWidth="2.2" strokeLinecap="round">
      <path d={`M${pt(w0)} Q${pt(add(S.knF, [2, -20]))} ${pt([f[0] + 4, f[1] - 8])}`} />
      <path d={`M${pt(w1)} Q${pt(add(S.knB, [-4, -6]))} ${pt([b[0] - 4, b[1] - 14])}`} />
      {W.robe === "ihram" && <path d={`M${pt(S.T(16, 34))} Q${pt(S.T(4, 20))} ${pt(S.T(-18, 30))}`} />}
    </g>);
    if (Math.min(f[3], b[3]) > 0.6) mid.push(<path key="hem" d={`M${pt([Math.min(f[0] - f[2], b[0] - b[2]) + 3, b[1] + 1])} L${pt([Math.max(f[0] + f[2], b[0] + b[2]) - 3, f[1] + 1])}`} stroke={ln(P.cloth, 0.3)} strokeWidth="2.4" strokeOpacity={flat ? 0.8 : 0.3} fill="none" />);
  }
  if (W.vest) {
    mid.push(<path key="vest" fill={flat ? P.vest : c} d={smooth([[21, 14], [24, 60], [23, 100], [12, 114], [-12, 117], [-25, 104], [-25, 60], [-21, 14]].map(([a, b]) => S.T(a, b)))} />);
    if (flat) mid.push(<path key="vs" d={`M${pt(S.T(-22, 44))} L${pt(S.T(22, 44))} M${pt(S.T(2, 114))} L${pt(S.T(4, 18))}`} stroke="#f7e08a" strokeWidth="6" fill="none" />);
  }
  // front opening, collar, buttons and pocket
  if (open) {
    const coat = W.robe === "coat";
    mid.push(<path key="shirt" d={`M${pt(S.T(6, 118))} L${pt(S.T(14, 115))} L${pt(S.T(22, 103))} Q${pt(S.T(25, 84))} ${pt(S.T(19.5, 48))} L${pt(S.T(17, 44))} Q${pt(S.T(18, 88))} ${pt(S.T(6, 118))} Z`} fill={P.shirt} />);
    if (flat && !coat) mid.push(<path key="tie" d={`M${pt(S.T(15, 112))} L${pt(S.T(20.5, 104))} Q${pt(S.T(23.5, 84))} ${pt(S.T(20, 60))} L${pt(S.T(18, 66))} Q${pt(S.T(19, 90))} ${pt(S.T(15, 112))} Z`} fill={P.acc} />);
    mid.push(<path key="lapel" d={`M${pt(S.T(3, 119))} Q${pt(S.T(12, 104))} ${pt(S.T(9, 92))} L${pt(S.T(15, 88))} Q${pt(S.T(19, 64))} ${pt(S.T(17, 42))} L${pt(S.T(17.5, coat ? -20 : -14))}`} stroke={ln(P.cloth, 0.5)} strokeOpacity={lo} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />);
    if (coat) mid.push(<path key="pock" d={`M${pt(S.T(0, 4))} L${pt(S.T(13, 3))} L${pt(S.T(12, -16))} L${pt(S.T(1, -15))} Z`} stroke={ln(P.cloth, 0.36)} strokeOpacity={lo} strokeWidth="2.2" fill="none" strokeLinejoin="round" />);
    else mid.push(<path key="pock" d={`M${pt(S.T(0, 6))} L${pt(S.T(13, 4))}`} stroke={ln(P.cloth, 0.4)} strokeOpacity={lo} strokeWidth="2.4" fill="none" strokeLinecap="round" />);
  } else if (W.robe === "thobe") {
    mid.push(<g key="pl" fill="none" stroke={ln(P.cloth, 0.36)} strokeOpacity={flat ? 0.85 : 0.26} strokeWidth="2.2" strokeLinecap="round"><path d={`M${pt(S.T(13, 116))} Q${pt(S.T(22, 92))} ${pt(S.T(19, 48))}`} /></g>);
    if (flat) mid.push(<g key="bt" fill={P.line(P.cloth, 0.45)}>{[104, 90, 76, 62].map((u) => <circle key={u} cx={f1(S.T(20.5, u)[0])} cy={f1(S.T(20.5, u)[1])} r={1.7} />)}</g>);
  } else if (W.collar && flat) mid.push(<path key="bt" d={`M${pt(S.T(17, 110))} Q${pt(S.T(23, 80))} ${pt(S.T(17, 2))}`} stroke={P.line(P.cloth, 0.3)} strokeWidth="2" fill="none" strokeOpacity="0.7" />);
  if (!hangs && !open) mid.push(<path key="hemS" d={`M${pt(S.T(-19, -12))} Q${pt(S.T(0, -17))} ${pt(S.T(15, -9))}`} stroke={ln(P.cloth, 0.4)} strokeOpacity={flat ? 0.8 : 0.24} strokeWidth="2.2" fill="none" />);
  if (W.bisht) {
    // the open cloak hangs from the shoulders to the shins when he stands; bent or down, it lies over the back and thighs
    const lw = robe && robe.low ? robe.low : [[S.anF[0], S.anF[1], 16], [S.anB[0], S.anB[1], 16]];
    const fx = Math.max(...lw.map((l) => l[0] + l[2])), bx = Math.min(...lw.map((l) => l[0] - l[2])), by = Math.max(lw[0][1], lw[1][1]) - 20;
    const edge = it.upright ? [S.T(9, 114), S.T(13, 60), [fx - 7, by - 4]] : [S.T(9, 114), S.T(14, 40), S.T(14, -14)];
    const pts = it.upright ? [S.T(-26, 112), edge[0], S.T(-30, 50), edge[2], [bx - 9, by], add(S.knB, [-28, 0])] : [S.T(-26, 112), edge[0], S.T(-30, 30), S.T(-28, -14), edge[2], S.knF, S.knB];
    mid.push(<path key="bisht" d={hull(pts)} fill={P.cloth2} stroke={P.cloth2} strokeWidth="8" strokeLinejoin="round" />);
    mid.push(<path key="zari" d={`M${pt(add(edge[0], [3, 0]))} Q${pt(add(edge[1], [4, 0]))} ${pt(add(edge[2], [3, 2]))}`} stroke={P.trim} strokeWidth={flat ? 5 : 2.6} strokeOpacity={flat ? 1 : 0.7} fill="none" strokeLinecap="round" />);
    const n0 = [S.T(-14, 122), S.T(-2, 114), S.T(9, 116)];
    mid.push(<path key="zariN" d={`M${pt(n0[0])} Q${pt(n0[1])} ${pt(n0[2])}`} stroke={P.trim} strokeWidth={flat ? 4 : 2} strokeOpacity={flat ? 1 : 0.6} fill="none" strokeLinecap="round" />);
  }
  // ---- what is carried on the back or the shoulder ----
  if (W.backpack) {
    mid.push(<path key="bp" fill={P.acc} d={smooth([S.T(-18, 106), S.T(-44, 102), S.T(-50, 70), S.T(-47, 38), S.T(-18, 34)])} />);
    mid.push(<g key="bps" fill="none" stroke={flat ? P.line(P.acc, 0.42) : T.gold} strokeOpacity={flat ? 1 : 0.4} strokeLinecap="round"><path d={`M${pt(S.T(-46, 72))} Q${pt(S.T(-34, 64))} ${pt(S.T(-20, 70))}`} strokeWidth="2.6" /><path d={`M${pt(S.T(-15, 112))} Q${pt(S.T(12, 104))} ${pt(S.T(2, 60))} Q${pt(S.T(-4, 44))} ${pt(S.T(-18, 44))}`} strokeWidth={flat ? 5.5 : 2.4} /></g>);
  }
  if (W.bag) { const b = S.T(-30, 6), h = S.T(-20, 108); mid.push(<path key="strap" d={`M${pt(b)} L${pt(h)} L${pt(S.T(16, 84))}`} stroke={flat ? shade(P.acc, -0.2) : T.gold} strokeOpacity={flat ? 1 : 0.4} strokeWidth={flat ? 5 : 2.4} fill="none" strokeLinejoin="round" />, <path key="bag" fill={P.acc} d={smooth([[-20, -26], [16, -26], [23, 8], [14, 32], [-18, 32], [-25, 8]].map((p) => add(b, p)))} />, <path key="flap" d={`M${pt(add(b, [-21, -8]))} Q${pt(add(b, [0, 8]))} ${pt(add(b, [19, -8]))}`} stroke={flat ? P.line(P.acc, 0.4) : T.gold} strokeOpacity={flat ? 1 : 0.4} strokeWidth="2.6" fill="none" />); }
  if (W.sack || q.prop === "sack") {
    // a full sack over the shoulder, tied at the neck, its weight low on the back
    const sk = flat ? (W.sack ? P.acc : "#b3946a") : c, T1 = (l) => l.map(([x, y]) => S.T(x, y)), l2 = flat ? P.line(sk, 0.4) : T.gold;
    mid.push(<g key="sack">
      <path fill={flat ? shade(sk, -0.12) : c} d={smooth(T1([[-15, 116], [-8, 126], [2, 136], [12, 131], [9, 121], [-3, 110]]))} />
      <path fill={sk} d={smooth(T1([[-6, 116], [-30, 124], [-60, 112], [-84, 76], [-86, 36], [-66, 12], [-40, 14], [-24, 40], [-18, 78], [-5, 106]]))} />
      <g fill="none" stroke={l2} strokeOpacity={flat ? 0.85 : 0.35} strokeWidth="2.6" strokeLinecap="round">
        <path d={`M${pt(S.T(-14, 124))} Q${pt(S.T(-3, 116))} ${pt(S.T(1, 106))}`} stroke={flat ? "#6d4c2f" : T.gold} strokeWidth={flat ? 5 : 2.4} />
        <path d={`M${pt(S.T(-18, 112))} Q${pt(S.T(-42, 96))} ${pt(S.T(-54, 64))} M${pt(S.T(-16, 104))} Q${pt(S.T(-32, 82))} ${pt(S.T(-36, 52))} M${pt(S.T(-72, 40))} Q${pt(S.T(-60, 26))} ${pt(S.T(-46, 28))}`} />
      </g>
    </g>);
  }

  // ---- the near upper arm, then the neck and the head over the shoulder ----
  mid.push(<g key="upF">{upper("F")}</g>);
  if (W.bisht) {
    const o = capeArm(S, 0.98, 13, 18);
    mid.push(<path key="bsA" d={o.d} fill={P.cloth2} stroke={ln(P.cloth2, 0.5)} strokeOpacity={flat ? 0.6 : 0.3} strokeWidth="1.8" />, <path key="bsH" d={o.hem} fill="none" stroke={P.trim} strokeOpacity={flat ? 1 : 0.7} strokeWidth={flat ? 4.4 : 2.2} strokeLinecap="round" />);
  }
  mid.push(<g key="neck" fill={P.skinB}><Cap a={S.nb} b={S.nt} ra={9.5} rb={9} /></g>);
  const colr = (l) => l.map((p) => (typeof p === "string" ? p : pt(S.T(p[0], p[1])))).join(" ");
  if (W.collar || open) mid.push(<path key="col" d={colr(["M", [-11, 111], "L", [-10, 122], "Q", [2, 116], [13, 119], "L", [21, 106], "L", [11, 108], "Q", [0, 107], [-11, 111], "Z"])} fill={open ? P.shirt : flat ? P.clothL : c} stroke={ln(open ? P.shirt : P.cloth, 0.42)} strokeOpacity={flat ? 0.9 : 0.35} strokeWidth="1.8" strokeLinejoin="round" />);
  else if (W.robe === "thobe") mid.push(<path key="col" d={colr(["M", [-10, 112], "L", [-9, 121], "Q", [3, 115], [14, 117], "L", [15, 109], "Q", [3, 107], [-10, 112], "Z"])} fill={flat ? P.clothL : c} stroke={ln(P.cloth, 0.36)} strokeOpacity={flat ? 0.9 : 0.35} strokeWidth="1.8" strokeLinejoin="round" />);
  if (flat && W.robe === "coat") mid.push(<g key="steth" fill="none" strokeLinecap="round"><path d={`M${pt(S.T(-8, 119))} Q${pt(S.T(12, 104))} ${pt(S.T(17, 70))}`} stroke="#4c5358" strokeWidth="3.4" /><circle cx={f1(S.T(17, 66)[0])} cy={f1(S.T(17, 66)[1])} r={4.6} fill="#aeb6ba" stroke="#4c5358" strokeWidth="2" /></g>);
  const hw = HEADWEAR[W.head], u = Math.min(1, Math.abs(q.turn)), fr = u > 0.5;
  const sway = it.sway || 0;
  const hang = Math.max(0, Math.sin(Math.min(100, Math.max(0, q.torso)) * 0.01745)), cape = hw && hw.cape ? hw.cape : W.robe === "ihram" ? RIDA : null, capeC = hw && hw.cape ? P.head : P.cloth;
  if (cape) {
    mid.push(<path key="cape" fill={capeC} d={capeD(S, cape, hang, sway * 2)} stroke={ln(capeC, 0.4)} strokeOpacity={flat ? 0.7 : 0.3} strokeWidth="1.8" strokeLinejoin="round" />);
    const fl = hw && hw.folds ? hw.folds : [[[14, 116], [4, 84], [-20, 60]], [[22, 96], [12, 62], [-14, 34]]];
    mid.push(<g key="cfl" fill="none" stroke={ln(capeC, 0.34)} strokeOpacity={flat ? 0.75 : 0.26} strokeWidth="2.2" strokeLinecap="round">{fl.map((l, i) => <path key={i} d={`M${pt(S.T(...l[0]))} Q${pt(S.T(...l[1]))} ${pt(S.T(...l[2]))}`} />)}</g>);
  }
  if (hw && hw.drape) {
    const D = hw.drape.map(([a, b]) => S.T(a + (b < 90 ? sway * (1 - b / 90) * 6 : 0), b)), d = smooth(D);
    mid.push(<path key="drape" fill={P.head} d={d} />);
    if (P.check) mid.push(<Check key="dck" d={d} id={k + "dk"} c={P.check} at={S.T(-10, 80)} a={q.torso + 18} />);
    if (W.head === "shemagh") mid.push(<path key="dedge" d={`M${pt(S.T(12, 114))} Q${pt(S.T(2, 88))} ${pt(S.T(-14, 58))}`} fill="none" stroke={ln(P.head, 0.36)} strokeOpacity={flat ? 0.8 : 0.35} strokeWidth="2.2" strokeLinecap="round" />);
  }
  const sq = q.turn ? `scale(${(1 - 0.2 * u).toFixed(3)} 1)` : undefined;
  const ear = (x, y = 3, s = 1) => <g key={"ear" + x}><ellipse cx={x} cy={y} rx={4.6 * s} ry={6.6 * s} fill={P.skin} stroke={flat ? P.line(P.skin, 0.5) : "none"} strokeWidth="1.8" />{flat && <path d={`M${x + 1.4} ${y - 3} Q${x - 2.4} ${y - 1} ${x + 0.6} ${y + 3}`} fill="none" stroke={P.line(P.skin, 0.35)} strokeWidth="1.4" strokeLinecap="round" />}</g>;
  const covered = W.head === "shemagh" || W.head === "hijab" || W.head === "niqab";
  mid.push(
    <g key="head" transform={`translate(${pt(S.headC)}) rotate(${f1(S.ha)}) scale(${hs})`}>
      <path d={headPath(u)} fill={P.skin} />
      {W.beard && <path fill={W.beard < 1 ? P.stubble : P.hair} d={fr ? BEARD_FRONT : BEARD} />}
      {W.hair === "curly" ? <g fill={P.hair} transform={sq}>{CURLS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} />)}<path d={HAIR.short} /></g>
        : W.hair && <path fill={W.hair === "buzz" ? P.stubble : P.hair} d={fr && W.hair !== "nape" ? HAIR_FRONT : HAIR[W.hair]} transform={fr && W.hair !== "nape" ? undefined : sq} />}
      {flat && (W.hair === "side" || W.hair === "quiff") && !fr && <path d="M7 -22 C0 -29 -12 -28 -18 -20" fill="none" stroke={shade(P.hair, 0.22)} strokeWidth="2" strokeLinecap="round" />}
      {!covered && (fr ? [ear(-14.5, 2, 0.8), ear(17.5, 2, 0.8)] : ear(-3))}
      {hw && (
        <g transform={sq}>
          <path fill={P.head} d={hw.head} />
          {P.check && <Check d={hw.head} id={k + "hk"} c={P.check} at={[-6, -4]} a={14} />}
          {hw.slit && flat && <path d={hw.slit} fill={P.skin} />}
          {hw.band && <path d={hw.band} fill={flat ? "#7a5230" : T.gold} opacity={flat ? 1 : 0.45} />}
          <g fill="none" stroke={ln(P.head, 0.38)} strokeOpacity={flat ? 0.75 : 0.3} strokeWidth="2" strokeLinecap="round">{hw.lines.map((l, i) => <path key={i} d={l} />)}</g>
          {hw.dots && flat && <g fill={P.line(P.head, 0.3)}>{hw.dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.3} />)}</g>}
          {W.agal && <g fill="none" stroke={flat ? "#1d1a1a" : T.gold} strokeOpacity={flat ? 1 : 0.7} strokeWidth={flat ? 4 : 2} strokeLinecap="round"><path d="M19.5 -21 C6 -29 -15 -28 -29 -15" /><path d="M20 -16 C6 -23 -15 -22 -29.5 -9" /></g>}
        </g>
      )}
    </g>
  );
  if (it.cradle) {
    // the head lies in the bend of her arm, against her chest
    const bc = S.T(60, 72), bh = S.T(41, 88), a = f1(-q.torso + 16);
    front.push(<g key="baby"><circle cx={f1(bh[0])} cy={f1(bh[1])} r={17} fill={P.cloth2} /><circle cx={f1(bh[0] + 3)} cy={f1(bh[1] - 2)} r={10} fill={P.skin} /><g transform={`rotate(${a} ${pt(bc)})`}><ellipse fill={P.cloth2} cx={f1(bc[0])} cy={f1(bc[1])} rx={34} ry={18} /><path d={`M${pt(add(bc, [-20, -10]))} Q${pt(add(bc, [2, 6]))} ${pt(add(bc, [26, -8]))} M${pt(add(bc, [-26, 4]))} Q${pt(add(bc, [-4, 14]))} ${pt(add(bc, [18, 8]))}`} fill="none" stroke={flat ? P.line(P.cloth2, 0.3) : T.gold} strokeOpacity={flat ? 0.8 : 0.35} strokeWidth="2.2" strokeLinecap="round" /></g></g>);
  }

  // ---- tools held by the near hand, behind its fingers ----
  const w = S.wF, tool = [];
  if (W.cane && it.upright && LEANS.has(it.seg)) {
    const tip = q.gait ? [S.anB[0] + 30, low] : [w[0] + 22, low];
    tool.push(<path key="cane" d={`M${f1(w[0] - 8)} ${f1(w[1] - 6)} Q${f1(w[0] - 6)} ${f1(w[1] - 20)} ${f1(w[0] + 4)} ${f1(w[1] - 14)} Q${f1(w[0] + 9)} ${f1(w[1] - 8)} ${f1(w[0] + 7)} ${f1(w[1] + 4)} L${pt(tip)}`} stroke={wood} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />);
  }
  if (W.hoe && it.upright) {
    const g = [w[0] + 58, low - 4], d = sub(g, w), l = Math.hypot(d[0], d[1]) || 1, u1 = [d[0] / l, d[1] / l];
    tool.push(<g key="hoe" strokeLinecap="round" fill="none"><path d={`M${f1(w[0] - u1[0] * 46)} ${f1(w[1] - u1[1] * 46)} L${pt(g)}`} stroke={wood} strokeWidth="7" /><path d={`M${f1(g[0] - 6)} ${f1(g[1] - 8)} L${f1(g[0] + 24)} ${f1(g[1] + 2)}`} stroke={flat ? "#7c858a" : c} strokeWidth="11" /></g>);
  }
  if (W.rod && it.upright) tool.push(<g key="rod" fill="none" strokeLinecap="round"><path d={`M${f1(w[0] - 10)} ${f1(w[1] + 24)} L${f1(w[0] + 14)} ${f1(w[1] - 34)}`} stroke={wood} strokeWidth="5" /><path d={`M${f1(w[0] + 8)} ${f1(w[1] - 20)} Q${f1(w[0] + 104)} ${f1(w[1] - 224)} ${f1(w[0] + 220)} ${f1(w[1] - 250)}`} stroke={flat ? "#e0bd76" : c} strokeWidth={flat ? 2.2 : 1.6} /><path d={`M${f1(w[0] + 220)} ${f1(w[1] - 250)} Q${f1(w[0] + 234 + sway * 6)} ${f1((w[1] + low) / 2)} ${f1(w[0] + 226)} ${f1(low)}`} stroke={flat ? "#8a7a62" : c} strokeWidth="1.3" /></g>);
  if (q.prop === "broom") {
    const a = S.wB, d = sub(w, a), l = Math.hypot(d[0], d[1]) || 1, u1 = [d[0] / l, d[1] / l];
    const n = Math.max(20, (low - 6 - a[1]) / (u1[1] || 0.01)), tip = [a[0] + u1[0] * n, a[1] + u1[1] * n], P1 = (dx, dy) => `${f1(tip[0] + dx)} ${f1(tip[1] + dy)}`;
    tool.push(<g key="broom"><path d={`M${f1(a[0] - u1[0] * 16)} ${f1(a[1] - u1[1] * 16)} L${pt(tip)}`} stroke={wood} strokeWidth="6" strokeLinecap="round" /><path d={`M${P1(-9, -34)} L${P1(9, -34)} L${f1(tip[0] + 24)} ${f1(low)} L${f1(tip[0] - 22)} ${f1(low)} Z`} fill={flat ? "#d9b45a" : c} />{flat && <path d={`M${P1(-10, -26)} L${P1(11, -26)}`} stroke="#8a3b2e" strokeWidth="4" />}</g>);
  }
  if (q.prop === "spoon") {
    // stirring a pot on a stove: the pot stays put while the hand circles
    const p = S.T(70, 60), P1 = (dx, dy) => `${f1(p[0] + dx)} ${f1(p[1] + dy)}`, pot = flat ? "#8b9398" : c;
    tool.push(<path key="spoon" d={`M${pt(w)} L${f1(w[0] + 8)} ${f1(w[1] + 34)}`} stroke={wood} strokeWidth="5" strokeLinecap="round" />);
    tool.push(<path key="stove" d={`M${P1(-26, 60)} L${P1(76, 60)} L${f1(p[0] + 76)} ${f1(low)} L${f1(p[0] - 26)} ${f1(low)} Z`} fill={flat ? "#e9e2d2" : c} />);
    if (flat) tool.push(<g key="oven"><path d={`M${P1(-30, 57)} L${P1(80, 57)} L${P1(80, 66)} L${P1(-30, 66)} Z`} fill="#6b7378" /><path d={`M${P1(-10, 92)} L${P1(60, 92)} L${P1(60, 150)} L${P1(-10, 150)} Z`} fill="#5b4a40" stroke="#b9ad96" strokeWidth="4" />{[-8, 14, 36, 58].map((x) => <circle key={x} cx={f1(p[0] + x)} cy={f1(p[1] + 78)} r={4.4} fill="#6b7378" />)}</g>);
    tool.push(<path key="pot" d={`M${P1(-30, 18)} L${P1(48, 18)} L${P1(42, 52)} Q${P1(9, 60)} ${P1(-24, 52)} Z`} fill={pot} />);
    if (flat) tool.push(<path key="rim" d={`M${P1(-34, 18)} L${P1(52, 18)} M${P1(-40, 30)} L${P1(-30, 30)} M${P1(48, 30)} L${P1(58, 30)}`} stroke="#5f676c" strokeWidth="6" strokeLinecap="round" />);
  }
  if (it.seg === "wudu") {
    // a stone basin with a tap; it stands where it is while his hands come and go
    const x = S.footB.toe[0] + 88, y = low - 168, P1 = (dx, dy) => `${f1(x + dx)} ${f1(y + dy)}`, st = flat ? "#cfc3ab" : c, sd = flat ? "#9c8f76" : c;
    mid.push(<path key="tapw" d={`M${P1(34, -118)} L${P1(60, -118)} L${P1(60, 168)} L${P1(34, 168)} Z`} fill={flat ? "#5a9a93" : c} />, <path key="ped" d={`M${P1(-16, 34)} L${P1(30, 34)} L${P1(38, 168)} L${P1(-24, 168)} Z`} fill={sd} />, <path key="bas" d={`M${P1(-54, 0)} L${P1(60, 0)} L${P1(60, 16)} Q${P1(48, 44)} ${P1(14, 44)} L${P1(-10, 44)} Q${P1(-46, 42)} ${P1(-54, 0)} Z`} fill={st} />);
    mid.push(<path key="tap" d={`M${P1(40, -76)} L${P1(6, -76)} Q${P1(-7, -76)} ${P1(-7, -62)}`} fill="none" stroke={flat ? "#a3adb1" : c} strokeWidth="10" strokeLinecap="round" />, <path key="tapk" d={`M${P1(10, -90)} L${P1(28, -90)}`} stroke={flat ? "#646d72" : c} strokeWidth="6" strokeLinecap="round" />);
    if (flat) mid.push(<path key="til" d={`M${P1(34, -70)} L${P1(60, -70)} M${P1(34, -22)} L${P1(60, -22)} M${P1(34, 74)} L${P1(60, 74)} M${P1(34, 122)} L${P1(60, 122)} M${P1(-50, 8)} L${P1(56, 8)}`} stroke="#e6ddca" strokeWidth="3" opacity="0.8" />);
  }
  if (it.seg === "write") {
    // a desk under the hands, with one leg and a side panel clear of the knees
    const p = S.T(80, 58), P1 = (dx, dy) => `${f1(p[0] + dx)} ${f1(p[1] + dy)}`;
    mid.push(<path key="desk" d={`M${P1(80, 14)} L${P1(100, 14)} L${f1(p[0] + 100)} ${f1(low)} L${f1(p[0] + 80)} ${f1(low)} Z`} fill={woodD} />, <path key="top" d={`M${P1(-50, 4)} L${P1(104, 4)} L${P1(104, 15)} L${P1(-50, 15)} Z`} fill={wood} />);
  }
  front.push(...tool, flat && <Held key="held" it={it} T={T} t={it.t} P={P} />, <g key="foF">{fore("F")}</g>);
  if (cape) {
    const over = capeArm(S, W.robe === "ihram" ? 0.95 : 0.84, 14, 17);
    front.push(<path key="ovA" d={over.d} fill={capeC} />, <path key="ovH" d={over.hem} fill="none" stroke={ln(capeC, 0.42)} strokeOpacity={flat ? 0.95 : 0.4} strokeWidth="2" strokeLinecap="round" />);
  }
  return <g fill={c}>{back}{mid}{front}</g>;
};

// the red and white weave of a shemagh, drawn only inside the cloth
const Check = ({ d, id, c, at, a }) => (
  <g>
    <defs><clipPath id={id}><path d={d} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>
      <g transform={`rotate(${f1(a)} ${pt(at)})`} stroke={c} strokeWidth="3.4" strokeOpacity="0.86" strokeDasharray="4.6 2.4">
        {Array.from({ length: 15 }, (_, i) => <line key={i} x1={f1(at[0] - 60)} y1={f1(at[1] - 49 + i * 7)} x2={f1(at[0] + 60)} y2={f1(at[1] - 49 + i * 7)} strokeDashoffset={(i % 2) * 3.5} />)}
      </g>
    </g>
  </g>
);

// where the open book sits between the two hands, and its page as it turns
const bookAt = (S) => [(S.wF[0] + S.wB[0]) / 2 + 10, (S.wF[1] + S.wB[1]) / 2 - 12];

// a clay jug that tips over the hand, and the thorny branch lifted off the road: one drawing for both looks
const jugTilt = (it) => 8 + 52 * Math.max(0, Math.min(1, (it.held - 0.5) / 0.8));
const Jug = ({ w, a, body, dark, band }) => <g transform={`translate(${f1(w[0] + 8)} ${f1(w[1] + 2)}) rotate(${f1(a)})`}><path d="M-4 -22 C-24 -24 -24 14 -2 14" fill="none" stroke={dark} strokeWidth="6" /><path d="M2 -40 L30 -40 L38 -46 L32 -30 Q28 -22 34 -14 C48 4 42 28 28 32 L4 32 C-10 28 -14 4 -2 -14 Q6 -24 2 -40 Z" fill={body} /><path d="M-6 6 Q18 14 41 6" fill="none" stroke={band} strokeWidth="3" /></g>;
const TWIG_AT = (() => { const S = skeleton(res("pick1")); return S.sh[0] + 42 - S.footB.toe[0]; })();
const Twig = ({ S, q, low, c, leaf }) => {
  const down = q.prop !== "twig", p = down ? [S.footB.toe[0] + TWIG_AT, low - 5] : add(S.wF, dirv(q.hF.a, 12)), a = down ? -4 : -14;
  return <g transform={`translate(${pt(p)}) rotate(${a})`}><path d="M-46 4 Q-14 -8 12 0 T54 -8 M-22 -3 L-32 -20 M4 -2 L14 -20 M26 0 L38 14 M-8 -4 L-14 12" fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" /><path d="M-36 1 L-38 -7 M-12 -5 L-9 -13 M18 1 L16 9 M42 -5 L46 -14 M10 -12 L18 -11" stroke={c} strokeWidth="2.6" strokeLinecap="round" fill="none" /><path d="M14 -20 q10 -8 16 -2 q-6 8 -16 2 Z M-32 -20 q-10 -8 -15 -1 q7 7 15 1 Z" fill={leaf} /></g>;
};
// ---- things held, in their real colours (the storybook look). They take the ink line with the person ----
const Held = ({ it, t }) => {
  const { S, q, W, low } = it, w = S.wF, g = [];
  if (q.prop === "book") {
    const c = bookAt(S), P = (dx, dy) => `${f1(c[0] + dx)} ${f1(c[1] + dy)}`;
    g.push(<path key="cv" d={`M${P(0, 12)} L${P(-40, -4)} L${P(-40, 20)} L${P(0, 34)} L${P(40, 20)} L${P(40, -4)} Z`} fill="#2f6b4f" />);
    g.push(<path key="pgs" d={`M${P(0, 6)} Q${P(-18, -8)} ${P(-37, -9)} L${P(-37, 14)} Q${P(-18, 15)} ${P(0, 28)} Q${P(18, 15)} ${P(37, 14)} L${P(37, -9)} Q${P(18, -8)} ${P(0, 6)} Z`} fill="#fdf7e6" />);
    g.push(<path key="tx" d={[0, 5, 10].map((y) => `M${P(-32, -3 + y)} Q${P(-18, -1 + y)} ${P(-6, 7 + y)} M${P(32, -3 + y)} Q${P(18, -1 + y)} ${P(6, 7 + y)}`).join(" ")} fill="none" stroke="#a89878" strokeWidth="1.5" />);
    g.push(<path key="sp" d={`M${P(0, 6)} L${P(0, 29)}`} stroke="#c9b88f" strokeWidth="2" />);
    const ph = (t % 3.2) / 0.7;
    if (ph < 1) { const x = 34 * Math.cos(Math.PI * ph), y = 14 * Math.sin(Math.PI * ph); g.push(<path key="pg" d={`M${P(0, 6)} Q${P(x * 0.6, -6 - y)} ${P(x, -8 - y)} L${P(x, 15 - y)} Q${P(x * 0.6, 16 - y)} ${P(0, 28)} Z`} fill="#fffdf4" stroke="#c9b88f" strokeWidth="1.2" />); }
  }
  if (W.book && it.upright && !q.prop) g.push(<g key="bk2" transform={`rotate(-6 ${pt(w)})`}><rect x={f1(w[0] - 10)} y={f1(w[1] - 6)} width={28} height={36} rx={3} fill="#2f6b4f" /><rect x={f1(w[0] - 5)} y={f1(w[1] - 1)} width={18} height={26} rx={1} fill="none" stroke="#d9a93f" strokeWidth="1.8" /></g>);
  if (q.prop === "beads") {
    const cur = Math.floor(t * 3) % 11, c = [w[0] + 8, w[1] + 26];
    g.push(<ellipse key="str" cx={f1(c[0])} cy={f1(c[1])} rx={11} ry={22} fill="none" stroke="#6d4c2f" strokeWidth="1.4" />);
    for (let k = 0; k < 11; k++) { const a = (k / 11) * Math.PI * 2; g.push(<circle key={"b" + k} cx={f1(c[0] + Math.sin(a) * 11)} cy={f1(c[1] - Math.cos(a) * 22)} r={k === cur ? 4.8 : 3.8} fill={k === cur ? "#d9a93f" : "#8a4b2a"} />); }
    g.push(<path key="tas" d={`M${f1(c[0])} ${f1(c[1] + 24)} l-3 12 M${f1(c[0])} ${f1(c[1] + 24)} l0 13 M${f1(c[0])} ${f1(c[1] + 24)} l3 12`} stroke="#d9a93f" strokeWidth="1.6" fill="none" />);
  }
  if (q.prop === "plate") {
    const p = [S.knF[0] + 48, low - 5];
    g.push(<g key="pl"><ellipse cx={f1(p[0])} cy={f1(p[1])} rx={36} ry={7.5} fill="#aeb6ba" /><path d={`M${f1(p[0] - 26)} ${f1(p[1] - 2)} Q${f1(p[0] - 14)} ${f1(p[1] - 18)} ${f1(p[0])} ${f1(p[1] - 16)} Q${f1(p[0] + 16)} ${f1(p[1] - 17)} ${f1(p[0] + 26)} ${f1(p[1] - 2)} Z`} fill="#f4e6bd" />{[-10, 6].map((dx) => <ellipse key={dx} cx={f1(p[0] + dx)} cy={f1(p[1] - 13)} rx={8} ry={5} fill="#b97a34" />)}</g>);
  }
  if (q.prop === "cup") {
    // a small glass of tea
    const P = (dx, dy) => `${f1(w[0] + dx)} ${f1(w[1] + dy)}`;
    g.push(<g key="cup"><path d={`M${P(2, -18)} L${P(18, -18)} Q${P(17, -9)} ${P(13, -6)} Q${P(17, 0)} ${P(15, 6)} L${P(5, 6)} Q${P(3, 0)} ${P(7, -6)} Q${P(3, -9)} ${P(2, -18)} Z`} fill="#fdf7e6" /><path d={`M${P(4, -12)} L${P(16, -12)} Q${P(15, -8)} ${P(12, -6)} Q${P(15, 0)} ${P(14, 4)} L${P(6, 4)} Q${P(5, 0)} ${P(8, -6)} Q${P(5, -8)} ${P(4, -12)} Z`} fill="#b5561c" /></g>);
  }
  if (q.prop === "present") {
    // one ribbon only, standing: two that cross would read as a cross
    const p = [(w[0] + S.wB[0]) / 2 + 22, (w[1] + S.wB[1]) / 2 - 8], P = (dx, dy) => `${f1(p[0] + dx)} ${f1(p[1] + dy)}`;
    g.push(<g key="gift"><path d={`M${P(-30, -36)} L${P(30, -36)} L${P(30, 4)} L${P(-30, 4)} Z`} fill="#4f8f86" /><path d={`M${P(-33, -44)} L${P(33, -44)} L${P(33, -33)} L${P(-33, -33)} Z`} fill="#6aa79e" /><path d={`M${P(-5, -44)} L${P(5, -44)} L${P(5, 4)} L${P(-5, 4)} Z`} fill="#e6bd68" /><path d={`M${P(0, -44)} C${P(-8, -62)} ${P(-26, -60)} ${P(-22, -50)} Q${P(-14, -43)} ${P(0, -44)} Z M${P(0, -44)} C${P(8, -62)} ${P(26, -60)} ${P(22, -50)} Q${P(14, -43)} ${P(0, -44)} Z`} fill="#e6bd68" /></g>);
  }
  if (q.prop === "jug") g.push(<Jug key="jug" w={w} a={jugTilt(it)} body="#c9774c" dark="#96502f" band="#e6bd68" />);
  if (it.seg === "pick_up") g.push(<Twig key="twig" S={S} q={q} low={low} c="#6b4a2c" leaf="#7d8a4a" />);
  if (it.seg === "phone") {
    const c = add(w, [12, -14]);
    g.push(<g key="ph" transform={`translate(${pt(c)}) rotate(28)`}><rect x={-10} y={-21} width={20} height={40} rx={4.5} fill="#2f3438" /><rect x={-7.5} y={-16} width={15} height={30} rx={2} fill="#cfe4ea" /><rect x={-5} y={f1(-13 + ((t * 9) % 8))} width={10} height={4} fill="#8fb4c0" /></g>);
  }
  if (q.prop === "sprout") {
    const p = [S.anF[0] + 64, low], h = 28 + 10 * Math.sin(t * 0.8), y = p[1] - h;
    g.push(<g key="spr"><path d={`M${f1(p[0] - 28)} ${f1(p[1])} Q${f1(p[0])} ${f1(p[1] - 16)} ${f1(p[0] + 28)} ${f1(p[1])} Z`} fill="#7a5230" /><path d={`M${f1(p[0])} ${f1(p[1] - 6)} L${f1(p[0])} ${f1(y)}`} stroke="#5f8a4a" strokeWidth="4" strokeLinecap="round" /><path d={`M${f1(p[0])} ${f1(y + 6)} Q${f1(p[0] + 4)} ${f1(y - 8)} ${f1(p[0] + 22)} ${f1(y - 8)} Q${f1(p[0] + 18)} ${f1(y + 8)} ${f1(p[0])} ${f1(y + 6)} Z`} fill="#7da35c" /><path d={`M${f1(p[0])} ${f1(y + 12)} Q${f1(p[0] - 4)} ${f1(y - 2)} ${f1(p[0] - 20)} ${f1(y - 1)} Q${f1(p[0] - 16)} ${f1(y + 14)} ${f1(p[0])} ${f1(y + 12)} Z`} fill="#6f9a5a" /></g>);
  }
  if (it.seg === "wait_call") {
    const c = add(w, [12, -16]);
    g.push(<g key="call" transform={`translate(${pt(c)}) rotate(24)`}><rect x={-11} y={-22} width={22} height={42} rx={5} fill="#2f3438" /><rect x={-8} y={-17} width={16} height={32} rx={2} fill="#cfe4ea" opacity={(0.65 + 0.3 * Math.sin(t * 2)).toFixed(2)} /></g>);
  }
  if (it.seg === "write") {
    const p = S.T(80, 58), P = (dx, dy) => `${f1(p[0] + dx)} ${f1(p[1] + dy)}`;
    g.push(<path key="paper" d={`M${P(-30, 3)} L${P(44, 3)} L${P(50, -1)} L${P(-24, -1)} Z`} fill="#fdf7e6" />, <path key="pen" d={`M${f1(w[0] + 4)} ${f1(w[1] - 10)} L${f1(w[0] + 14)} ${f1(w[1] + 9)}`} stroke="#2f5f8a" strokeWidth="4" strokeLinecap="round" />);
  }
  return g.length ? <g>{g}</g> : null;
};

// ---- the golden things of the silhouette look, and what glows in both: a falling coin, steam ----
const Gold = ({ it, T, t, flat }) => {
  const { S, q, W, low } = it;
  const g = [];
  const w = S.wF;
  if (q.prop === "coin") {
    // it appears in the open palm, shines there, then leaves it in an arc to whoever is given
    const c = (it.held - 0.15) % 2.6, p = add(w, dirv(q.hF.a, 17)), up = easeOut(c / 0.35), go = Math.max(0, Math.min(1, (c - 1.35) / 0.8)), x = p[0] + 4 + go * 74, y = p[1] - 12 - (1 - up) * 8 - 78 * go * (1 - go) + 40 * go * go;
    if (it.held > 0.15 && go < 1) {
      const sx = go > 0 ? Math.max(0.2, Math.abs(Math.cos(go * 7))) : 1, gl = Math.max(0, Math.sin((c - 0.3) * 5)) * (go > 0 ? 0 : 1);
      g.push(<g key="coin" transform={`translate(${f1(x)} ${f1(y)}) scale(${(sx * up).toFixed(3)} ${up.toFixed(3)})`} opacity={(1 - go * go * go).toFixed(3)}><circle r={11} fill={flat ? "#e9b949" : T.gold} stroke={flat ? "#8a5a14" : "none"} strokeWidth="2" /><circle r={6.5} fill="none" stroke={flat ? "#a8741f" : T.deep} strokeWidth="1.6" opacity="0.7" /></g>);
      if (gl > 0.05) g.push(<path key="gl" d={twinkle(x + 7, y - 9, 11 * gl)} fill={flat ? "#fffaf0" : T.text} opacity={gl.toFixed(2)} />);
    }
  }
  if (q.prop === "spoon") {
    const p = S.T(70, 60);
    [-8, 12, 32].forEach((dx, j) => {
      const ph = (t * 0.45 + j * 0.33) % 1, x = p[0] + dx, y = p[1] + 10 - ph * 70;
      g.push(<path key={"st" + j} d={`M${f1(x)} ${f1(y + 26)} q${f1(-8)} -9 0 -13 q8 -4 0 -13`} stroke={flat ? "#ffffff" : T.gold} strokeWidth="3" strokeLinecap="round" fill="none" opacity={Math.sin(ph * Math.PI) * 0.7} />);
    });
  }
  // running water: from the tap into the hands and the basin, from the jug to the ground
  const water = flat ? "#8cc6d4" : T.gold;
  if (it.seg === "wudu") {
    const x = S.footB.toe[0] + 81, y = low - 226, end = low - 166, hand = Math.abs(w[0] + 22 - x) < 26 && w[1] > y - 6 && w[1] < end ? w[1] - 6 : end;
    g.push(<path key="run" d={`M${f1(x)} ${f1(y)} L${f1(x + Math.sin(t * 17) * 1.2)} ${f1(hand)}`} stroke={water} strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.9" />);
    g.push(<path key="spl" d={[0, 1, 2, 3, 4].map((j) => { const u = (t * 1.9 + j * 0.2) % 1, dx = (j - 2) * 13 * u; return `M${f1(x + dx)} ${f1(hand - 26 * u * (1 - u) * 2.4 + 22 * u * u)} l0.1 3`; }).join(" ")} stroke={water} strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.85" />);
  }
  if (q.prop === "jug") {
    const a = jugTilt(it) * Math.PI / 180, lip = [w[0] + 8 + 38 * Math.cos(a) + 46 * Math.sin(a), w[1] + 2 + 38 * Math.sin(a) - 46 * Math.cos(a)], f = Math.max(0, Math.min(1, (it.held - 1.05) / 0.45));
    if (f > 0) {
      const y1 = lip[1] + (low - 4 - lip[1]) * f, x1 = lip[0] + 22 * f + Math.sin(t * 15) * 1.2;
      g.push(<path key="str" d={`M${pt(lip)} Q${f1(lip[0] + 20)} ${f1(lip[1] + 14)} ${f1(x1)} ${f1(y1)}`} stroke={water} strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.9" />);
      if (f === 1) g.push(<ellipse key="pud" cx={f1(x1)} cy={f1(low - 1)} rx={f1(16 + 26 * Math.min(1, (it.held - 1.5) / 2))} ry="4.5" fill={water} opacity="0.75" />, <path key="spl" d={[0, 1, 2, 3].map((j) => { const u = (t * 2 + j * 0.25) % 1; return `M${f1(x1 + (j - 1.5) * 22 * u)} ${f1(low - 6 - 60 * u * (1 - u))} l0.1 2`; }).join(" ")} stroke={water} strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.85" />);
    }
  }
  if (flat) return g.length ? <g>{g}</g> : null;
  if (q.prop === "present") { const p = [(w[0] + S.wB[0]) / 2 + 22, (w[1] + S.wB[1]) / 2 - 8], P = (dx, dy) => `${f1(p[0] + dx)} ${f1(p[1] + dy)}`; g.push(<path key="gift" d={`M${P(-30, -32)} L${P(-7, -32)} L${P(-7, 4)} L${P(-30, 4)} Z M${P(7, -32)} L${P(30, -32)} L${P(30, 4)} L${P(7, 4)} Z M${P(-33, -44)} L${P(33, -44)} L${P(33, -35)} L${P(-33, -35)} Z M${P(0, -45)} C${P(-8, -64)} ${P(-28, -62)} ${P(-23, -51)} Q${P(-14, -44)} ${P(0, -45)} Z M${P(0, -45)} C${P(8, -64)} ${P(28, -62)} ${P(23, -51)} Q${P(14, -44)} ${P(0, -45)} Z`} fill={T.gold} />); }
  if (q.prop === "jug") g.push(<Jug key="jug" w={w} a={jugTilt(it)} body={T.gold} dark={T.gold} band={T.deep} />);
  if (it.seg === "pick_up") g.push(<Twig key="twig" S={S} q={q} low={low} c={T.gold} leaf={T.gold} />);
  if (it.seg === "phone") { const c = add(w, [12, -14]); g.push(<g key="ph" transform={`translate(${pt(c)}) rotate(28)`}><rect x={-10} y={-21} width={20} height={40} rx={4.5} fill={T.deep} stroke={T.gold} strokeWidth="2.6" /><rect x={-6} y={-15} width={12} height={28} rx={2} fill={T.soft} opacity="0.8" /></g>); }
  if (q.prop === "book") {
    const c = bookAt(S);
    const P = (dx, dy) => `${f1(c[0] + dx)} ${f1(c[1] + dy)}`;
    g.push(<path key="bk" d={`M${P(0, 6)} L${P(-36, -8)} L${P(-36, 16)} L${P(0, 28)} L${P(36, 16)} L${P(36, -8)} Z`} fill={T.gold} />);
    g.push(<path key="sp" d={`M${P(0, 6)} L${P(0, 28)}`} stroke={T.deep} strokeWidth="2" opacity="0.5" />);
    const ph = (t % 3.2) / 0.7;
    if (ph < 1) { const x = 34 * Math.cos(Math.PI * ph), y = 10 * Math.sin(Math.PI * ph); g.push(<path key="pg" d={`M${P(0, 6)} L${P(x, -8 - y)} L${P(x, 16 - y)} L${P(0, 28)} Z`} fill={T.soft} opacity="0.9" />); }
  }
  if (W.book && it.upright && !q.prop) g.push(<rect key="bk2" x={f1(w[0] - 12)} y={f1(w[1] - 4)} width={26} height={34} rx={3} fill={T.gold} />);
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
  if (it.seg === "wait_call") {
    const c = add(w, [12, -16]);
    g.push(<g key="call" transform={`translate(${pt(c)}) rotate(24)`}><rect x={-11} y={-22} width={22} height={42} rx={5} fill={T.deep} stroke={T.gold} strokeWidth="3" /><rect x={-6} y={-15} width={12} height={26} rx={2} fill={T.soft} opacity={(0.45 + 0.35 * Math.sin(t * 2)).toFixed(2)} /></g>);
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
// shoes come off to pray and to lie down
const PRAYS = /salah|takbir|qiyam|ruku|sujood|^sit$|tashahhud|tasleem|pray_chair|sit_dua|^lie$/;

// bare: a place where people take their shoes off (a home, a mosque)
// the cane touches the ground only while the hand rests on it; in every other deed he has put it aside
const LEANS = new Set(["stand", "walk", "walk_slow", "run", "lookup", "look_down", "sad", "rise", "carry"]);
export const Figures = ({ list, t, T, k, scale = 1, dur = 4, flat = false, bare = false }) => {
  const light = lum(T.sky[1]) > 0.55;
  const fill = light ? T.text : "#05060a";
  const n = Math.min(list.length, 5);
  // they come in one after the other; who walks in does not rise from the ground
  const enter = (i) => easeOut((t - i * 0.14) / 0.6);
  const items = list.slice(0, 5).map((f, i) => {
    const W = PEOPLE[f.who] || PEOPLE.man;
    const from = +f.from || 0, hs = W.hs || 1;
    const s = W.s * scale, dir = f.dir === -1 ? -1 : 1;
    const x = typeof f.x === "number" ? f.x : SPOTS[n][i];
    let pose = String(f.pose || "stand");
    // a lone walker crosses the picture, passing its spot at mid-scene. A longer scene slows his steps a little; one too
    // long for that has him walk in from the edge and stop on his spot
    if (GAIT_OF[pose]) {
      const v = gaitSpeed(W.slow && pose === "walk" ? "walk_slow" : pose, W) * s, pace = 1000 / (v * dur);
      if (pace < (pose === "run" ? 0.45 : 0.62)) pose = `${pose}:${Math.max(1.4, ((dir > 0 ? x : 1080 - x) + 70 * s) / v).toFixed(1)}>stand`;
      else if (pace < 1) pose = `${pose}@${pace.toFixed(2)}`;
    }
    // two who meet: the tall one bends to a child, the hands of a handshake meet half way, and both take their last steps in
    else if (n > 1 && (pose === "hug" || pose === "handshake")) {
      const o = list.slice(0, 5).filter((p, j) => j !== i && String(p.pose) === pose).map((p) => ({ x: +p.x, s: (PEOPLE[p.who] || PEOPLE.man).s * scale })).filter((p) => p.x >= 0).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
      if (o && pose === "hug" && o.s < s * 0.78 && !W.chair) pose = "hug_low";
      else if (o && pose === "handshake") pose += `@${Math.max(0.42, Math.min(0.99, ((Math.abs(o.x - x) * s) / (s + o.s) / s - 13) / 110)).toFixed(2)}`;
      if (dur > 2.8 && !W.chair) pose = `walk_slow:1>${pose}`;
    }
    const m = motion(pose, t + from, i, from + dur / 2, W);
    const bed = /^wake\b/.test(pose) && !W.chair ? motion(pose, 0, i, from + dur / 2, W).X - m.X - m.P.ox : null;
    const q = m.P, S = skeleton(q, hs), low = lowest(S, q, hs, false);
    const gy = 1066 - (+f.lift || 0);
    const pts = [S.footF.heel, S.footF.toe, S.footB.heel, S.footB.toe, add(S.knF, [0, 11]), add(S.knB, [0, 11]), S.wF, S.wB, S.T(-16, -24)].filter((p) => p[1] > low - 24).map((p) => p[0]);
    const lx = pts.length ? (Math.min(...pts) + Math.max(...pts)) / 2 : 0, spread = pts.length ? Math.max(...pts) - Math.min(...pts) : 60;
    return { f, i, t, a: enter(i), up: GAIT_OF[m.seg] ? 0 : 20, W, q, S, low, hs, s, dir, x, gy, X: m.X, seg: m.seg, upright: m.upright, cradle: m.cradle, hem: m.hem, sway: m.sway, chair: m.chair, bed, held: m.held, lit: easeOut(m.held / 0.9), barefoot: bare || PRAYS.test(m.seg), sx: x + dir * s * (m.X + q.ox + lx), sw: (spread / 2 + 46) * s };
  });
  const place = (it) => `translate(${f1(it.x)} ${f1(it.gy + (1 - it.a) * it.up)}) scale(${(it.dir * it.s).toFixed(3)} ${it.s.toFixed(3)}) translate(${f1(it.X + it.q.ox)} ${f1(-it.low - it.q.air)})`;
  return (
    <g>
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
          <feFlood floodColor={INK} floodOpacity="0.85" />
          <feComposite in2="d" operator="in" result="line" />
          <feMerge><feMergeNode in="line" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <radialGradient id={k + "sh"}><stop offset="0" stopColor="#000" stopOpacity="0.5" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        <radialGradient id={k + "dg"}><stop offset="0" stopColor={light ? "#fffaea" : T.gold} stopOpacity={light ? 0.95 : 0.5} /><stop offset="0.45" stopColor={light ? "#ffe9b0" : T.gold} stopOpacity={light ? 0.5 : 0.2} /><stop offset="1" stopColor={light ? "#ffe9b0" : T.gold} stopOpacity="0" /></radialGradient>
      </defs>
      {items.map((it) => <ellipse key={"s" + it.i} cx={f1(it.sx)} cy={it.gy - 2} rx={f1(it.sw)} ry={f1(13 * it.s)} fill={`url(#${k}sh)`} opacity={(it.a * Math.max(0, 1 - it.q.air / 90)).toFixed(3)} />)}
      {items.map((it) => it.q.prop === "glow" ? <g key={"g" + it.i} transform={place(it)}><circle cx={f1(it.S.wF[0] + 22)} cy={f1(it.S.wF[1] - 22)} r={f1((56 + 4 * Math.sin(t * 1.3 + it.i)) * it.lit)} fill={`url(#${k}dg)`} opacity={(it.a * it.lit * (0.86 + 0.14 * Math.sin(t * 1.9 + it.i))).toFixed(3)} /></g> : null)}
      <g filter={`url(#${k}${flat ? "ink" : "rim"})`}>{items.filter((it) => it.a > 0).map((it) => <g key={"p" + it.i} transform={place(it)} opacity={it.a.toFixed(3)}><Person it={it} c={fill} pal={flat ? paletteOf(it.f) : null} T={T} k={k + "p" + it.i} /></g>)}</g>
      {items.map((it) => <g key={"o" + it.i} transform={place(it)} opacity={it.a.toFixed(3)}><Gold it={it} T={T} t={t} flat={flat} /></g>)}
    </g>
  );
};
