#!/usr/bin/env node
// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the source check. Fetches the verse or the hadith from a trusted source, keeps it in the
// user's folder, and checks that every word on screen is the source's own wording (and that a hadith is sahih or hasan).
//   node sources.mjs find-ayah "<words of the verse>"            where is this verse? (no harakat needed)
//   node sources.mjs ayah 2:261[-262] --folder "<folder>"         fetch a verse (or verses) from alquran.cloud (Tanzil text)
//   node sources.mjs hadith <id> --folder "<folder>"              fetch a hadith, its grade and its reference from HadeethEnc.com
//   node sources.mjs check "<folder>/nammy4u-plan.json"           compare the plan's words with what was fetched (no internet)
// Nothing here writes Quran or hadith text from memory: every word comes from the fetched files.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { WORK, HARAKAT, arg, bare, dropBasmala, readJson, words, writeJson } from "./lib/common.mjs";

// print the answer and let node end by itself (process.exit while a fetch is closing trips a Windows assertion)
class Stop extends Error { constructor(o) { super("stop"); this.o = o; } }
const out = (o) => { throw new Stop(o); };
const Q = "https://api.alquran.cloud/v1", HD = "https://hadeethenc.com/api/v1";
// the credits the sources' terms ask for (LICENSE.md): Tanzil with its link; HadeethEnc by name
export const CREDIT_AYAH = "نص القرآن: مشروع Tanzil ‏(https://tanzil.net) عبر alquran.cloud · المعنى: التفسير الميسر";
export const CREDIT_HADITH = "نص الحديث ودرجته وشرحه: موسوعة الأحاديث النبوية HadeethEnc.com";
const get = async (u) => {
  let r;
  try { r = await fetch(u, { headers: { "User-Agent": "nammy4u-reminder" } }); } catch (e) { out({ ok: false, error: "no internet, or the source did not answer: " + e.message, url: u }); }
  if (!r.ok) out({ ok: false, error: `the source answered ${r.status}`, url: u });
  return r.json();
};
const AR_DIGITS = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
const plain = (s) => s.replace(HARAKAT, "").replace(/\s+/g, " ").trim(); // a name without its marks
const flat = (s) => words(s).map(bare).filter(Boolean).join(" ");
const dirOf = (folder) => path.join(path.resolve(folder), WORK, "sources");
// run as a command only when called directly (render.mjs imports checkPlan)
const MAIN = !!process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
const [cmd, a] = MAIN ? process.argv.slice(2) : [];

// ---- the check: the plan's words against the fetched sources; used by render.mjs too ----
export const checkPlan = (planFile) => {
  const P = readJson(planFile);
  const folder = path.dirname(path.resolve(planFile));
  if (P.kind !== "verse" && P.kind !== "hadith") return { ok: true, needed: false };
  // the user checked it themselves (a hadith that HadeethEnc does not have): a link to the source must be there
  if (P.source_check === "user") {
    if (!P.source_url) return { ok: false, problems: ["source_check is «user» but source_url (the link the user gave) is missing"] };
    return { ok: true, by: "user", url: P.source_url, label: (P.source && P.source.lines && P.source.lines[0]) || "", records: [] };
  }
  const dir = dirOf(folder);
  const recs = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => readJson(path.join(dir, f))) : [];
  const want = P.kind === "verse" ? "ayah" : "hadith";
  const mine = recs.filter((r) => r.type === want && (!P.source_ref || r.ref === P.source_ref || r.id === String(P.source_ref)));
  if (!mine.length) return { ok: false, problems: [`no ${want} was fetched for this folder: run sources.mjs ${want === "ayah" ? "ayah <s>:<a>" : "hadith <id>"} --folder "<folder>"`] };
  const problems = [];
  if (want === "hadith") mine.filter((r) => !r.usable).forEach((r) => problems.push(`hadith ${r.id}: grade «${r.grade}» is not sahih or hasan`));
  const hay = mine.flatMap((r) => r.type === "ayah" ? r.ayat.flatMap((x) => [flat(x.simple), flat(x.uthmani)]) : [flat(r.matn)]);
  const all = hay.join(" | ");
  const expl = mine.flatMap((r) => r.type === "ayah" ? r.ayat.map((x) => flat(x.tafsir || "")) : [flat(r.explanation || "")]).filter(Boolean);
  const scenes = (P.scenes || []).map((s, i) => {
    if (s.own) return { i, own: true };
    if (s.explain) { const t = flat(s.text || ""); return { i, explain: true, found: !t || expl.some((h) => (" " + h + " ").includes(" " + t + " ")), text: s.text }; }
    const t = flat(s.text || "");
    return { i, found: !t || hay.some((h) => (" " + h + " ").includes(" " + t + " ")), text: s.text };
  });
  scenes.filter((x) => x.found === false && x.explain).forEach((x) => problems.push(`scene ${x.i}: «${x.text}» is marked explain but is not the explanation's wording (التفسير الميسر / شرح HadeethEnc): copy it as written`));
  scenes.filter((x) => x.found === false && !x.explain).forEach((x) => problems.push(`scene ${x.i}: «${x.text}» is not the source's wording (copy it from the source; a line of your own, such as «قال ﷺ», needs "own": true)`));
  const said = scenes.filter((x) => x.found && !x.explain).map((x) => flat(P.scenes[x.i].text)).join(" ").split(" ").filter(Boolean).length;
  const total = Math.max(...hay.map((h) => h.split(" ").length));
  return { ok: !problems.length, problems, records: mine, label: mine.map((r) => r.label).join(" · "), quoted_words: said, source_words: total, own_scenes: scenes.filter((x) => x.own).map((x) => x.i), all_length: all.length };
};

const main = async () => {
  if (cmd === "find-ayah") {
    if (!a) out({ ok: false, error: 'usage: node sources.mjs find-ayah "<words>"' });
    const d = (await get(`${Q}/search/${encodeURIComponent(plain(a))}/all/quran-simple-clean`)).data;
    const m = (d && d.matches) || [];
    out({ ok: true, count: d ? d.count : 0, matches: m.slice(0, 8).map((x) => ({ ref: `${x.surah.number}:${x.numberInSurah}`, surah: plain(x.surah.name), text: x.text })), next: "node sources.mjs ayah <surah>:<ayah> --folder \"<folder>\"" });
  }
  
  if (cmd === "ayah") {
    const folder = arg("--folder");
    const m = /^(\d{1,3}):(\d{1,3})(?:-(\d{1,3}))?$/.exec(a || "");
    if (!m || !folder) out({ ok: false, error: 'usage: node sources.mjs ayah 2:261[-262] --folder "<folder>"' });
    const s = +m[1], from = +m[2], to = +(m[3] || m[2]);
    if (to < from || to - from > 20) out({ ok: false, error: "a range is from-to, at most 20 verses" });
    const ayat = [];
    for (let n = from; n <= to; n++) {
      const d = (await get(`${Q}/ayah/${s}:${n}/editions/quran-uthmani,quran-simple-clean,ar.muyassar`)).data;
      ayat.push({ ayah: n, uthmani: dropBasmala(d[0].text.replace(/^\uFEFF/, ""), s, n), simple: dropBasmala(d[1].text.replace(/^\uFEFF/, ""), s, n), tafsir: d[2].text });
    }
    const first = (await get(`${Q}/ayah/${s}:${from}`)).data.surah;
    const surah = plain(first.name).replace(/^سورة\s*/, "");
    const where = from === to ? `الآية ${AR_DIGITS(from)}` : `الآيات ${AR_DIGITS(from)}–${AR_DIGITS(to)}`;
    const rec = { type: "ayah", ref: `${s}:${from}${to > from ? "-" + to : ""}`, surah, surah_number: s, from, to, ayat,
      label: `سورة ${surah} · ${where}`, url: `https://quran.com/${s}/${from}${to > from ? "-" + to : ""}`, credit: CREDIT_AYAH };
    const f = path.join(dirOf(folder), `ayah_${s}_${from}${to > from ? "-" + to : ""}.json`);
    writeJson(f, rec);
    out({ ok: true, saved: f, label: rec.label, text: ayat.map((x) => x.uthmani).join(" ۝ "), plain_text: ayat.map((x) => x.simple).join(" "), tafsir: ayat.map((x) => x.tafsir).join(" ") });
  }
  
  if (cmd === "hadith") {
    const folder = arg("--folder");
    if (!/^\d+$/.test(a || "") || !folder) out({ ok: false, error: 'usage: node sources.mjs hadith <HadeethEnc id> --folder "<folder>"' });
    const h = await get(`${HD}/hadeeths/one/?language=ar&id=${a}`);
    const grade = (h.grade || "").trim();
    // only a plain sahih or hasan grade is accepted; a weak, fabricated or qualified grade stops the video
    const usable = /^(صحيح|حسن)/.test(grade) && !/ضعيف|موضوع|منكر|شاذ|لا يصح/.test(grade);
    const refs = (h.reference || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const books = refs.map((l) => { const n = (l.match(/\((\d+)\)\s*\.?$/) || [])[1]; const b = l.split("(")[0].replace(/[،,.\s]+$/, "").trim(); return n ? `${b} ${AR_DIGITS(n)}` : null; }).filter(Boolean);
    const rec = { type: "hadith", id: String(h.id), title: h.title, matn: h.hadeeth, grade, usable, attribution: h.attribution, reference: refs, books, explanation: h.explanation || "", lessons: h.hints || [],
      label: books[0] ? `${books[0]} · ${grade}` : `${h.attribution} · ${grade}`, url: `https://hadeethenc.com/ar/browse/hadith/${h.id}`, credit: CREDIT_HADITH };
    const f = path.join(dirOf(folder), `hadith_${a}.json`);
    writeJson(f, rec);
    out({ ok: usable, saved: f, grade, usable, label: rec.label, attribution: h.attribution, matn: h.hadeeth, explanation: h.explanation, url: rec.url,
      ...(usable ? {} : { error: `the grade is «${grade}»: not sahih or hasan, so no video on this hadith` }) });
  }
  
  
  if (cmd === "check") {
    if (!a || !fs.existsSync(a)) out({ ok: false, error: 'usage: node sources.mjs check "<folder>/nammy4u-plan.json"' });
    const r = checkPlan(a);
    out({ ...r, records: (r.records || []).map((x) => ({ type: x.type, ref: x.ref || x.id, label: x.label, url: x.url })) });
  }
  
  if (cmd && !["find-ayah", "ayah", "hadith", "check"].includes(cmd)) out({ ok: false, error: "commands: find-ayah, ayah, hadith, check" });
  
};
if (MAIN) {
  try { await main(); } catch (e) {
    const o = e instanceof Stop ? e.o : { ok: false, error: String(e && e.message || e) };
    console.log(JSON.stringify(o, null, 1)); process.exitCode = o.ok === false ? 1 : 0;
  }
}
