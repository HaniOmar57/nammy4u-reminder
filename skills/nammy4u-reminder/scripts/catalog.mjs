#!/usr/bin/env node
// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: rebuilds CATALOG.md from engine/src/themes.json and catalog.json.  node catalog.mjs
import fs from "node:fs";
import path from "node:path";
import { SKILL } from "./lib/common.mjs";
const src = path.join(SKILL, "engine", "src");
const TH = JSON.parse(fs.readFileSync(path.join(src, "themes.json"), "utf8"));
const C = JSON.parse(fs.readFileSync(path.join(src, "catalog.json"), "utf8"));
const n = (o) => Object.keys(o).length;
const L = [];
L.push("# فهرس nammy4u-reminder", "", `${n(TH)} ثيم ألوان · ${n(C.motifs)} حركة · ${n(C.places)} مكان · ${n(C.people)} شخصية · ${n(C.poses)} وضعية · ${n(C.props || {})} غرض.`, "The plan uses the English keys; the Arabic names are for the plan reply to the user.", "");
L.push("## الثيمات (theme)", "| key | الاسم | يناسب |", "|---|---|---|", ...Object.entries(TH).map(([k, v]) => `| \`${k}\` | ${v.ar} | ${v.mood} |`), "");
L.push("## الحركات (motif)", "`none` = بدون حركة (يبقى الخلفية والمكان والناس بس).", "", "| key | الاسم | النوع | يناسب |", "|---|---|---|---|", ...Object.entries(C.motifs).map(([k, v]) => `| \`${k}\` | ${v.ar} | ${v.group} | ${v.mood} |`), "");
L.push("## الأماكن (place)", "خلفية كاملة ورا الحركة والناس، لكل مشهد. بلا مكان = اتركه `null`. مع مكان، الحركة للسما بس: `moon` و`crescent` و`stars` تخلي المشهد كله ليل، و`rays` و`clouds` و`birds` تنرسم ورا البيوت، وغيرها خليها `none` حتى ما يزدحم المشهد.", "", "| key | الاسم | يناسب |", "|---|---|---|", ...Object.entries(C.places).map(([k, v]) => `| \`${k}\` | ${v.ar} | ${v.mood} |`), "");
L.push("## الشخصيات (who)", "ظلال بدون وجوه، ناس عاديين من اليوم. ما نرسم نبي ولا صحابي ولا ملك.", "", "| key | الاسم |", "|---|---|", ...Object.entries(C.people).map(([k, v]) => `| \`${k}\` | ${v} |`), "");
L.push("## الأغراض (props)", "أشياء صغيرة توگف بالمشهد: `\"props\": [{\"what\": \"cart\", \"x\": 300}]` (`s` الحجم، `flip` يگلبها، `front` تنرسم گدّام الناس).", "", "| key | الاسم |", "|---|---|", ...Object.entries(C.props || {}).map(([k, v]) => `| \`${k}\` | ${v} |`), "");
L.push("## الوضعيات (pose)", "| key | الاسم |", "|---|---|", ...Object.entries(C.poses).map(([k, v]) => `| \`${k}\` | ${v} |`), "");
L.push("", "© 2026 nammy4u · nammy4u-reminder (LICENSE.md)");
fs.writeFileSync(path.join(SKILL, "CATALOG.md"), L.join("\n"));
console.log(JSON.stringify({ ok: true, themes: n(TH), motifs: n(C.motifs), places: n(C.places), people: n(C.people), poses: n(C.poses) }));
