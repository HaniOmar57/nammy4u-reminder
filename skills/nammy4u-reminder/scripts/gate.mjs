#!/usr/bin/env node
// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: the source gate. Reads the user's text, says what it is (hadith, verse, dua, own words)
// and whether the source it needs is there. Writes <folder>/.nammy4u/text.json only when the build may go on.
//   node gate.mjs --text "<folder>/النص.txt" [--hadith | --verse | --dua | --own]
import fs from "node:fs";
import path from "node:path";
import { WORK, arg, flag, out, writeJson } from "./lib/common.mjs";

const file = arg("--text");
if (!file || !fs.existsSync(file)) out({ ok: false, error: 'usage: node gate.mjs --text "<file>"' });
const lines = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "")
  .replace(/\[([^\]]*)\]\((?:https?:[^)]*)\)/g, "$1") // a pasted link keeps only its text
  .replace(/https?:\/\/\S+/g, "")
  .split(/\r?\n/).map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean);
if (!lines.length) out({ ok: false, error: "the text file is empty" });

// a source line starts like one, or is a short line naming a book of hadith, or reads «سورة/name + number»
const STARTERS = /^(المصدر|المرجع|رواه|أخرجه|اخرجه|متفق عليه|صححه|حسنه|انظر|الراوي|المحدث|خلاصة حكم|درجته|سورة|\[|\()/;
const BOOK = /(^|[\s(\[«،:])(صحيح|سنن|مسند|البخاري|مسلم|الترمذي|أبو داود|أبي داود|ابو داود|النسائي|ابن ماجه|ابن ماجة|أحمد|الموطأ|الدارمي|ابن حبان|الحاكم|الطبراني|البيهقي|ابن خزيمة|الدرر السنية)(?=$|[\s)\]»،.:0-9٠-٩])/;
const VERSE_SRC = /^[؀-ۿ ]{2,20}\s*[:،-]?\s*[0-9٠-٩]+(\s*[-–]\s*[0-9٠-٩]+)?$/;
const isSourceLine = (l) => STARTERS.test(l) || (l.length <= 70 && BOOK.test(l)) || VERSE_SRC.test(l);
const BOOKS = { test: (l) => isSourceLine(l) };

// source lines are the trailing lines that read like a source (the body keeps at least one line)
let cut = lines.length;
while (cut > 1 && isSourceLine(lines[cut - 1])) cut--;
const bodyLines = lines.slice(0, cut);
const source = lines.slice(cut);
const body = bodyLines.join("\n");

let kind = flag("--hadith") ? "hadith" : flag("--verse") ? "verse" : flag("--dua") ? "dua" : flag("--own") ? "own" : null;
if (!kind) {
  if (/[﴿﴾]/.test(body) || source.some((l) => /سورة/.test(l) || (VERSE_SRC.test(l) && !BOOK.test(l)))) kind = "verse";
  else if (/ﷺ|صلى الله عليه وسلم|صلى الله عليه و سلم|رسول الله|قال النبي|عن النبي|كان النبي|رضي الله عن|قال الله تعالى في الحديث القدسي/.test(body)) kind = "hadith";
  else if (/^(اللهم|ربنا|رب |يا رب|يا الله)/.test(body)) kind = "dua";
  else kind = "own";
}

const hasDigits = (l) => /[0-9٠-٩]/.test(l);
let ok = true, need = null;
if (kind === "hadith" && !source.some((l) => BOOKS.test(l))) { ok = false; need = "hadith_source"; }
if (kind === "verse" && !source.some((l) => hasDigits(l) || /سورة/.test(l))) { ok = false; need = "surah_and_ayah"; }
if (!ok) out({ ok: false, kind, need, body_lines: bodyLines.length, source_lines: source });

const dest = path.join(path.dirname(path.resolve(file)), WORK, "text.json");
writeJson(dest, { kind, body, bodyLines, source });
out({ ok: true, kind, source, body_lines: bodyLines.length, written: dest });
