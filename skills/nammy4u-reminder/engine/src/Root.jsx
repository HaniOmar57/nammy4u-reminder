// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the one composition, 1080 x 1920 at 30 fps; its length comes from the plan.
import React from "react";
import { Composition } from "remotion";
import { Reminder, timeline, layoutOf } from "./Reminder.jsx";
import { Gallery } from "./Gallery.jsx";

const sample = {
  theme: "night", kind: "own", lead: 0.7, voiceDur: 6, textSize: 1, voiceFile: null, ambienceFile: null,
  scenes: [
    { text: "في كل ليلة باب مفتوح", from: 0, to: 2.8, motif: "crescent", words: [{ w: "في", t: 0.1 }, { w: "كل", t: 0.4 }, { w: "ليلة", t: 0.8 }, { w: "باب", t: 1.4, gold: true }, { w: "مفتوح", t: 1.9, gold: true }] },
    { text: "فارفع يديك", from: 3.2, to: 6, motif: "lanterns", words: [{ w: "فارفع", t: 3.3 }, { w: "يديك", t: 4, gold: true }] },
  ],
  source: null,
};

export const Root = () => (
  <>
  <Composition id="Gallery" component={Gallery} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{ items: [{ motif: "star", theme: "night" }] }} calculateMetadata={({ props }) => ({ durationInFrames: props.items.length })} />
  <Composition
    id="Reminder"
    component={Reminder}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={300}
    defaultProps={sample}
    calculateMetadata={({ props }) => ({ durationInFrames: Math.ceil(timeline(props).total * 30), width: layoutOf(props).W, height: layoutOf(props).H })}
  />
  </>
);
