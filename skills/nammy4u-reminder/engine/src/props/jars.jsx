// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the thing «jars» (جرار فخار).
import React from "react";
import { Jar } from "../prop-kit.jsx";

const Jars = ({ C }) => <g><Jar x={-78} C={C} tall /><Jar x={98} s={0.68} C={C} /><Jar x={22} s={0.9} C={C} /></g>;

const jars = { C: Jars, foot: 132 };
export default jars;
