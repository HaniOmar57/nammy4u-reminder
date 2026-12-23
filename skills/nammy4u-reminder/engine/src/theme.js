// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the palettes live in themes.json (50 of them). sky = top, middle, bottom of the background.
import THEMES from "./themes.json";

export { THEMES };
export const theme = (name) => THEMES[name] || THEMES.night;
