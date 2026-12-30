// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «school_yard» (ساحة مدرسة).
import React from "react";
import { R } from "../random.js";
import { archPath, blobs, box, f1, seq, W } from "../shapes.js";
import { hue, HUES, INK, isLight, lightC, pick } from "../colours.js";
import { G, Hills, Tree } from "../nature-kit.jsx";
import { Floor, sky, Things, tone } from "../place-kit.jsx";
import plant from "../props/plant.jsx";

const SchoolYard = ({ t, T, k }) => {
  const L = isLight(T), w = hue(T, "cream", 0.66), on = [], off = [];
  seq(12, (i) => { const b = box(190 + (i % 6) * 120, 606 + Math.floor(i / 6) * 146, 80, 86); if (i === 8 || i === 9) return; (!L && R(k, "w" + i) < 0.5 ? on : off).push(b); });
  return (
    <g>
      {sky(T, k, t, { sun: { x: 200, y: 200, r: 50 }, moon: { x: 200, y: 200, r: 40, crescent: true } })}
      <Hills T={T} y={860} amp={30} d={0.24} k={k} />
      <rect x={160} y={556} width={760} height={G - 556} fill={w} /><rect x={160} y={556} width={110} height={G - 556} fill={INK} opacity={pick(T, 0.08, 0.2)} />
      <rect x={146} y={536} width={788} height={26} rx={3} fill={hue(T, "brick", 0.68)} /><path d={`M430 538 L540 470 L650 538 Z`} fill={hue(T, "brick", 0.72)} /><circle cx={540} cy={512} r={15} fill={hue(T, "cream", 0.7)} />
      <rect x={160} y={716} width={760} height={12} fill={hue(T, "brick", 0.62)} />
      <path d={off.concat(on).map((b) => b).join(" ")} fill="none" stroke={lightC(T, w, 0.6)} strokeWidth="12" /><path d={off.join(" ")} fill={L ? hue(T, "waterD", 0.62) : tone(T, 0.6)} />{on.length > 0 && <path d={on.join(" ")} fill={T.gold} opacity="0.7" />}
      <path d={seq(12, (i) => (i === 8 || i === 9 ? "" : `M${230 + (i % 6) * 120} ${606 + Math.floor(i / 6) * 146} l0 86`)).join(" ")} stroke={lightC(T, w, 0.6)} strokeWidth="5" fill="none" />
      <path d={archPath(478, 602, G - 50, 800, 752) + " Z"} fill={lightC(T, w, 0.6)} /><path d={archPath(490, 590, G - 50, 806, 766) + " Z"} fill={hue(T, "teal", 0.74)} /><path d={`M540 768 L540 ${G - 50}`} stroke={INK} strokeWidth="3" opacity="0.4" /><path d={box(440, G - 56, 200, 20) + box(420, G - 40, 240, 40)} fill={hue(T, "stone", 0.7)} />
      <path d={blobs(seq(18, (i) => [180 + i * 44 + (i > 5 && i < 12 ? 2000 : 0), G - 40, 26, 30]))} fill={hue(T, "leafD", 0.62)} />
      <path d={box(980, 380, 8, G - 380)} fill={hue(T, "iron", 0.75)} /><circle cx={984} cy={376} r={8} fill={L ? HUES.gold : T.gold} />
      {[[60, 1], [1030, 0.8]].map(([x, s], i) => <Tree key={i} x={x} y={G - 30} s={s} T={T} d={0.72} t={t} i={i} />)}
      <path d={seq(27, (i) => box(-20 + i * 42, G - 104, 7, 104)).join(" ") + box(-40, G - 104, W + 80, 8) + box(-40, G - 34, W + 80, 7)} fill={hue(T, "teal", 0.86)} />
      <Floor T={T} k={k} t={t} kind="plain" />
      <path d={`M988 384 q50 ${f1(Math.sin(t * 3) * 10)} 116 0 l0 70 q-60 ${f1(Math.sin(t * 3 + 1) * 10)} -116 0 Z`} fill={hue(T, "green", 0.76)} />
      <Things of={{ plant }} list={[{ what: "plant", x: 400 }, { what: "plant", x: 680 }]} t={t} T={T} k={k + "th"} />
    </g>
  );
};

export default { C: SchoolYard };
