// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: geometry helpers (stars, easing).
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const ease = (x) => { const v = clamp01(x); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
export const easeOut = (x) => 1 - Math.pow(1 - clamp01(x), 3);

// a star with n points: outer radius R, inner radius r, first point at angle rot (radians)
export const starPath = (cx, cy, n, R, r, rot = -Math.PI / 2) => {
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
