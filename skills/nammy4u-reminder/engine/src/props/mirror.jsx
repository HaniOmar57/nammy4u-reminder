// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «mirror» (مرآة طويلة).
import React from "react";
import { random } from "../random.js";
import { f1, octa, seq } from "../shapes.js";
import { mix } from "../colours.js";
import { Line } from "../motif-kit.jsx";

// a tall mirror in an arched frame on two feet. Its glass is only light: no face, no one's shadow
const G = "M-84 -30 L-84 -452 C-84 -540 -40 -574 0 -600 C40 -574 84 -540 84 -452 L84 -30 Z";
const Mirror = ({ C, t, k }) => {
  const s = ((t * 0.16 + random(k)) % 1) * 620 - 310;
  return (
    <g>
      <path d="M-116 0 Q-112 -30 -84 -34 L-58 -34 L-64 0 Z M116 0 Q112 -30 84 -34 L58 -34 L64 0 Z" fill={C.woodD} />
      <path d="M-110 -16 L-110 -456 C-110 -562 -52 -604 0 -640 C52 -604 110 -562 110 -456 L110 -16 Z" fill={C.wood} /><path d="M-110 -16 L-110 -456 C-110 -562 -52 -604 0 -640 L0 -626 C-48 -594 -96 -554 -96 -456 L-96 -16 Z" fill={C.woodD} opacity="0.75" /><Line d="M103 -40 L103 -456 C103 -540 66 -580 24 -612" c={C.woodL} w={5} />
      <path d={octa(0, -622, 24)} fill={C.brass} /><path d={octa(0, -622, 11)} fill={C.brassL} /><path d={seq(9, (i) => octa(-97, -60 - i * 48, 6) + octa(97, -60 - i * 48, 6)).join(" ")} fill={C.brass} />
      <defs><linearGradient id={k + "mg"} gradientUnits="userSpaceOnUse" x1="70" y1="-600" x2="-60" y2="-30"><stop offset="0" stopColor={mix(C.water, C.hi, 0.72)} /><stop offset="0.55" stopColor={mix(C.water, C.hi, 0.34)} /><stop offset="1" stopColor={C.water} /></linearGradient><clipPath id={k + "mc"}><path d={G} /></clipPath></defs>
      <path d={G} fill={`url(#${k}mg)`} />
      <g clipPath={`url(#${k}mc)`}><path d="M-10 -640 L60 -640 L-60 0 L-130 0 Z M84 -560 L100 -560 L-10 0 L-26 0 Z" fill={C.hi} opacity="0.26" /><path d={`M${f1(s)} -640 L${f1(s + 34)} -640 L${f1(s - 86)} 0 L${f1(s - 120)} 0 Z`} fill={C.hi} opacity="0.5" /></g>
      <path d={G} fill="none" stroke={C.brass} strokeWidth="6" />
    </g>
  );
};

const mirror = { C: Mirror, foot: 116 };
export default mirror;
