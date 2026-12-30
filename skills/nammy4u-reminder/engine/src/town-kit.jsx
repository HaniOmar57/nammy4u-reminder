// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: places from outside: the houses and their lights.
import React from "react";
import { R } from "./random.js";
import { archPath, blobs, box, f1, seq } from "./shapes.js";
import { hue, HUES, INK, isLight, mix, pick, shadeC } from "./colours.js";
import { G, Glow } from "./nature-kit.jsx";
import { LitGlow, litO, tone } from "./place-kit.jsx";
import { any, Shaft } from "./room-kit.jsx";

// buildings. Each returns [body, lit] so lit windows can glow above every layer
// lit windows in three groups that flicker on their own
const litPaths = (groups, T, k, t) => groups.map((g, i) => g.length > 0 && <path key={k + "l" + i} d={g.join(" ")} fill={T.gold} opacity={litO(k, i, t)} />);
const side = (T, x, y, w, h, o = 1) => <rect key="sd" x={x} y={y} width={w} height={h} fill={isLight(T) ? INK : "#000000"} opacity={(isLight(T) ? 0.1 : 0.16) * o} />;
// a flat-roofed house of the region: parapet, water tank, an air cooler, arched or screened windows, shutters, a balcony, a door or a shop
export const arabHouse = ({ x, w, h, y = G, d, T, k, t, lit = 0.45, door = false }) => {
  const L = isLight(T), c = hue(T, any(k, "hue", ["plaster", "cream", "peach", "rose", "stone", "olive"]), d), top = y - h, dk = shadeC(T, c, L ? 0.2 : 0.3), lt = L ? mix(c, "#ffffff", 0.35) : mix(c, T.text, 0.09);
  const shut = hue(T, any(k, "shut", ["teal", "green", "wood", "navy", "red"]), Math.min(1, d + 0.1)), glass = L ? mix(hue(T, "navy", d), "#ffffff", 0.12) : mix(c, T.sky[1], 0.35);
  const body = [], on = [[], [], []], off = [], frames = [], sills = [], shutters = [], units = [];
  body.push(<rect key="b" x={x} y={top} width={w} height={h} fill={c} />, side(T, x, top, w * 0.2, h));
  if (R(k, "tank") > 0.35 && w > 120) { const tx = x + 20 + R(k, "tx") * (w - 90); body.push(<path key="tl" d={box(tx + 6, top - 34, 5, 22) + box(tx + 45, top - 34, 5, 22)} fill={dk} />, <rect key="tank" x={tx} y={top - 72} width={56} height={42} rx={7} fill={L ? mix(c, "#ffffff", 0.5) : c} />, <rect key="t2" x={tx} y={top - 72} width={15} height={42} rx={7} fill={dk} opacity="0.4" />); }
  if (R(k, "dish") > 0.6) { const dx = x + w - 50; body.push(<path key="dish" d={`M${dx - 3} ${top - 14} L${dx + 2} ${top - 36} L${dx + 8} ${top - 36} L${dx + 5} ${top - 14} Z M${dx - 22} ${top - 60} Q${dx - 20} ${top - 28} ${dx + 18} ${top - 28} Z`} fill={dk} />, <path key="dish2" d={`M${dx - 22} ${top - 60} Q${dx + 4} ${top - 52} ${dx + 18} ${top - 28} Q${dx - 10} ${top - 38} ${dx - 22} ${top - 60} Z`} fill={lt} />, <path key="dish3" d={`M${dx - 2} ${top - 44} L${dx + 10} ${top - 58}`} stroke={dk} strokeWidth="3" strokeLinecap="round" />); }
  const rows = Math.max(1, Math.floor((h - (door ? 120 : 40)) / 120)), cols = Math.max(1, Math.floor(w / 92)), gap = w / cols, arched = R(k, "ar") > 0.5, sh = R(k, "sh") > 0.3;
  const win = (wx, wy, g = 0) => (arched ? `M${f1(wx - g)} ${wy + 52 + g} L${f1(wx - g)} ${wy + 14} Q${f1(wx - g * 0.6)} ${wy - 4 - g} ${f1(wx + 16)} ${wy - 6 - g} Q${f1(wx + 32 + g * 0.6)} ${wy - 4 - g} ${f1(wx + 32 + g)} ${wy + 14} L${f1(wx + 32 + g)} ${wy + 52 + g} Z` : box(wx - g, wy - g, 32 + g * 2, 52 + g * 2));
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const wx = x + gap * q + gap / 2 - 16, wy = top + 36 + r * 120, v = R(k, "on" + r + q);
    frames.push(win(wx, wy, 5));
    if (!L && v < lit) on[Math.floor((v / lit) * 3) % 3].push(win(wx, wy)); else off.push(win(wx, wy));
    sills.push(box(wx - 8, wy + 56, 48, 6));
    if (sh) shutters.push(box(wx - 18, wy + 2, 12, 52), box(wx + 38, wy + 2, 12, 52));
    else if (R(k, "ac" + r + q) > 0.8) units.push(box(wx + 42, wy + 22, 28, 22));
  }
  body.push(<path key="f" d={frames.join(" ")} fill={lt} />, <path key="o" d={off.join(" ")} fill={glass} />, <path key="s" d={sills.join(" ")} fill={dk} />);
  if (shutters.length) body.push(<path key="sh" d={shutters.join(" ")} fill={shut} />);
  if (units.length) body.push(<path key="ac" d={units.join(" ")} fill={L ? mix(c, "#ffffff", 0.45) : lt} />);
  if (R(k, "bal") > 0.45 && rows > 1) { const by = top + 36 + 120 + 62, bx = x + gap / 2 - 46; body.push(<path key="bal" d={box(bx, by, 92, 8) + box(bx, by - 30, 92, 5) + Array.from({ length: 8 }, (_, j) => box(bx + 2 + j * 12.2, by - 28, 3, 28)).join("")} fill={L ? shut : dk} />, <path key="bp" d={blobs([[bx + 18, by - 34, 9], [bx + 30, by - 38, 10], [bx + 74, by - 34, 9]])} fill={hue(T, "leaf", d)} />); }
  body.push(<rect key="p" x={x - 5} y={top - 14} width={w + 10} height={16} fill={lt} />, <rect key="p2" x={x} y={top + 2} width={w} height={6} fill={dk} opacity="0.5" />, <rect key="bs" x={x} y={y - 22} width={w} height={22} fill={dk} opacity="0.55" />);
  if (door) {
    if (w > 214 && R(k, "shop") > 0.4) {
      // a shop: glass, goods and a striped awning
      const sx = x + w * 0.5 - 72, aw = any(k, "aw", ["red", "green", "gold", "navy"]);
      body.push(<rect key="sw" x={sx} y={y - 96} width={144} height={96} fill={dk} />, <rect key="sg" x={sx + 8} y={y - 88} width={86} height={70} fill={L ? glass : T.gold} opacity={L ? 1 : 0.6} />, <rect key="sd2" x={sx + 100} y={y - 88} width={36} height={88} fill={hue(T, "woodD", d)} />);
      body.push(<path key="gd" d={blobs([[sx + 24, y - 26, 9], [sx + 42, y - 26, 9], [sx + 60, y - 26, 9], [sx + 33, y - 40, 9], [sx + 51, y - 40, 9]])} fill={L ? hue(T, "gold", 0.7) : c} />);
      body.push(<path key="a1" d={`M${f1(sx - 8)} ${y - 124} L${f1(sx + 152)} ${y - 124} L${f1(sx + 164)} ${y - 90} L${f1(sx - 20)} ${y - 90} Z`} fill={hue(T, "white", d)} />, <path key="a2" d={[0, 2, 4, 6].map((j) => `M${f1(sx - 8 + j * 22.8)} ${y - 124} L${f1(sx + 14.8 + j * 22.8)} ${y - 124} L${f1(sx + 6.3 + j * 26.3)} ${y - 90} L${f1(sx - 20 + j * 26.3)} ${y - 90} Z`).join(" ")} fill={hue(T, aw, d)} />);
    } else { const dx = x + w / 2 - 28; body.push(<path key="df" d={archPath(dx - 8, dx + 64, y, y - 82, y - 122) + " Z"} fill={lt} />, <path key="door" d={archPath(dx, dx + 56, y, y - 80, y - 110) + " Z"} fill={L ? hue(T, any(k, "dr", ["woodD", "teal", "green"]), d) : mix(c, "#000000", 0.45)} />, <path key="dl" d={`M${dx + 28} ${y - 108} L${dx + 28} ${y} M${dx + 6} ${y - 52} L${dx + 50} ${y - 52}`} stroke={INK} strokeWidth="2" opacity="0.4" />, <circle key="dn" cx={dx + 35} cy={y - 42} r={3} fill={L ? HUES.gold : T.gold} />); }
  }
  return [<g key={k + "b"}>{body}</g>, <g key={k + "l"}>{litPaths(on, T, k, t)}</g>];
};
// an old mud-brick house: rounded corners, small deep windows, beam ends under the roof
export const mudHouse = ({ x, w, h, y = G, d, T, k, t, lit = 0.5 }) => {
  const L = isLight(T), c = hue(T, any(k, "hue", ["mud", "mudD", "plaster", "peach", "mud"]), d), top = y - h, dk = shadeC(T, c, L ? 0.22 : 0.3), lt = L ? mix(c, "#fff1d0", 0.35) : mix(c, T.text, 0.09), body = [], on = [[], [], []], off = [], sills = [], frames = [];
  body.push(<path key="b" d={`M${x} ${y} L${x} ${top + 10} Q${x} ${top} ${x + 10} ${top} L${x + w - 10} ${top} Q${x + w} ${top} ${x + w} ${top + 10} L${x + w} ${y} Z`} fill={c} />);
  body.push(<path key="cr" d={Array.from({ length: Math.floor(w / 26) }, (_, j) => `M${f1(x + 6 + j * 26)} ${top + 3} L${f1(x + 6 + j * 26)} ${top - 7} Q${f1(x + 13 + j * 26)} ${top - 17} ${f1(x + 20 + j * 26)} ${top - 7} L${f1(x + 20 + j * 26)} ${top + 3} Z`).join(" ")} fill={c} />);
  body.push(side(T, x, top + 4, w * 0.18, y - top - 4), <rect key="pp" x={x} y={top + 6} width={w} height={6} fill={lt} />, <rect key="bs" x={x} y={y - 18} width={w} height={18} fill={dk} opacity="0.45" />);
  body.push(<path key="st" d={Array.from({ length: 9 }, (_, j) => { const sx = x + 12 + R(k, "sx" + j) * Math.max(10, w - 60), sy = top + 70 + R(k, "sy" + j) * Math.max(20, h - 110), l = 14 + R(k, "sl" + j) * 24; return `M${f1(sx)} ${f1(sy)} L${f1(sx + l)} ${f1(sy)} M${f1(sx + 8)} ${f1(sy + 9)} L${f1(sx + 8 + l * 0.6)} ${f1(sy + 9)}`; }).join(" ")} fill="none" stroke={L ? dk : lt} strokeWidth="3" strokeLinecap="round" opacity={L ? 0.4 : 1} />);
  if (w > 150 && h > 220) {
    const dw = 50, dh = 104, dx = x + 20 + R(k, "dx") * (w - dw - 40), dc = L ? hue(T, any(k, "dc", ["woodD", "teal", "wood"]), d) : mix(c, "#000000", 0.4);
    const arch = (g) => `M${f1(dx - g)} ${y} L${f1(dx - g)} ${f1(y - dh + dw / 2)} A${dw / 2 + g} ${dw / 2 + g} 0 0 1 ${f1(dx + dw + g)} ${f1(y - dh + dw / 2)} L${f1(dx + dw + g)} ${y} Z`;
    body.push(<path key="d0" d={arch(7)} fill={lt} />, <path key="dr" d={arch(0)} fill={dc} />, <path key="df" d={`M${f1(dx + dw / 2)} ${y - dh} L${f1(dx + dw / 2)} ${y} M${f1(dx + 5)} ${y - 60} L${f1(dx + dw - 5)} ${y - 60} M${f1(dx + 5)} ${y - 26} L${f1(dx + dw - 5)} ${y - 26}`} stroke={shadeC(T, dc, 0.4)} strokeWidth="2.4" />, <circle key="dn" cx={dx + dw / 2 + 7} cy={y - 44} r={3} fill={L ? HUES.gold : T.gold} />, <rect key="dt" x={dx - 10} y={y - 6} width={dw + 20} height={6} fill={lt} />);
  }
  body.push(<path key="bm" d={Array.from({ length: Math.floor(w / 40) }, (_, j) => blobs([[x + 20 + j * 40, top + 27, 5]])).join(" ")} fill={hue(T, "woodD", Math.max(0.3, d))} />);
  const n = Math.max(1, Math.floor(w / 90));
  for (let j = 0; j < n; j++) {
    const wx = x + (w / n) * j + w / n / 2 - 13, wy = top + 50 + (R(k, "wy" + j) > 0.5 ? 60 : 0), v = R(k, "on" + j);
    if (wy + 40 > y - 10) continue;
    frames.push(box(wx - 4, wy - 4, 34, 42));
    if (!L && v < lit) on[j % 3].push(box(wx, wy, 26, 34)); else off.push(box(wx, wy, 26, 34));
    sills.push(box(wx - 7, wy + 38, 40, 6));
  }
  body.push(<path key="f" d={frames.join(" ")} fill={lt} />, <path key="o" d={off.join(" ")} fill={L ? hue(T, "#5a4436", d) : mix(c, "#000000", 0.4)} />, <path key="s" d={sills.join(" ")} fill={hue(T, "wood", d)} />);
  return [<g key={k + "b"}>{body}</g>, <g key={k + "l"}>{litPaths(on, T, k, t)}</g>];
};
// a tower of flats: a grid of small windows, a few lit, a crown band and roof things
export const tower = ({ x, w, h, y = G, d, T, k, t, lit = 0.3 }) => {
  const L = isLight(T), c = hue(T, any(k, "hue", ["cream", "blue", "rose", "stone", "plaster"]), d), top = y - h, body = [], on = [[], [], []], off = [], sun = [];
  const cols = Math.max(2, Math.floor((w - 16) / 26)), rows = Math.floor((h - 40) / 38), cw = (w - 16) / cols;
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const v = R(k, r + "-" + q), b = box(x + 8 + q * cw + cw * 0.18, top + 24 + r * 38, cw * 0.64, 22);
    if (!L && v < lit) on[Math.floor((v / lit) * 3) % 3].push(b); else (L && v < 0.14 ? sun : off).push(b);
  }
  if (R(k, "ant") > 0.5) body.push(<path key="an" d={`M${f1(x + w * 0.7 - 4)} ${top} L${f1(x + w * 0.7 - 1)} ${top - 46} L${f1(x + w * 0.7 + 1)} ${top - 46} L${f1(x + w * 0.7 + 4)} ${top} Z ` + box(x + w * 0.2, top - 14, w * 0.3, 16)} fill={shadeC(T, c, 0.2)} />, <circle key="al" cx={x + w * 0.7} cy={top - 48} r={3.4} fill={L ? hue(T, "red", d) : "#e0604a"} opacity={L ? 1 : 0.5 + 0.5 * Math.sin(t * 2 + x)} />);
  else body.push(<rect key="rt" x={x + w * 0.2} y={top - 20} width={w * 0.34} height={22} fill={shadeC(T, c, 0.1)} />);
  body.push(<rect key="b" x={x} y={top} width={w} height={h} fill={c} />, <path key="ln" d={Array.from({ length: Math.ceil(rows / 2) }, (_, r) => box(x, top + 16 + r * 76, w, 2.5)).join(" ")} fill={shadeC(T, c, 0.2)} opacity="0.45" />, side(T, x, top, w * 0.2, h));
  body.push(<path key="o" d={off.join(" ")} fill={L ? hue(T, "navy", Math.min(0.62, d * 0.8 + 0.12)) : mix(c, T.sky[1], 0.18)} opacity={L ? 0.8 : 0.9} />);
  if (sun.length) body.push(<path key="su" d={sun.join(" ")} fill="#fff3cc" opacity="0.9" />);
  body.push(<rect key="cr" x={x - 4} y={top} width={w + 8} height={10} fill={L ? mix(c, "#ffffff", 0.3) : mix(c, T.text, 0.06)} />);
  return [<g key={k + "b"}>{body}</g>, <g key={k + "l"}>{litPaths(on, T, k, t)}</g>];
};
// a house with a pitched roof (villages, snow)
export const gableHouse = ({ x, w, h, y = G, d, T, k, t, lit = 0.6, snow = false }) => {
  const L = isLight(T), c = hue(T, any(k, "hue", ["cream", "plaster", "white", "peach"]), d), rc = hue(T, any(k, "rf", ["roof", "roofD", "brick"]), L ? d : Math.min(1, d + 0.25)), top = y - h, rh = w * 0.42, body = [], on = [], off = [], m = x + w / 2;
  const dk = shadeC(T, c, 0.2);
  body.push(<path key="ch" d={box(x + w * 0.7, top - rh * 0.86, 22, rh * 0.6) + box(x + w * 0.7 - 4, top - rh * 0.9, 30, 8)} fill={hue(T, "brick", d)} />);
  body.push(<path key="b" d={`M${x} ${y} L${x} ${top} L${m} ${f1(top - rh + 6)} L${x + w} ${top} L${x + w} ${y} Z`} fill={c} />, side(T, x, top, w * 0.2, h));
  body.push(<path key="r" d={`M${x - 20} ${top + 10} L${m} ${f1(top - rh - 8)} L${x + w + 20} ${top + 10} L${x + w + 6} ${top + 20} L${m} ${f1(top - rh + 16)} L${x - 6} ${top + 20} Z`} fill={rc} />, <path key="r2" d={`M${m} ${f1(top - rh - 8)} L${x + w + 20} ${top + 10} L${x + w + 6} ${top + 20} L${m} ${f1(top - rh + 16)} Z`} fill={L ? "#ffffff" : T.text} opacity={L ? 0.16 : 0.05} />);
  if (snow) body.push(<path key="sn" d={`M${x - 22} ${top + 10} L${m} ${f1(top - rh - 14)} L${x + w + 22} ${top + 10} L${x + w + 8} ${top + 16} Q${f1(x + w * 0.75)} ${f1(top - rh * 0.4)} ${m} ${f1(top - rh + 8)} Q${f1(x + w * 0.25)} ${f1(top - rh * 0.4)} ${x - 8} ${top + 16} Z`} fill={L ? HUES.snow : T.text} opacity={L ? 1 : 0.9} />);
  const fr = [], mull = [], ww = w * 0.2, wh = w * 0.22;
  [0.15, 0.65].forEach((fx, j) => {
    const wx = x + w * fx, wy = top + 26;
    fr.push(box(wx - 4, wy - 4, ww + 8, wh + 8)); mull.push(`M${f1(wx + ww / 2)} ${wy} L${f1(wx + ww / 2)} ${f1(wy + wh)}`);
    (!L && R(k, "on" + j) < lit ? on : off).push(box(wx, wy, ww, wh));
  });
  body.push(<path key="wf" d={fr.join(" ")} fill={L ? "#fffaf0" : mix(c, T.text, 0.1)} />, <path key="wo" d={off.join(" ")} fill={L ? hue(T, "navy", d) : mix(c, "#000000", 0.35)} />, <circle key="ro" cx={m} cy={top - rh * 0.4} r={w * 0.06} fill={L ? hue(T, "navy", d) : T.gold} opacity={L ? 1 : 0.7} />);
  body.push(<rect key="df" x={x + w * 0.4 - 4} y={y - h * 0.52 - 4} width={w * 0.2 + 8} height={h * 0.52 + 4} fill={L ? "#fffaf0" : mix(c, T.text, 0.1)} />, <rect key="dr" x={x + w * 0.4} y={y - h * 0.52} width={w * 0.2} height={h * 0.52} fill={hue(T, any(k, "dr", ["green", "teal", "woodD"]), L ? d : 1)} />, <rect key="bs" x={x} y={y - 8} width={w} height={8} fill={dk} opacity="0.6" />);
  const cr = <path key="wx" d={mull.join(" ")} stroke={L ? "#fffaf0" : c} strokeWidth="3" fill="none" />;
  return [<g key={k + "b"}>{body}{L && cr}</g>, <g key={k + "l"}>{on.length > 0 && <path d={on.join(" ")} fill={T.gold} opacity={litO(k, 1, t)} />}</g>];
};
export const Lamp = ({ x, y = G, h = 300, T, k, t, i = 0, cone = true }) => {
  const L = isLight(T), c = L ? hue(T, "iron", 0.7) : tone(T, 0.95);
  return (
    <g>
      {!L && cone && <Shaft T={T} k={k + "lc"} pts={[[x + 34, y - h + 30], [x + 50, y - h + 30], [x + 150, y], [x - 60, y]]} o={0.2} />}
      {!L && <Glow id={k + "lp"} color={T.gold} cx={x + 42} cy={y - h + 30} r={110} o={0.65 + 0.08 * Math.sin(t * 3 + i)} />}
      <path d={`M${x - 7} ${y} L${x - 4} ${y - h} L${x + 4} ${y - h} L${x + 7} ${y} Z ` + box(x - 14, y - 16, 28, 16) + box(x - 10, y - 26, 20, 12) + box(x - 8, y - h * 0.5, 16, 7)} fill={c} />
      <path d={`M${x} ${y - h + 4} Q${x + 10} ${y - h - 24} ${x + 42} ${y - h - 10}`} fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" />
      <path d={`M${x + 30} ${y - h + 6} L${x + 54} ${y - h + 6} L${x + 48} ${y - h + 34} L${x + 36} ${y - h + 34} Z`} fill={L ? "#fff3cc" : T.gold} />
      <path d={`M${x + 24} ${y - h + 7} L${x + 42} ${y - h - 12} L${x + 60} ${y - h + 7} Z ` + box(x + 35, y - h + 33, 14, 5)} fill={c} />
    </g>
  );
};
// a bare pole with small knobs for the wires on its sides: never arms across it, so it cannot be taken for a cross
export const Pole = ({ x, y = G, h = 500, s = 1, T, d = 0.85 }) => {
  const w = 14 * s, c = hue(T, "woodD", d), top = y - h, tip = top - 16 * s;
  const knobs = [0, 10, 20].map((q) => box(x - 14 * s, top + (q - 3) * s, 9 * s, 6 * s) + box(x + 5 * s, top + (q - 3) * s, 9 * s, 6 * s)).join(" ");
  return <g><path d={knobs} fill={isLight(T) ? "#fbf6ea" : mix(c, T.text, 0.3)} /><path d={`M${f1(x - w * 0.6)} ${y} L${f1(x - w * 0.42)} ${f1(tip)} Q${f1(x)} ${f1(tip - 9 * s)} ${f1(x + w * 0.42)} ${f1(tip)} L${f1(x + w * 0.6)} ${y} Z`} fill={c} /></g>;
};
export const Layer = ({ items, T }) => <g>{items.map((b) => b[0])}<LitGlow T={T}>{items.map((b) => b[1])}</LitGlow></g>;
// buildings side by side from x0 to x1
export const row = (fn, { x0 = -60, x1 = 1140, d, T, k, t, minW = 140, maxW = 240, minH = 200, maxH = 400, lit, gap = 6, y = G, door = false }) => {
  const out = []; let x = x0, i = 0;
  while (x < x1) { const w = minW + R(k, "w" + i) * (maxW - minW), h = minH + R(k, "h" + i) * (maxH - minH); out.push(fn({ x, w, h, y, d, T, k: k + i, t, lit, door })); x += w + gap; i++; }
  return out;
};
export const Smoke = ({ x, y, t, T }) => <g>{[0, 1, 2, 3].map((i) => { const ph = (t * 0.35 + i / 4) % 1; return <circle key={i} cx={x + Math.sin(ph * 5 + i) * 14 + ph * 30} cy={y - ph * 160} r={10 + ph * 22} fill={pick(T, "#ffffff", T.soft)} opacity={(1 - ph) * pick(T, 0.55, 0.3)} />; })}</g>;
// a line of small flags or washing between two points
export const Bunting = ({ x0, x1, y, sag, n, t, T, h = 46, w = 34, cs = ["red", "cream", "teal", "gold", "plum"] }) => { const at = (u) => [x0 + (x1 - x0) * u, y + Math.sin(u * Math.PI) * sag]; return <g><path d={"M" + seq(13, (i) => at(i / 12).map(f1).join(" ")).join(" L")} fill="none" stroke={pick(T, "#8a6a4a", T.line)} strokeWidth="2.5" />{seq(n, (i) => { const [x, yy] = at((i + 0.6) / n); return <path key={i} d={`M${f1(x - w / 2)} ${f1(yy)} L${f1(x + w / 2)} ${f1(yy)} L${f1(x)} ${f1(yy + h)} Z`} fill={hue(T, cs[i % cs.length], 0.8)} transform={`rotate(${f1(Math.sin(t * 1.5 + i) * 6)} ${f1(x)} ${f1(yy)})`} />; })}</g>; };
