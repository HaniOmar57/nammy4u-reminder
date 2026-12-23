// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the bodies of the people as plain math, with no drawing. True proportions (about 7.5 heads tall),
// joint angles, inverse kinematics for every hand that must touch something (the knees in ruku, the ground in sujood,
// the chest in qiyam, the face in weeping), gait cycles whose planted foot never slides, and the actions built from
// them. figures.jsx draws what this computes.
import { clamp01 } from "./shapes.js";

const R = Math.PI / 180;
export const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
export const dirv = (a, len = 1) => [Math.sin(a * R) * len, Math.cos(a * R) * len]; // degrees from straight down, + = forward
export const rot = (p, a) => { const c = Math.cos(a * R), s = Math.sin(a * R); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
const angOf = (v) => Math.atan2(v[0], v[1]) / R;
const wrap = (a) => ((((a + 180) % 360) + 360) % 360) - 180;
export const sstep = (x) => { const v = clamp01(x); return v * v * (3 - 2 * v); };
const mix = (a, b, f) => a + (b - a) * f;
const mixA = (a, b, f) => a + wrap(b - a) * f;

// segment lengths in the figure's own units (an adult is about 365 tall before scaling)
export const L = { torso: 112, neck: 13, head: 23, upper: 64, fore: 58, hand: 27, thigh: 92, shin: 88, ankle: 10 };
// outlines. The head in profile and from the front (same number of points, so a turning head morphs between them);
// the torso in its own frame (fx forward, uy up the spine from the hip joint)
export const HEAD_SIDE = [[0, -27], [14, -22], [19, -11], [21, -3], [25, 4], [20, 9], [18, 18], [7, 24], [-8, 19], [-17, 9], [-20, -6], [-14, -21]];
export const HEAD_FRONT = [[2, -27], [12, -22], [16, -11], [16, -3], [16, 4], [15, 10], [12, 18], [2, 24], [-8, 18], [-12, 10], [-14, -4], [-10, -21]];
export const TORSO_M = [[19, 0], [18, 40], [26, 80], [24, 102], [13, 116], [-12, 119], [-26, 105], [-25, 64], [-19, 30], [-21, 0], [-16, -24], [6, -22]];
export const TORSO_W = [[22, 0], [20, 44], [26, 82], [23, 104], [12, 118], [-12, 121], [-26, 107], [-27, 62], [-24, 28], [-27, 0], [-20, -26], [8, -24]];

// ---- forward kinematics. q: torso (deg from vertical, + leans forward), head (+ chin down), F/B legs [thigh, knee bend,
// foot angle (0 flat, + toes up)], aF/aB arms [upper relative to the torso, elbow bend], fF/fB arm projection ----
const footOf = (a, fa) => {
  const fd = [Math.cos(fa * R), -Math.sin(fa * R)], sn = [Math.sin(fa * R), Math.cos(fa * R)];
  const at = (u, v) => [a[0] + fd[0] * u + sn[0] * v, a[1] + fd[1] * u + sn[1] * v];
  return { at, heel: at(-10, L.ankle), ball: at(25, L.ankle), toe: at(36, L.ankle) };
};
export const skeleton = (q, hs = 1) => {
  const up = [Math.sin(q.torso * R), -Math.cos(q.torso * R)], fw = [Math.cos(q.torso * R), Math.sin(q.torso * R)];
  const T = (fx, uy) => [fw[0] * fx + up[0] * uy, fw[1] * fx + up[1] * uy];
  const nb = T(3, L.torso + 2), na = q.torso + q.head * 0.35;
  const nt = add(nb, [Math.sin(na * R) * L.neck, -Math.cos(na * R) * L.neck]);
  const ha = q.torso + q.head;
  const headC = sub(nt, rot([-4 * hs, 18 * hs], ha));
  const leg = ([th, kn, fa]) => { const k = dirv(th, L.thigh); const a = add(k, dirv(th - kn, L.shin)); return { k, a, foot: footOf(a, fa) }; };
  const lF = leg(q.F), lB = leg(q.B);
  const sh = T(-3, L.torso - 8);
  const arm = (a, fo) => { const u = a[0] - q.torso; const E = add(sh, dirv(u, L.upper * fo)); return { E, W: add(E, dirv(u + a[1], L.fore * fo)), fa: u + a[1] }; };
  const aF = arm(q.aF || [0, 0], q.fF ?? 1), aB = arm(q.aB || [0, 0], q.fB ?? 1);
  return { T, nb, nt, ha, headC, sh, knF: lF.k, anF: lF.a, footF: lF.foot, knB: lB.k, anB: lB.a, footB: lB.foot, eF: aF.E, wF: aF.W, faF: aF.fa, eB: aB.E, wB: aB.W, faB: aB.fa };
};

// the lowest point of the silhouette: it is what stands on the ground
export const lowest = (S, q, hs = 1, arms = true) => {
  let m = -1e9;
  const see = (p, r = 0) => { if (p[1] + r > m) m = p[1] + r; };
  for (const f of [S.footF, S.footB]) { see(f.heel); see(f.ball); see(f.toe); }
  see(S.knF, 11); see(S.knB, 11);
  for (const p of HEAD_SIDE) see(add(S.headC, rot([p[0] * hs, p[1] * hs], S.ha)));
  for (const p of TORSO_M) see(S.T(p[0], p[1]));
  if (arms) for (const s of ["F", "B"]) { see(S["e" + s], 9); see(S["w" + s], 6); const h = q["h" + s]; if (h) see(add(S["w" + s], dirv(h.a, L.hand * h.l)), 4); }
  return m;
};

// two-bone inverse kinematics: the arm angles that put the wrist on the target
const solveArm = (A, target, fore, bend, torso) => {
  const l1 = L.upper * fore, l2 = L.fore * fore;
  const d = sub(target, A), dist = Math.hypot(d[0], d[1]);
  const dd = Math.min(Math.max(dist, Math.abs(l1 - l2) + 1), l1 + l2 - 0.5);
  const base = Math.atan2(d[1], d[0]);
  const al = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + dd * dd - l2 * l2) / (2 * l1 * dd))));
  const E = [A[0] + Math.cos(base + bend * al) * l1, A[1] + Math.sin(base + bend * al) * l1];
  const u = angOf(sub(E, A)), f = angOf(sub(target, E));
  return [wrap(u + torso), wrap(f - u)];
};

// ---- the poses. An arm is [upper, elbow] or ik(where the wrist goes, arm projection, bend); a hand is hd(angle, length, kind).
// anchor "toe": the back toes stay where standing put them (so a man going down to sujood does not slide) ----
const ik = (at, fore = 1, bend = 1) => ({ at, fore, bend });
const hd = (a, l = 1, k = "open") => ({ a, l, k });
const STAND = { torso: 1, head: 2, F: [3, 2, 0], B: [-3, 2, 0], aF: [5, 14], aB: [-8, 8], anchor: "toe" };
const JALSA = { F: [72, 180, -80], B: [70, 172, 180], seat: true, anchor: "toe" };
const CROSS = { F: [97, 162, 150], B: [94, 162, 150], seat: true, anchor: "hip" };
const CHAIR = { F: [87, 85, 0], B: [86, 84, 0], anchor: "hip", prop: "chair" };
const KNEES_UP = { F: [112, 172, 8], B: [108, 172, 8], seat: true, anchor: "hip" };
const onKnees = (dx = -16, dy = -13) => ({ aF: ik((S) => add(S.knF, [dx, dy])), aB: ik((S) => add(S.knB, [dx - 4, dy + 2])), hF: hd(84, 0.95), hB: hd(84, 0.95) });
const chestHands = { aF: ik((S) => S.T(18, 78), 0.76), aB: ik((S) => S.T(14, 74), 0.76), hF: hd(88, 0.45), hB: hd(86, 0.45) };
const duaHands = { aF: ik((S) => S.T(58, 96), 0.95), aB: ik((S) => S.T(52, 94), 0.95), hF: hd(118, 0.95), hB: hd(121, 0.95), prop: "glow" };
const earHands = { aF: ik((S) => add(S.headC, [14, 24]), 0.8), aB: ik((S) => add(S.headC, [8, 26]), 0.8), hF: hd(174, 0.9), hB: hd(176, 0.9) };
const kneeHand = ik((S) => add(S.knB, [-16, -12]));

export const P0 = {
  stand: STAND,
  lookup: { ...STAND, torso: -3, head: -30 },
  look_down: { ...STAND, head: 38 },
  sad: { ...STAND, torso: 9, head: 32, aF: [-4, 6], aB: [-8, 4] },
  bow_head: { ...STAND, torso: 4, head: 26, aF: ik((S) => S.T(26, 34), 0.9), aB: ik((S) => S.T(22, 30), 0.9), hF: hd(96, 0.55), hB: hd(92, 0.55) },
  // prayer
  takbir: { ...STAND, head: 6, ...earHands },
  qiyam: { ...STAND, torso: 0, head: 16, ...chestHands },
  ruku: { torso: 88, head: 4, F: [8, 3, 0], B: [4, 3, 0], aF: ik((S) => add(S.knF, [6, -4])), aB: ik((S) => add(S.knB, [4, -2])), hF: hd(4, 0.9), hB: hd(2, 0.9), anchor: "toe" },
  itidal: { ...STAND, torso: 0, head: 10, aF: [2, 6], aB: [-3, 4] },
  descend: { torso: 36, head: 14, F: [46, 100, -30], B: [40, 96, -30], aF: ik((S, g) => [S.knF[0] + 34, g - 30], 0.8), aB: ik((S, g) => [S.knF[0] + 26, g - 28], 0.8), hF: hd(60), hB: hd(60), anchor: "toe" },
  sujood: { torso: 118, head: 14, F: [2, 109, -78], B: [-3, 104, -74], aF: ik((S, g) => [S.headC[0] - 12, g - 5], 0.56), aB: ik((S, g) => [S.headC[0] - 18, g - 5], 0.56), hF: hd(92, 0.95), hB: hd(92, 0.95), anchor: "toe" },
  jalsa: { torso: 2, head: 12, ...JALSA, ...onKnees() },
  rise: { torso: 28, head: 6, F: [60, 104, -40], B: [50, 98, -40], ...onKnees(-4, -10), anchor: "toe" },
  dua: { ...STAND, torso: -2, head: 8, ...duaHands },
  sit_dua: { torso: 0, head: 8, ...JALSA, ...duaHands },
  wipe1: { ...STAND, head: 12, aF: ik((S) => add(S.headC, [22, 26]), 0.8), aB: ik((S) => add(S.headC, [16, 28]), 0.8), hF: hd(178, 0.95), hB: hd(178, 0.95) },
  wipe2: { ...STAND, head: 8, aF: ik((S) => S.T(32, 66), 0.85), aB: ik((S) => S.T(28, 62), 0.85), hF: hd(176, 0.95), hB: hd(176, 0.95) },
  // giving, greeting, feeling
  give: { ...STAND, torso: 4, head: 14, aF: ik((S) => S.T(98, 52)), hF: hd(96), prop: "coin" },
  open_hands: { ...STAND, torso: 6, head: 16, aF: ik((S) => S.T(76, 46)), aB: ik((S) => S.T(70, 44)), hF: hd(100), hB: hd(102), prop: "coin" },
  hand_heart: { ...STAND, head: 10, aF: ik((S) => S.T(16, 82), 0.8), hF: hd(132, 0.85) },
  point: { ...STAND, head: -2, aF: ik((S) => add(S.sh, [142, -44])), hF: hd(108, 1, "point") },
  wave1: { ...STAND, aF: ik((S) => add(S.headC, [40, -22]), 0.95), hF: hd(196, 0.95) },
  wave2: { ...STAND, aF: ik((S) => add(S.headC, [54, -18]), 0.95), hF: hd(158, 0.95) },
  reach_up: { ...STAND, head: -26, aF: ik((S) => add(S.sh, [50, -112])), aB: ik((S) => add(S.sh, [36, -114])), hF: hd(188), hB: hd(184) },
  weep: { ...STAND, torso: 12, head: 30, aF: ik((S) => add(S.headC, [20, 24]), 0.8), aB: ik((S) => add(S.headC, [14, 26]), 0.8), hF: hd(176, 0.9), hB: hd(178, 0.9) },
  hold: { ...STAND, head: 20, aF: ik((S) => S.T(38, 62), 0.9), aB: ik((S) => S.T(32, 66), 0.9), hF: hd(70, 0.8), hB: hd(74, 0.8) },
  hug: { ...STAND, torso: 6, head: 10, aF: ik((S) => S.T(76, 86)), aB: ik((S) => S.T(68, 90)), hF: hd(66), hB: hd(62) },
  shake: { ...STAND, torso: 3, head: 6, aF: ik((S) => S.T(68, 52)), hF: hd(92, 0.95) },
  knock1: { ...STAND, aF: ik((S) => add(S.headC, [52, 22]), 0.9), hF: hd(122, 0.8, "fist") },
  knock2: { ...STAND, aF: ik((S) => add(S.headC, [64, 24]), 0.9), hF: hd(110, 0.8, "fist") },
  // sitting
  sit_listen: { torso: 4, head: 8, ...CROSS, ...onKnees(-14, -14) },
  sit_think: { torso: 14, head: 24, ...CROSS, aF: ik((S) => add(S.headC, [10, 32]), 0.9), aB: kneeHand, hF: hd(172, 0.8, "fist"), hB: hd(84) },
  read: { torso: 6, head: 26, ...CROSS, aF: ik((S) => S.T(58, 70)), aB: ik((S) => S.T(52, 66)), hF: hd(100, 0.8), hB: hd(104, 0.8), prop: "book" },
  tasbih: { torso: 4, head: 20, ...CROSS, aF: ik((S) => S.T(44, 42)), aB: kneeHand, hF: hd(76, 0.8), hB: hd(84), prop: "beads" },
  eat1: { torso: 14, head: 22, ...CROSS, aF: ik((S, g) => [S.knF[0] + 40, g - 16]), aB: kneeHand, hF: hd(80, 0.9), hB: hd(84), prop: "plate" },
  eat2: { torso: 8, head: 10, ...CROSS, aF: ik((S) => add(S.headC, [24, 24]), 0.85), aB: kneeHand, hF: hd(150, 0.7), hB: hd(84), prop: "plate" },
  drink: { torso: 4, head: -6, ...CROSS, aF: ik((S) => add(S.headC, [26, 20]), 0.85), aB: kneeHand, hF: hd(160, 0.6, "fist"), hB: hd(84), prop: "cup" },
  head_in_hands: { torso: 30, head: 40, ...KNEES_UP, aF: ik((S) => add(S.headC, [10, 20]), 0.8), aB: ik((S) => add(S.headC, [6, 22]), 0.8), hF: hd(176, 0.9), hB: hd(176, 0.9) },
  hug_knees: { torso: 20, head: 24, ...KNEES_UP, aF: ik((S) => add(S.knF, [14, 26])), aB: ik((S) => add(S.knB, [10, 30])), hF: hd(60, 0.8), hB: hd(60, 0.8) },
  sit_chair: { torso: 2, head: 8, ...CHAIR, ...onKnees(-22, -12) },
  write: { torso: 16, head: 30, ...CHAIR, aF: ik((S) => S.T(80, 62)), aB: ik((S) => S.T(66, 64)), hF: hd(100, 0.8, "fist"), hB: hd(96, 0.8) },
  chair_takbir: { torso: 2, head: 6, ...CHAIR, ...earHands },
  chair_qiyam: { torso: 2, head: 16, ...CHAIR, ...chestHands },
  chair_ruku: { torso: 26, head: 12, ...CHAIR, ...onKnees(-6, -12) },
  chair_sujood: { torso: 46, head: 22, ...CHAIR, ...onKnees(4, -6) },
  // kneeling, bending, lying, working
  kneel: { torso: 4, head: 12, F: [88, 88, 0], B: [-12, 96, -72], aF: ik((S) => add(S.knF, [-12, -14])), aB: [-4, 8], hF: hd(80), anchor: "toe" },
  plant1: { torso: 58, head: 20, F: [100, 130, 0], B: [99, 131, 0], aF: ik((S, g) => [S.anF[0] + 44, g - 29]), aB: ik((S) => add(S.knF, [-6, -14]), 0.9), hF: hd(14, 0.9), hB: hd(30), prop: "sprout", anchor: "toe" },
  plant2: { torso: 54, head: 16, F: [100, 130, 0], B: [99, 131, 0], aF: ik((S, g) => [S.anF[0] + 50, g - 50]), aB: ik((S) => add(S.knF, [-6, -14]), 0.9), hF: hd(30, 0.9), hB: hd(30), prop: "sprout", anchor: "toe" },
  tired: { torso: 46, head: -14, F: [16, 22, 0], B: [-8, 14, 0], aF: ik((S) => add(S.knF, [8, -12])), aB: ik((S) => add(S.knB, [6, -10])), hF: hd(10), hB: hd(8), anchor: "toe" },
  lie: { torso: -90, head: 4, F: [100, 26, 88], B: [93, 12, 84], aF: [4, 24], aB: [0, 16], hF: hd(126, 0.9), hB: hd(112, 0.9), anchor: "hip" },
  sweep1: { torso: 20, head: 24, F: [16, 14, 0], B: [-12, 8, 0], aF: ik((S) => S.T(54, 34)), aB: ik((S) => S.T(30, 72)), hF: hd(110, 0.7, "fist"), hB: hd(120, 0.7, "fist"), prop: "broom", anchor: "toe" },
  sweep2: { torso: 18, head: 22, F: [16, 14, 0], B: [-12, 8, 0], aF: ik((S) => S.T(30, 30)), aB: ik((S) => S.T(12, 70)), hF: hd(110, 0.7, "fist"), hB: hd(120, 0.7, "fist"), prop: "broom", anchor: "toe" },
  crouch: { torso: 24, head: 4, F: [44, 86, 0], B: [36, 80, 0], aF: [-44, 22], aB: [-50, 18], anchor: "toe" },
  leap: { torso: -4, head: -12, F: [6, 6, -34], B: [-4, 4, -38], aF: [168, 12], aB: [156, 16], anchor: "toe" },
  tuck: { torso: 8, head: -4, F: [44, 80, -20], B: [34, 72, -24], aF: [140, 30], aB: [128, 34], anchor: "toe" },
};
P0.tashahhud = { ...P0.jalsa, head: 14, hF: hd(72, 0.95, "point") };
P0.tash_r = { ...P0.jalsa, head: 10, turn: 1 };
P0.tash_l = { ...P0.jalsa, head: 10, turn: -1 };

// resolve a pose: solve its arms and its anchor once, so poses can be blended as plain numbers
let REF = null;
const resolve = (p) => {
  const q = { torso: p.torso ?? 0, head: p.head ?? 0, turn: p.turn ?? 0, F: [...(p.F || STAND.F)], B: [...(p.B || STAND.B)], air: p.air ?? 0, seat: !!p.seat, prop: p.prop || null, gait: null, resolved: true };
  const S0 = skeleton({ ...q, aF: [0, 0], aB: [0, 0] });
  const gy = lowest(S0, q, 1, false);
  for (const s of ["F", "B"]) {
    const a = p["a" + s] || STAND["a" + s];
    if (Array.isArray(a)) { q["a" + s] = [...a]; q["f" + s] = 1; }
    else { q["f" + s] = a.fore; q["a" + s] = solveArm(S0.sh, a.at(S0, gy), a.fore, a.bend, q.torso); }
  }
  const S = skeleton(q);
  for (const s of ["F", "B"]) { const h = p["h" + s]; q["h" + s] = h ? { ...h } : { a: S["fa" + s] + 8, l: 1, k: "open" }; }
  if (REF === null) REF = skeleton({ torso: STAND.torso, head: STAND.head, F: STAND.F, B: STAND.B }).footB.toe[0];
  q.ox = p.anchor === "toe" ? REF - S.footB.toe[0] : 0;
  return q;
};
const CACHE = new Map();
export const res = (p) => {
  if (typeof p !== "string") return p.resolved ? p : resolve(p);
  if (!CACHE.has(p)) CACHE.set(p, resolve(P0[p] || P0.stand));
  return CACHE.get(p);
};
export const blend = (a, b, f) => {
  if (f <= 0) return a;
  if (f >= 1) return b;
  const leg = (x, y) => [mix(x[0], y[0], f), mix(x[1], y[1], f), mixA(x[2], y[2], f)];
  const arm = (x, y) => [mixA(x[0], y[0], f), mixA(x[1], y[1], f)];
  const hand = (x, y) => ({ a: mixA(x.a, y.a, f), l: mix(x.l, y.l, f), k: f < 0.5 ? x.k : y.k });
  const pick = (k) => (f < 0.5 ? a[k] : b[k]);
  return { torso: mix(a.torso, b.torso, f), head: mix(a.head, b.head, f), turn: mix(a.turn, b.turn, f), F: leg(a.F, b.F), B: leg(a.B, b.B), aF: arm(a.aF, b.aF), aB: arm(a.aB, b.aB), fF: mix(a.fF, b.fF, f), fB: mix(a.fB, b.fB, f), hF: hand(a.hF, b.hF), hB: hand(a.hB, b.hB), air: mix(a.air, b.air, f), ox: mix(a.ox, b.ox, f), seat: pick("seat"), prop: pick("prop"), gait: pick("gait"), resolved: true };
};
const kf = (frames, t) => {
  if (t <= frames[0][0]) return res(frames[0][1]);
  for (let j = 0; j < frames.length - 1; j++) {
    const [t0, a] = frames[j], [t1, b] = frames[j + 1];
    if (t < t1) return blend(res(a), res(b), sstep((t - t0) / (t1 - t0)));
  }
  return res(frames[frames.length - 1][1]);
};
const loop = (frames, t) => { const per = frames[frames.length - 1][0]; return kf(frames, ((t % per) + per) % per); };
const breathe = (q, t, i, amp = 1) => {
  if (!amp) return q;
  const b = Math.sin(t * 1.7 + i * 1.3);
  return { ...q, torso: q.torso + b * 0.6 * amp, head: q.head + Math.sin(t * 1.7 + i * 1.3 + 0.8) * 0.9 * amp, aF: [q.aF[0], q.aF[1] + b * 1.2 * amp], aB: [q.aB[0], q.aB[1] + b * amp] };
};
const hold = (name, amp = 1) => (t, i) => breathe(res(name), t, i, amp);
const intro = (from, to, d, amp = 1) => (t, i) => breathe(kf([[0, from], [d, to]], t), t, i, amp * sstep(t / d - 0.5));

// ---- gaits: per leg [phase, thigh, knee bend, foot angle], heel strike at 0, the other leg half a cycle behind ----
export const GAITS = {
  walk: { c: 0.5, arm: 10, torso: 3, elbow: 9, keys: [[0, 20, 3, 15], [0.08, 17, 12, 2], [0.25, 3, 6, 0], [0.42, -11, 5, -3], [0.52, -16, 22, -26], [0.62, -10, 46, -24], [0.75, 8, 50, -8], [0.88, 21, 16, 8]] },
  slow: { c: 0.42, arm: 7, torso: 6, elbow: 14, keys: [[0, 14, 3, 11], [0.1, 12, 9, 1], [0.27, 2, 5, 0], [0.43, -8, 4, -2], [0.53, -11, 16, -18], [0.64, -7, 34, -18], [0.77, 6, 38, -6], [0.89, 15, 12, 5]] },
  run: { c: 1.05, arm: 34, torso: 12, elbow: 86, keys: [[0, 30, 16, 6], [0.12, 14, 34, 0], [0.3, -24, 14, -28], [0.45, -18, 92, -40], [0.65, 32, 112, -18], [0.85, 50, 38, 0]] },
};
const catmull = (a, b, c, d, u) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
const cyc = (keys, ph) => {
  ph = ((ph % 1) + 1) % 1;
  const n = keys.length;
  let j = 0;
  for (let m = 0; m < n; m++) if (keys[m][0] <= ph) j = m;
  const k0 = keys[(j - 1 + n) % n], k1 = keys[j], k2 = keys[(j + 1) % n], k3 = keys[(j + 2) % n];
  const u = (ph - k1[0]) / ((j + 1 < n ? k2[0] : 1) - k1[0]);
  return k1.slice(1).map((_, m) => catmull(k0[m + 1], k1[m + 1], k2[m + 1], k3[m + 1], u));
};
export const gaitPose = (g, ph) => {
  const G = GAITS[g];
  const F = cyc(G.keys, ph), B = cyc(G.keys, ph + 0.5);
  const sw = Math.cos(2 * Math.PI * ph), bob = Math.cos(4 * Math.PI * ph);
  const torso = G.torso + bob * 1.1;
  const ex = g === "run" ? 16 : 9, aF = [-G.arm * sw + torso, G.elbow + Math.max(0, -sw) * ex], aB = [G.arm * sw + torso, G.elbow + Math.max(0, sw) * ex];
  const k = g === "run" ? "fist" : "open";
  return { torso, head: 2 - bob * 1.1 - (g === "run" ? 8 : 0), turn: 0, F: [F[0], Math.max(0, F[1]), F[2]], B: [B[0], Math.max(0, B[1]), B[2]], aF, aB, fF: 1, fB: 1, hF: { a: aF[0] - torso + aF[1] + 8, l: 0.95, k }, hB: { a: aB[0] - torso + aB[1] + 8, l: 0.95, k }, air: 0, ox: 0, seat: false, prop: null, gait: g, resolved: true };
};
// ground covered: integrate the planted foot backwards, sample by sample, so it never slides
const XTAB = {};
const gaitTable = (g) => {
  if (XTAB[g]) return XTAB[g];
  const N = 180, xs = [0];
  const feet = (ph) => { const S = skeleton(gaitPose(g, ph)); return { F: S.footF, B: S.footB }; };
  let prev = feet(0);
  for (let n = 1; n <= N; n++) {
    const cur = feet(n / N);
    const low = (f) => ["heel", "ball", "toe"].reduce((m, k) => (f[k][1] > f[m][1] ? k : m), "heel");
    const kF = low(prev.F), kB = low(prev.B);
    const side = prev.F[kF][1] >= prev.B[kB][1] ? "F" : "B", key = side === "F" ? kF : kB;
    xs.push(xs[n - 1] - (cur[side][key][0] - prev[side][key][0]));
    prev = cur;
  }
  return (XTAB[g] = { xs, N, D: xs[N] });
};
export const gaitX = (g, cycles) => {
  const tb = gaitTable(g);
  const n = Math.floor(cycles), fr = (cycles - n) * tb.N, k = Math.floor(fr);
  return n * tb.D + tb.xs[k] + (tb.xs[Math.min(k + 1, tb.N)] - tb.xs[k]) * (fr - k);
};

// ---- the actions: what a person does over time ----
const SALAH = [[0, "stand"], [0.45, "takbir"], [1.15, "takbir"], [1.65, "qiyam"], [3.5, "qiyam"], [4.1, "ruku"], [5.2, "ruku"], [5.75, "itidal"], [6.4, "itidal"], [6.95, "descend"], [7.45, "sujood"], [8.7, "sujood"], [9.35, "jalsa"], [10.2, "jalsa"], [10.8, "sujood"], [12, "sujood"], [12.65, "rise"], [13.3, "qiyam"]];
const CHAIR_SALAH = [[0, "sit_chair"], [0.45, "chair_takbir"], [1.15, "chair_takbir"], [1.65, "chair_qiyam"], [3.5, "chair_qiyam"], [4, "chair_ruku"], [5.1, "chair_ruku"], [5.6, "sit_chair"], [6.2, "sit_chair"], [6.7, "chair_sujood"], [7.9, "chair_sujood"], [8.45, "sit_chair"], [9.1, "sit_chair"], [9.6, "chair_sujood"], [10.8, "chair_sujood"], [11.35, "chair_qiyam"]];
const gaitAct = (g, mod) => (t, i) => { const q = gaitPose(g, t * GAITS[g].c + i * 0.37); return mod ? mod(q) : q; };
export const ACT = {
  stand: hold("stand"),
  walk: gaitAct("walk"),
  walk_slow: gaitAct("slow"),
  run: gaitAct("run"),
  carry: gaitAct("slow", (q) => ({ ...q, torso: q.torso + 16, head: q.head - 12, aF: [24, 140], aB: [18, 146], hF: { a: 150 - q.torso, l: 0.8, k: "fist" }, hB: { a: 150 - q.torso, l: 0.8, k: "fist" }, prop: "sack" })),
  jump: (t, i) => {
    const c = (((t * 0.95 + i * 0.31) % 1) + 1) % 1;
    const q = kf([[0, "stand"], [0.28, "crouch"], [0.4, "leap"], [0.58, "tuck"], [0.76, "leap"], [0.86, "crouch"], [1, "stand"]], c);
    return { ...q, air: c > 0.38 && c < 0.8 ? Math.sin(((c - 0.38) / 0.42) * Math.PI) * 70 : 0 };
  },
  salah: (t) => kf(SALAH, t > 13.3 ? 1.65 + ((t - 1.65) % 11.65) : t),
  pray_chair: (t) => kf(CHAIR_SALAH, t > 11.35 ? 1.65 + ((t - 1.65) % 9.7) : t),
  takbir: (t) => breathe(kf([[0, "stand"], [0.5, "takbir"], [1.3, "takbir"], [1.8, "qiyam"]], t), t, 0, sstep(t - 1.8)),
  qiyam: hold("qiyam"),
  ruku: hold("ruku", 0.5),
  sujood: hold("sujood", 0.4),
  sit: hold("jalsa"),
  tashahhud: hold("tashahhud"),
  tasleem: (t) => kf([[0, "tashahhud"], [0.6, "tash_r"], [1.4, "tash_r"], [1.9, "jalsa"], [2.2, "jalsa"], [2.7, "tash_l"], [3.5, "tash_l"], [4, "jalsa"]], t),
  dua: intro("stand", "dua", 0.8),
  sit_dua: intro("jalsa", "sit_dua", 0.8),
  wipe_face: (t, i) => breathe(kf([[0, "stand"], [0.7, "dua"], [2, "dua"], [2.4, "wipe1"], [3, "wipe2"], [3.5, "stand"]], t), t, i, 0.5),
  read: (t, i) => { const q = hold("read")(t, i); return { ...q, head: q.head + Math.sin(t * 2.2 + i) * 2.5 }; },
  tasbih: hold("tasbih"),
  give: intro("stand", "give", 0.7),
  open_hands: intro("stand", "open_hands", 0.8),
  hand_heart: intro("stand", "hand_heart", 0.7),
  bow_head: intro("stand", "bow_head", 1),
  sad: intro("stand", "sad", 1.2),
  look_down: intro("stand", "look_down", 1),
  lookup: intro("stand", "lookup", 1.2),
  sit_think: (t, i) => { const q = hold("sit_think")(t, i); return { ...q, head: q.head + Math.sin(t * 0.6 + i) * 3 }; },
  sit_listen: (t, i) => { const q = hold("sit_listen")(t, i); return { ...q, head: q.head + Math.max(0, Math.sin(t * 1.3 + i)) * 5 }; },
  wave: (t) => (t < 0.5 ? kf([[0, "stand"], [0.5, "wave1"]], t) : loop([[0, "wave1"], [0.32, "wave2"], [0.64, "wave1"]], t - 0.5)),
  point: intro("stand", "point", 0.6),
  reach_up: intro("stand", "reach_up", 1),
  weep: (t) => { const q = kf([[0, "sad"], [0.9, "weep"]], t); const sob = t > 0.9 ? Math.pow(Math.max(0, Math.sin(t * 7.5)), 3) * 2.2 : 0; return { ...q, torso: q.torso + sob, head: q.head + sob * 0.8 }; },
  kneel: hold("kneel"),
  plant: (t) => loop([[0, "plant1"], [0.7, "plant2"], [1.4, "plant1"]], t),
  tired: (t, i) => { const q = res("tired"), b = Math.sin(t * 5 + i); return { ...q, torso: q.torso + b * 2.2, head: q.head - b * 1.5 }; },
  sit_chair: hold("sit_chair"),
  hold: (t, i) => { const q = hold("hold")(t, i), r = Math.sin(t * 1.6 + i) * 2; return { ...q, torso: q.torso + r * 0.5, head: q.head + r }; },
  hug: intro("stand", "hug", 0.8),
  handshake: (t) => { const q = kf([[0, "stand"], [0.6, "shake"]], t); const s = t > 0.6 && t < 2 ? Math.sin((t - 0.6) * 14) * 6 * (1 - (t - 0.6) / 1.4) : 0; return { ...q, aF: [q.aF[0] + s * 0.4, q.aF[1] - s] }; },
  eat: (t) => loop([[0, "eat1"], [0.5, "eat1"], [1.1, "eat2"], [1.9, "eat2"], [2.5, "eat1"]], t),
  drink: intro("sit_listen", "drink", 0.9),
  sweep: (t) => loop([[0, "sweep1"], [0.45, "sweep2"], [0.9, "sweep1"]], t),
  cook: (t) => { const a = t * 4; return res({ ...STAND, torso: 8, head: 26, aF: ik((S) => add(S.T(70, 60), [Math.cos(a) * 12, Math.sin(a) * 4]), 0.95), hF: hd(60, 0.8, "fist"), prop: "spoon" }); },
  write: (t) => res({ ...P0.write, aF: ik((S) => S.T(84 + Math.sin(t * 2.6) * 10, 62 + Math.abs(Math.sin(t * 8)) * 2)) }),
  knock: (t) => (t < 0.5 ? kf([[0, "stand"], [0.5, "knock1"]], t) : (t - 0.5) % 2.4 < 1 ? loop([[0, "knock1"], [0.16, "knock2"], [0.32, "knock1"]], (t - 0.5) % 2.4) : res("knock1")),
  lie: hold("lie", 0.6),
  head_in_hands: (t, i) => { const q = hold("head_in_hands")(t, i); return { ...q, torso: q.torso + Math.sin(t * 0.9 + i) * 1.5 }; },
  hug_knees: (t, i) => { const q = hold("hug_knees")(t, i); return { ...q, torso: q.torso + Math.sin(t * 1.1 + i) * 3 }; },
  rise: (t) => kf([[0, "sit_listen"], [0.7, "kneel"], [1.5, "stand"]], t),
};
const GAIT_OF = { walk: "walk", walk_slow: "slow", run: "run", carry: "slow" };

// ---- a person's whole performance: "walk", "walk>dua", "walk:2>stand>lookup" (an action:seconds chain) ----
const BL = 0.45;
export const parseChain = (s) => {
  const parts = String(s || "stand").split(">").map((x) => x.trim()).filter(Boolean);
  let at = 0;
  return parts.map((p, k) => {
    const [name, d] = p.split(":");
    const dur = d ? Math.max(0.3, +d || 2) : k < parts.length - 1 ? 2 : 1e6;
    const seg = { name: ACT[name] ? name : "stand", start: at, dur };
    at += dur;
    return seg;
  });
};
export const chainNames = (s) => String(s || "stand").split(">").map((p) => p.trim().split(":")[0]).filter(Boolean);
const segX = (sg, t, i) => {
  const g = GAIT_OF[sg.name];
  if (!g || t <= sg.start) return 0;
  let u = Math.min(t - sg.start, sg.dur);
  if (t > sg.start + sg.dur) { const q = Math.min(1, (t - sg.start - sg.dur) / BL); u = sg.dur + BL * (q - (q * q) / 2); }
  const c = GAITS[g].c, ph0 = i * 0.37;
  return gaitX(g, ph0 + u * c) - gaitX(g, ph0);
};
const CHAIR_KEEP = new Set(["dua", "sit_dua", "read", "give", "open_hands", "wave", "point", "weep", "hold", "hand_heart", "eat", "drink", "write", "tasbih", "reach_up", "lookup", "look_down", "sad", "bow_head", "sit_think", "wipe_face", "pray_chair", "sit_chair", "cook", "knock", "handshake", "hug"]);
const FREE_ARMS = new Set(["stand", "walk", "walk_slow", "look_down", "sad", "lookup", "hold", "bow_head", "itidal"]);
export const motion = (spec, t, i, mid, W = {}) => {
  let s = String(spec || "stand");
  if (W.chair) s = s.split(">").map((p) => { const [n, d] = p.split(":"); const m = n === "salah" ? "pray_chair" : CHAIR_KEEP.has(n) ? n : "sit_chair"; return d ? m + ":" + d : m; }).join(">");
  if (W.slow) s = s.replace(/\bwalk\b/g, "walk_slow");
  const segs = parseChain(s);
  let k = 0;
  for (let j = 0; j < segs.length; j++) if (t >= segs[j].start) k = j;
  const at = (sg) => ACT[sg.name](Math.max(0, t - sg.start), i);
  let P = at(segs[k]);
  if (k > 0 && t - segs[k].start < BL) P = blend(at(segs[k - 1]), P, sstep((t - segs[k].start) / BL));
  const Xat = (tt) => segs.reduce((acc, sg) => acc + segX(sg, tt, i), 0);
  let X = Xat(t);
  if (segs.some((sg) => GAIT_OF[sg.name])) {
    // a walker alone crosses its spot at mid-scene; one who then stops arrives on its spot; one who sets off at the end leaves from it
    const last = segs[segs.length - 1];
    X -= Xat(GAIT_OF[last.name] ? (segs.length === 1 ? mid : last.start) : last.start + BL);
  }
  // who it is changes how it moves
  if (W.chair) P = { ...P, F: [87, 85, 0], B: [86, 84, 0], torso: Math.max(-10, Math.min(50, P.torso)), ox: 0, air: 0, seat: false, prop: P.prop === "chair" ? null : P.prop };
  const upright = Math.abs(P.F[0]) < 40 && P.F[1] < 70 && Math.abs(P.torso) < 30;
  if (W.stoop && upright) P = { ...P, torso: P.torso + W.stoop, head: P.head - W.stoop * 0.6 };
  const cradle = !!W.baby && FREE_ARMS.has(segs[k].name);
  if (cradle) { const h = res("hold"); P = { ...P, aF: h.aF, aB: h.aB, fF: h.fF, fB: h.fB, hF: h.hF, hB: h.hB }; }
  if (W.cane && P.gait) P = { ...P, aF: [12 + P.torso, 22], hF: { a: 40, l: 0.8, k: "fist" } };
  return { P, X, seg: segs[k].name, upright, cradle };
};
