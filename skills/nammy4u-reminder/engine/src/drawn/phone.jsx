// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «phone» (جوال وإشعارات).
import React from "react";
import { box, easeOut, f1, octa, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { arNum, at, Foot, Halo, Line, own } from "../motif-kit.jsx";

const APPS = [["#cf5647", 0], ["#4f9a5e", 1], ["#4f7fae", 2], ["#d9a43e", 3], ["#8a6aa8", 4], ["#3f8a82", 5]];
const Glyph = ({ i }) => [<path key="a" d="M0 12 C-4 8 -17 -1 -17 -9 C-17 -18 -6 -20 0 -11 C6 -20 17 -18 17 -9 C17 -1 4 8 0 12 Z" fill="#fff" />, <path key="b" d="M-16 -12 L16 -12 L16 8 L-2 8 L-10 16 L-10 8 L-16 8 Z" fill="#fff" />, <path key="c" d="M-17 -11 L17 -11 L17 11 L-17 11 Z M-17 -11 L0 4 L17 -11 L13 -11 L0 0 L-13 -11 Z" fillRule="evenodd" fill="#fff" />, <path key="d" d="M-11 -15 L15 0 L-11 15 Z" fill="#fff" />, <path key="e" d="M-15 -8 L-8 -8 L-4 -14 L4 -14 L8 -8 L15 -8 L15 12 L-15 12 Z M7 2 A7 7 0 1 0 -7 2 A7 7 0 1 0 7 2 Z" fillRule="evenodd" fill="#fff" />, <path key="f" d="M-10 6 C-12 -14 12 -14 10 6 L14 10 L-14 10 Z M-4 13 L4 13 L0 17 Z" fill="#fff" />][i];
const Phone = ({ t, T, k }) => {
  const L = isLight(T), body = own(T, "#2b3440", 0.45), edge = own(T, "#5a6672", 0.4), scr = L ? "#eef3f1" : mix(T.sky[2], "#cfe0e4", 0.28), card = L ? "#ffffff" : mix(T.sky[2], "#ffffff", 0.42), ln = mix(card, "#33413c", 0.36), step = 0.42, cnt = Math.floor(Math.max(0, t - 0.5) / step) + 1, last = (Math.max(0, t - 0.5) % step) / step, on = t > 0.5, buzz = on && last < 0.5 ? Math.sin(t * 90) * 3.6 : 0, slide = on ? easeOut(last * 1.9) : 1;
  const cardAt = (j) => { const id = cnt - 1 - j, [c, g] = APPS[((id % 6) + 6) % 6], y = 356 + (j - 1 + slide) * 92; return id >= 0 && y < 860 && <g key={id} transform={`translate(0 ${f1(y)})`} opacity={j === 0 ? f1(slide * 10) / 10 : 1}><path d="M376 4 Q376 -10 390 -10 L690 -10 Q704 -10 704 4 L704 58 Q704 72 690 72 L390 72 Q376 72 376 58 Z" fill={card} /><path d="M388 14 Q388 4 398 4 L434 4 Q444 4 444 14 L444 48 Q444 58 434 58 L398 58 Q388 58 388 48 Z" fill={own(T, c, 0.6)} /><g transform="translate(416 31)"><Glyph i={g} /></g><Line d={`M690 16 L${570 - (id % 3) * 26} 16`} c={mix(card, "#22302b", 0.6)} w={9} /><Line d={`M690 38 L${480 + (id % 4) * 22} 38 M690 54 L${540 + (id % 2) * 40} 54`} c={ln} w={6} /></g>; };
  return (
    <g>
      <Halo T={T} k={k} y={520} r={540} o={0.8} />
      {on && [-1, 1].map((q) => <Line key={q} d={[0, 1, 2].map((i) => `M${540 + q * (232 + i * 34)} ${520 - 70 + i * 14} Q${540 + q * (250 + i * 34)} 520 ${540 + q * (232 + i * 34)} ${520 + 70 - i * 14}`).join(" ")} c={own(T, "#cf5647", 0.5)} w={8} o={f1((last < 0.5 ? 1 - last * 1.4 : 0.3) * 8) / 10} />)}
      <Foot x={546} y={932} rx={180} ry={14} o={0.14} />
      <g transform={`translate(${f1(buzz)} ${f1(Math.sin(t * 1.1) * 5)}) rotate(${f1(buzz * 0.25)} 540 540)`}>
        <path d="M342 214 Q342 160 396 160 L684 160 Q738 160 738 214 L738 846 Q738 900 684 900 L396 900 Q342 900 342 846 Z" fill={edge} /><path d="M350 214 Q350 168 396 168 L684 168 Q730 168 730 214 L730 846 Q730 892 684 892 L396 892 Q350 892 350 846 Z" fill={body} />
        <path d="M366 218 Q366 186 398 186 L682 186 Q714 186 714 218 L714 842 Q714 874 682 874 L398 874 Q366 874 366 842 Z" fill={scr} /><defs><clipPath id={k + "sc"}><path d="M366 218 Q366 186 398 186 L682 186 Q714 186 714 218 L714 842 Q714 874 682 874 L398 874 Q366 874 366 842 Z" /></clipPath><linearGradient id={k + "sg"} gradientUnits="userSpaceOnUse" x1="0" y1="186" x2="0" y2="874"><stop offset="0" stopColor={own(T, "#5fa79f", 0.35)} stopOpacity="0.75" /><stop offset="1" stopColor={own(T, "#8fb7d0", 0.3)} stopOpacity="0.35" /></linearGradient></defs>
        <g clipPath={`url(#${k}sc)`}><path d={box(360, 180, 360, 700)} fill={`url(#${k}sg)`} /><path d={octa(540, 278, 34)} fill={card} opacity="0.85" /><path d={octa(540, 278, 16)} fill={own(T, "#3f8a82", 0.4)} />{on && seq(7, (j) => cardAt(6 - j))}</g>
        <path d="M486 186 L594 186 Q594 210 572 210 L508 210 Q486 210 486 186 Z" fill={body} /><Line d="M490 856 L590 856" c={mix(scr, "#22302b", 0.5)} w={7} /><path d="M724 330 L738 330 L738 420 L724 420 Z" fill={edge} /><path d="M384 200 L410 200 L372 520 L372 330 Z" fill="#ffffff" opacity="0.14" />
      </g>
      {on && (() => { const o = 1 + 0.22 * Math.max(0, 1 - last * 3); return <g transform={at(730, 176, o)}><circle r={47} fill={own(T, "#cf5647", 0.7)} stroke={card} strokeWidth="6" /><text x={0} y={19} textAnchor="middle" fontSize="54" fontWeight="700" fontFamily="Cairo, sans-serif" fill="#ffffff">{arNum(Math.min(99, cnt * 3))}</text></g>; })()}
      {on && seq(4, (i) => { const u = (t * 0.45 + i / 4) % 1, q = i % 2 ? 1 : -1, [c, g] = APPS[(i * 2 + 1) % 6]; return <g key={i} transform={at(540 + q * (260 + Math.sin(u * 5 + i) * 26 + u * 40), 760 - u * 470, 0.9 * Math.sin(Math.PI * Math.min(1, u * 1.05)), q * 10 * Math.sin(u * 6))}><path d="M-34 -14 Q-34 -34 -14 -34 L14 -34 Q34 -34 34 -14 L34 14 Q34 34 14 34 L-14 34 Q-34 34 -34 14 Z" fill={own(T, c, 0.6)} /><Glyph i={g} /></g>; })}
    </g>
  );
};

export default Phone;
