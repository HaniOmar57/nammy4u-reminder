// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «crescent» (هلال).
import React from "react";
import { blobs } from "../shapes.js";
import { isLight, mix } from "../colours.js";
import { Glow, Hills, MosqueSil, Palm, Puff } from "../nature-kit.jsx";
import { at, bite, grow, Night, StarField } from "../motif-kit.jsx";

const HILAL = bite(150, 131, -42, -20);
const Crescent = ({ t, T, k }) => (
  <Night T={T} k={k} t={t}>{(N) => {
    const p = grow(t, 0.1, 1.8), y = 540 - 100 * p, L = isLight(T);
    return (
      <g>
        <StarField T={N} k={k} t={t} n={64} big={8} y1={780} />
        <Glow id={k + "g"} color={N.gold} cx={540} cy={y} r={360} o={0.4 * p} />
        <defs><linearGradient id={k + "hl"} gradientUnits="userSpaceOnUse" x1="-120" y1="120" x2="140" y2="-120"><stop offset="0" stopColor={mix(N.gold, "#c98f2c", 0.35)} /><stop offset="0.5" stopColor={N.gold} /><stop offset="1" stopColor="#fff3cb" /></linearGradient></defs>
        <g transform={at(540, y, 1, Math.sin(t * 0.5) * 3)} opacity={p}><path d={HILAL} fill={`url(#${k}hl)`} /><path d={blobs([[92, 60, 11], [44, 112, 8], [112, -10, 7], [-14, 128, 6]])} fill="#b9812a" opacity="0.2" /></g>
        <g opacity="0.55"><Puff T={N} x={250 + t * 9} y={620} s={1.25} o={0.7} /></g><g opacity="0.55"><Puff T={N} x={830 - t * 7} y={690} s={1.5} o={0.7} /></g>
        <Hills T={N} y={846} amp={34} d={0.3} k={k + "a"} seed={0.6} c="hillD" />
        <MosqueSil x={690} y={884} s={0.4} d={0.52} T={N} k={k + "ms"} t={t} />
        <Palm x={330} y={890} s={0.6} T={N} d={0.72} t={t} /><Palm x={402} y={896} s={0.44} T={N} d={0.62} t={t} i={2} />
        <Hills T={N} y={906} amp={14} d={0.85} k={k + "b"} seed={2.4} c="hillD" />
      </g>
    );
  }}</Night>
);

export default Crescent;
