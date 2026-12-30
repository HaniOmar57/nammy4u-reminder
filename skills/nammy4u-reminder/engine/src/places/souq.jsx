// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «souq» (سوق).
import React from "react";
import { archPath, blobs, box, f1, octa, seq } from "../shapes.js";
import { HUES, inn, isLight, lightC, pick, shadeC } from "../colours.js";
import { Things } from "../place-kit.jsx";
import { HangLamp, Room } from "../room-kit.jsx";
import crate from "../props/crate.jsx";
import sacks from "../props/sacks.jsx";

const Souq = ({ t, T, k }) => {
  const L = isLight(T), fruit = [["red", "#d9643a"], ["leaf", "leafL"], ["gold", "#e8a33a"]];
  return (
    <g>
      <Room T={T} k={k} back={900} x0={120} x1={960} ceil={120} floor="tiles" c="mud" trim="woodD" frieze={false} />
      <path d={seq(4, (i) => archPath(120 + i * 210, 330 + i * 210, 330, 210, 134) + " L" + (330 + i * 210) + " 120 L" + (120 + i * 210) + " 120 Z").join(" ")} fill={shadeC(T, inn(T, "mud", 0.1), L ? 0.12 : 0.4)} />
      <path d={seq(4, (i) => archPath(120 + i * 210, 330 + i * 210, 330, 210, 134)).join(" ")} fill="none" stroke={inn(T, "brick", 0.2)} strokeWidth="12" />
      <path d={seq(5, (i) => { const x = 120 + i * 210; return `M${x - 16} 318 L${x + 16} 318 L${x + 16} 332 Q${x + 12} 352 ${x} 366 Q${x - 12} 352 ${x - 16} 332 Z`; }).join(" ")} fill={inn(T, "brick", 0.45)} /><path d={seq(5, (i) => box(120 + i * 210 - 19, 312, 38, 9)).join(" ")} fill={lightC(T, inn(T, "brick", 0.2), 0.3)} />
      {seq(3, (i) => {
        const x = 150 + i * 280, wood = inn(T, "wood", 0.35), aw = ["red", "green", "navy"][i];
        return (
          <g key={i}>
            <rect x={x} y={560} width={230} height={340} fill={inn(T, "woodD", L ? 0.5 : 0.75)} />
            <path d={[0, 1, 2].map((r) => box(x, 622 + r * 80, 230, 10)).join(" ")} fill={wood} />
            {[0, 1, 2].map((r) => <path key={r} d={blobs(seq(8, (j) => [x + 24 + (j % 5) * 45 + (j > 4 ? 23 : 0), 607 + r * 80 - (j > 4 ? 22 : 0), 16]))} fill={inn(T, fruit[(r + i) % 3][0], 0.15)} />)}
            {[0, 1, 2].map((r) => <path key={"h" + r} d={blobs(seq(5, (j) => [x + 19 + j * 45, 601 + r * 80, 4.5]))} fill="#ffffff" opacity={pick(T, 0.45, 0.16)} />)}
            <rect x={x - 10} y={820} width={250} height={80} fill={wood} /><path d={seq(5, (j) => `M${x + 40 + j * 42} 826 L${x + 40 + j * 42} 900`).join(" ")} stroke={shadeC(T, wood, 0.3)} strokeWidth="3" /><rect x={x - 14} y={812} width={258} height={14} rx={3} fill={lightC(T, wood, 0.3)} />
            <path d={`M${x - 8} 508 L${x + 238} 508 L${x + 252} 556 L${x - 22} 556 Z`} fill={inn(T, "white", 0.1)} /><path d={seq(4, (j) => `M${x - 8 + j * 70.3} 508 L${f1(x + 27.1 + j * 70.3)} 508 L${f1(x + 17.1 + j * 78.3)} 556 L${f1(x - 22 + j * 78.3)} 556 Z`).join(" ")} fill={inn(T, aw, 0.15)} /><path d={seq(7, (j) => `M${f1(x - 22 + j * 39.14)} 556 q19.5 22 39.1 0 Z`).join(" ")} fill={inn(T, aw, 0.3)} />
          </g>
        );
      })}
      {[0, 1, 2].map((i) => <HangLamp key={i} x={265 + i * 280} l={390} t={t} T={T} k={k + "l" + i} i={i} s={0.8} from={150} />)}
      {[[4, 300, "wine"], [986, 340, "navy"]].map(([x, y, c], i) => <g key={"cp" + i}><rect x={x + 4} y={y + 6} width={90} height={370} fill="#000000" opacity="0.12" /><rect x={x} y={y} width={90} height={370} fill={inn(T, c, 0.2)} /><path d={box(x + 9, y + 14, 72, 342)} fill="none" stroke={pick(T, HUES.gold, T.gold)} strokeWidth="4" /><path d={[90, 185, 280].map((q) => octa(x + 45, y + q, 24)).join(" ")} fill={pick(T, HUES.gold, T.gold)} opacity={pick(T, 1, 0.75)} /><path d={seq(12, (j) => `M${x + 4 + j * 7.6} ${y + 370} l0 12`).join(" ")} stroke={pick(T, "#fbf0d2", T.gold)} strokeWidth="2.5" /></g>)}
      <Things of={{ crate, sacks }} list={[{ what: "sacks", x: 90 }, { what: "crate", x: 990 }]} t={t} T={T} k={k + "th"} s={0.95} />
    </g>
  );
};

export default { C: Souq, inside: true };
