// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «window» (شباك مشربية).
import React from "react";
import { box, ease, f1, octa, seq } from "../shapes.js";
import { isLight, mix, pick, shadeC } from "../colours.js";
import { Cypress, Hills, Moon, MosqueSil, Puff, Sun, Tree } from "../nature-kit.jsx";
import { arc, dim, Gulls, Halo, hero, Line, lit, Motes, own, PotPlant, StarField } from "../motif-kit.jsx";

const LATTICE = (w, h) => seq(Math.floor((h - 20) / 44), (r) => seq(Math.floor((w - 16) / 44), (i) => octa(16 + 20 + i * 44, 32 + r * 44, 18)).join(" ")).join(" ");
const Window = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), wood = own(T, "#9a6034", 0.3), wd = dim(wood, 0.3), wl = lit(wood, 0.25), go = ease((t - 0.4) / 1.5), sc = 1 - 0.62 * go, A = arc(280, 800, 800, 430, 190) + " Z", a = own(T, "#ecdcb6", 0.16), al = own(T, "#fbf1d8", 0.25), holes = LATTICE(260, 366);
  return (
    <g>
      <Halo T={T} k={k} y={500} r={580} />
      <defs><linearGradient id={k + "sk"} gradientUnits="userSpaceOnUse" x1="0" y1="190" x2="0" y2="760"><stop offset="0" stopColor={L ? "#a9d3e0" : T.sky[0]} /><stop offset="0.7" stopColor={L ? "#e8efdc" : T.sky[1]} /><stop offset="1" stopColor={L ? "#fbe8bd" : T.sky[2]} /></linearGradient><clipPath id={k + "ar"}><path d={A} /></clipPath><linearGradient id={k + "sh"} gradientUnits="userSpaceOnUse" x1="0" y1="830" x2="0" y2="1080"><stop offset="0" stopColor={pick(T, "#fff0be", T.gold)} stopOpacity={pick(T, 0.8, 0.26)} /><stop offset="1" stopColor={pick(T, "#fff0be", T.gold)} stopOpacity="0" /></linearGradient></defs>
      <path d={arc(228, 852, 836, 420, 126) + " Z"} fill={a} /><Line d={arc(228, 852, 836, 420, 126)} c={al} w={12} />
      <path d={A} fill={`url(#${k}sk)`} />
      <g clipPath={`url(#${k}ar)`}>{!L && <StarField T={T} k={k} t={t} n={40} big={6} y0={190} y1={620} />}{L ? <Sun x={640} y={410} r={56} T={T} k={k} /> : <Moon x={640} y={400} r={48} T={T} k={k} />}<Puff T={T} x={420 + t * 8} y={390} s={0.85} /><Puff T={T} x={690 - t * 5} y={540} s={0.7} /><Hills T={T} y={680} amp={30} d={0.24} k={k + "a"} seed={0.7} c="hill" /><MosqueSil x={436} y={716} s={0.4} d={0.45} T={H} k={k + "m"} t={t} /><Hills T={T} y={730} amp={12} d={0.55} k={k + "b"} seed={2} c="grass" /><Tree x={690} y={760} s={0.5} T={H} d={0.55} t={t} /><Cypress x={600} y={758} s={0.36} T={H} d={0.55} t={t} /><Gulls T={T} k={k} t={t} n={3} y={330} spread={100} s={1.1} /></g>
      <g clipPath={`url(#${k}ar)`}><path d={box(270, 180, 540, 250) + " " + seq(5, (r) => seq(12, (i) => octa(296 + i * 44, 214 + r * 44, 18)).join(" ")).join(" ")} fillRule="evenodd" fill={wood} /></g>
      <path d={box(280, 424, 520, 20)} fill={wd} />
      {[0, 1].map((i) => <g key={i} transform={i ? `translate(800 442) scale(${f1(-sc * 1000) / 1000} 1)` : `translate(280 442) scale(${f1(sc * 1000) / 1000} 1)`}><path d={`M0 0 L260 0 L260 358 L0 358 Z ${holes}`} fillRule="evenodd" fill={mix(wood, "#2a170c", 0.24 * go)} /><path d="M0 0 L260 0 L260 14 L14 14 L14 344 L260 344 L260 358 L0 358 Z M246 0 L260 0 L260 358 L246 358 Z" fill={mix(wd, "#2a170c", 0.2 * go)} /><Line d="M254 0 L254 358" c={wl} w={3} /></g>)}
      <Line d={arc(280, 800, 800, 430, 190)} c={wd} w={20} /><Line d={arc(272, 808, 800, 428, 182)} c={wl} w={4} />
      <path d={box(210, 800, 660, 24)} fill={al} /><path d={box(210, 824, 660, 14)} fill={shadeC(T, a, 0.25)} /><path d="M300 838 L780 838 L960 1090 L120 1090 Z" fill={`url(#${k}sh)`} opacity={0.35 + 0.65 * go} />
      <PotPlant x={330} y={802} s={1.05} T={T} t={t} /><PotPlant x={762} y={802} s={0.9} T={T} t={t} i={3} c="#fbf3e2" /><Motes T={T} k={k} t={t} y={960} w={560} h={420} n={18} o={0.7 * go} />
    </g>
  );
};

export default Window;
