// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the bodies of the people as plain math, with no drawing. True proportions (about 7.5 heads tall),
// joint angles, inverse kinematics for every hand that must touch something (the knees in ruku, the ground in sujood,
// the chest in qiyam, the face in weeping), gait cycles whose planted foot never slides, the actions built from them,
// and the way a body follows an action: joint after joint, then the cloth. figures.jsx draws what this computes.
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
  const br = q.br || 0, nb = T(3, L.torso + 2 + br), na = q.torso + q.head * 0.35;
  const nt = add(nb, [Math.sin(na * R) * L.neck, -Math.cos(na * R) * L.neck]);
  const ha = q.torso + q.head;
  const headC = sub(nt, rot([-4 * hs, 18 * hs], ha));
  const leg = ([th, kn, fa]) => { const k = dirv(th, L.thigh); const a = add(k, dirv(th - kn, L.shin)); return { k, a, foot: footOf(a, fa) }; };
  const lF = leg(q.F), lB = leg(q.B);
  const sh = T(-3, L.torso - 8 + br);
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
const STAND = { torso: 1, head: 2, F: [3, 2, 0], B: [-3, 2, 0], aF: [5, 14], aB: [0, 12], anchor: "toe" };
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
  wave1: { ...STAND, head: -4, aF: ik((S) => add(S.headC, [31, -20]), 0.95), hF: hd(208, 0.95) },
  wave2: { ...STAND, head: -2, aF: ik((S) => add(S.headC, [68, -12]), 0.95), hF: hd(146, 0.95) },
  reach_up: { ...STAND, head: -26, aF: ik((S) => add(S.sh, [50, -112])), aB: ik((S) => add(S.sh, [36, -114])), hF: hd(188), hB: hd(184) },
  weep: { ...STAND, torso: 12, head: 30, aF: ik((S) => add(S.headC, [20, 24]), 0.8), aB: ik((S) => add(S.headC, [14, 26]), 0.8), hF: hd(176, 0.9), hB: hd(178, 0.9) },
  hold: { ...STAND, head: 20, aF: ik((S) => S.T(38, 62), 0.9), aB: ik((S) => S.T(32, 66), 0.9), hF: hd(70, 0.8), hB: hd(74, 0.8) },
  hug: { ...STAND, torso: 6, head: 10, aF: ik((S) => S.T(76, 86)), aB: ik((S) => S.T(68, 90)), hF: hd(66), hB: hd(62) },
  // to hold a small child he bends down to him
  hug_low: { torso: 43, head: 2, F: [21, 31, 0], B: [7, 27, 0], aF: ik((S) => add(S.sh, [50, 90])), aB: ik((S) => add(S.sh, [56, 76])), hF: hd(58), hB: hd(54), anchor: "toe" },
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
  // kissing a parent's hand, and sitting by a phone that does not ring
  kiss_hand: { torso: 16, head: 14, ...JALSA, aF: ik((S) => add(S.headC, [40, 34]), 0.9), aB: ik((S) => add(S.headC, [32, 38]), 0.9), hF: hd(112, 0.8), hB: hd(108, 0.8) },
  give_hand: { torso: 8, head: 22, ...CHAIR, aF: ik((S) => S.T(104, 74)), aB: ik((S) => add(S.knB, [-24, -12])), hF: hd(84, 0.9), hB: hd(84, 0.95) },
  wait_call: { torso: 8, head: 32, ...CHAIR, aF: ik((S) => S.T(66, 62), 0.95), aB: ik((S) => add(S.knB, [-24, -12])), hF: hd(118, 0.8, "fist"), hB: hd(84, 0.95) },
  write: { torso: 16, head: 30, ...CHAIR, aF: ik((S) => S.T(80, 62)), aB: ik((S) => S.T(66, 64)), hF: hd(100, 0.8, "fist"), hB: hd(96, 0.8) },
  chair_takbir: { torso: 2, head: 6, ...CHAIR, ...earHands },
  chair_qiyam: { torso: 2, head: 16, ...CHAIR, ...chestHands },
  chair_ruku: { torso: 26, head: 12, ...CHAIR, ...onKnees(-6, -12) },
  chair_sujood: { torso: 46, head: 22, ...CHAIR, ...onKnees(4, -6) },
  // wudu, a phone, patting a child's head, clearing harm off the road, refusing, giving a gift, pouring water
  wudu1: { torso: 22, head: 18, F: [8, 10, 0], B: [-2, 8, 0], aF: ik((S) => S.T(84, 46)), aB: ik((S) => S.T(78, 42)), hF: hd(82, 0.9), hB: hd(80, 0.9), prop: "tap", anchor: "toe" },
  wudu2: { torso: 24, head: 20, F: [8, 10, 0], B: [-2, 8, 0], aF: ik((S) => add(S.headC, [22, 24]), 0.85), aB: ik((S) => add(S.headC, [16, 27]), 0.85), hF: hd(176, 0.9), hB: hd(178, 0.9), prop: "tap", anchor: "toe" },
  wudu3: { torso: 22, head: 22, F: [8, 10, 0], B: [-2, 8, 0], aF: ik((S) => S.T(66, 58), 0.95), aB: ik((S) => S.T(88, 48)), hF: hd(70, 0.85), hB: hd(88, 0.9), prop: "tap", anchor: "toe" },
  wudu4: { torso: 22, head: 22, F: [8, 10, 0], B: [-2, 8, 0], aF: ik((S) => S.T(46, 52), 0.9), aB: ik((S) => S.T(88, 48)), hF: hd(64, 0.85), hB: hd(88, 0.9), prop: "tap", anchor: "toe" },
  // on the way between the tap and the face the hands pass near the chest, not through the tap
  wudu5: { torso: 18, head: 16, F: [8, 10, 0], B: [-2, 8, 0], aF: ik((S) => S.T(44, 62), 0.85), aB: ik((S) => S.T(38, 60), 0.85), hF: hd(120, 0.9), hB: hd(122, 0.9), prop: "tap", anchor: "toe" },
  // sitting up: knees first, the hands push the ground behind him
  wake1: { torso: -44, head: 20, F: [134, 112, 6], B: [128, 110, 6], aF: ik((S, g) => [S.sh[0] - 6, g - 12]), aB: ik((S, g) => [S.sh[0] - 14, g - 12]), hF: hd(-60, 0.9), hB: hd(-60, 0.9), seat: true, anchor: "hip" },
  phone1: { ...STAND, torso: 5, head: 34, aF: ik((S) => S.T(56, 66), 0.95), aB: ik((S) => S.T(24, 46), 0.85), hF: hd(122, 0.8, "fist"), hB: hd(80, 0.8) },
  pat1: { ...STAND, torso: 7, head: 24, aF: ik((S) => add(S.sh, [88, 58])), hF: hd(86, 0.95), aB: ik((S) => S.T(18, 70), 0.8), hB: hd(110, 0.8) },
  pat2: { ...STAND, torso: 7, head: 25, aF: ik((S) => add(S.sh, [74, 66])), hF: hd(70, 0.95), aB: ik((S) => S.T(18, 70), 0.8), hB: hd(110, 0.8) },
  pick1: { torso: 72, head: 4, F: [82, 112, 0], B: [58, 112, -30], aF: ik((S, g) => [S.sh[0] + 34, g - 16]), aB: ik((S) => add(S.knF, [-8, -14]), 0.9), hF: hd(26, 0.9), hB: hd(40), prop: "twig_down", anchor: "toe" },
  pick2: { torso: 70, head: 2, F: [82, 112, 0], B: [58, 112, -30], aF: ik((S, g) => [S.sh[0] + 34, g - 30]), aB: ik((S) => add(S.knF, [-8, -14]), 0.9), hF: hd(26, 0.8, "fist"), hB: hd(40), prop: "twig", anchor: "toe" },
  pick3: { ...STAND, torso: 2, head: 20, aF: ik((S) => S.T(56, 48), 0.95), hF: hd(96, 0.8, "fist"), prop: "twig" },
  refuse1: { ...STAND, torso: -3, head: 2, aF: ik((S) => add(S.sh, [92, -4])), hF: hd(172, 1), aB: ik((S) => S.T(16, 72), 0.8), hB: hd(120, 0.8) },
  refuse2: { ...STAND, torso: -4, head: 5, aF: ik((S) => add(S.sh, [100, -8])), hF: hd(166, 1), aB: ik((S) => S.T(16, 72), 0.8), hB: hd(120, 0.8) },
  gift1: { ...STAND, head: 18, aF: ik((S) => S.T(48, 50), 0.95), aB: ik((S) => S.T(42, 48), 0.95), hF: hd(88, 0.9), hB: hd(88, 0.9), prop: "present" },
  gift2: { ...STAND, torso: 6, head: 10, aF: ik((S) => S.T(86, 60)), aB: ik((S) => S.T(80, 58)), hF: hd(94, 0.9), hB: hd(94, 0.9), prop: "present" },
  pour1: { ...STAND, torso: 6, head: 20, aF: ik((S) => S.T(66, 46)), aB: ik((S) => S.T(46, 26), 0.95), hF: hd(80, 0.8, "fist"), hB: hd(84, 0.9), prop: "jug" },
  pour2: { ...STAND, torso: 13, head: 26, aF: ik((S) => S.T(76, 58)), aB: ik((S) => S.T(70, 34), 0.95), hF: hd(80, 0.8, "fist"), hB: hd(90, 0.9), prop: "jug" },
  stretch: { torso: -4, head: -12, ...CROSS, aF: ik((S) => add(S.sh, [30, -112])), aB: ik((S) => add(S.sh, [8, -114])), hF: hd(186, 0.9, "fist"), hB: hd(182, 0.9, "fist") },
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

// resolve a pose: solve its arms once, so poses can be blended as plain numbers. anc: how firmly the back toes keep the spot
const TOE = skeleton({ torso: STAND.torso, head: STAND.head, F: STAND.F, B: STAND.B }).footB.toe[0];
const resolve = (p) => {
  const q = { torso: p.torso ?? 0, head: p.head ?? 0, turn: p.turn ?? 0, F: [...(p.F || STAND.F)], B: [...(p.B || STAND.B)], air: p.air ?? 0, br: 0, anc: p.anchor === "toe" ? 1 : 0, ox: 0, seat: !!p.seat, prop: p.prop || null, gait: null, resolved: true };
  const S0 = skeleton({ ...q, aF: [0, 0], aB: [0, 0] });
  const gy = lowest(S0, q, 1, false);
  for (const s of ["F", "B"]) {
    const a = p["a" + s] || STAND["a" + s];
    if (Array.isArray(a)) { q["a" + s] = [...a]; q["f" + s] = 1; }
    else { q["f" + s] = a.fore; q["a" + s] = solveArm(S0.sh, a.at(S0, gy), a.fore, a.bend, q.torso); }
  }
  const S = skeleton(q);
  for (const s of ["F", "B"]) { const h = p["h" + s]; q["h" + s] = h ? { ...h } : { a: S["fa" + s] + 8, l: 1, k: "open" }; }
  return q;
};
const CACHE = new Map();
export const res = (p) => {
  if (typeof p !== "string") return p.resolved ? p : resolve(p);
  if (!CACHE.has(p)) CACHE.set(p, resolve(P0[p] || P0.stand));
  return CACHE.get(p);
};
// f may go a little below 0: the small move back before a move forward
export const blend = (a, b, f) => {
  if (f === 0) return a;
  if (f >= 1) return b;
  const leg = (x, y) => [mix(x[0], y[0], f), mix(x[1], y[1], f), mixA(x[2], y[2], f)];
  const arm = (x, y) => [mixA(x[0], y[0], f), mixA(x[1], y[1], f)];
  const hand = (x, y) => ({ a: mixA(x.a, y.a, f), l: mix(x.l, y.l, f), k: f < 0.5 ? x.k : y.k });
  const pick = (k) => (f < 0.5 ? a[k] : b[k]);
  return { torso: mix(a.torso, b.torso, f), head: mix(a.head, b.head, f), turn: mix(a.turn, b.turn, f), F: leg(a.F, b.F), B: leg(a.B, b.B), aF: arm(a.aF, b.aF), aB: arm(a.aB, b.aB), fF: mix(a.fF, b.fF, f), fB: mix(a.fB, b.fB, f), hF: hand(a.hF, b.hF), hB: hand(a.hB, b.hB), air: mix(a.air, b.air, f), br: mix(a.br, b.br, f), anc: mix(a.anc, b.anc, f), ox: mix(a.ox, b.ox, f), seat: pick("seat"), prop: pick("prop"), gait: pick("gait"), resolved: true };
};
// wind: how far he draws back before he goes (a gesture starts from its opposite); prayer and sorrow have none
const kf = (frames, t, wind = 0) => {
  if (t <= frames[0][0]) return res(frames[0][1]);
  for (let j = 0; j < frames.length - 1; j++) {
    const [t0, a] = frames[j], [t1, b] = frames[j + 1];
    if (t < t1) { const u = (t - t0) / (t1 - t0); return blend(res(a), res(b), sstep(u) - (wind && j === 0 ? wind * Math.sin(Math.PI * Math.min(1, u / 0.4)) : 0)); }
  }
  return res(frames[frames.length - 1][1]);
};
const loop = (frames, t) => { const per = frames[frames.length - 1][0]; return kf(frames, ((t % per) + per) % per); };
// a breath lifts the shoulders and opens the back a little
const breathe = (q, t, i, amp = 1) => {
  if (!amp) return q;
  const b = Math.sin(t * 1.75 + i * 1.3);
  return { ...q, br: b * 1.3 * amp, torso: q.torso - b * 0.5 * amp, head: q.head + Math.sin(t * 1.75 + i * 1.3 + 0.8) * 0.8 * amp, aF: [q.aF[0], q.aF[1] + b * 1.1 * amp], aB: [q.aB[0], q.aB[1] + b * 0.9 * amp] };
};
const hold = (name, amp = 1) => (t, i) => breathe(res(name), t, i, amp);
const intro = (from, to, d, amp = 1, wind = 0) => (t, i) => breathe(kf([[0, from], [d, to]], t, wind), t, i, amp * sstep(t / d - 0.5));

// ---- gaits: per leg [phase, thigh, knee bend, foot angle], heel strike at 0, the other leg half a cycle behind. c: strides a second ----
export const GAITS = {
  walk: { c: 0.76, arm: 17, torso: 3, elbow: 13, keys: [[0, 20, 3, 15], [0.08, 17, 12, 2], [0.25, 3, 6, 0], [0.42, -11, 5, -3], [0.52, -16, 22, -26], [0.62, -9, 50, -22], [0.75, 10, 56, -2], [0.88, 22, 24, 11], [0.95, 22, 9, 14]] },
  slow: { c: 0.58, arm: 9, torso: 6, elbow: 16, keys: [[0, 14, 3, 11], [0.1, 12, 9, 1], [0.27, 2, 5, 0], [0.43, -8, 4, -2], [0.53, -11, 17, -18], [0.64, -5, 39, -15], [0.77, 9, 46, 1], [0.88, 17, 25, 9], [0.95, 17, 10, 11]] },
  run: { c: 1.24, arm: 36, torso: 11, elbow: 86, up: 13, keys: [[0, 25, 18, 6], [0.12, 11, 32, 0], [0.31, -20, 13, -27], [0.45, -16, 86, -40], [0.65, 30, 108, -16], [0.85, 43, 42, 2]] },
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
// pace: 1 as written, less for shorter and slower steps
export const gaitPose = (g, ph, pace = 1) => {
  const G = GAITS[g], amp = Math.pow(pace, 0.45), leg = (l) => [2 + (l[0] - 2) * amp, Math.max(0, l[1] * (0.35 + 0.65 * amp)), l[2] * amp];
  const F = leg(cyc(G.keys, ph)), B = leg(cyc(G.keys, ph + 0.5));
  const sw = Math.cos(2 * Math.PI * ph), bob = Math.cos(4 * Math.PI * ph);
  const torso = G.torso + bob * 1.2;
  const ex = g === "run" ? 16 : 12, arm = G.arm * amp, aF = [-arm * sw + torso, G.elbow + Math.max(0, -sw) * ex], aB = [arm * sw + torso, G.elbow + Math.max(0, sw) * ex];
  const k = g === "run" ? "fist" : "open", fly = G.up ? (((ph * 2) % 1) + 1) % 1 : 0;
  return { torso, head: 2 - bob * 1.6 - (g === "run" ? 8 : 0), turn: 0, F, B, aF, aB, fF: 1, fB: 1, hF: { a: aF[0] - torso + aF[1] + 8, l: 0.95, k }, hB: { a: aB[0] - torso + aB[1] + 8, l: 0.95, k }, air: fly > 0.62 ? G.up * amp * Math.sin(((fly - 0.62) / 0.38) * Math.PI) : 0, br: 0, anc: 0, ox: 0, seat: false, prop: null, gait: g, resolved: true };
};
// ground covered in one stride: the planted foot integrated backwards, so it never slides; a runner in the air keeps his speed
const STRIDE = {};
const strideOf = (g, pace = 1) => {
  const id = g + pace;
  if (STRIDE[id]) return STRIDE[id];
  const N = 180;
  let prev = feet(skeleton(gaitPose(g, 0, pace))), d = 0, m = 0;
  for (let n = 1; n <= N; n++) { const q = gaitPose(g, n / N, pace), cur = feet(skeleton(q)), k = down(prev); if (!q.air) { d -= cur[k][0] - prev[k][0]; m++; } prev = cur; }
  return (STRIDE[id] = (d * N) / m);
};
const feet = (S) => [S.footF.heel, S.footF.ball, S.footF.toe, S.footB.heel, S.footB.ball, S.footB.toe];
const down = (p) => { let k = 0; for (let j = 1; j < 6; j++) if (p[j][1] > p[k][1] + 1e-6) k = j; return k; };

// ---- the actions: what a person means to do over time ----
const SALAH = [[0, "stand"], [0.45, "takbir"], [1.15, "takbir"], [1.65, "qiyam"], [3.5, "qiyam"], [4.1, "ruku"], [5.2, "ruku"], [5.75, "itidal"], [6.4, "itidal"], [6.95, "descend"], [7.45, "sujood"], [8.7, "sujood"], [9.35, "jalsa"], [10.2, "jalsa"], [10.8, "sujood"], [12, "sujood"], [12.65, "rise"], [13.3, "qiyam"]];
const CHAIR_SALAH = [[0, "sit_chair"], [0.45, "chair_takbir"], [1.15, "chair_takbir"], [1.65, "chair_qiyam"], [3.5, "chair_qiyam"], [4, "chair_ruku"], [5.1, "chair_ruku"], [5.6, "sit_chair"], [6.2, "sit_chair"], [6.7, "chair_sujood"], [7.9, "chair_sujood"], [8.45, "sit_chair"], [9.1, "sit_chair"], [9.6, "chair_sujood"], [10.8, "chair_sujood"], [11.35, "chair_qiyam"]];
const gaitAct = (g, mod) => (t, i, sg) => { const q = gaitPose(g, sg.ph + paced(sg, t) * sg.c, sg.pace); return mod ? mod(q) : q; };
// the first step gathers speed and the last one gives it up
const paced = (sg, t) => {
  const a = sg.soft || 0, on = (x) => (x < a ? (x * x) / (2 * a) : x - a / 2);
  if (t <= sg.dur || !sg.out) return on(t);
  const q = Math.min(1, (t - sg.dur) / sg.out);
  return on(sg.dur) + sg.out * (q - (q * q) / 2);
};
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
  dua: intro("stand", "dua", 0.75),
  sit_dua: intro("jalsa", "sit_dua", 0.75),
  wipe_face: (t, i) => breathe(kf([[0, "stand"], [0.7, "dua"], [2, "dua"], [2.4, "wipe1"], [3, "wipe2"], [3.5, "stand"]], t), t, i, 0.5),
  read: (t, i) => { const q = hold("read")(t, i); return { ...q, head: q.head + Math.sin(t * 2.2 + i) * 2.5 }; },
  tasbih: hold("tasbih"),
  give: intro("stand", "give", 0.6, 1, 0.09),
  open_hands: intro("stand", "open_hands", 0.65, 1, 0.09),
  hand_heart: intro("stand", "hand_heart", 0.6, 1, 0.05),
  bow_head: intro("stand", "bow_head", 0.9),
  sad: intro("stand", "sad", 1.1),
  look_down: intro("stand", "look_down", 0.9),
  lookup: intro("stand", "lookup", 0.9, 1, 0.1),
  sit_think: (t, i) => { const q = hold("sit_think")(t, i); return { ...q, head: q.head + Math.sin(t * 0.6 + i) * 3 }; },
  sit_listen: (t, i) => { const q = hold("sit_listen")(t, i); return { ...q, head: q.head + Math.max(0, Math.sin(t * 1.3 + i)) * 5 }; },
  wave: (t) => (t < 0.45 ? kf([[0, "stand"], [0.45, "wave1"]], t, 0.08) : loop([[0, "wave1"], [0.3, "wave2"], [0.6, "wave1"]], t - 0.45)),
  point: intro("stand", "point", 0.5, 1, 0.1),
  reach_up: intro("stand", "reach_up", 0.85, 1, 0.06),
  weep: (t) => { const q = kf([[0, "sad"], [0.8, "weep"]], t); const sob = t > 0.9 ? Math.pow(Math.max(0, Math.sin(t * 7.5)), 3) * (0.55 + 0.45 * Math.sin(t * 1.1)) : 0; return { ...q, br: sob * 2.4, torso: q.torso + sob * 2, head: q.head + sob * 1.8 }; },
  kneel: hold("kneel"),
  plant: (t) => loop([[0, "plant1"], [0.7, "plant2"], [1.4, "plant1"]], t),
  tired: (t, i) => { const q = res("tired"), b = Math.sin(t * 5 + i); return { ...q, br: b * 2, torso: q.torso + b * 2.2, head: q.head - b * 1.5 }; },
  sit_chair: hold("sit_chair"),
  kiss_hand: intro("jalsa", "kiss_hand", 0.9, 0.4),
  give_hand: intro("sit_chair", "give_hand", 0.7, 0.4),
  // looks at the phone, lifts the head a little, then goes back to it
  wait_call: (t, i) => { const q = hold("wait_call", 0.7)(t, i); return { ...q, head: q.head - 20 * sstep(Math.sin(t * 0.9 - 0.8) * 1.6) }; },
  hold: (t, i) => { const q = hold("hold")(t, i), r = Math.sin(t * 1.6 + i) * 2; return { ...q, torso: q.torso + r * 0.5, head: q.head + r }; },
  hug: intro("stand", "hug", 0.7, 1, 0.05),
  hug_low: intro("stand", "hug_low", 0.9),
  // @ is how far the other man's hand is: 1 = at arm's length
  handshake: (t, i, sg) => { const q = kf([[0, "stand"], [0.5, sg.pace < 1 ? { ...P0.shake, aF: ik((S) => S.T(110 * sg.pace, 52)) } : "shake"]], t, 0.08); const s = t > 0.6 && t < 2 ? Math.sin((t - 0.6) * 13) * 8 * (1 - (t - 0.6) / 1.4) : 0; return { ...q, aF: [q.aF[0] + s * 0.4, q.aF[1] - s] }; },
  eat: (t) => loop([[0, "eat1"], [0.5, "eat1"], [1.1, "eat2"], [1.9, "eat2"], [2.5, "eat1"]], t),
  drink: intro("sit_listen", "drink", 0.8),
  sweep: (t) => loop([[0, "sweep1"], [0.45, "sweep2"], [0.9, "sweep1"]], t),
  cook: (t) => { const a = t * 4; return res({ ...STAND, torso: 8, head: 26, aF: ik((S) => add(S.T(70, 60), [Math.cos(a) * 12, Math.sin(a) * 4]), 0.95), hF: hd(60, 0.8, "fist"), prop: "spoon" }); },
  write: (t) => res({ ...P0.write, aF: ik((S) => S.T(84 + Math.sin(t * 2.6) * 10, 62 + Math.abs(Math.sin(t * 8)) * 2)) }),
  knock: (t) => (t < 0.45 ? kf([[0, "stand"], [0.45, "knock1"]], t, 0.06) : (t - 0.45) % 2.4 < 0.96 ? loop([[0, "knock1"], [0.16, "knock2"], [0.32, "knock1"]], (t - 0.45) % 2.4) : res("knock1")),
  lie: hold("lie", 0.6),
  head_in_hands: (t, i) => { const q = hold("head_in_hands")(t, i); return { ...q, torso: q.torso + Math.sin(t * 0.9 + i) * 1.5 }; },
  hug_knees: (t, i) => { const q = hold("hug_knees")(t, i); return { ...q, torso: q.torso + Math.sin(t * 1.1 + i) * 3 }; },
  // takes water in his hands, washes his face, then his arm up to the elbow
  wudu: (t) => { const w = t - 0.7; return t < 0.7 ? kf([[0, "stand"], [0.7, "wudu1"]], t) : loop([[0, "wudu1"], [0.8, "wudu1"], [1.15, "wudu5"], [1.55, "wudu2"], [2.3, "wudu2"], [2.65, "wudu5"], [3, "wudu1"], [3.6, "wudu1"], [4.1, "wudu3"], [4.6, "wudu4"], [5.1, "wudu3"], [5.6, "wudu4"], [6.2, "wudu1"]], w); },
  phone: (t, i) => { const q = intro("stand", "phone1", 0.7)(t, i), s = Math.max(0, Math.sin(t * 2.4 + i)) ** 4; return { ...q, head: q.head + Math.sin(t * 0.5 + i) * 1.5, hF: { ...q.hF, a: q.hF.a + s * 7 } }; },
  pat_head: (t) => (t < 0.8 ? kf([[0, "stand"], [0.8, "pat1"]], t) : loop([[0, "pat1"], [0.75, "pat2"], [1.5, "pat1"]], t - 0.8)),
  pick_up: (t, i) => breathe(kf([[0, "stand"], [1, "pick1"], [1.6, "pick1"], [1.7, "pick2"], [2.6, "pick3"]], t), t, i, sstep(t - 2.5)),
  refuse: (t) => (t < 0.55 ? kf([[0, "stand"], [0.55, "refuse1"]], t, 0.08) : loop([[0, "refuse1"], [0.5, "refuse2"], [1, "refuse1"], [2.6, "refuse1"]], t - 0.55)),
  give_gift: (t, i) => breathe(kf([[0, "gift1"], [0.5, "gift1"], [1.2, "gift2"]], t, 0.06), t, i, sstep(t - 1.1)),
  pour: (t, i) => breathe(kf([[0, "pour1"], [0.4, "pour1"], [1.1, "pour2"]], t), t, i, 0.6),
  wake: (t, i) => breathe(kf([[0, "lie"], [0.7, "lie"], [1.4, "wake1"], [2.1, "sit_listen"], [2.4, "sit_listen"], [3, "stretch"], [3.7, "stretch"], [4.4, "sit_listen"]], t), t, i, 0.6),
  rise: (t) => kf([[0, "sit_listen"], [0.7, "kneel"], [1.5, "stand"]], t),
};
export const GAIT_OF = { walk: "walk", walk_slow: "slow", run: "run", carry: "slow" };

// ---- a person's whole performance: "walk", "walk>dua", "walk:2>stand>lookup" (an action:seconds chain) ----
export const parseChain = (s) => {
  const parts = String(s || "stand").split(">").map((x) => x.trim()).filter(Boolean);
  let at = 0;
  return parts.map((p, k) => {
    const [act, d] = p.split(":"), [name, pace] = act.split("@");
    const dur = d ? Math.max(0.3, +d || 2) : k < parts.length - 1 ? 2 : 1e6;
    const seg = { name: ACT[name] ? name : "stand", start: at, dur, pace: Math.max(0.4, Math.min(1, +pace || 1)) };
    at += dur;
    return seg;
  });
};
const CHAIR_KEEP = new Set(["dua", "sit_dua", "read", "give", "open_hands", "wave", "point", "weep", "hold", "hand_heart", "eat", "drink", "write", "tasbih", "reach_up", "lookup", "look_down", "sad", "bow_head", "sit_think", "wipe_face", "pray_chair", "sit_chair", "cook", "knock", "handshake", "hug", "hug_low", "give_hand", "wait_call", "phone", "pat_head", "refuse", "give_gift"]);
const FREE_ARMS = new Set(["stand", "walk", "walk_slow", "look_down", "sad", "lookup", "hold", "bow_head", "itidal"]);
// a baby stays in the arms when its mother sits down too
const CRADLES = new Set([...FREE_ARMS, "sit_chair", "sit_listen", "rise"]);
// where each action leaves the body: on the floor, on a chair, lying; the rest stand
const FLOOR = new Set(["sit", "tashahhud", "tasleem", "sit_dua", "read", "tasbih", "sit_think", "sit_listen", "eat", "drink", "head_in_hands", "hug_knees", "sujood", "kiss_hand", "wake"]);
const ON_CHAIR = new Set(["sit_chair", "give_hand", "wait_call", "write", "pray_chair"]);
const levelOf = (n) => (n === "lie" ? "lie" : FLOOR.has(n) ? "floor" : ON_CHAIR.has(n) ? "chair" : "up");
// small people take quicker steps
const quick = (W) => Math.min(1.3, Math.max(1, Math.sqrt(1.42 / (W.s || 1.42))));
export const gaitSpeed = (name, W) => strideOf(GAIT_OF[name]) * GAITS[GAIT_OF[name]].c * quick(W);

// the plan: how long each change takes, and steps timed so that a walk starts on a lifted foot and ends on a planted one
const planOf = (spec, i, W) => {
  let s = String(spec || "stand");
  if (W.chair) s = s.split(">").map((p) => { const [n, d] = p.split(":"); const m = n === "salah" ? "pray_chair" : CHAIR_KEEP.has(n) ? n : "sit_chair"; return d ? m + ":" + d : m; }).join(">");
  if (W.slow) s = s.replace(/\bwalk\b/g, "walk_slow");
  const segs = parseChain(s);
  segs.forEach((sg, k) => {
    const a = k > 0 ? segs[k - 1] : null, b = segs[k + 1], g = GAIT_OF[sg.name];
    const la = a && levelOf(a.name), lb = levelOf(sg.name);
    sg.mix = !a ? 0 : Math.min(sg.dur, W.chair ? 0.5 : la !== lb ? (la === "lie" || lb === "lie" ? 1.2 : la === "chair" || lb === "chair" ? 0.8 : 1.15) : la === "up" ? 0.5 : 0.6);
    // from standing to the floor and back, the body goes through one knee
    sg.via = a && !W.chair && ((la === "up" && lb === "floor") || (la === "floor" && lb === "up")) ? "kneel" : null;
    if (a && GAIT_OF[a.name] && !g) a.out = sg.mix;
    if (!g) return;
    sg.c = GAITS[g].c * quick(W) * Math.pow(sg.pace, 0.55);
    const goes = a && GAIT_OF[a.name], stops = b && !GAIT_OF[b.name];
    if (a && !goes) sg.soft = sg.mix;
    const from = goes ? a.ph + paced(a, a.dur) * a.c : a ? 0.2 : null, len = sg.dur - (sg.soft || 0) / 2;
    if (from !== null && !stops) sg.ph = from;
    else if (from === null && !stops) sg.ph = i * 0.37;
    else if (from === null) sg.ph = 0.22 + (i % 2) * 0.5 - len * sg.c;
    else { const half = Math.max(1, Math.round((len * sg.c + from - 0.22) / 0.5)); sg.ph = from; sg.c = (0.22 + half * 0.5 - from) / len; }
  });
  return segs;
};

// ---- how a body follows what it means to do ----
// The poses say where he wants to be; a real body gets there in waves: the legs and back first, then the shoulder, the
// elbow, the hand, and the cloth last. Each joint is a damped spring running after its pose, so starts, stops and loops
// overlap and settle by themselves. It runs from the first moment in fixed steps and is kept, so moment t is always the
// same moment: what the preview shows is what the export writes.
const DT = 1 / 60;
//            torso | near leg  | far leg   | head | near arm | far arm  | hands
const SPEED = [15,    15, 15, 15, 15, 15, 15, 11,    15, 12.5,  13.5, 11,  10.5, 9.5];
const SETTLE = [1,    1, 1, 1,    1, 1, 1,    0.8,   0.85, 0.72, 0.85, 0.72, 0.62, 0.62];
// [how quick, 1 = no swing past the end]: prayer, dua and sorrow come to rest softly
const FEEL = {
  salah: [1.1, 1], pray_chair: [1.1, 1], takbir: [1, 1], qiyam: [1, 1], ruku: [1, 1], sujood: [1, 1], sit: [1, 1], tashahhud: [1, 1], tasleem: [1, 1],
  dua: [0.95, 1], sit_dua: [0.95, 1], wipe_face: [1.1, 1], bow_head: [0.8, 1], sad: [0.75, 1], look_down: [0.85, 1], weep: [1.6, 1], read: [1, 1], tasbih: [1, 1], lie: [0.9, 1], kiss_hand: [0.9, 1], give_hand: [0.9, 1],
  walk: [1.7], walk_slow: [1.6], carry: [1.7], run: [2.4], jump: [1.9], knock: [2.6], handshake: [2], sweep: [1.4], cook: [1.7], write: [1.7], tired: [1.3], eat: [1.1], wake: [0.9, 1], pat_head: [1.1, 1], pick_up: [1.2, 1], pour: [1, 1], wudu: [1.2, 1],
};
// how much he shifts his weight and looks about while he waits. A man in prayer does not
const LIFE = { stand: 1, lookup: 0.8, look_down: 0.6, sad: 0.5, bow_head: 0.35, hand_heart: 0.5, give: 0.7, open_hands: 0.7, point: 0.6, wave: 0.7, hold: 0.8, reach_up: 0.5, knock: 0.6, dua: 0.35, sit_dua: 0.3, sit_listen: 0.8, sit_think: 0.6, sit_chair: 0.8, read: 0.4, tasbih: 0.4, wait_call: 0.6, kneel: 0.4, head_in_hands: 0.3, hug_knees: 0.3, eat: 0.4, drink: 0.5, cook: 0.5, give_hand: 0.4, phone: 0.7, refuse: 0.5, give_gift: 0.6, pour: 0.3 };
const hash = (n) => { let h = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
// a slow wander between -1 and 1 that never repeats, different for each person
const wander = (seed, t) => { const n = Math.floor(t), a = hash(seed * 7919 + n), b = hash(seed * 7919 + n + 1); return (a + (b - a) * sstep(t - n)) * 2 - 1; };
const read = (q) => [q.torso, q.F[0], q.F[1], q.F[2], q.B[0], q.B[1], q.B[2], q.head, q.aF[0], q.aF[1], q.aB[0], q.aB[1], q.hF.a, q.hB.a];
const near = (v, m) => Math.max(-m, Math.min(m, v));

// what he means to do at t
const aimAt = (segs, t, i, W) => {
  let k = 0;
  for (let j = 0; j < segs.length; j++) if (t >= segs[j].start) k = j;
  const sg = segs[k], prev = segs[k - 1], at = (x) => ACT[x.name](Math.max(0, t - x.start), i, x);
  const u = k > 0 && sg.mix > 0 ? (t - sg.start) / sg.mix : 1;
  let P = at(sg), foot = null;
  if (u < 1) {
    const a = at(prev), f = sstep(u), go = !!GAIT_OF[sg.name], went = !!GAIT_OF[prev.name];
    // the foot that is not carrying him leaves the ground on its way
    if (go !== went) { const w = go ? sg : prev; foot = (((w.ph + paced(w, go ? 0 : w.dur) * w.c) % 1) + 1) % 1 < 0.5 ? "B" : "F"; }
    else if (sg.via === "kneel" || sg.name === "kneel") foot = "F";
    if (sg.via) { const m = res(sg.via); P = blend(blend(a, m, f), blend(m, P, f), f); } else P = blend(a, P, f);
    if (foot) { const k = Math.sin(Math.PI * Math.min(1, u / 0.85)); P = { ...P, [foot]: [P[foot][0] + 9 * k, P[foot][1] + 24 * k, P[foot][2] + 4 * k] }; }
  }
  // who it is changes how it moves
  if (W.chair) P = { ...P, F: [87, 85, 0], B: [86, 84, 0], torso: Math.max(-10, Math.min(50, P.torso)), anc: 0, air: 0, seat: false, prop: P.prop === "chair" ? null : P.prop };
  const upright = Math.abs(P.F[0]) < 40 && P.F[1] < 70 && Math.abs(P.torso) < 30;
  if (W.stoop && upright) P = { ...P, torso: P.torso + W.stoop, head: P.head - W.stoop * 0.6 };
  const cradle = !!W.baby && CRADLES.has(sg.name);
  if (cradle) { const h = res("hold"); P = { ...P, aF: h.aF, aB: h.aB, fF: h.fF, fB: h.fB, hF: h.hF, hB: h.hB }; }
  // a sack over the shoulder is held at its neck with the near hand
  if (W.sack && FREE_ARMS.has(sg.name)) P = { ...P, aF: [30, 136], fF: 0.96, hF: { a: 158 - P.torso, l: 0.8, k: "fist" } };
  if (W.cane && P.gait) P = { ...P, aF: [12 + P.torso, 22], hF: { a: 40, l: 0.8, k: "fist" } };
  const walks = !!GAIT_OF[sg.name] || (u < 1 && !!GAIT_OF[prev.name]);
  // sitting down on a chair and getting up from it: the feet stay and the hips travel
  const seats = !W.chair && !walks && u < 1 && levelOf(sg.name) !== levelOf(prev.name) && (ON_CHAIR.has(sg.name) || ON_CHAIR.has(prev.name));
  return { P, seg: sg.name, upright, cradle, walks, seats };
};

// one more step of his performance
const step = (tr) => {
  const n = tr.f.length, t = n * DT, { i, W } = tr, a = aimAt(tr.segs, t, i, W), first = n === 0;
  let q = a.P;
  tr.life += ((a.walks ? 0 : LIFE[a.seg] || 0) - tr.life) * (first ? 1 : 0.035);
  if (tr.life > 0.01) {
    const w = tr.life, id = i * 10 + tr.seed, dx = a.upright && !W.chair ? w * 4.5 * wander(id + 1, t * 0.34) : 0, tilt = -Math.asin(dx / 180) / R;
    q = { ...q, torso: q.torso - dx * 0.24 + w * 0.9 * wander(id + 2, t * 0.45), head: q.head + w * 4 * wander(id + 3, t * 0.55), F: [q.F[0] + tilt, q.F[1], q.F[2]], B: [q.B[0] + tilt, q.B[1], q.B[2]], aF: [q.aF[0] + w * 1.4 * wander(id + 4, t * 0.6), q.aF[1]], aB: [q.aB[0] + w * 1.4 * wander(id + 5, t * 0.6), q.aB[1]] };
  }
  const aim = read(q), [sp, calm = 0] = FEEL[a.seg] || [1];
  if (first) { tr.aim = aim; tr.v = [...aim]; tr.d = aim.map(() => 0); }
  const { v, d } = tr;
  for (let j = 0; j < 14; j++) {
    const to = (tr.aim[j] += wrap(aim[j] - tr.aim[j]));
    if (a.walks && j > 0 && j < 7) { d[j] = first ? 0 : (to - v[j]) / DT; v[j] = to; continue; }
    const w = SPEED[j] * sp, c = 2 * Math.max(SETTLE[j], calm) * w, h = DT / 2;
    for (let m = 0; m < 2; m++) { d[j] = (d[j] + h * w * w * (to - v[j])) / (1 + h * c); v[j] += h * d[j]; }
  }
  const P = { ...q, torso: v[0], F: [v[1], v[2], v[3]], B: [v[4], v[5], v[6]], head: v[7], aF: [v[8], v[9]], aB: [v[10], v[11]], hF: { ...q.hF, a: v[12] }, hB: { ...q.hB, a: v[13] } };
  // the back toes keep the spot; while he walks, the planted foot carries him and never slides
  const S = skeleton(P), pts = feet(S);
  P.ox = P.anc * (TOE - S.footB.toe[0]);
  if (a.walks && P.air > 0) tr.X += tr.fast * DT;
  else if ((a.walks || a.seats) && !first) { const g = tr.ox + tr.pts[tr.down][0] - (P.ox + pts[tr.down][0]); tr.X += g; if (a.walks) tr.fast += (g / DT - tr.fast) * 0.2; }
  tr.pts = pts; tr.down = down(pts); tr.ox = P.ox;
  // cloth: the hem trails the hips, what is on the head and shoulders trails the shoulders; both swing past when he stops
  const hip = tr.X + P.ox, sh = hip + S.sh[0];
  if (first) { tr.hip = hip; tr.sh = sh; }
  const vh = (hip - tr.hip) / DT, vs = (sh - tr.sh) / DT;
  tr.hip = hip; tr.sh = sh;
  const spring = (s, to, w, z) => { const h = DT / 2; for (let m = 0; m < 2; m++) { s[1] = (s[1] + h * w * w * (to - s[0])) / (1 + 2 * h * z * w); s[0] += h * s[1]; } return s[0]; };
  const hem = spring(tr.hem, near(-vh * 0.05, 13), 8.5, 0.3), sway = spring(tr.sway, near(-vs * 0.011, 1.8) + 0.22 * wander(i * 10 + tr.seed + 6, t * 0.7), 7.5, 0.3);
  tr.held = P.prop && P.prop === tr.prop ? tr.held + DT : 0; tr.prop = P.prop;
  tr.f.push({ P, held: tr.held, X: tr.X, seg: a.seg, upright: a.upright, cradle: a.cradle, hem: [hem, -Math.abs(hem) * 0.2], sway });
};
const TRACKS = new Map();
const trackOf = (spec, i, W) => {
  const id = [spec, i, W.s, W.chair, W.slow, W.stoop, W.baby, W.sack, W.cane].join("|");
  let tr = TRACKS.get(id);
  if (tr) { TRACKS.delete(id); TRACKS.set(id, tr); return tr; }
  if (TRACKS.size >= 24) TRACKS.delete(TRACKS.keys().next().value);
  const segs = planOf(spec, i, W), last = segs[segs.length - 1], w = segs.reduce((x, s, k) => (GAIT_OF[s.name] ? k : x), -1);
  // a walker alone crosses its spot at mid-scene; one who then stops arrives on its spot; one who sets off at the end leaves from it
  const c = W.chair ? -1 : segs.findIndex((x) => ON_CHAIR.has(x.name)), sat = c < 0 ? null : segs[c].start + segs[c].mix + 0.6;
  const spot = c > 0 ? sat : w < 0 ? null : GAIT_OF[last.name] ? (segs.length === 1 ? "mid" : last.start) : segs[w + 1].start + segs[w + 1].mix + 0.1;
  tr = { segs, i, W, spot, sat, fast: 0, prop: null, held: 0, seed: Math.floor(hash(String(spec).length * 31 + Math.round((W.s || 1) * 100)) * 90) * 100, life: 0, X: 0, hem: [0, 0], sway: [0, 0], f: [] };
  TRACKS.set(id, tr);
  return tr;
};
const sample = (tr, t) => {
  const x = Math.max(0, t) / DT, n = Math.floor(x + 1e-4), f = x - n;
  while (tr.f.length <= n + 1) step(tr);
  const A = tr.f[n];
  if (f < 1e-3) return A;
  const B = tr.f[n + 1];
  return { ...A, P: blend(A.P, B.P, f), held: A.held + (B.held > A.held ? f * DT : 0), X: mix(A.X, B.X, f), hem: [mix(A.hem[0], B.hem[0], f), mix(A.hem[1], B.hem[1], f)], sway: mix(A.sway, B.sway, f) };
};
// chair: how far behind his hips the chair stands (it waits for him and stays when he leaves), or null
export const motion = (spec, t, i, mid, W = {}) => {
  const tr = trackOf(spec, i, W), m = sample(tr, t), chair = tr.sat === null ? null : sample(tr, tr.sat).X - m.X - m.P.ox;
  return { ...m, chair, X: tr.spot === null ? m.X : m.X - sample(tr, tr.spot === "mid" ? mid : tr.spot).X };
};
export const CHAIR_LOW = lowest(skeleton(res("sit_chair")), res("sit_chair"), 1, false);
