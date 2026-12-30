// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «web» (بيت عنكبوت).
import React from "react";
import { R } from "../random.js";
import { blobs, clamp01, deg, f1, seq } from "../shapes.js";
import { hue, isLight, mix, pick } from "../colours.js";
import { blade, dim, grow, Halo, hero, Line, lit, own } from "../motif-kit.jsx";

const Web = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), cx = 548, cy = 484, th = L ? "#8f8068" : mix(T.text, T.sky[1], 0.2), wood = hue(H, "trunk", 0.62), wd = dim(wood, 0.25), wl = lit(wood, pick(T, 0.25, 0.12)), gust = Math.max(0, Math.sin(t * 0.9 - 0.6)) ** 3, p = grow(t, 0, 1.4), cutI = 3, broke = clamp01((t - 2.4) / 0.6);
  const ang = [-96, -64, -34, -4, 30, 62, 92, 124, 154, 186, 216, 244], tie = [374, 414, 512, 446, 498, 440, 392, 470, 452, 412, 470, 410], R0 = [330, 352, 392, 404, 392, 350, 330, 366, 392, 384, 380, 340];
  const tip = (i, r) => { const a = deg(ang[i]), u = r / tie[i], w = (Math.sin(t * 2.3 + i * 0.7) * 5 + gust * 46) * u * (1 - u) * 3.4; return [cx + Math.cos(a) * r + w, cy + Math.sin(a) * r + w * 0.25]; };
  const rings = seq(9, (j) => { const r = (j + 1.4) / 10; return seq(12, (i) => { const m = (i + 1) % 12; if (broke > 0 && (i === cutI || m === cutI) && j > 3) return ""; const [x0, y0] = tip(i, R0[i] * r), [x1, y1] = tip(m, R0[m] * r), mx = (x0 + x1) / 2, my = (y0 + y1) / 2; return `M${f1(x0)} ${f1(y0)} Q${f1(mx + (cx - mx) * 0.13)} ${f1(my + (cy - my) * 0.13)} ${f1(x1)} ${f1(y1)}`; }).join(" "); });
  const dew = seq(30, (i) => { const a = Math.floor(R(k, "da" + i) * 12), r = 0.25 + R(k, "dr" + i) * 0.7; if (broke > 0 && a === cutI) return null; const [x, y] = tip(a, R0[a] * r); return [x, y, 4 + R(k, "ds" + i) * 5]; }).filter(Boolean), sy = 640 + Math.sin(t * 0.8) * 36, [ex, ey] = tip(cutI, tie[cutI]), hang = Math.sin(t * 2.6) * 14;
  const leaf = (list, l, w, sp) => list.map(([x, y, a], i) => blade(x, y, a + Math.sin(t * sp + i) * 4 + gust * 8, l, w)).join(" ");
  return (
    <g>
      <Halo T={T} k={k} x={600} y={420} r={560} />
      <path d="M850 40 C930 90 990 170 1006 300 C1022 440 1000 560 1010 700 C1018 800 1040 900 1090 1000 L1060 1030 C1000 940 984 820 978 700 C972 560 992 440 974 310 C958 200 910 130 830 90 Z" fill={wood} /><path d="M1006 300 C1022 440 1000 560 1010 700 C1018 800 1040 900 1090 1000 L1076 1014 C1020 900 1002 800 996 700 C988 560 1008 440 1006 300 Z" fill={wd} opacity="0.7" />
      <path d="M100 930 C260 880 420 900 560 868 C680 842 800 836 1000 800 L1004 822 C820 862 700 872 570 900 C430 930 280 916 120 972 Z" fill={wood} /><Line d="M160 926 C300 896 430 912 560 884" c={wl} w={5} o={0.6} />
      <path d="M-90 180 C60 160 120 120 260 96 C420 70 560 104 700 60 C820 26 920 60 1170 0 L1170 60 C960 100 860 80 720 110 C580 142 430 116 280 140 C170 158 150 210 130 330 C112 470 96 640 128 940 L150 1130 L20 1130 C40 900 10 700 30 520 C44 380 30 260 -90 250 Z" fill={wood} /><path d="M130 330 C112 470 96 640 128 940 L150 1130 L90 1130 C70 900 60 640 84 440 C96 330 120 230 200 170 C150 220 140 270 130 330 Z" fill={wd} opacity="0.7" /><Line d="M260 118 C420 92 560 124 700 82 M40 520 C54 640 44 800 60 960" c={wd} w={6} o={0.6} />
      <path d={leaf([[300, 92, -30], [380, 82, 12], [610, 84, -18], [780, 48, 24], [890, 52, -10], [1010, 44, 30], [128, 420, 80], [112, 600, 100], [118, 760, 84], [1008, 330, 64], [1006, 600, 80], [330, 900, 10], [640, 866, 30], [860, 830, -14]], 74, 20, 1.3)} fill={hue(H, "leaf", 0.6)} /><path d={leaf([[340, 88, -8], [560, 96, 170], [700, 78, 160], [840, 50, 176], [122, 480, 62], [112, 680, 70], [990, 470, 118], [1002, 700, 50], [440, 896, -24], [760, 846, 176]], 62, 17, 1.5)} fill={hue(H, "leafL", 0.55)} />
      <Line d={ang.map((_, i) => { if (i === cutI && broke > 0) { const [x, y] = tip(i, 150); return `M${cx} ${cy} L${f1(x)} ${f1(y)} Q${f1(x + 30)} ${f1(y + 60 * broke)} ${f1(x + 10 + Math.sin(t * 3) * 12)} ${f1(y + 150 * broke)}`; } const [x, y] = tip(i, tie[i] * p); return `M${cx} ${cy} L${f1(x)} ${f1(y)}`; }).join(" ")} c={th} w={3} o={0.95} />
      {rings.map((d, j) => { const q = grow(t, 0.35 + j * 0.12, 0.5); return q > 0 && d && <Line key={j} d={d} c={th} w={2.6} o={f1(q * 8.5) / 10} />; })}
      {broke > 0 && <Line d={`M${f1(ex)} ${f1(ey)} Q${f1(ex - 26)} ${f1(ey + 70 * broke)} ${f1(ex - 8 + hang)} ${f1(ey + 170 * broke)}`} c={th} w={3} />}
      <path d={blobs(dew)} fill={own(T, "#a9d8e4", 0.55)} opacity={f1(grow(t, 1.3, 0.8) * 9.5) / 10} /><path d={blobs(dew.map(([x, y, r]) => [x + r * 0.3, y - r * 0.35, r * 0.34]))} fill="#ffffff" opacity={f1(grow(t, 1.3, 0.8) * 9.5) / 10} />
      <g transform={`translate(${f1(742 + gust * 30 + Math.sin(t * 1.4) * 6)} ${f1(sy)})`}><Line d={`M${f1(-gust * 30)} ${f1(104 - sy)} L0 -20`} c={th} w={2.6} o={0.9} /><Line d={[-1, 1].map((q) => [[-12, -34, -16, -56, 6], [-2, -40, -4, -60, 20], [8, -38, 14, -54, 40], [14, -26, 30, -36, 54]].map(([a, b, c, d, e]) => `M0 ${a * 0.6} Q${q * -b} ${c - 6} ${q * -d} ${e}`).join(" ")).join(" ")} c={own(T, "#4a3a30", pick(T, 0.25, 0.7))} w={4.6} /><path d={blobs([[0, 12, 18, 22], [0, -13, 11, 11]])} fill={own(T, "#5a4438", pick(T, 0.3, 0.8))} /><path d={blobs([[5, 5, 5, 8]])} fill={own(T, "#c98a5a", 0.4)} opacity="0.7" /></g>
    </g>
  );
};

export default Web;
