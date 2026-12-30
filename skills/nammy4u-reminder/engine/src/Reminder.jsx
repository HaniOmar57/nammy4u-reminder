// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the film. Background, one Scene per phrase (motif + words), the source card, the voice and the place's sound.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { loadFont as loadAmiri } from "@remotion/google-fonts/Amiri";
import { loadFont as loadLora } from "@remotion/google-fonts/Lora";
import { loadFont as loadNaskh } from "@remotion/google-fonts/NotoNaskhArabic";
import { loadFont as loadKufi } from "@remotion/google-fonts/ReemKufi";
import { loadFont as loadRuqaa } from "@remotion/google-fonts/ArefRuqaa";
import { loadFont as loadCairo } from "@remotion/google-fonts/Cairo";
import { Counter, Progress } from "./Story.jsx";
import { theme } from "./theme.js";
import { Background } from "./Background.jsx";
import { Motif, isRoom, sceneTheme } from "./motifs.jsx";
import { Words, fontSizeFor } from "./Words.jsx";
import { SourceCard, SourcePill } from "./SourceCard.jsx";
import { clamp01, easeOut } from "./shapes.js";

const { fontFamily: AR } = loadAmiri("normal", { weights: ["400", "700"], subsets: ["arabic", "latin"] });
const { fontFamily: EN } = loadLora("normal", { weights: ["400"], subsets: ["latin"] });
// the words' hand: amiri (default, classic naskh) · naskh (clean modern naskh) · kufi (geometric) · ruqaa (handwritten)
const FONTS = {
  amiri: AR,
  naskh: loadNaskh("normal", { weights: ["700"], subsets: ["arabic"] }).fontFamily,
  kufi: loadKufi("normal", { weights: ["700"], subsets: ["arabic"] }).fontFamily,
  ruqaa: loadRuqaa("normal", { weights: ["700"], subsets: ["arabic"] }).fontFamily,
  cairo: loadCairo("normal", { weights: ["700", "800"], subsets: ["arabic"] }).fontFamily,
};
// the storybook style: the words as a big headline at the top, the picture below it on a floor, people in flat colours
const STORY = { mx: 0, my: 318, ms: 1, box: { top: 110, height: 360 }, ground: 318 + 1176, counterY: 560 };
// the top of the picture melts into the page under the words; a room and a cave melt a little lower, since their walls go all the way up
const storyMask = (place) => { const d = isRoom(place) ? 80 : 0; return `linear-gradient(180deg, transparent ${60 + d}px, #000 ${250 + d}px)`; };
const storyFloor = (T) => <div style={{ position: "absolute", left: 0, right: 0, top: STORY.ground - 40, bottom: 0, background: `linear-gradient(180deg, transparent, ${T.floor || T.sky[2]} 60px, ${T.floor || T.sky[2]})` }} />;
const isStory = (p) => p.style === "story" && (p.format || "vertical") === "vertical";
const fontOf = (p) => FONTS[p.font] || (p.style === "story" ? FONTS.cairo : AR);
const XF = 0.4; // cross-fade between scenes, seconds
// the coins of a counter hang over the picture: the motif (and the moon) sit a little lower and smaller, and lower still under the row of labels
const skyOf = (p, s) => (!p.counter ? undefined : s.rank ? { y: 268, s: 0.76 } : isStory(p) ? { y: 96, s: 0.92 } : undefined);
// the frame: vertical 9:16 (as drawn), wide 16:9 (the picture on the left, the words on the right), square 1:1 (picture above, words below)
export const LAYOUT = {
  vertical: { W: 1080, H: 1920, mx: 0, my: 0, ms: 1, box: null, fs: 1, band: { left: 0, right: 0, top: 1120, height: 720, dir: 180 }, card: [540, 960, 1], mask: null },
  wide: { W: 1920, H: 1080, mx: 0, my: -81, ms: 0.92, box: { left: 1010, right: 60, top: 140, height: 800 }, fs: 0.82, band: { left: 900, right: 0, top: 0, height: 1080, dir: 90 }, card: [960, 540, 1], mask: "linear-gradient(90deg, #000 78%, transparent 99%)" },
  square: { W: 1080, H: 1080, mx: 205, my: -48, ms: 0.62, box: { left: 60, right: 60, top: 690, height: 360 }, fs: 0.62, band: { left: 0, right: 0, top: 640, height: 440, dir: 180 }, card: [540, 540, 0.8], mask: "linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)" },
};
export const layoutOf = (p) => LAYOUT[p.format] || LAYOUT.vertical;

export const timeline = (p) => {
  const lead = p.lead ?? 0.7;
  const speechEnd = lead + p.voiceDur;
  const hasCard = !!(p.source && p.source.lines && p.source.lines.length);
  const cardAt = speechEnd + 0.5;
  const total = hasCard ? cardAt + 4.6 : speechEnd + 2;
  const spans = p.scenes.map((s, i) => {
    const start = i === 0 ? 0 : lead + s.from;
    const end = i === p.scenes.length - 1 ? (hasCard ? cardAt + 0.6 : total) : lead + p.scenes[i + 1].from;
    return { start, end };
  });
  return { lead, speechEnd, hasCard, cardAt, total, spans };
};

const Scene = ({ s, i, T: film, p, span, lead }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const len = span.end - span.start;
  const fin = i === 0 ? 1 : clamp01(t / XF);
  const fout = 1 - clamp01((t - len) / XF);
  const offset = lead - span.start; // voice time -> scene time
  const words = s.words.map((w) => ({ ...w, t: w.t + offset }));
  const still = p.kind === "verse" && !s.own && !s.explain; // own and explain lines are never drawn as Quran
  const size = fontSizeFor(s.text, p.textSize || 1);
  const story = isStory(p), T = sceneTheme(film, s);
  const Lw = story ? { ...layoutOf(p), ...STORY, fs: 1.15, band: null, mask: storyMask(s.place) } : layoutOf(p);
  // the change between scenes: "light" (default: a soft band of light sweeps across), "zoom" (the old scene drifts in and blurs away), "fade"
  const tr = p.transition || "light";
  const vis = Math.min(fin, fout);
  const look = tr === "zoom"
    ? { transform: `scale(${((1 + 0.05 * (1 - fin)) * (1 + 0.07 * (1 - fout))).toFixed(4)})`, filter: vis < 1 ? `blur(${((1 - vis) * 8).toFixed(2)}px)` : undefined }
    : {};
  const sweep = tr === "light" && i > 0 && t < 1.2 ? clamp01(t / 1.2) : null;
  return (
    <AbsoluteFill style={{ opacity: vis, ...look }}>
      {T !== film && <Background T={T} id={"n4u" + i} />}
      {T !== film && story && storyFloor(T)}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${Lw.mx}px, ${Lw.my}px) scale(${Lw.ms})`, WebkitMaskImage: Lw.mask || undefined, maskImage: Lw.mask || undefined }}>
        <Motif name={s.motif} t={t} T={T} k={"m" + i} figures={s.people} place={s.place || null} dur={len} flat={p.style === "story"} props={s.props || null} sky={skyOf(p, s)} clear={!!p.counter && isStory(p)} />
      </div>
      {Lw.band && <div style={{ position: "absolute", left: Lw.band.left, right: Lw.band.right, top: Lw.band.top, height: Lw.band.height, background: `linear-gradient(${Lw.band.dir}deg, transparent, ${T.deep}88 30%, ${T.deep}88 70%, transparent)` }} />}
      <Words flat={story} box={Lw.box} words={words} t={t} T={T} size={size * Lw.fs * (p.font === "kufi" ? 0.9 : 1)} font={fontOf(p)} reveal={p.reveal || "rise"} still={still} brackets={still && !/[﴿﴾]/.test(s.text)} />
      {sweep !== null && (
        <div style={{ position: "absolute", top: -200, bottom: -200, width: 520, left: 1080 - sweep * 1700, transform: "skewX(-14deg)", opacity: Math.sin(sweep * Math.PI) * 0.55, mixBlendMode: "screen",
          background: `linear-gradient(90deg, transparent, ${T.gold}22 30%, ${T.gold}66 50%, ${T.gold}22 70%, transparent)` }} />
      )}
      {p.bilingual && s.en && (
        <div style={{ position: "absolute", left: 90, right: 90, top: 1730, textAlign: "center", fontFamily: EN, fontSize: 38, lineHeight: 1.4, color: T.soft, opacity: easeOut((t - (words[0]?.t ?? 0)) / 0.6) }}>{s.en}</div>
      )}
    </AbsoluteFill>
  );
};

// the source card is drawn for 1080 x 1920; in another frame it is moved to the frame's middle and a dim covers the whole frame
const CardPlace = ({ L, T, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (L === LAYOUT.vertical) return children;
  const [cx, cy, s] = L.card;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "540px 960px", transform: `translate(${cx - 540}px, ${cy - 960}px) scale(${s})` }}>{children}</div>
    </AbsoluteFill>
  );
};

// the counter lives above the scenes, so it does not flicker in the cross-fades; it follows the scene being spoken
const sceneAt = (tl, t) => { let i = 0; tl.spans.forEach((s, j) => { if (t >= s.start) i = j; }); return i; };
const StoryCounter = ({ p, tl, T, t }) => {
  const i = sceneAt(tl, t);
  if (tl.hasCard && t > tl.cardAt) return null;
  const sc = p.scenes[i], ts = t - tl.spans[i].start;
  const y = isStory(p) ? STORY.counterY : 150;
  const o = 1 - clamp01((t - (tl.cardAt - 0.4)) / 0.4);
  return <div style={{ position: "absolute", inset: 0, opacity: tl.hasCard ? o : 1 }}><Counter c={p.counter} scene={sc} ts={ts} T={T} y={y} font={fontOf(p)} /></div>;
};

export const Reminder = (p) => {
  const T = theme(p.theme);
  const { fps } = useVideoConfig();
  const f = useCurrentFrame();
  const tl = timeline(p);
  const fr = (s) => Math.round(s * fps);
  const cam = interpolate(f / fps, [0, tl.total], [1, 1.05]);
  const endFade = 1 - clamp01((f / fps - (tl.total - 0.6)) / 0.6);
  // what lies over the scenes (the source label, the bar, the coins) takes the colours of the scene being shown
  const now = tl.hasCard && f / fps > tl.cardAt + 0.4 ? T : sceneTheme(T, p.scenes[sceneAt(tl, f / fps)] || {});
  return (
    <AbsoluteFill style={{ backgroundColor: T.deep }}>
      <AbsoluteFill style={{ opacity: endFade }}>
        <Background T={T} />
        {isStory(p) && storyFloor(T)}
        <AbsoluteFill style={{ transform: `scale(${cam})` }}>
          {p.scenes.map((s, i) => (
            <Sequence key={i} from={fr(tl.spans[i].start)} durationInFrames={Math.max(1, fr(tl.spans[i].end - tl.spans[i].start + XF))}>
              <Scene s={s} i={i} T={T} p={p} span={tl.spans[i]} lead={tl.lead} />
            </Sequence>
          ))}
        </AbsoluteFill>
        {tl.hasCard && (
          <Sequence from={fr(tl.cardAt)}>
            <CardPlace L={layoutOf(p)} T={T}>
              <SourceCard T={T} lines={p.source.lines} en={p.bilingual ? p.source.en || [] : []} font={AR} latin={EN} />
            </CardPlace>
          </Sequence>
        )}
        {p.pill && !isStory(p) && <SourcePill T={now} text={p.pill} W={layoutOf(p).W} font={AR} t={f / fps} until={tl.hasCard ? tl.cardAt : tl.total} />}
        {p.counter && <StoryCounter p={p} tl={tl} T={now} t={f / fps} />}
        {p.progress !== false && <Progress t={f / fps} total={tl.total} T={now} light={p.style === "story"} source={isStory(p) ? p.pill || (p.source && p.source.lines ? p.source.lines[0] : "") : ""} signature={isStory(p) ? p.signature : ""} font={fontOf(p)} latin={EN} />}
        {p.signature && !isStory(p) && (
          <div style={{ position: "absolute", bottom: p.progress === false ? 70 : 100, left: 0, right: 0, textAlign: "center", fontFamily: EN, fontSize: 30, letterSpacing: 4, color: now.soft, opacity: 0.7 }}>{p.signature}</div>
        )}
      </AbsoluteFill>
      {p.voiceFile && (
        <Sequence from={fr(tl.lead)}>
          <Audio src={staticFile(p.voiceFile)} />
        </Sequence>
      )}
      {p.ambienceFile && <Audio src={staticFile(p.ambienceFile)} />}
    </AbsoluteFill>
  );
};
