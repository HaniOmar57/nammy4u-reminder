// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «station» (محطة قطار).
import React from "react";
import { blobs, box, f1, octa, seq, W } from "../shapes.js";
import { hue, isLight, lightC, pick, shadeC } from "../colours.js";
import { G } from "../nature-kit.jsx";
import { Clock, Floor, sky, Things } from "../place-kit.jsx";
import { Layer, row, tower } from "../town-kit.jsx";
import bench from "../props/bench.jsx";

const Station = ({ t, T, k }) => {
  const L = isLight(T), tx = ((t * 260) % 2400) - 1400, a = hue(T, "teal", 0.68), roof = hue(T, "iron", 0.72);
  return (
    <g>
      {sky(T, k, t, { stars: 20 })}
      <Layer T={T} items={row(tower, { d: 0.2, T, k: k + "a", t, minW: 100, maxW: 160, minH: 200, maxH: 400, lit: 0.25, gap: 20, y: 800 })} />
      <path d={blobs(seq(20, (i) => [i * 60 - 20, 800, 40, 30]))} fill={hue(T, "leafD", 0.44)} />
      <g transform={`translate(${f1(tx)} 0)`}>
        {seq(4, (i) => <g key={i}><path d={i === 3 ? `M${i * 420} 640 L${i * 420 + 330} 640 Q${i * 420 + 398} 650 ${i * 420 + 400} 740 L${i * 420 + 400} 806 L${i * 420} 806 Z` : `M${i * 420 + 12} 640 L${i * 420 + 388} 640 Q${i * 420 + 400} 640 ${i * 420 + 400} 652 L${i * 420 + 400} 806 L${i * 420} 806 L${i * 420} 652 Q${i * 420} 640 ${i * 420 + 12} 640 Z`} fill={hue(T, "cream", 0.72)} /><rect x={i * 420} y={742} width={400} height={64} fill={a} /><rect x={i * 420} y={730} width={400} height={8} fill={hue(T, "gold", 0.72)} /><path d={seq(i === 3 ? 5 : 6, (j) => box(i * 420 + 24 + j * 62, 668, 44, 50)).join(" ")} fill={L ? hue(T, "navy", 0.6) : T.gold} opacity={L ? 0.9 : 0.75} /><path d={blobs([[i * 420 + 70, 806, 18], [i * 420 + 130, 806, 18], [i * 420 + 280, 806, 18], [i * 420 + 340, 806, 18]])} fill={hue(T, "iron", 0.85)} /></g>)}
      </g>
      <rect x={-80} y={816} width={W + 160} height={14} fill={hue(T, "iron", 0.7)} />
      <rect x={-80} y={824} width={W + 160} height={G - 824} fill={hue(T, "stone", 0.68)} /><path d={seq(10, (i) => `M${i * 120} 824 L${f1(540 + (i * 120 - 540) * 1.5)} ${G}`).join(" ") + ` M-80 890 L1160 890 M-80 970 L1160 970`} fill="none" stroke={shadeC(T, hue(T, "stone", 0.68), 0.25)} strokeWidth="2.4" opacity="0.6" />
      <path d={`M-80 560 L-80 520 Q540 470 1160 520 L1160 560 Z`} fill={roof} /><path d="M-80 524 Q540 474 1160 524 L1160 534 Q540 486 -80 534 Z" fill={lightC(T, roof, 0.4)} opacity="0.6" />
      <path d={[100, 420, 740, 1060].map((x) => box(x - 10, 540, 20, G - 540) + box(x - 18, G - 30, 36, 30) + `M${x - 10} 620 Q${x - 14} 570 ${x - 60} 560 L${x - 40} 556 L${x + 40} 556 L${x + 60} 560 Q${x + 14} 570 ${x + 10} 620 Z`).join(" ")} fill={roof} />
      <Clock x={540} y={616} T={T} t={t} />
      {[100, 420, 740].map((x, i) => <g key={"po" + i}><rect x={x + 14} y={640} width={74} height={104} fill={hue(T, ["red", "green", "gold"][i], 0.74)} stroke={hue(T, "woodD", 0.8)} strokeWidth="5" /><path d={octa(x + 51, 680, 18)} fill={hue(T, "cream", 0.72)} /><path d={`M${x + 28} 714 L${x + 74} 714 M${x + 36} 726 L${x + 66} 726`} stroke={hue(T, "cream", 0.72)} strokeWidth="4" /></g>)}
      <rect x={-80} y={G - 16} width={W + 160} height={16} fill={hue(T, "gold", 0.74)} opacity={pick(T, 1, 0.45)} />
      <Floor T={T} k={k} t={t} kind="tiles" d={0.8} />
      <Things of={{ bench }} list={[{ what: "bench", x: 600 }]} t={t} T={T} k={k + "th"} />
    </g>
  );
};

export default { C: Station };
