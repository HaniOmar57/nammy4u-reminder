// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «sacks» (أكياس حبوب).
import React from "react";
import { OpenSack, Sack } from "../prop-kit.jsx";

const Sacks = ({ C }) => <g><Sack x={-92} C={C} /><Sack x={124} s={0.72} C={C} /><OpenSack x={24} s={0.92} C={C} /></g>;

const sacks = { C: Sacks, foot: 160 };
export default sacks;
