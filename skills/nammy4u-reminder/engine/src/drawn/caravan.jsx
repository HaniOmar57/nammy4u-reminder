// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «caravan» (قافلة).
import React from "react";
import { blobs, f1, seq } from "../shapes.js";
import { hue, isLight, mix, shadeC } from "../colours.js";
import { Glow, Hills, Palm } from "../nature-kit.jsx";
import { at, dim, grow, Gulls, Line, Wash, wave } from "../motif-kit.jsx";

const HUMP = "M-92 -92 C-96 -126 -66 -150 -40 -146 C-28 -186 14 -196 30 -150 C52 -146 70 -128 78 -106 C92 -106 100 -122 104 -150 C108 -178 112 -196 128 -204 C150 -212 172 -200 176 -188 C178 -178 164 -174 146 -174 C136 -170 132 -156 128 -134 C122 -100 104 -74 74 -72 C40 -62 -40 -62 -74 -68 C-86 -72 -90 -80 -92 -92 Z M130 -204 L128 -216 L138 -206 Z";
const Caravan = ({ t, T, k }) => {
  const L = isLight(T), y = 760, p = grow(t, 0, 1.4), ridge = (x) => y - Math.sin(x / 260 + 0.7) * 26;
  return (
    <g>
      {L && <Wash k={k} y0={60} y1={640} y2={1080} c="#fbd9ab" o={0.9} />}
      <Glow id={k + "sun"} color={L ? "#ffcf80" : T.gold} cx={600} cy={600} r={520} o={0.85} /><circle cx={600} cy={620 - 30 * p} r={150} fill={L ? "#f3ae47" : mix(T.gold, T.text, 0.25)} /><circle cx={600} cy={620 - 30 * p} r={186} fill={L ? "#ffd38a" : T.gold} opacity="0.3" />
      <Gulls T={T} k={k} t={t} n={3} y={330} spread={110} s={1.3} />
      <Hills T={T} y={742} amp={40} d={0.16} k={k + "a"} seed={2.4} c="sandD" />
      <Palm x={960} y={760} s={0.66} T={T} d={0.4} t={t} dates={false} /><Palm x={1024} y={766} s={0.48} T={T} d={0.36} t={t} i={2} dates={false} />
      {seq(5, (i) => {
        const x = ((t * 30 + i * 268 + 190) % 1440) - 180, ph = t * 2.6 + i * 1.3, bob = Math.sin(ph * 2) * 2.4, c = L ? mix("#a56f3f", "#8a5a34", (i % 3) / 2) : mix(T.deep, T.gold, 0.14), dk = dim(c, 0.3), load = L ? ["#b5532f", "#3f7a5c", "#46627c", "#8a3b2e", "#c99a3d"][i] : mix(T.deep, T.gold, 0.42);
        const leg = (lx, o, col) => { const a = Math.sin(ph + o) * 15, r = (a * Math.PI) / 180, kx = lx + Math.sin(r) * 42, bend = Math.max(0, Math.cos(ph + o)) * 0.42, r2 = r - bend; return `M${lx - 8} -84 L${f1(kx - 5)} ${f1(-84 + Math.cos(r) * 42)} L${f1(kx - 4 + Math.sin(r2) * 44)} ${f1(-84 + Math.cos(r) * 42 + Math.cos(r2) * 44)} L${f1(kx + 9 + Math.sin(r2) * 44)} ${f1(-84 + Math.cos(r) * 42 + Math.cos(r2) * 44)} L${f1(kx + 6)} ${f1(-84 + Math.cos(r) * 42)} L${lx + 9} -84 Z`; };
        return (
          <g key={i} transform={at(x, ridge(x) + 6, 0.86)}>
            <path d={leg(-58, 1.7) + " " + leg(58, 4.9)} fill={dk} />
            <g transform={`translate(0 ${f1(bob)})`}><path d={HUMP} fill={c} /><path d="M-92 -92 C-88 -80 -40 -74 10 -76 C60 -76 92 -84 110 -104 C98 -78 90 -73 74 -72 C40 -62 -40 -62 -74 -68 C-86 -72 -90 -80 -92 -92 Z" fill={dk} opacity="0.5" /><Line d="M-90 -108 Q-106 -92 -102 -66" c={dk} w={5} />
              <path d="M-46 -146 Q-6 -204 34 -150 L42 -96 Q-2 -82 -48 -96 Z" fill={load} /><Line d="M-46 -120 Q-2 -108 40 -120 M-47 -106 Q-2 -93 41 -106" c={L ? "#f3d58c" : T.gold} w={4} /><path d={blobs([[-56, -104, 17, 24], [50, -104, 17, 24]])} fill={L ? "#d8b983" : mix(T.deep, T.gold, 0.28)} /><Line d="M150 -182 L168 -168 M150 -182 Q120 -150 96 -128" c={load} w={3} /></g>
            <path d={leg(-42, 4.9) + " " + leg(74, 1.7)} fill={c} />
          </g>
        );
      })}
      <path d={"M-90 1300 " + seq(43, (i) => { const x = -90 + i * 30; return `L${x} ${f1(ridge(x))}`; }).join(" ") + " L1170 1300 Z"} fill={hue(T, "sand", 0.5)} /><path d={wave(868, 26, 230, 2.1)} fill={hue(T, "sandD", 0.6)} /><Line d={seq(8, (i) => `M${40 + i * 60} ${900 + i * 16} q60 -14 120 0 t120 0`).join(" ")} c={shadeC(T, hue(T, "sandD", 0.62), 0.25)} w={3} o={0.35} />
    </g>
  );
};

export default Caravan;
