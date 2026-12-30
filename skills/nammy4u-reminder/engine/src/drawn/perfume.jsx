// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «perfume» (قارورة عطر).
import React from "react";
import { random } from "../random.js";
import { blobs, box, f1, octa, seq } from "../shapes.js";
import { isLight, pick } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { around, Foot, grow, Halo, Line, metal, Motes, own, petal, pop, Table } from "../motif-kit.jsx";

// a bottle of perfume and its scent
const Perfume = ({ t, T, k }) => {
  const M = metal(T), L = isLight(T), gl = own(T, "#e9c9a0", 0.45), oil = own(T, "#c9772f", 0.5), oilL = own(T, "#eeb05e", 0.55), gd = own(T, "#a86e3e", 0.32), p = pop(t, 0, 0.9), sm = L ? "#c79a62" : "#ffe3b0", wob = Math.sin(t * 1.7) * 4;
  const vap = (i) => { const n = 20, top = 70 + i * 40, pts = seq(n, (j) => { const u = j / (n - 1), y = 330 - (330 - top) * u; return [540 + (i - 1) * 150 * u * u + Math.sin(u * 6.4 - t * 1.4 + i * 2) * (6 + 60 * u), y, 3 + 24 * Math.sin(Math.PI * Math.min(1, u * 1.06))]; }); return `M${pts.map(([x, y, w]) => `${f1(x - w)} ${f1(y)}`).join(" L")} L${pts.slice().reverse().map(([x, y, w]) => `${f1(x + w)} ${f1(y)}`).join(" L")} Z`; };
  return (
    <g>
      <Halo T={T} k={k} y={540} r={500} /><Table T={T} y={856} c="#8d5a3c" />
      <defs><linearGradient id={k + "vp"} gradientUnits="userSpaceOnUse" x1="0" y1="330" x2="0" y2="70"><stop offset="0" stopColor={sm} stopOpacity={L ? 0.55 : 0.4} /><stop offset="1" stopColor={sm} stopOpacity="0" /></linearGradient><clipPath id={k + "bc"}><path d="M486 470 C400 500 336 590 350 700 C360 800 430 880 540 884 C650 880 720 800 730 700 C744 590 680 500 594 470 Z" /></clipPath></defs>
      {[0, 1, 2].map((i) => <path key={i} d={vap(i)} fill={`url(#${k}vp)`} opacity={f1(grow(t, 0.8 + i * 0.25, 1.4) * 10) / 10} />)}
      <Foot x={548} y={894} rx={210} ry={20} o={0.26} />
      <g transform={`translate(540 884) scale(${f1(p * 1000) / 1000}) translate(-540 -884)`}>
        <path d="M486 470 C400 500 336 590 350 700 C360 800 430 880 540 884 C650 880 720 800 730 700 C744 590 680 500 594 470 Z" fill={gl} />
        <g clipPath={`url(#${k}bc)`}><path d={`M330 ${f1(622 + wob)} Q440 ${f1(606 - wob)} 540 ${f1(622)} T750 ${f1(622 - wob)} L750 900 L330 900 Z`} fill={oil} /><path d={`M330 ${f1(622 + wob)} Q440 ${f1(606 - wob)} 540 622 T750 ${f1(622 - wob)} L750 640 Q640 ${f1(652 - wob)} 540 640 T330 640 Z`} fill={oilL} /><path d="M340 560 Q330 800 470 890 L330 900 Z" fill={gd} opacity="0.5" /><Glow id={k + "ol"} color="#ffe0a0" cx={600} cy={740} r={170} o={0.7} />
          <path d={blobs(seq(8, (i) => { const u = (t * 0.22 + i / 8) % 1; return [430 + random(k + "b" + i) * 220, 870 - u * 230, 3 + (i % 3) * 2]; }))} fill="#fff2d0" opacity="0.7" /></g>
        <Line d="M668 560 C704 610 712 680 696 752" c="#ffffff" w={13} o={0.65} /><path d="M486 470 C400 500 336 590 350 700 C360 800 430 880 540 884 C650 880 720 800 730 700 C744 590 680 500 594 470 Z" fill="none" stroke={M.d} strokeWidth="5" opacity="0.7" />
        <path d={octa(540, 722, 78)} fill={M.d} /><path d={octa(540, 722, 70)} fill={M.a} /><path d={octa(540, 722, 48)} fill={own(T, "#2f6d64", 0.45)} /><path d={around(8, 540, 722, 0, 0, (x, y, a) => petal(540, 722, a, 40, 9)).join(" ")} fill={M.l} />
        <path d="M478 424 L602 424 L594 480 L486 480 Z" fill={M.a} /><path d="M478 424 L512 424 L514 480 L486 480 Z" fill={M.d} opacity="0.6" /><path d={box(470, 412, 140, 18)} fill={M.l} />
        <path d="M540 312 C498 332 482 372 500 412 L580 412 C598 372 582 332 540 312 Z" fill={M.a} /><path d="M540 312 C498 332 482 372 500 412 L520 412 C510 372 516 338 540 312 Z" fill={M.d} opacity="0.6" /><Line d="M562 344 Q576 370 570 398" c={M.l} w={7} /><circle cx={540} cy={306} r={13} fill={M.l} />
      </g>
      {seq(5, (i) => { const x = [250, 304, 812, 868, 770][i], y = [884, 906, 900, 878, 912][i], a = [-50, 20, 40, -20, 80][i]; return <path key={i} d={petal(x, y, a, 44, 16)} fill={own(T, i % 2 ? "#e2857a" : "#d9695f", 0.4)} />; })}
      <Motes T={T} k={k} t={t} y={420} w={480} h={380} n={20} c={pick(T, "#e9b45a", "#ffe3b0")} />
    </g>
  );
};

export default Perfume;
