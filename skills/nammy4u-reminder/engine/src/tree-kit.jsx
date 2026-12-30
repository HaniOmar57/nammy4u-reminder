// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the big tree and its soil, for the tree, the roots and the seed.
import React from "react";
import { R, random } from "./random.js";
import { blobs, f1, seq } from "./shapes.js";
import { hue, isLight, lightC, mix, pick, shadeC } from "./colours.js";
import { at, blade, crest, grow, hero, Line, pop, Tufts, wave } from "./motif-kit.jsx";

const CROWN = [
  [[540, 420, 172], [366, 486, 122], [714, 486, 122], [424, 340, 124], [656, 340, 124], [540, 276, 112], [318, 566, 74], [762, 566, 74], [540, 540, 120]],
  [[566, 396, 138], [404, 466, 92], [736, 464, 88], [452, 326, 92], [678, 322, 90], [566, 262, 84], [336, 556, 48], [772, 552, 50], [560, 520, 84]],
  [[640, 330, 58], [694, 368, 46], [596, 372, 40], [668, 286, 38], [612, 226, 40], [564, 240, 30], [646, 244, 26], [470, 318, 36], [506, 292, 28], [438, 340, 24], [420, 452, 36], [456, 474, 28], [386, 474, 22], [748, 462, 40], [710, 492, 32], [782, 496, 24], [566, 494, 38], [608, 520, 28], [528, 520, 26], [800, 566, 20], [342, 566, 20]],
].map((l) => blobs(l));
const LEAVES = [0, 1].map((g) => seq(46, (i) => { const n = i * 2 + g, a = random("ca" + n) * Math.PI * 2, r = 0.28 + random("cr" + n) * 0.64; return blade(540 + Math.cos(a) * r * 262, 430 + Math.sin(a) * r * 208, random("cd" + n) * 360, 24 + random("cl" + n) * 16, 7); }).join(" "));
const BOLE = "M470 946 Q506 920 506 800 L502 690 Q486 630 398 574 L408 562 Q480 594 516 640 Q520 560 492 470 L506 466 Q536 540 544 610 Q560 520 600 456 L612 462 Q584 540 578 636 Q610 590 680 556 L688 568 Q604 626 588 700 L584 800 Q584 920 622 946 Q592 940 574 950 Q560 940 544 952 Q524 940 508 950 Q490 942 470 946 Z";
const BOLE_L = "M556 940 Q566 860 562 760 L562 690 Q566 640 578 636 Q610 590 680 556 L688 568 Q604 626 588 700 L584 800 Q584 920 622 946 Q592 940 574 950 Q566 944 556 940 Z";
const FRUIT = [[392, 520], [474, 408], [560, 330], [636, 470], [716, 536], [690, 392], [440, 300], [548, 520], [600, 224], [330, 590], [760, 470], [508, 470]];
// the great tree, its foot at (540, 946)
export const Great = ({ t, T, k, d = 0.6, fruit = true, from = 0 }) => {
  const L = isLight(T), H = hero(T), trunk = grow(t, from, 1), sw = Math.sin(t * 0.8) * 0.9;
  const layer = (i, c, o) => <g key={i} transform={`translate(540 600) scale(${pop(t, from + 0.45 + i * 0.22, 0.9).toFixed(3)}) translate(-540 -600) rotate(${f1(sw * (1 + i * 0.35))} 540 700)`}><path d={CROWN[i]} fill={c} />{i > 0 && <path d={LEAVES[i - 1]} fill={i > 1 ? c : lightC(H, c, 0.16)} opacity="0.85" />}</g>;
  return (
    <g>
      <g transform={`translate(0 ${f1(946 * (1 - trunk))}) scale(1 ${Math.max(0.001, trunk).toFixed(3)})`}><path d={BOLE} fill={hue(H, "trunk", d)} /><path d={BOLE_L} fill={lightC(H, hue(H, "trunk", d), 0.28)} opacity="0.7" /><Line d="M530 900 Q538 820 530 740 M552 880 Q556 800 550 720 M514 860 Q518 800 514 760" c={shadeC(H, hue(H, "trunk", d), 0.35)} w={4} o={0.6} /></g>
      {layer(0, hue(H, "leafD", d))}{layer(1, hue(H, "leaf", d))}{layer(2, hue(H, "leafL", Math.max(0, d - 0.1)))}
      {fruit && FRUIT.map(([x, y], i) => { const q = pop(t, from + 1.5 + i * 0.1, 0.5); return q > 0 && <g key={i} transform={at(x + sw * 2, y, q, sw * 3)}><Line d="M0 -20 L0 -8" c={hue(H, "trunk", d)} w={3} /><circle r={13} fill={L ? "#d9643a" : mix(T.gold, "#d9643a", 0.25)} /><circle cx={4} cy={-4} r={3.4} fill="#ffffff" opacity="0.5" /></g>; })}
    </g>
  );
};
// soil in section: a grassy top edge at y, stones, darker as it goes down
export const Soil = ({ T, k, y, t }) => {
  const H = hero(T), c = hue(H, "#a9794c", 0.7), dk = shadeC(T, c, pick(T, 0.45, 0.4));
  return (
    <g>
      <defs><linearGradient id={k + "so"} gradientUnits="userSpaceOnUse" x1="0" y1={y} x2="0" y2="1090"><stop offset="0" stopColor={c} /><stop offset="1" stopColor={dk} /></linearGradient></defs>
      <path d={wave(y, 7, 160, 0.6)} fill={`url(#${k}so)`} />
      <path d={blobs(seq(24, (i) => { const r = 5 + R(k, "sr" + i) * 13; return [R(k, "sx" + i) * 1080, y + 60 + R(k, "sy" + i) * 380, r, r * 0.7]; }))} fill={lightC(H, c, 0.3)} opacity="0.5" /><path d={blobs(seq(30, (i) => [R(k, "dx" + i) * 1080, y + 40 + R(k, "dy" + i) * 420, 2.5 + R(k, "dr" + i) * 3]))} fill={dk} opacity="0.7" />
      <Line d={crest(y, 7, 160, 0.6)} c={hue(H, "leafD", 0.55)} w={16} /><Tufts T={H} k={k + "g"} t={t} y={y - 2} n={30} d={0.6} h={30} />
    </g>
  );
};
