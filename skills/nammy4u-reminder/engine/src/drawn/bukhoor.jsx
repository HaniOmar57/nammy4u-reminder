// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «bukhoor» (مبخرة).
import React from "react";
import { blobs, f1, octa, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Foot, grow, Halo, Line, metal, own, Table } from "../motif-kit.jsx";

const Bukhoor = ({ t, T, k }) => {
  const L = isLight(T), M = metal(T), w1 = own(T, "#a8663a", 0.35), w2 = own(T, "#7a4326", 0.3), wl = own(T, "#d79a66", 0.35), teal = own(T, "#3f8a82", 0.4), red = own(T, "#b5402f", 0.4), hot = 0.75 + 0.25 * Math.sin(t * 2.7) * Math.sin(t * 1.9), sm = L ? "#9a8d7a" : T.text;
  const smoke = (i) => { const ph = i * 2.2, lean = (i - 1) * 60, top = 130 + i * 34, n = 22, pts = seq(n, (j) => { const u = j / (n - 1), y = 566 - (566 - top) * u, a = 6 + 74 * u; return [540 + (i - 1) * 20 + lean * u * u + Math.sin(u * 7.2 - t * 1.5 + ph) * a, y, (3 + 30 * Math.sin(Math.PI * Math.min(1, u * 1.08)) ** 0.8) * (0.7 + 0.3 * Math.sin(u * 9 - t + ph))]; }); return `M${pts.map(([x, y, w]) => `${f1(x - w)} ${f1(y)}`).join(" L")} L${pts.slice().reverse().map(([x, y, w]) => `${f1(x + w)} ${f1(y)}`).join(" L")} Z`; };
  const st = (x, y, r = 5) => [x, y, r];
  return (
    <g>
      <Halo T={T} k={k} y={560} r={470} o={0.9} /><Table T={T} y={852} c="#9a5f3c" />
      <defs><linearGradient id={k + "sm"} gradientUnits="userSpaceOnUse" x1="0" y1="570" x2="0" y2="130"><stop offset="0" stopColor={sm} stopOpacity={L ? 0.5 : 0.34} /><stop offset="0.5" stopColor={sm} stopOpacity={L ? 0.32 : 0.2} /><stop offset="1" stopColor={sm} stopOpacity="0" /></linearGradient></defs>
      {[0, 1, 2].map((i) => <path key={i} d={smoke(i)} fill={`url(#${k}sm)`} opacity={grow(t, 0.2 + i * 0.25, 1.4)} />)}
      <Foot x={546} y={900} rx={170} ry={18} o={0.24} />
      <g transform="translate(540 896) scale(1.02)">
        <path d="M-112 -318 L-126 -392 L-78 -334 L78 -334 L126 -392 L112 -318 Z" fill={w2} /><ellipse cx={0} cy={-330} rx={82} ry={14} fill={M.d} /><path d={blobs([[-44, -334, 20, 13], [-8, -340, 24, 15], [34, -334, 21, 13], [62, -330, 13, 9]])} fill={own(T, "#4a3a34", 0.4)} /><path d={blobs([[-46, -336, 12, 7], [-4, -343, 15, 8], [36, -336, 12, 7]])} fill={mix("#d9531e", "#ffb347", hot)} />
        <Glow id={k + "hot"} color="#ff9a3c" cx={0} cy={-340} r={150} o={0.6 * hot} />
        <path d="M-126 -392 L-84 -334 Q0 -306 84 -334 L126 -392 L112 -318 L58 -166 L-58 -166 L-112 -318 Z" fill={w1} /><path d="M-126 -392 L-84 -334 Q-64 -326 -46 -322 L-24 -166 L-58 -166 L-112 -318 Z" fill={w2} opacity="0.6" /><Line d="M-126 -392 L-84 -334 Q0 -306 84 -334 L126 -392" c={wl} w={5} />
        <path d="M-58 -166 L58 -166 L92 -34 L-92 -34 Z" fill={w1} /><path d="M-58 -166 L-24 -166 L-40 -34 L-92 -34 Z" fill={w2} opacity="0.6" /><path d="M-64 -178 L64 -178 L64 -160 L-64 -160 Z M-104 -38 L104 -38 L112 0 L-112 0 Z" fill={w2} /><Line d="M-62 -176 L62 -176 M-102 -36 L102 -36" c={wl} w={4} />
        <path d="M0 -304 L36 -256 L0 -208 L-36 -256 Z M0 -146 L28 -100 L0 -54 L-28 -100 Z" fill={teal} stroke={M.a} strokeWidth="5" /><path d={octa(0, -256, 15) + " " + octa(0, -100, 12)} fill={L ? "#fff6dc" : T.text} /><path d="M66 -292 L84 -268 L66 -244 L50 -268 Z M-66 -292 L-50 -268 L-66 -244 L-84 -268 Z" fill={red} /><path d={blobs([...[-92, -60, -28, 28, 60, 92].map((x) => st(x, -308 + Math.abs(x) * -0.06, 5)), ...[-40, -20, 20, 40].map((x) => st(x, -190, 4.4)), ...[-52, 52, -66, 66].map((x) => st(x, x % 4 ? -70 : -118, 5)), ...seq(7, (i) => st(-84 + i * 28, -19, 5.4))])} fill={M.l} />
      </g>
      <g transform="translate(828 894)"><Foot x={0} y={2} rx={86} ry={11} o={0.2} /><path d="M-76 -34 Q-60 0 -26 2 L26 2 Q60 0 76 -34 Z" fill={M.a} /><path d="M-76 -34 Q-60 0 -26 2 L-6 2 Q-44 -8 -48 -34 Z" fill={M.d} opacity="0.55" /><ellipse cx={0} cy={-34} rx={76} ry={12} fill={M.d} /><path d="M-52 -38 L-22 -54 L-12 -42 L-40 -30 Z M-14 -46 L18 -62 L30 -48 L0 -34 Z M20 -44 L50 -52 L56 -40 L28 -32 Z M-26 -34 L8 -44 L14 -34 L-18 -26 Z" fill={own(T, "#6b4022", 0.35)} /><path d="M-52 -38 L-22 -54 L-19 -51 L-48 -35 Z M-14 -46 L18 -62 L21 -58 L-10 -43 Z" fill={own(T, "#b98150", 0.35)} /><Line d="M-74 -34 A76 12 0 0 0 74 -34" c={M.l} w={4} /></g>
    </g>
  );
};

export default Bukhoor;
