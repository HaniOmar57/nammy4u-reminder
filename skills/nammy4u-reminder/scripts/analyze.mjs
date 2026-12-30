#!/usr/bin/env node
// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: cuts the text into phrases and gives each phrase its time in the voice.
// It finds where the voice pauses (FFmpeg silencedetect), spreads the phrases over the spoken time by their length,
// and snaps each cut to the nearest pause. Writes <folder>/nammy4u-plan.json with a first plan for Claude to finish.
//   node analyze.mjs --folder "<folder>" --voice "<voice file>"
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { WORK, arg, bare, flag, out, readJson, tool, weight, words, writeJson } from "./lib/common.mjs";
import { align, hear } from "./lib/hear.mjs";

const folder = arg("--folder"), voice = arg("--voice");
if (!folder || !voice || !fs.existsSync(voice)) out({ ok: false, error: 'usage: node analyze.mjs --folder "<folder>" --voice "<voice>"' });
const textFile = path.join(folder, WORK, "text.json");
if (!fs.existsSync(textFile)) out({ ok: false, error: "run gate.mjs first" });
const T = readJson(textFile);
const ffmpeg = tool("ffmpeg"), ffprobe = tool("ffprobe");
if (!ffmpeg || !ffprobe) out({ ok: false, error: "FFmpeg is missing: run setup.mjs --check" });

const dur = parseFloat(spawnSync(ffprobe.path, ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", voice], { encoding: "utf8", windowsHide: true }).stdout);
if (!(dur > 0)) out({ ok: false, error: "could not read the voice file" });

// pauses
const sd = spawnSync(ffmpeg.path, ["-hide_banner", "-nostats", "-i", voice, "-af", "silencedetect=noise=-35dB:d=0.18", "-f", "null", "-"], { encoding: "utf8", windowsHide: true, maxBuffer: 1 << 25 });
const log = sd.stderr || "";
const sil = [];
let open = null;
for (const m of log.matchAll(/silence_(start|end): (-?[\d.]+)/g)) {
  if (m[1] === "start") open = Math.max(0, parseFloat(m[2]));
  else if (open !== null) { sil.push([open, parseFloat(m[2])]); open = null; }
}
if (open !== null) sil.push([open, dur]);
// spoken spans
const speech = [];
let cur = 0;
for (const [a, b] of sil) { if (a - cur > 0.05) speech.push([cur, a]); cur = b; }
if (dur - cur > 0.05) speech.push([cur, dur]);
if (!speech.length) out({ ok: false, error: "the voice file seems silent" });
const spoken = speech.reduce((s, [a, b]) => s + (b - a), 0);
const atSpoken = (x) => { // spoken-time position -> real time
  let acc = 0;
  for (const [a, b] of speech) { if (acc + (b - a) >= x) return a + (x - acc); acc += b - a; }
  return speech[speech.length - 1][1];
};

// phrases: cut at line ends and at . ، : ؛ ؟ ! ; a one-word bit joins its neighbour in the SAME line (a line end is
// never crossed: one line can be the source's words and the next one the user's own); split very long phrases at their middle
const merged = [];
for (const line of T.bodyLines) {
  const parts = (line.match(/[^.،:؛؟!?,;]+[.،:؛؟!?,;]*/g) || [line]).map((p) => p.trim().replace(/\s+([.،:؛؟!?,;])/g, "$1")).filter(Boolean);
  const inLine = [];
  for (const p of parts) {
    if (inLine.length && (words(p).length < 2 || words(inLine[inLine.length - 1]).length < 2)) inLine[inLine.length - 1] += " " + p;
    else inLine.push(p);
  }
  merged.push(...inLine);
}
let phrases = [];
phrases = [];
for (const p of merged) {
  const w = words(p);
  if (w.length > 11) { const h = Math.ceil(w.length / 2); phrases.push(w.slice(0, h).join(" "), w.slice(h).join(" ")); }
  else phrases.push(p);
}

// times
const wts = phrases.map((p) => words(p).reduce((s, w) => s + weight(w), 0));
const all = wts.reduce((a, b) => a + b, 0);
const scenes = [];
let acc = 0, from = speech[0][0];
phrases.forEach((p, i) => {
  acc += wts[i];
  let to = i === phrases.length - 1 ? speech[speech.length - 1][1] : atSpoken((acc / all) * spoken);
  let next = to;
  if (i < phrases.length - 1) {
    // snap to the nearest pause within 0.9 s
    let best = null;
    for (const [a, b] of sil) { const c = (a + b) / 2; if (a > from + 0.3 && Math.abs(c - to) < 0.9 && (!best || Math.abs(c - to) < Math.abs((best[0] + best[1]) / 2 - to))) best = [a, b]; }
    if (best) { to = best[0]; next = best[1]; }
  }
  scenes.push({ text: p, from: +from.toFixed(2), to: +Math.max(to, from + 0.4).toFixed(2), motif: null, gold: [] });
  from = Math.max(next, to);
});

// word times from the voice itself (when faster-whisper and its model are on this computer): each word starts where it is said
let timing = "pauses", heardNote = null;
if (!flag("--no-hear")) {
  const known = scenes.flatMap((s) => words(s.text));
  const h = hear(path.resolve(voice), scenes.map((s) => s.text).join(" "));
  if (h.ok && h.words.length) {
    const { times, matched } = align(known, h.words);
    if (matched >= 0.5) {
      timing = "words";
      let k = 0, prevEnd = 0;
      scenes.forEach((s) => {
        const n = words(s.text).length, ts = times.slice(k, k + n); k += n;
        s.from = +Math.max(prevEnd, ts[0].s - 0.08).toFixed(2);
        s.to = +Math.max(s.from + 0.4, ts[n - 1].e + 0.05).toFixed(2);
        s.word_times = ts.map((x) => +x.s.toFixed(2));
        prevEnd = s.to;
      });
    }
    heardNote = { matched: +matched.toFixed(2) };
  } else heardNote = { error: h.error };
}

// a first motif by meaning (read without harakat); Claude changes them in the plan
const RULES = [
  [/مراه (اخيه|اخي|الم[ؤو]من|قلبك|نفسك)|امام المراه|حاسبوا انفسكم|حاسب نفسك|محاسبه النفس|عيوب(ك|نا|نفسك)/, "mirror"], [/بنيان|مرصوص/, "wall"],
  [/تهادوا|(^|\s)(ال)?هديه(\s|$)|هدايا/, "gift"], [/خواطر|(^|\s)(ال)?خاطر(ك|ها|هم)?(\s|$)|انكسر|مكسور|يجبر/, "mended"], [/جريده|عسيب/, "frond"],
  [/الكلمه الطيبه|كلمه (طيبه|حسنه)(?! كشجره)|(^|\s)(ال|ب)?لسان|(^|\s)(ال)?غيبه|نميمه|يقل خيرا|ليصمت/, "speech"], [/(^|\s)(ال)?عطر|يتطيب|من (ال)?طيب|حامل المسك/, "perfume"],
  [/الصيام جنه|الصوم جنه|(^|\s)(ال)?درع|(^|\s)(ال)?حصن(\s|$)/, "shield"], [/صلاه الفجر|استيقظ|يستيقظ/, "alarm"], [/اخفاها|تخفوها|صدقه السر|(^|\s)سرا(\s|$)/, "secret"], [/ثلاجه|جائع|جوعان/, "fridge"],
  [/سنبله|سنابل|حبه انبتت/, "wheat"], [/زيتون/, "olive"], [/عنكبوت|اوهن البيوت/, "web"], [/تسقط من ورقه|(^|\s)(ال)?ورقه(\s|$)|الخريف/, "leaf"],
  [/يحيي الارض|احيا الارض|الارض بعد موتها|ارض ميته|الارض الميته|بلده ميتا|اهتزت وربت/, "revive"], [/بنان|بصمه|بصمات/, "fingerprint"],
  [/دمعه|دمعت|دموع|تدمع|يبكي|بكاء|بكي|بكت/, "tear"], [/الاهله|منازل/, "moonphases"], [/سبع سماوات|السماوات السبع|سبعا طباقا|سبع طرائق/, "seven_skies"],
  [/اذان|المؤذن|حي علي الصلاه|حي علي الفلاح/, "adhan"], [/وضوء|توضا|يتوضا|الطهور|طهور/, "ibriq"], [/افطار|افطر|يفطر|فطور|الصائم|صائما|تمره|تمرات|رطبات/, "dates"],
  [/ضيف|الضيف|ضيفه|قهوه/, "dallah"], [/بخور|البخور|تطيب|المسك|يوم الجمعه|(^|\s)الجمعه/, "bukhoor"], [/القلم|(^|\s)قلم|الاقلام|اقلام|جفت الصحف/, "qalam"],
  [/هاتف|جوال|موبايل|شاشه|غفله|غافل|الغافلين|تلهيكم|الهاكم|(^|\s)(ال)?لهو/, "phone"], [/(^|\s)(ال)?امل(\s|$)|(^|\s)(ال)?نفق(\s|$)|ازمه|اشتدي/, "tunnel"],
  [/النجدين|طريقين|مفترق|اختار|اختيار|يختار|الضلاله|ضلال/, "crossroads"], [/حبل|اعتصموا|اعتصم/, "rope"], [/بذره|بذور|يغرس|(^|\s)زرع|يزرع|ينبت/, "seedling"],
  [/(^|\s)(ال)?(مال|اموال)(ه|هم|ك|كم)?(\s|$)|درهم|دينار|نقصت صدقه/, "coins"], [/اهلك|اهله|اسره|اسرتك|بيوتكم|سكنا|مساكن|زوجته/, "home"],
  [/(^|\s)(ال)?عيد|الاضحي|العيدين/, "eid"], [/الاقصي|بيت المقدس|القدس|اسري|الاسراء|فلسطين/, "aqsa"],
  [/المدينه|المسجد النبوي|مسجدي هذا|صلي علي|صلوا عليه|صلوا علي|ﷺ|رسول الله|النبي/, "green_dome"], [/نحل|عسل/, "bee"], [/قافله|(^|\s)(ال)?ابل|ناقه|راحله|غريب|عابر سبيل/, "caravan"],
  [/كسوف|خسوف|ينكسفان|انكسفت|كسفت/, "eclipse"], [/اياما معدودات|ايام معدودات|عدد السنين|السنين|ايامك|انقضي/, "calendar"],
  [/مصباح|مشكاه|زجاجه|نور علي نور/, "misbah"], [/برق|رعد|صواعق/, "lightning"], [/(^|\s)(ال)?نار|جهنم|سعير|لظي/, "fire"], [/سفينه|الفلك|نجا|نجاه|غرق/, "boat"],
  [/بئر|بير|دلو/, "well"], [/قفص|حرر|اعتق|عتق|سجن/, "cage"], [/رساله|وصيه|اوصي|بلغوا|بلغ/, "letter"], [/ابواب الجنه|ادخلوا|الريان/, "gate"], [/مساجد|بيوت الله|جامع|الجماعه/, "mosque"],
  [/خطوه|خطوات|خطا|يمشي|ماشي/, "footsteps"], [/الارض|الناس اجمعين|العالمين/, "earth"], [/اصلها ثابت|جذور|اصل/, "roots"], [/جسر|قنطره|صله الرحم|رحم/, "bridge"],
  [/الليل|ليل|ظلام|ظلمات|(^|\s)(ال)?(هم|حزن|ضيق|كرب)|القمر/, "crescent"], [/نور|هدى|هدي|فجر|ضياء|اشرق/, "rays"], [/فرج|يسر|العسر/, "clouds"],
  [/مطر|غيث|رحم|بكا|دموع/, "drops"], [/صلا|مسجد|سجد|سجود|ركع|محراب/, "arch"], [/اذان|المؤذن|نادي/, "minaret"], [/قبله|الكعبه|الحج|حج|عمره|طواف/, "kaaba"],
  [/اللهم|ربنا|يا رب|دعا|ادعو|يدعو/, "lanterns"], [/الجنه|جنات|بيت|قصر|دار/, "dome"], [/القران|قران|كتاب|تلا|يقرا|اقرا/, "quran"],
  [/سبح|ذكر|استغفر|تسبيح|الحمد لله|لا اله الا/, "tasbih"], [/قلب|قلوب|نيه|نوي|اخلاص|نوايا|النيات/, "heart"], [/وقت|عمر|اجل|موت|ساعه|دنيا/, "hourglass"],
  [/ميزان|حساب|يوم القيامه|موازين|عدل/, "mizan"], [/صراط|طريق|سبيل|مستقيم|هجر|هاجر|سفر/, "path"], [/باب|توبه|تاب|توبوا|ابواب/, "door"],
  [/صدق|تصدق|انفق|زكا|اطعم/, "ripple"], [/شجر|كلمه طيبه|ثمر|غرس/, "tree"], [/نخل|تمر/, "palm"], [/بحر|موج|زبد/, "sea"], [/جبل|جبال|ثبت|ثبات|صبر/, "mountains"],
  [/علم|حكمه|يعلم|تعلم/, "scroll"], [/ماء|سقي|عطش|شرب/, "cup"], [/طير|توكل|رزق/, "birds"], [/مفتاح|مفاتيح/, "key"], [/درج|درجات|ارتقي/, "ladder"],
  [/رمضان|صيام|صوم|سحور|افطار/, "fanous"], [/سماء|سماوات|نجوم|كون|خلق/, "stars"], [/شمس|صباح/, "sun"], [/الله|الرحمن|الرحيم|العظيم/, "star"],
];
const CYCLE = ["star", "rosette12", "lanterns", "rays", "arch", "girih", "dome", "mandala"];
const guess = (s, i) => { const b = bare(s); for (const [re, m] of RULES) if (re.test(b)) return m; return CYCLE[i % CYCLE.length]; };
// a first place for the whole film (or null): Claude keeps, changes or removes it per scene
const PLACE_RULES = [
  [/رمضان|صيام|صوم|صائم|افطار|فطر/, "iftar"], [/موت|قبر|قبور|مات|الاخره|البرزخ/, "cemetery"], [/مرض|مريض|شفاء|عافيه|عاده/, "hospital"],
  [/علم|تعلم|طالب|العلماء|يعلم/, "library"], [/سوق|بيع|تجاره|التاجر|اشتري/, "souq"], [/مطر|غيث/, "rainy_street"], [/حج|عرفه|مني|الحجاج/, "hajj_tents"],
  [/نوم|نام|فراش|مضجع/, "bedroom"], [/بيت|اهل|زوج|والد|ام |امك|ابيك|بر الوالدين/, "home"], [/سفر|مسافر|هجر|هاجر|غريب/, "night_road"],
  [/مسجد|مساجد|صلاه|الجماعه|الجمعه/, "mosque_yard"], [/زرع|غرس|حصاد|ثمر/, "farm"], [/بحر|سفينه/, "coast"], [/جار|جيران/, "street"],
];
const guessPlace = (s) => { const b = bare(s); for (const [re, p] of PLACE_RULES) if (re.test(b)) return p; return null; };
// a place fills the frame: only what belongs in its sky stays with it
const SKY = ["moon", "crescent", "stars", "rays", "clouds", "birds"];
scenes.forEach((s, i) => { s.motif = guess(s.text, i); s.place = guessPlace(s.text); s.people = []; if (s.place && !SKY.includes(s.motif)) s.motif = "none"; });

const plan = {
  confirmed_by_user: false,
  kind: T.kind,
  voice: path.relative(folder, path.resolve(voice)),
  voice_dur: +dur.toFixed(2),
  theme: T.kind === "verse" ? "emerald" : "night",
  ambience: T.kind === "verse" ? "none" : "hush",
  text_size: 1,
  cover_scene: 0,
  file_name: words(T.bodyLines[0]).slice(0, 4).join(" ").replace(/[^\p{L}\p{M}\p{N} ]/gu, "").trim() || "تذكير",
  signature: "",
  bilingual: false,
  source: T.source.length ? { lines: T.source, en: [] } : null,
  scenes,
};
const dest = path.join(folder, "nammy4u-plan.json");
writeJson(dest, plan);
out({ ok: true, timing, heard: heardNote, written: dest, voice_seconds: plan.voice_dur, scenes: scenes.length, pauses: sil.length, kind: T.kind });
