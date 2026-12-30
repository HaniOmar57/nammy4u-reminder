// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the colours of things. What each thing looks like in the film's theme, near and far, by night and by day.
import { clamp01 } from "./shapes.js";

const hx = (c) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const made = new Map();
export const mix = (a, b, f) => {
  const key = a + b + f;
  let v = made.get(key);
  if (!v) {
    const A = hx(a), B = hx(b);
    v = "#" + A.map((q, i) => Math.round(q + (B[i] - q) * clamp01(f)).toString(16).padStart(2, "0")).join("");
    if (made.size > 6000) made.clear();
    made.set(key, v);
  }
  return v;
};
const lum = (c) => { const [r, g, b] = hx(c); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };
export const isLight = (T) => lum(T.sky[1]) > 0.55;
// natural colours
export const HUES = {
  cream: "#f2e4c4", plaster: "#ead3a8", peach: "#e8bf94", rose: "#dba98a", olive: "#cbcb9c", blue: "#b4cbc8", stone: "#d8c8a4", stoneD: "#b7a47e",
  mud: "#d9ae7a", mudD: "#c6925f", brick: "#c58560", roof: "#bf6a43", roofD: "#9c5233",
  wood: "#b28150", woodD: "#7f563a", trunk: "#8d6444", iron: "#54504c",
  leaf: "#86a65b", leafD: "#5c8043", leafL: "#abc477", olives: "#93a27a", grass: "#aabf75", grassD: "#859f55", hill: "#b3c394", hillD: "#93a974",
  earth: "#d4b583", sand: "#e9cf9b", sandD: "#d3b27a", road: "#a49b8d", curb: "#d9cdb5", snow: "#fbf8f1", mount: "#a7afa3",
  water: "#86bdc6", waterD: "#5a9bab", glass: "#9cc1c4", sky: "#cfe4e2", dome: "#5a9a93", teal: "#4f8f86", green: "#3f7a5c", red: "#b5532f", wine: "#8a3b2e", gold: "#e0b25a", navy: "#46627c", plum: "#9c6f86", white: "#fbf6ea",
};
export const INK = "#4a3323";
// c as it looks under a coloured light m
const lit2 = new Map();
const under = (c, m) => {
  const key = c + m;
  let v = lit2.get(key);
  if (!v) { const A = hx(c), M = hx(m); v = "#" + A.map((q, i) => Math.round((q * M[i]) / 255).toString(16).padStart(2, "0")).join(""); if (lit2.size > 4000) lit2.clear(); lit2.set(key, v); }
  return v;
};
// outside: far things fade into the horizon, near things are rich. In the dark themes everything stands in the moonlight of the theme
export const hue = (T, name, d = 0.7) => {
  const c = HUES[name] || name;
  if (!isLight(T)) return mix(mix(T.sky[2], under(c, mix(T.sky[2], T.soft, 0.4)), 0.3 + 0.7 * clamp01(d / 0.65)), T.deep, 0.12 + 0.36 * d);
  const own = mix(c, T.sky[2], 0.08);
  return d < 0.7 ? mix(mix(T.sky[2], T.sky[1], 0.35), own, 0.24 + 0.76 * (d / 0.7)) : mix(own, INK, (d - 0.7) * 0.5);
};
// inside: furniture and walls keep their own colour, dimmed when the room is lit by a lamp at night. d = how deep in the shade
export const inn = (T, name, d = 0.4) => {
  const c = HUES[name] || name;
  return isLight(T) ? mix(mix(c, T.sky[2], 0.08), INK, d * 0.16) : mix(under(c, mix(mix(T.sky[2], T.soft, 0.45), "#c9a070", 0.55)), T.deep, 0.16 + 0.42 * d);
};
export const shadeC = (T, c, f = 0.18) => mix(c, isLight(T) ? INK : T.deep, f);
export const lightC = (T, c, f = 0.25) => mix(c, isLight(T) ? "#ffffff" : T.gold, isLight(T) ? f : f * 0.4);
export const pick = (T, light, dark) => (isLight(T) ? light : dark);
