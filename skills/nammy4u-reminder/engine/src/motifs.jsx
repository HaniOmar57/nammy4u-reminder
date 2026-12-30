// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the picture of one scene. Finds its motif, its place and its small things by name, and hands them to
// picture.jsx with the people. The motifs are in drawn/, the places in places/, the small things in props/ (one file each).
import React from "react";
import { isLight } from "./colours.js";
import { DRAWN } from "./drawn/index.js";
import { Figures } from "./figures.jsx";
import { Picture } from "./picture.jsx";
import { PLACES } from "./places/index.js";
import { THINGS } from "./props/index.js";
import { theme } from "./theme.js";

const W = 1080, H = 1100;
// a place has its own sky. The moon, the crescent and the stars turn the whole place into night; rays, clouds and birds are
// drawn in its sky, behind the buildings; any other motif is drawn over the place
const NIGHT = new Set(["moon", "crescent", "stars"]), BEHIND = new Set(["rays", "clouds", "birds"]);
const EMPTY = { C: () => null };
const isNight = (place, motif) => !!place && NIGHT.has(motif);
// a light theme has no night: a night scene in it takes the colours of the night theme, the picture and the words together
export const sceneTheme = (T, s) => (isNight(s.place, s.motif) && isLight(T) ? theme("night") : T);
export const isRoom = (place) => !!PLACES[place]?.inside || place === "cave";

export const Motif = ({ name, t, T, k, figures = null, place = null, dur = 6, flat = false, props = null, sky = { y: 0, s: 1 }, clear = false }) => {
  const night = isNight(place, name);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 110, overflow: "visible" }}>
      <Picture t={t} T={sceneTheme(T, { place, motif: name })} k={k} dur={dur} flat={flat}
        Motif={name === "none" || night ? null : DRAWN[name] || DRAWN.star}
        place={place ? PLACES[place] || EMPTY : null} night={night ? name : null} behind={!!place && BEHIND.has(name)} sky={sky} clear={clear}
        people={figures || []} Figures={Figures} props={props} things={THINGS} />
    </svg>
  );
};
