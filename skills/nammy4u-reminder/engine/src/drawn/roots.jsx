// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «roots» (شجرة بجذور).
import React from "react";
import { hue, isLight, mix } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { grow, hero, Line, Wash } from "../motif-kit.jsx";
import { Great, Soil } from "../tree-kit.jsx";

const ROOTS = ["M540 600 Q530 700 548 800 Q556 900 540 1080", "M530 616 Q470 670 380 690 Q270 720 180 800", "M552 616 Q620 670 706 694 Q820 724 906 806", "M536 690 Q470 760 400 830 Q340 890 310 980", "M548 700 Q620 770 684 838 Q740 900 772 990"], ROOTLETS = ["M380 690 Q330 740 312 800", "M280 734 Q230 790 214 860", "M706 694 Q756 744 772 806", "M810 736 Q860 790 876 860", "M440 790 Q440 860 420 920", "M640 794 Q640 866 662 930", "M546 830 Q590 890 604 960", "M544 860 Q500 920 486 990"];
const Roots = ({ t, T, k }) => {
  const L = isLight(T), H = hero(T), y = 596, c = hue(H, "#7a5236", 0.5), hi = L ? "#d9ae7c" : mix(T.gold, c, 0.35);
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={610} c="#dbe8dc" o={0.8} />}
      <Glow id={k + "g"} color={L ? "#ffe6a6" : T.gold} cx={600} cy={330} r={430} o={L ? 0.85 : 0.3} />
      <Soil T={T} k={k} t={t} y={y} />
      <g fill="none" strokeLinecap="round">{ROOTS.map((d, i) => <Line key={i} d={d} c={c} w={i ? 24 : 30} p={grow(t, 0.5 + i * 0.12, 1.7)} />)}{ROOTLETS.map((d, i) => <Line key={"r" + i} d={d} c={c} w={11} p={grow(t, 1.1 + i * 0.1, 1.3)} />)}{ROOTS.map((d, i) => <Line key={"h" + i} d={d} c={hi} w={5} o={0.75} p={grow(t, 0.7 + i * 0.12, 1.8)} />)}</g>
      <g transform="translate(540 606) scale(0.6) translate(-540 -946)"><Great t={t} T={T} k={k} d={0.6} /></g>
    </g>
  );
};

export default Roots;
