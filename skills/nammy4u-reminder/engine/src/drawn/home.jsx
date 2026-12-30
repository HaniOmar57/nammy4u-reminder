// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «home» (بيت بالليل).
import React from "react";
import { R } from "../random.js";
import { archPath, blobs, box, octa, seq } from "../shapes.js";
import { hue, mix } from "../colours.js";
import { Bush, Glow, Hills, MosqueSil, Palm, Puff } from "../nature-kit.jsx";
import { at, bite, dim, Line, Night, StarField, Tufts } from "../motif-kit.jsx";

const House = ({ T, k, t }) => {
  const w1 = mix(hue(T, "plaster", 0.45), "#d9a868", 0.42), w2 = dim(w1, 0.32), wl = mix(w1, "#ffe9b8", 0.35), wood = mix(hue(T, "wood", 0.4), "#9a6034", 0.35), woodD = dim(wood, 0.4), a = 0.86 + 0.14 * Math.sin(t * 1.4), warm = mix("#ffcf6e", "#ffe6a4", a), win = (x, y, w, h) => archPath(x - w / 2, x + w / 2, y, y - h * 0.62, y - h) + " Z";
  return (
    <g>
      <path d={box(336, 560, 408, 300)} fill={w1} /><path d={box(336, 560, 92, 300)} fill={w2} opacity="0.65" /><path d={box(744, 650, 116, 210)} fill={w1} /><path d={box(744, 650, 26, 210)} fill={w2} opacity="0.6" /><path d={box(326, 546, 428, 20) + " " + box(738, 638, 130, 16)} fill={wl} /><path d={seq(11, (i) => `M${330 + i * 38.6} 546 L${330 + i * 38.6} 530 Q${344 + i * 38.6} 510 ${358 + i * 38.6} 530 L${358 + i * 38.6} 546 Z`).join(" ")} fill={wl} />
      <Glow id={k + "hw1"} color="#ffc766" cx={452} cy={650} r={130} o={0.55 * a} /><Glow id={k + "hw2"} color="#ffc766" cx={628} cy={650} r={130} o={0.55 * a} />
      <path d={win(452, 716, 84, 122) + " " + win(628, 716, 84, 122) + " " + win(802, 768, 46, 72)} fill={warm} /><path d={seq(2, (j) => seq(3, (r) => seq(3, (i) => octa(426 + j * 176 + i * 26, 640 + r * 26, 10)).join(" ")).join(" ")).join(" ")} fill={woodD} opacity="0.75" /><Line d={win(452, 716, 84, 122) + " " + win(628, 716, 84, 122) + " " + win(802, 768, 46, 72)} c={wood} w={9} />
      <path d={box(398, 716, 108, 15) + " " + box(574, 716, 108, 15) + " " + box(772, 768, 60, 10)} fill={wood} /><path d={blobs([[420, 712, 13], [440, 706, 15], [462, 710, 14], [484, 713, 12], [596, 712, 13], [618, 706, 15], [640, 710, 14], [662, 713, 12]])} fill={hue(T, "leaf", 0.4)} /><path d={blobs([[430, 702, 5], [456, 700, 5], [478, 706, 5], [606, 702, 5], [632, 699, 5], [656, 706, 5]])} fill={mix("#e2857a", T.sky[2], 0.25)} />
      <path d={archPath(492, 588, 860, 792, 746) + " Z"} fill={woodD} /><path d={archPath(500, 540, 860, 792, 762) + " Z M540 758 Q580 770 580 800 L580 860 L540 860 Z"} fill={wood} /><Line d="M540 752 L540 860" c={woodD} w={4} /><Line d={archPath(492, 588, 860, 792, 746)} c={wl} w={9} /><path d={blobs([[531, 818, 4.5], [549, 818, 4.5]])} fill={T.gold} />
      <Line d="M604 764 L628 764 L628 776" c={woodD} w={5} /><path d="M618 776 L638 776 L634 806 L622 806 Z" fill="#ffd981" /><Glow id={k + "hl"} color="#ffc766" cx={628} cy={792} r={74} o={0.8 * a} /><path d={box(480, 858, 120, 12) + " " + box(466, 870, 148, 14)} fill={wl} />
    </g>
  );
};
const Home = ({ t, T, k }) => (
  <Night T={T} k={k} t={t} r={410} cy={560}>{(N) => {
    const full = N === T;
    return (
      <g>
        <StarField T={N} k={k} t={t} n={70} big={8} y0={full ? 60 : 150} y1={620} /><Glow id={k + "mg"} color={N.gold} cx={730} cy={300} r={240} o={0.4} /><g transform={at(722, 306, 0.5, Math.sin(t * 0.5) * 3)}><path d={bite(150, 131, -42, -20)} fill={N.gold} /></g>
        <Puff T={N} x={330 + t * 6} y={350} s={0.95} c={mix(N.sky[2], "#ffffff", 0.16)} c2={N.sky[2]} /><Hills T={N} y={800} amp={26} d={0.2} k={k + "a"} seed={0.7} c="hillD" /><MosqueSil x={238} y={836} s={0.36} d={0.3} T={N} k={k + "ms"} t={t} />
        <path d="M-90 856 Q540 838 1170 858 L1170 1300 L-90 1300 Z" fill={hue(N, "grassD", 0.5)} /><Palm x={284} y={866} s={1.02} T={N} d={0.62} t={t} /><Palm x={852} y={872} s={0.74} T={N} d={0.62} t={t} i={3} />
        <House T={N} k={k} t={t} /><path d="M480 884 L600 884 L690 1130 L390 1130 Z" fill={mix(hue(N, "sand", 0.45), "#ffcf7a", 0.12)} /><Glow id={k + "gl"} color="#ffc766" cx={540} cy={890} r={230} o={0.3} />
        <Bush x={398} y={880} s={0.8} T={N} d={0.55} /><Bush x={704} y={880} s={0.9} T={N} d={0.55} /><Tufts T={N} k={k + "t"} t={t} y={910} n={22} d={0.6} h={30} />
        <path d={blobs(seq(9, (i) => [260 + R(k, "ff" + i) * 560 + Math.sin(t * 0.9 + i) * 20, 760 + R(k, "fg" + i) * 150 + Math.cos(t * 0.7 + i * 2) * 16, 2 + 2.5 * Math.abs(Math.sin(t * 1.3 + i))]))} fill="#ffe9a0" opacity="0.9" />
      </g>
    );
  }}</Night>
);

export default Home;
