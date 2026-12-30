// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: geometry helpers (stars, arches, easing), shared by the drawings and the film.
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const ease = (x) => { const v = clamp01(x); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
export const easeOut = (x) => 1 - Math.pow(1 - clamp01(x), 3);
// a star with n points: outer radius R, inner radius r, first point at angle rot (radians)
const starPath = (cx, cy, n, R, r, rot = -Math.PI / 2) => {
  let d = "";
  for (let i = 0; i < n * 2; i++) {
    const a = rot + (i * Math.PI) / n;
    const rr = i % 2 === 0 ? R : r;
    d += (i === 0 ? "M" : "L") + (cx + rr * Math.cos(a)).toFixed(2) + " " + (cy + rr * Math.sin(a)).toFixed(2) + " ";
  }
  return d + "Z";
};
// the eight-pointed star made of two squares ({8/2})
export const octa = (cx, cy, R, rot = 0) => starPath(cx, cy, 8, R, R * 0.7654, rot - Math.PI / 2);
// a four-pointed twinkle
export const twinkle = (cx, cy, R) => starPath(cx, cy, 4, R, R * 0.28);
export const W = 1080;
// a pointed arch from x1 to x2, standing on yBase, springing at ySpring, apex at yApex
export const archPath = (x1, x2, yBase, ySpring, yApex) => {
  const m = (x1 + x2) / 2, w = (x2 - x1) / 2;
  return `M${x1} ${yBase} L${x1} ${ySpring} C${x1} ${ySpring - w * 0.9} ${m - w * 0.25} ${yApex + w * 0.25} ${m} ${yApex} C${m + w * 0.25} ${yApex + w * 0.25} ${x2} ${ySpring - w * 0.9} ${x2} ${ySpring} L${x2} ${yBase}`;
};
export const deg = (a) => (a * Math.PI) / 180;
// circles joined in one path
export const blobs = (list) => list.map(([x, y, r, ry = r]) => `M${f1(x - r)} ${f1(y)} A${f1(r)} ${f1(ry)} 0 1 0 ${f1(x + r)} ${f1(y)} A${f1(r)} ${f1(ry)} 0 1 0 ${f1(x - r)} ${f1(y)} Z`).join(" ");
export const box = (x, y, w, h) => `M${f1(x)} ${f1(y)} L${f1(x + w)} ${f1(y)} L${f1(x + w)} ${f1(y + h)} L${f1(x)} ${f1(y + h)} Z`;
export const f1 = (n) => (Math.round(n * 10) / 10).toString();
export const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
