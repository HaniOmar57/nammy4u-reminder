// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «dallah» (دلة قهوة).
import React from "react";
import { ease, f1, octa, seq } from "../shapes.js";
import { isLight, pick } from "../colours.js";
import { at, Foot, Halo, Line, metal, Motes, own, Table } from "../motif-kit.jsx";

const Pot = ({ T }) => {
  const M = metal(T), b = M.a, d = M.d, l = M.l;
  return (
    <g>
      <path d="M-64 -318 C-176 -332 -206 -206 -118 -118" fill="none" stroke={d} strokeWidth="21" strokeLinecap="round" /><path d="M-66 -322 C-168 -330 -196 -210 -122 -126" fill="none" stroke={l} strokeWidth="5" strokeLinecap="round" opacity="0.75" />
      <path d="M44 -330 C104 -326 152 -352 186 -404 Q196 -414 204 -400 C204 -318 128 -236 40 -236 Z" fill={b} /><path d="M40 -236 C128 -236 204 -318 204 -400 Q200 -410 194 -408 C190 -334 120 -262 40 -258 Z" fill={d} opacity="0.6" />
      <path d="M-78 0 L78 0 L58 -28 L-58 -28 Z" fill={d} /><path d="M-58 -28 C-152 -60 -152 -166 -50 -218 L50 -218 C152 -166 152 -60 58 -28 Z" fill={b} /><path d="M-58 -28 C-152 -60 -152 -166 -50 -218 L-18 -218 C-104 -166 -104 -62 -24 -28 Z" fill={d} opacity="0.55" /><path d="M66 -194 C122 -158 122 -88 72 -50 C96 -92 96 -156 50 -196 Z" fill={l} opacity="0.8" />
      <path d="M-50 -218 C-38 -250 -52 -292 -72 -330 L72 -330 C52 -292 38 -250 50 -218 Z" fill={b} /><path d="M-50 -218 C-38 -250 -52 -292 -72 -330 L-38 -330 C-22 -292 -14 -250 -20 -218 Z" fill={d} opacity="0.55" />
      <path d="M-76 -330 L76 -330 C66 -376 20 -384 12 -428 L0 -474 L-12 -428 C-20 -384 -66 -376 -76 -330 Z" fill={b} /><path d="M-76 -330 C-66 -376 -20 -384 -12 -428 L0 -474 L-2 -428 C-6 -384 -36 -372 -40 -330 Z" fill={d} opacity="0.5" /><circle cx={0} cy={-482} r={11} fill={l} />
      <path d="M-82 -342 L82 -342 L82 -328 L-82 -328 Z M-54 -226 L54 -226 L54 -212 L-54 -212 Z" fill={l} /><path d={seq(7, (i) => octa(-87 + i * 29, -124 + (1 - ((i - 3) / 3) ** 2) * 11, 11)).join(" ")} fill={d} /><Line d="M-120 -146 Q0 -120 120 -146 M-122 -102 Q0 -74 122 -102" c={d} w={4} o={0.8} />
    </g>
  );
};
const Finjan = ({ x, y, s = 1, T, full = 1 }) => {
  const c = own(T, "#fdf8ec", 0.5), g = own(T, "#d3993f", 0.5), b = own(T, "#3f8a82", 0.4);
  return <g transform={at(x, y, s)}><Foot x={2} y={0} rx={56} ry={8} o={0.2} /><path d="M-56 -78 C-54 -28 -34 -4 -20 0 L20 0 C34 -4 54 -28 56 -78 Z" fill={c} /><path d="M-56 -78 C-54 -28 -34 -4 -20 0 L0 0 C-18 -10 -34 -34 -34 -78 Z" fill="#7a5a36" opacity="0.18" /><path d="M-54 -58 Q0 -46 54 -58 L51 -42 Q0 -30 -51 -42 Z" fill={b} /><path d={seq(5, (i) => octa(-38 + i * 19, -47 + (1 - ((i - 2) / 2) ** 2) * 5, 6)).join(" ")} fill={g} /><ellipse cx={0} cy={-78} rx={56} ry={12} fill={c} stroke={g} strokeWidth="4" />{full > 0.02 && <ellipse cx={0} cy={f1(-70 - 6 * full)} rx={f1(34 + 13 * full)} ry={f1(5 + 4 * full)} fill={own(T, "#b0742f", 0.5)} />}</g>;
};
const Steam = ({ x, y, h = 200, t, T, k, n = 3, w = 10, o = 1 }) => {
  const c = pick(T, "#a89a84", T.text);
  return (
    <g opacity={o}>
      <defs><linearGradient id={k + "stm"} gradientUnits="userSpaceOnUse" x1="0" y1={y} x2="0" y2={y - h}><stop offset="0" stopColor={c} stopOpacity="0" /><stop offset="0.25" stopColor={c} stopOpacity={pick(T, 0.5, 0.34)} /><stop offset="1" stopColor={c} stopOpacity="0" /></linearGradient></defs>
      {seq(n, (i) => { const p = seq(13, (j) => { const u = j / 12; return `${f1(x + (i - (n - 1) / 2) * 26 + Math.sin(u * 6 - t * 1.8 + i * 1.7) * (5 + u * 17))} ${f1(y - u * h * (0.8 + 0.2 * Math.sin(i * 2.4)))}`; }); return <path key={i} d={"M" + p.join(" L")} fill="none" stroke={`url(#${k}stm)`} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />; })}
    </g>
  );
};
const DATE_AT = [[-62, -8, 12], [-14, -4, -10], [36, -6, 8], [74, -12, -16], [-40, -34, -12], [8, -34, 14], [52, -36, -8], [-12, -60, 6], [26, -60, -14]];
const Dallah = ({ t, T, k }) => {
  const L = isLight(T), M = metal(T), u = Math.max(0, t - 0.35) % 6.4, tilt = 27 * (ease(u / 0.9) - ease((u - 2.7) / 0.9)), r = (tilt * Math.PI) / 180, s = 1.12, up = tilt * 2.1, bx = 372, by = 868 - up, tx = bx + s * (200 * Math.cos(r) + 402 * Math.sin(r)), ty = by + s * (200 * Math.sin(r) - 402 * Math.cos(r)), a = ease((u - 0.85) / 0.35), z = ease((u - 2.45) / 0.4), cup = 856, lv = cup - 78, cof = own(T, "#b0742f", 0.55), full = t < 6.4 ? ease((u - 1) / 1.6) : 1;
  const X = (q) => tx + (cup + 4 - tx) * Math.sqrt(q), Y = (q) => ty + (lv + 14 - ty) * q;
  return (
    <g>
      <Halo T={T} k={k} x={500} y={560} r={520} /><Table T={T} y={820} />
      <Foot x={378} y={872} rx={150 - tilt * 1.5} ry={17} o={0.24 - tilt * 0.004} />
      <g transform="translate(140 862)"><Foot x={0} y={6} rx={122} ry={13} o={0.2} /><path d="M-118 -26 Q-100 4 -50 6 L50 6 Q100 4 118 -26 Z" fill={own(T, "#fdf8ec", 0.4)} /><ellipse cx={0} cy={-26} rx={118} ry={17} fill={own(T, "#fdf8ec", 0.4)} stroke={own(T, "#3f8a82", 0.4)} strokeWidth="5" />{DATE_AT.map(([x, y, q], i) => { const c = own(T, ["#7d4220", "#96562b", "#6a3519"][i % 3], 0.45); return <g key={i} transform={`translate(${x} ${y - 22}) rotate(${q}) scale(0.86)`}><ellipse rx={32} ry={18} fill={c} /><path d="M-30 -5 C-22 16 24 18 31 4 C26 23 -24 22 -30 -5 Z" fill="#2a1208" opacity="0.3" /><path d="M-20 -8 Q0 -16 20 -9 Q2 -10 -20 -8 Z" fill="#ffdcae" opacity="0.7" /></g>; })}</g>
      {a > 0.02 && z < 0.98 && <path d={`M${seq(9, (i) => { const q = z + (a - z) * (i / 8); return `${f1(X(q) - 4.5)} ${f1(Y(q))}`; }).join(" L")} L${seq(9, (i) => { const q = z + (a - z) * (1 - i / 8); return `${f1(X(q) + 4.5)} ${f1(Y(q))}`; }).join(" L")} Z`} fill={cof} />}
      <Finjan x={860} y={872} s={1.16} T={T} full={full} /><Finjan x={994} y={858} s={0.86} T={T} full={0} />
      <Steam x={860} y={772} h={190} t={t} T={T} k={k + "c"} o={full} />
      <g transform={`translate(${bx} ${f1(by)}) rotate(${f1(tilt)}) scale(${s})`}><Pot T={T} /></g>
      <Motes T={T} k={k} t={t} y={800} w={820} h={600} n={16} o={0.5} />
    </g>
  );
};

export default Dallah;
