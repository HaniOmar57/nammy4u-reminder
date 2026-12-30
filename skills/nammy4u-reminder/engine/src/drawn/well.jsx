// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «well» (بئر ودلو).
import React from "react";
import { R } from "../random.js";
import { blobs, box, ease, f1, octa, seq } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Bush, Hills, Moon, Palm, Puff, Sun } from "../nature-kit.jsx";
import { at, DROP, Gulls, hero, Line, metal, ob, own, Tufts, Wash } from "../motif-kit.jsx";

const Well = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), st = own(T, "#d3c19a", 0.1), sd = own(T, "#a8936a", 0.08), sl = own(T, "#efe2c2", 0.14), wood = own(T, "wood", 0.2), woodD = own(T, "woodD", 0.15), roof = own(T, "roof", 0.25), roofD = own(T, "roofD", 0.2), wat = L ? "#8fc9d8" : mix(ob(T, "#9bd3e4", -0.3), "#9bd3e4", 0.3);
  const u = (t * 0.2 + 0.12) % 1, dy = u < 0.4 ? ease(u / 0.4) : u < 0.5 ? 1 : 1 - ease((u - 0.5) / 0.4), by = 520 + dy * 300, full = u > 0.45;
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={600} y2={1080} c="#d3e4e6" o={0.85} />}{L ? <Sun x={850} y={290} r={62} T={T} k={k} /> : <Moon x={850} y={290} r={54} T={T} k={k} />}<Puff T={T} x={210 + t * 7} y={300} s={1.25} /><Gulls T={T} k={k} t={t} n={3} y={230} spread={110} s={1.2} />
      <Hills T={T} y={850} amp={26} d={0.2} k={k + "a"} seed={0.8} c="hill" /><Hills T={T} y={918} amp={10} d={0.6} k={k + "b"} seed={2} c="grass" /><Palm x={180} y={928} s={1.1} T={H} d={0.6} t={t} /><Palm x={92} y={934} s={0.8} T={H} d={0.58} t={t} i={2} />
      <ellipse cx={540} cy={776} rx={196} ry={44} fill={sd} /><ellipse cx={540} cy={782} rx={166} ry={33} fill={own(T, "#3a3226", 0.05)} /><path d="M392 796 Q540 836 688 796 Q640 815 540 815 Q440 815 392 796 Z" fill={wat} opacity="0.9" /><path d={blobs([[470, 804, 26, 2.4], [590, 806, 34, 2.6]])} fill="#ffffff" opacity="0.6" />
      <path d="M352 470 L378 470 L378 780 L352 786 Z M702 470 L728 470 L728 786 L702 780 Z" fill={wood} /><path d="M352 470 L362 470 L362 784 L352 786 Z M702 470 L712 470 L712 782 L702 780 Z" fill={woodD} opacity="0.7" /><path d={box(340, 484, 400, 22)} fill={wood} /><path d={box(340, 499, 400, 7)} fill={woodD} opacity="0.6" />
      <Line d={`M540 512 L540 ${f1(by)}`} c={own(T, "#c9a56a", 0.4)} w={6} />
      <g transform={`rotate(${f1((full ? 1 : -1) * dy * 900)} 540 495)`}><circle cx={540} cy={495} r={29} fill={woodD} /><circle cx={540} cy={495} r={20} fill={wood} /><path d={octa(540, 495, 14)} fill={metal(T).a} /></g>
      <g transform={`translate(540 ${f1(by)}) rotate(${f1(Math.sin(t * 2) * 2.4 * (1 - dy))})`} opacity={dy > 0.93 ? 0 : 1}><path d="M-46 38 Q-40 0 0 -2 Q40 0 46 38" fill="none" stroke={metal(T).d} strokeWidth="6" /><path d="M-50 36 L50 36 L38 122 L-38 122 Z" fill={wood} /><path d="M-50 36 L-22 36 L-18 122 L-38 122 Z" fill={woodD} opacity="0.6" /><path d="M-48 52 L48 52 L46 64 L-46 64 Z M-42 98 L42 98 L40 108 L-40 108 Z" fill={metal(T).a} /><ellipse cx={0} cy={36} rx={50} ry={10} fill={full ? wat : woodD} /><ellipse cx={0} cy={36} rx={50} ry={10} fill="none" stroke={own(T, "#e0b27c", 0.3)} strokeWidth="4" /></g>
      {full && dy < 0.8 && seq(5, (i) => { const q = (t * 1.5 + i / 5) % 1; return <path key={i} d={DROP} transform={at(506 + i * 17, by + 124 + q * q * (806 - by - 124), 0.34)} fill={wat} opacity={f1((1 - q * 0.6) * 10) / 10} />; })}
      <path d="M344 776 A196 44 0 0 0 736 776 L726 910 A186 40 0 0 1 354 910 Z" fill={st} /><path d="M344 776 A196 44 0 0 0 736 776 L735 796 A195 44 0 0 1 345 796 Z" fill={sl} />
      <path d="M344 776 L345 796 L354 910 Q400 938 460 946 L456 818 Q388 806 344 776 Z" fill={sd} opacity="0.55" /><Line d={"M349 836 A192 42 0 0 0 731 836 M352 874 A189 41 0 0 0 728 874 " + seq(3, (r) => seq(5, (i) => { const q = -0.8 + i * 0.4 + (r % 2) * 0.2, x = 540 + q * 188, y = 796 + r * 39 + Math.sqrt(Math.max(0, 1 - q * q)) * 43; return Math.abs(q) < 0.97 ? `M${f1(x)} ${f1(y + 2)} L${f1(x)} ${f1(y + 36)}` : ""; }).join(" ")).join(" ")} c={sd} w={4} o={0.85} />
      <path d="M300 478 L540 340 L780 478 L760 494 L540 368 L320 494 Z" fill={roofD} /><path d="M308 474 L540 342 L772 474 Z" fill={roof} /><path d="M308 474 L540 342 L506 474 Z" fill={roofD} opacity="0.45" /><Line d="M362 444 L718 444 M416 412 L664 412 M470 382 L610 382" c={roofD} w={4} o={0.7} />
      <Tufts T={H} k={k + "t"} t={t} y={944} n={24} d={0.66} h={40} /><path d={blobs(seq(12, (i) => [i < 6 ? 220 + R(k, "f" + i) * 120 : 760 + R(k, "f" + i) * 240, 942 + R(k, "g" + i) * 30, 6]))} fill={own(T, "#e59a86", 0.35)} /><Bush x={880} y={936} s={1.1} T={H} d={0.6} />
    </g>
  );
};

export default Well;
