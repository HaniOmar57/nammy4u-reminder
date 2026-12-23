#!/usr/bin/env node
// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: ideas for a reminder, fetched live (never from memory): hadith with their grade and reference from
// HadeethEnc.com (plain sahih or hasan only, short enough for a short film) and verses with their text from alquran.cloud.
//   node ideas.mjs [round] [--topic "<word>"]
// round 1, 2, 3… gives new ideas each time («المزيد»). --topic keeps ideas whose words or theme carry that word.
// Nothing is written to disk.
import { HARAKAT, dropBasmala } from "./lib/common.mjs";

const Q = "https://api.alquran.cloud/v1", HD = "https://hadeethenc.com/api/v1";
const get = async (u) => { const r = await fetch(u, { headers: { "User-Agent": "nammy4u-reminder" } }); if (!r.ok) throw new Error(r.status + " " + u); return r.json(); };
const argv = process.argv.slice(2);
const ti = argv.indexOf("--topic");
const topic = ti >= 0 ? argv[ti + 1] : "";
const round = Math.max(1, parseInt(argv.find((x, i) => /^\d+$/.test(x) && argv[i - 1] !== "--topic") || "1", 10));
const AR = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
const flat = (s) => (s || "").replace(HARAKAT, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
const has = (s) => !topic || flat(s).includes(flat(topic));

// verses that suit a short reminder: [reference, what it is about]. Only the reference is kept here; the text is fetched.
const AYAT = [
  ["2:286", "ما يكلفك الله فوق طاقتك"], ["94:5-6", "بعد العسر يسر"], ["13:28", "طمأنينة القلب بذكر الله"], ["39:53", "لا تيأس من رحمة الله"],
  ["2:186", "الله قريب يجيب الدعاء"], ["65:2-3", "التقوى مخرج ورزق"], ["2:153", "الصبر والصلاة"], ["14:7", "الشكر يزيد النعمة"],
  ["40:60", "ادعوني أستجب لكم"], ["93:3", "ما ودعك ربك"], ["2:152", "اذكروني أذكركم"], ["3:185", "كل نفس ذائقة الموت"],
  ["99:7-8", "مثقال ذرة من خير"], ["103:1-3", "سورة العصر"], ["2:261", "مضاعفة الصدقة"], ["17:23", "بر الوالدين"],
  ["49:10", "المؤمنون إخوة"], ["49:12", "الظن والغيبة"], ["3:134", "كظم الغيظ والعفو"], ["41:34", "ادفع بالتي هي أحسن"],
  ["16:97", "الحياة الطيبة"], ["20:25-28", "دعاء رب اشرح لي صدري"], ["25:74", "دعاء الأزواج والذرية"], ["3:8", "دعاء الثبات"],
  ["2:201", "دعاء الدنيا والآخرة"], ["21:87", "دعاء الكرب"], ["50:16", "الله أقرب إليك"], ["57:20", "حقيقة الدنيا"],
  ["29:69", "من جاهد نفسه هداه الله"], ["11:115", "الله لا يضيع أجر المحسنين"], ["64:16", "اتقوا الله ما استطعتم"], ["18:46", "الباقيات الصالحات"],
  ["4:110", "الاستغفار بعد الذنب"], ["29:45", "الصلاة تنهى عن الفحشاء"], ["71:10-12", "الاستغفار والرزق"], ["57:4", "الله معك أينما كنت"],
];
const CATS = [5, 3, 1, 6]; // الفضائل والآداب · العقيدة · القرآن وعلومه · الدعوة والحسبة
const out = { round, topic: topic || null, hadith: [], ayat: [], errors: [] };

// ---- hadith: a page of a category per round; only a plain sahih or hasan grade, and a matn a short film can hold ----
const pages = topic ? 4 : 1;
for (let k = 0; k < pages && out.hadith.length < 6; k++) {
  const r = round - 1 + k * 7;
  const cat = CATS[r % CATS.length], page = 1 + Math.floor(r / CATS.length) * 3 + (r % 3);
  try {
    const list = await get(`${HD}/hadeeths/list/?language=ar&category_id=${cat}&page=${page}&per_page=20`);
    const items = topic ? list.data.filter((h) => has(h.title)) : list.data;
    const full = await Promise.all(items.map((h) => get(`${HD}/hadeeths/one/?language=ar&id=${h.id}`).catch(() => null)));
    for (const h of full) {
      if (!h || !/^(صحيح|حسن)/.test((h.grade || "").trim()) || /ضعيف|موضوع|منكر|شاذ/.test(h.grade || "")) continue;
      if ((h.hadeeth || "").length > 360) continue;
      const ref = (h.reference || "").split(/\r?\n/).map((l) => { const n = (l.match(/\((\d+)\)\s*\.?$/) || [])[1]; return n ? `${l.split("(")[0].trim()} ${AR(n)}` : null; }).filter(Boolean)[0] || h.attribution;
      out.hadith.push({ id: String(h.id), title: h.title, grade: h.grade, ref, attribution: h.attribution, matn: h.hadeeth });
      if (out.hadith.length >= 6) break;
    }
  } catch (e) { out.errors.push("HadeethEnc: " + e.message); break; }
}

// ---- verses: four a round (with --topic: every verse whose theme or text carries the word) ----
const pick = topic ? AYAT : Array.from({ length: 4 }, (_, i) => AYAT[((round - 1) * 4 + i) % AYAT.length]);
for (const [ref, theme] of pick) {
  if (out.ayat.length >= 4) break;
  const [s, rg] = ref.split(":"), [a, b] = rg.split("-").map(Number);
  try {
    const parts = [];
    for (let n = a; n <= (b || a); n++) parts.push((await get(`${Q}/ayah/${s}:${n}/quran-simple-clean`)).data);
    const text = parts.map((d) => dropBasmala(d.text.replace(/^\uFEFF/, ""), +s, d.numberInSurah)).join(" ");
    if (topic && !has(theme) && !has(text)) continue;
    const surah = parts[0].surah.name.replace(HARAKAT, "").replace(/^سورة\s*/, "").trim();
    out.ayat.push({ ref, theme, label: `سورة ${surah} · ${b ? `الآيات ${AR(a)}–${AR(b)}` : `الآية ${AR(a)}`}`, text });
  } catch (e) { out.errors.push("alquran.cloud: " + e.message); break; }
}

console.log(JSON.stringify({ ok: out.hadith.length + out.ayat.length > 0, ...out }, null, 1));
