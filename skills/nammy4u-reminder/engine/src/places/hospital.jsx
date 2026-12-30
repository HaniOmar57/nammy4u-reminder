// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the place «hospital» (غرفة مستشفى).
import React from "react";
import { blobs, box, f1 } from "../shapes.js";
import { INK, inn, isLight, mix, pick, shadeC } from "../colours.js";
import { Things } from "../place-kit.jsx";
import { Room, Shaft, Window } from "../room-kit.jsx";
import plant from "../props/plant.jsx";

// a polyline path from points
const poly = (pts, close = false) => pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ") + (close ? " Z" : "");
const Hospital = ({ t, T, k }) => {
  const L = isLight(T), pts = [], me = inn(T, "#c3cfcf", 0.3), cu = inn(T, "teal", 0.1);
  for (let x = 0; x <= 200; x += 4) { const ph = (x / 200 + t * 0.8) % 1; pts.push([680 + x, 330 - (ph > 0.45 && ph < 0.5 ? 60 : ph > 0.5 && ph < 0.55 ? -30 : 0)]); }
  return (
    <g>
      <Room T={T} k={k} floor="tiles" f="#cdd8d2" c="#e2ebe2" dado="#b5d0c8" trim="#9fb8b0" frieze={false} sun={0.3} />
      <Window x={220} y={220} w={260} h={320} T={T} k={k + "w"} t={t} frame="#e9efe9" />
      <Shaft T={T} k={k} pts={[[220, 560], [480, 560], [600, 1040], [240, 1040]]} o={0.12} />
      <rect x={540} y={190} width={390} height={9} rx={4} fill={me} /><path d={`M546 198 L612 198 Q${f1(620 + Math.sin(t) * 3)} 460 606 712 L546 712 Z`} fill={cu} /><path d="M562 200 Q568 460 560 710 M582 200 Q590 460 580 710 M600 200 Q606 460 596 710" fill="none" stroke={shadeC(T, cu, 0.2)} strokeWidth="4" />
      <rect x={664} y={256} width={240} height={162} rx={14} fill="#000000" opacity="0.12" /><rect x={660} y={250} width={240} height={160} rx={14} fill={inn(T, "#dfe7e4", 0.2)} /><rect x={672} y={262} width={216} height={136} rx={8} fill={L ? "#24413f" : mix("#12302b", T.deep, 0.3)} /><path d="M680 300 L880 300 M680 360 L880 360 M730 270 L730 390 M790 270 L790 390 M850 270 L850 390" stroke="#ffffff" strokeWidth="1.4" opacity="0.1" /><path d={poly(pts)} fill="none" stroke="#6ff0a0" strokeWidth="4.5" strokeLinejoin="round" />
      {/* the bed */}
      <ellipse cx={580} cy={984} rx={292} ry={13} fill="#000000" opacity="0.16" /><path d={box(318, 862, 12, 106) + box(832, 862, 12, 106) + box(318, 916, 526, 8)} fill={shadeC(T, me, 0.25)} /><path d={blobs([[324, 974, 11], [838, 974, 11]])} fill={inn(T, "iron", 0.5)} />
      <path d="M288 880 L288 716 Q288 700 304 700 Q320 700 320 716 L320 880 Z M846 880 L846 766 Q846 752 859 752 Q872 752 872 766 L872 880 Z" fill={me} /><rect x={296} y={838} width={568} height={28} rx={6} fill={me} /><rect x={312} y={796} width={542} height={48} rx={16} fill={inn(T, "white", 0.05)} />
      <path d="M470 790 Q660 774 856 800 L856 854 L470 854 Z" fill={inn(T, "#8fbfc4", 0.1)} /><path d="M470 790 L520 786 L520 854 L470 854 Z" fill={inn(T, "white", 0)} /><path d="M600 782 Q606 820 600 854 M720 784 Q728 820 722 854" fill="none" stroke={INK} strokeWidth="3" opacity="0.14" /><rect x={326} y={756} width={136} height={50} rx={23} fill={inn(T, "white", 0)} /><path d="M342 788 Q390 800 446 784" fill="none" stroke={INK} strokeWidth="3" opacity="0.14" />
      <path d={box(950, 420, 8, 556) + box(920, 416, 68, 8) + box(926, 968, 56, 8)} fill={shadeC(T, me, 0.2)} /><rect x={930} y={432} width={42} height={72} rx={11} fill={pick(T, "#ffffff", T.soft)} opacity={pick(T, 0.75, 0.5)} /><path d="M930 466 L972 466 L972 493 Q972 504 961 504 L941 504 Q930 504 930 493 Z" fill={inn(T, "water", 0)} opacity="0.9" /><path d="M951 504 Q950 640 900 720 Q870 770 850 790" fill="none" stroke={pick(T, "#ffffff", T.soft)} strokeWidth="3" opacity="0.7" />
      <Things of={{ plant }} list={[{ what: "plant", x: 160 }]} t={t} T={T} k={k + "th"} s={0.95} />
    </g>
  );
};

export default { C: Hospital, inside: true };
