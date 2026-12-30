// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the motif «fanous» (فانوس كبير).
import React from "react";
import { blobs, f1, octa, seq } from "../shapes.js";
import { isLight, mix, pick } from "../colours.js";
import { Glow } from "../nature-kit.jsx";
import { Line, metal, Motes, own, pop } from "../motif-kit.jsx";
import { arches, GLASS } from "../mosque-kit.jsx";

const Fanous = ({ t, T, k }) => {
  const M = metal(T), L = isLight(T), p = pop(t, 0, 1.3), sw = Math.sin(t * 1.05) * 3.2, fl = 0.88 + 0.12 * Math.sin(t * 2.3), g = GLASS.map((c) => own(T, c, 0.62)), hot = (c) => mix(c, "#fff0bd", 0.5);
  const pane = (i, d, c) => <g key={i}><path d={d} fill={c} /></g>;
  return (
    <g>
      <Glow id={k + "bg"} color={pick(T, "#ffd982", T.gold)} cx={540} cy={560} r={560} o={pick(T, 0.9, 0.45) * fl} />
      <g transform={`rotate(${f1(t * 3)} 540 560)`}><path d={seq(12, (i) => { const a = (i * Math.PI) / 6, r = i % 2 ? 372 : 456; return octa(540 + Math.cos(a) * r, 560 + Math.sin(a) * r, i % 2 ? 17 : 27); }).join(" ")} fill={pick(T, "#fff3cf", T.gold)} opacity={pick(T, 0.85, 0.2)} /></g>
      <g transform={`translate(0 ${f1((p - 1) * 500)}) rotate(${f1(sw)} 540 -200)`}>
        <Line d="M540 -200 L540 150" c={M.d} w={6} /><path d={blobs(seq(9, (i) => [540, -20 + i * 20, 7, 10]))} fill="none" stroke={M.a} strokeWidth="4" />
        <circle cx={540} cy={176} r={24} fill="none" stroke={M.a} strokeWidth="9" />
        <path d="M430 330 Q436 232 540 200 Q644 232 650 330 Z" fill={M.a} /><path d="M430 330 Q436 232 540 200 Q486 250 484 330 Z" fill={M.d} opacity="0.55" /><path d="M566 214 Q628 246 630 322 L604 322 Q602 250 566 214 Z" fill={M.l} opacity="0.75" />
        <path d={arches(5, 460, 40, 24, 320, 296, 276)} fill={hot(g[1])} />
        <path d="M404 330 L676 330 L692 356 L388 356 Z" fill={M.a} /><Line d="M404 334 L676 334" c={M.l} w={5} />
        <path d="M402 356 L346 470 L372 742 L428 806 L652 806 L708 742 L734 470 L678 356 Z" fill={M.d} />
        {[["M414 366 L362 472 L452 472 L470 366 Z", hot(g[4])], ["M482 366 L464 472 L616 472 L598 366 Z", hot(g[2])], ["M610 366 L628 472 L718 472 L666 366 Z", hot(g[4])], ["M362 486 L384 734 L456 734 L450 486 Z", g[0]], ["M464 486 L470 734 L610 734 L616 486 Z", hot(g[1])], ["M630 486 L624 734 L696 734 L718 486 Z", g[0]], ["M388 746 L434 796 L474 796 L460 746 Z", g[3]], ["M472 746 L486 796 L594 796 L608 746 Z", hot(g[2])], ["M620 746 L606 796 L646 796 L692 746 Z", g[3]]].map(([d, c], i) => pane(i, d, c))}
        <Glow id={k + "in"} color="#fff2b8" cx={540} cy={610} r={190} o={0.95 * fl} />
        <path d={octa(540, 610, 62)} fill="none" stroke={M.d} strokeWidth="6" /><path d={octa(540, 610, 38)} fill="#fff9e2" stroke={M.d} strokeWidth="4" /><path d={octa(414, 610, 25) + " " + octa(666, 610, 25)} fill="#fff6d8" stroke={M.d} strokeWidth="4" opacity="0.9" /><path d={octa(540, 420, 22) + " " + octa(414, 424, 15) + " " + octa(664, 424, 15) + " " + octa(540, 771, 15)} fill="#fff6d8" opacity="0.92" />
        <Line d="M464 486 L540 548 L616 486 M470 734 L540 672 L610 734 M464 486 L470 734 M616 486 L610 734" c={M.d} w={5} /><path d="M362 486 L450 486 L452 520 L366 520 Z M718 486 L630 486 L628 520 L714 520 Z M382 700 L455 700 L456 734 L384 734 Z M698 700 L625 700 L624 734 L696 734 Z" fill={M.d} opacity="0.35" />
        <path d="M420 806 L660 806 L636 850 L444 850 Z" fill={M.a} /><path d="M444 850 L636 850 L604 884 L476 884 Z" fill={M.d} /><Line d="M424 812 L656 812" c={M.l} w={5} /><path d={seq(7, (i) => octa(456 + i * 28, 829, 9)).join(" ")} fill={M.l} /><path d="M510 884 L570 884 L540 936 Z" fill={M.a} /><circle cx={540} cy={944} r={9} fill={M.l} />
      </g>
      <Motes T={T} k={k} t={t} y={900} w={760} h={640} n={26} />
    </g>
  );
};

export default Fanous;
