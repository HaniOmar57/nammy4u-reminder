#!/usr/bin/env node
// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: turns an approved nammy4u-plan.json into <file_name>.mp4 (1080x1920, 30 fps) and cover.png,
// plus a contact sheet (one frame a second) and three stills in <folder>/.nammy4u/ for checking.
//   node render.mjs "<folder>/nammy4u-plan.json"
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { checkPlan, CREDIT_AYAH, CREDIT_HADITH } from "./sources.mjs";
import { MARK, SKILL, WORK, bare, out, readJson, remotion, syncEngine, tool, weight, words, writeJson } from "./lib/common.mjs";

const planFile = process.argv[2];
if (!planFile || !fs.existsSync(planFile)) out({ ok: false, error: 'usage: node render.mjs "<folder>/nammy4u-plan.json"' });
const folder = path.dirname(path.resolve(planFile));
const P = readJson(planFile);
const work = path.join(folder, WORK);
const pub = path.join(work, "public");
fs.mkdirSync(pub, { recursive: true });

// ---- checks ----
const SRC = path.join(SKILL, "engine", "src");
const THEMES = Object.keys(readJson(path.join(SRC, "themes.json")));
const CAT = readJson(path.join(SRC, "catalog.json"));
const MOTIFS = [...Object.keys(CAT.motifs), "none"], PEOPLE = Object.keys(CAT.people), POSES = Object.keys(CAT.poses), PLACES = Object.keys(CAT.places || {});
const AMB = ["none", "hush", "wind", "night"];
const problems = [];
if (P.confirmed_by_user !== true) problems.push("the user has not approved the plan (confirmed_by_user is not true)");
if (!THEMES.includes(P.theme)) problems.push(`theme «${P.theme}» is unknown: see CATALOG.md`);
if (!AMB.includes(P.ambience)) problems.push(`ambience must be one of ${AMB.join(", ")}`);
if (P.kind === "hadith" && !(P.source && P.source.lines && P.source.lines.length)) problems.push("a hadith needs its source (source.lines)");
if (P.kind === "verse" && !(P.source && P.source.lines && P.source.lines.length)) problems.push("a verse needs its surah and ayah (source.lines)");
const voice = path.resolve(folder, P.voice || "");
if (!P.voice || !fs.existsSync(voice)) problems.push("the voice file is missing: " + P.voice);
(P.scenes || []).forEach((s, i) => {
  if (!MOTIFS.includes(s.motif)) problems.push(`scene ${i}: motif «${s.motif}» is unknown: see CATALOG.md`);
  if (s.place && !PLACES.includes(s.place)) problems.push(`scene ${i}: place «${s.place}» is unknown: see CATALOG.md`);
  if (s.people && !Array.isArray(s.people)) problems.push(`scene ${i}: people must be a list`);
  (Array.isArray(s.people) ? s.people : []).forEach((f, j) => {
    if (!PEOPLE.includes(f.who)) problems.push(`scene ${i} person ${j}: who «${f.who}» is unknown: see CATALOG.md`);
    if (f.pose) { const bad = String(f.pose).split(">").map((p) => p.split(":")[0].trim()).filter((p) => !POSES.includes(p)); if (bad.length) problems.push(`scene ${i} person ${j}: pose «${bad.join(" > ")}» is unknown (a chain is pose>pose, a step may carry seconds: walk:2>dua): see CATALOG.md`); }
  });
  if (Array.isArray(s.people) && s.people.length > 5) problems.push(`scene ${i}: at most 5 people`);
  if (!(s.to > s.from)) problems.push(`scene ${i}: to must be after from`);
  const ws = words(s.text).map(bare);
  for (const g of s.gold || []) for (const gw of words(g)) if (!ws.includes(bare(gw))) problems.push(`scene ${i}: gold word «${gw}» is not in its text`);
});
if (!P.scenes || !P.scenes.length) problems.push("no scenes");
// a scene that names the Prophet ﷺ (or another prophet, a companion or an angel) shows no people: a place or a motif only
const HOLY = /ﷺ|صلى الله عليه و ?سلم|صلّى الله عليه وسلّم|رسول الله|النبي|نبي الله|رضي الله عن|عليه السلام|جبريل|الملائكة|ملك الموت/;
(P.scenes || []).forEach((s, i) => {
  if (Array.isArray(s.people) && s.people.length && HOLY.test(String(s.text || "").replace(/[\u064B-\u0652\u0670]/g, "")))
    problems.push(`scene ${i}: «${s.text}» names the Prophet ﷺ, a prophet, a companion or an angel, so it shows no people: set "people": [] and use a place or a motif such as green_dome, misbah, lanterns, rays`);
  if (["hands", "rope", "fingerprint"].includes(s.motif) && HOLY.test(String(s.text || "").replace(/[\u064B-\u0652\u0670]/g, "")))
    problems.push(`scene ${i}: «${s.text}» names the Prophet ﷺ, a prophet, a companion or an angel, and the motif «${s.motif}» shows hands: use green_dome, misbah, lanterns or rays`);
});
(P.scenes || []).forEach((s, i) => (Array.isArray(s.props) ? s.props : []).forEach((p, j) => { if (!(CAT.props || {})[p.what]) problems.push(`scene ${i} prop ${j}: unknown "${p.what}"`); }));
// a verse or a hadith: every word on screen must be the fetched source's wording, and a hadith sahih or hasan (sources.mjs)
const SC = checkPlan(planFile);
if (!SC.ok) problems.push(...(SC.problems || ["the source check failed"]).map((x) => "source: " + x));
if (problems.length) out({ ok: false, problems });
const grade = (SC.records || []).find((r) => r.type === "hadith")?.grade || P.grade || "";
const pill = P.pill === false ? null : typeof P.pill === "string" ? P.pill : SC.label || null;
const ffmpeg = tool("ffmpeg");
if (!ffmpeg) out({ ok: false, error: "FFmpeg is missing: run setup.mjs --check" });
const ff = (a) => spawnSync(ffmpeg.path, ["-hide_banner", "-nostats", "-y", ...a], { encoding: "utf8", windowsHide: true, maxBuffer: 1 << 26 });

// ---- timeline (same rules as engine/src/Reminder.jsx timeline()) ----
const lead = 0.7;
const hasCard = !!(P.source && P.source.lines && P.source.lines.length);
const total = hasCard ? lead + P.voice_dur + 0.5 + 4.6 : lead + P.voice_dur + 2;

// ---- the voice, levelled to about -16 LUFS ----
const vr = ff(["-i", voice, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "2", path.join(pub, "voice.wav")]);
if (vr.status !== 0) out({ ok: false, step: "voice", log: (vr.stderr || "").split(/\r?\n/).slice(-8) });

// ---- the place's sound and each scene's touch of sound, all made here from noise (never music) ----
const amb = P.kind === "verse" ? "none" : P.ambience;
let ambienceFile = null;
fs.rmSync(path.join(pub, "ambience.wav"), { force: true });
// a scene's own sound, quietly under the voice, from its motif (or its place): water, rain, storm, fire, wind, a drop
const SOUND_OF = { river: "water", ibriq: "water", sea: "water", well: "water", boat: "water", revive: "rain", drops: "rain", clouds: "rain", lightning: "storm", fire: "fire", dunes: "wind", caravan: "wind", tear: "drip" };
const PLACE_SOUND = { rainy_street: "rain", coast: "water", river: "water", desert_road: "wind", night_road: "wind", desert: "wind", cave: "drip" };
const SOUNDS = {
  water: (d) => `anoisesrc=d=${d}:c=pink:r=48000:a=0.6,bandpass=f=900:w=1400,volume='0.22*(0.7+0.3*sin(2*PI*t*1.3)*sin(2*PI*t*0.37+1))':eval=frame`,
  rain: (d) => `anoisesrc=d=${d}:c=white:r=48000:a=0.5,highpass=f=1200,lowpass=f=7000,volume=0.08`,
  storm: (d) => `anoisesrc=d=${d}:c=brown:r=48000:a=0.9,lowpass=f=260,volume='0.08+0.22*(exp(-pow(t-1.0,2)*2)+exp(-pow(t-4.4,2)*2)+exp(-pow(t-9.3,2)*2))':eval=frame`,
  fire: (d) => `aevalsrc='0.28*gt(random(0),0.9993)*(random(1)*2-1)+0.04*(random(2)*2-1)':d=${d}:s=48000,highpass=f=180,lowpass=f=5000`,
  wind: (d) => `anoisesrc=d=${d}:c=brown:r=48000:a=0.8,lowpass=f=520,highpass=f=60,volume='0.08*(0.55+0.45*sin(2*PI*t/7.3)*sin(2*PI*t/3.1+1))':eval=frame`,
  drip: (d) => `aevalsrc='0.07*sin(2*PI*(800+700*exp(-mod(t+1.9,3.6)*25))*t)*exp(-mod(t+1.9,3.6)*16)':d=${d}:s=48000`,
};
const touches = P.kind === "verse" || P.scene_sounds === false ? [] : (P.scenes || []).map((sc, i) => {
  const kind = SOUND_OF[sc.motif] || PLACE_SOUND[sc.place];
  if (!kind) return null;
  const st = i === 0 ? 0 : lead + sc.from, en = i === P.scenes.length - 1 ? total - 1 : lead + P.scenes[i + 1].from + 0.4;
  return en - st > 1.2 ? { kind, st, d: +(en - st).toFixed(2) } : null;
}).filter(Boolean);
if (amb !== "none" || touches.length) {
  const d = total.toFixed(2);
  const fo = Math.max(0, total - 1.6).toFixed(2);
  const graphs = {
    hush: `anoisesrc=d=${d}:c=pink:r=48000:a=0.5,highpass=f=90,lowpass=f=1400,volume=0.045`,
    wind: SOUNDS.wind(d),
    night: `anoisesrc=d=${d}:c=pink:r=48000:a=0.4,lowpass=f=900,volume=0.03[n];aevalsrc='0.006*sin(2*PI*4700*t)*gt(sin(2*PI*24*t),0.2)*gt(sin(2*PI*0.45*t),0.35)':d=${d}:s=48000[c];[n][c]amix=inputs=2:normalize=0`,
    none: `anullsrc=r=48000:cl=mono:d=${d}`,
  };
  let g = `${graphs[amb] || graphs.none},afade=t=in:d=1.5,afade=t=out:st=${fo}:d=1.6,aformat=channel_layouts=stereo[base]`;
  touches.forEach((x, i) => {
    const ms = Math.round(x.st * 1000);
    g += `;${SOUNDS[x.kind](x.d)},afade=t=in:d=0.8,afade=t=out:st=${Math.max(0, x.d - 0.8).toFixed(2)}:d=0.8,adelay=${ms}:all=1,aformat=channel_layouts=stereo[s${i}]`;
  });
  if (touches.length) g += `;[base]${touches.map((_, i) => `[s${i}]`).join("")}amix=inputs=${touches.length + 1}:duration=first:normalize=0`;
  else g = g.replace(/\[base\]$/, "");
  const ar = ff(["-filter_complex", g, "-ar", "48000", path.join(pub, "ambience.wav")]);
  if (ar.status !== 0) out({ ok: false, step: "ambience", log: (ar.stderr || "").split(/\r?\n/).slice(-8) });
  ambienceFile = "ambience.wav";
}

// ---- word times: heard from the voice (word_times, from analyze.mjs), or a slot by length inside the phrase's time ----
const goldSet = (s) => new Set((s.gold || []).flatMap(words).map(bare));
const scenes = P.scenes.map((s) => {
  const ws = words(s.text);
  const wt = ws.map(weight), sum = wt.reduce((a, b) => a + b, 0);
  const span = (s.to - s.from) * 0.9;
  const gs = goldSet(s);
  let acc = 0;
  const heard = Array.isArray(s.word_times) && s.word_times.length === ws.length;
  const list = ws.map((w, i) => { const t = heard ? Math.max(0, s.word_times[i] - 0.05) : s.from + (acc / sum) * span; acc += wt[i]; return { w, t: +t.toFixed(3), gold: (P.kind !== "verse" || !!s.own || !!s.explain) && gs.has(bare(w)) }; });
  return { text: s.text, from: s.from, to: s.to, motif: s.motif, place: s.place || null, people: Array.isArray(s.people) && s.people.length ? s.people : null, words: list, en: s.en || "", props: Array.isArray(s.props) && s.props.length ? s.props : null, count: +s.count || 0, rank: !!s.rank, own: !!s.own, explain: !!s.explain };
});
const props = {
  theme: P.theme, kind: P.kind, transition: ["light", "zoom", "fade"].includes(P.transition) ? P.transition : "light",
  format: ["vertical", "wide", "square"].includes(P.format) ? P.format : "vertical",
  style: P.style === "story" ? "story" : "classic", progress: P.progress !== false, counter: P.counter && +P.counter.n ? { n: +P.counter.n, labels: P.counter.labels || [], best: +P.counter.best || +P.counter.n } : null,
  font: ["amiri", "naskh", "kufi", "ruqaa", "cairo"].includes(P.font) ? P.font : P.style === "story" ? "cairo" : "amiri", reveal: ["rise", "ink", "glow"].includes(P.reveal) ? P.reveal : "rise", lead, voiceDur: P.voice_dur, textSize: P.text_size || 1,
  voiceFile: "voice.wav", ambienceFile, signature: P.signature || "", bilingual: !!P.bilingual,
  source: hasCard ? { lines: grade && !P.source.lines.some((l) => /الدرجة|حكم|·\s*(صحيح|حسن)\s*$/.test(l)) ? [...P.source.lines, "الدرجة: " + grade] : P.source.lines, en: P.source.en || [] } : null, scenes, pill,
};
const propsFile = path.join(work, "props.json");
writeJson(propsFile, props);

// ---- render ----
const e = syncEngine();
if (!e.ok) out({ ok: false, step: "engine", ...e });
const name = (P.file_name || "تذكير").replace(/[\\/:*?"<>|]/g, "").trim() || "تذكير";
const fmt = ["vertical", "wide", "square"].includes(P.format) ? P.format : "vertical";
const mp4 = path.join(folder, name + ({ wide: " - عرضي", square: " - مربع" }[fmt] || "") + ".mp4");
const base = ["--props=" + propsFile, "--public-dir=" + pub, "--log=error"];
const r = remotion(["render", "src/index.jsx", "Reminder", mp4, "--codec=h264", "--crf=18", "--audio-codec=aac", "--audio-bitrate=192k", ...base]);
if (r.status !== 0 || !fs.existsSync(mp4)) out({ ok: false, step: "render", log: ((r.stdout || "") + (r.stderr || "")).split(/\r?\n/).filter(Boolean).slice(-20) });

// ---- the maker's note in the video's metadata (a quick copy, the picture and sound untouched) ----
{
  const tmp = mp4.replace(/\.mp4$/, ".tmp.mp4");
  const m = ff(["-i", mp4, "-map", "0", "-c", "copy", "-metadata", "comment=" + MARK, "-metadata", "encoded_by=nammy4u-reminder", "-movflags", "+faststart", tmp]);
  if (m.status === 0 && fs.existsSync(tmp)) fs.renameSync(tmp, mp4); else fs.rmSync(tmp, { force: true });
}

// ---- the description for posting: title, the full text as in the source, its reference and grade, credits ----
const descFile = path.join(folder, name + " - الوصف.txt");
{
  const L = [P.title || name, ""];
  for (const r of SC.records || []) {
    if (r.type === "ayah") L.push("قال الله تعالى:", "﴿" + r.ayat.map((x) => x.uthmani).join(" ") + "﴾", r.label, r.url, "");
    else L.push(r.matn, r.attribution + (r.books && r.books[0] ? " (" + r.books[0] + ")" : ""), "الدرجة: " + r.grade, r.url, "");
  }
  if (SC.by === "user") L.push(...(P.source && P.source.lines || []), "المصدر: " + SC.url, "");
  const credits = [...new Set((SC.records || []).map((r) => r.type === "ayah" ? CREDIT_AYAH : CREDIT_HADITH))];
  if (credits.length) L.push(...credits, "");
  if (P.kind === "verse" || P.kind === "hadith") L.push("إن وجدت خطأ في النص أو المرجع فنبّهنا في التعليقات.", "");
  const tags = ["#تذكير", P.kind === "verse" ? "#قرآن" : P.kind === "hadith" ? "#حديث" : P.kind === "dua" ? "#دعاء" : "#موعظة", ...(Array.isArray(P.hashtags) ? P.hashtags : [])];
  if (P.signature) tags.push("#" + String(P.signature).replace(/[^\p{L}\p{N}_]/gu, ""));
  L.push(tags.join(" "));
  fs.writeFileSync(descFile, "\uFEFF" + L.join("\r\n"), "utf8");
}

// ---- cover: the cover scene once all its words are in ----
const cs = scenes[Math.min(Math.max(0, P.cover_scene || 0), scenes.length - 1)];
const coverAt = lead + Math.min(cs.to, cs.words[cs.words.length - 1].t + 0.8);
const stills = [];
if (!P.bilingual) {
  const c = remotion(["still", "src/index.jsx", "Reminder", path.join(folder, "cover" + ({ wide: " - عرضي", square: " - مربع" }[fmt] || "") + ".png"), "--frame=" + Math.round(coverAt * 30), ...base]);
  if (c.status !== 0) out({ ok: false, step: "cover", log: ((c.stdout || "") + (c.stderr || "")).split(/\r?\n/).filter(Boolean).slice(-12) });
}
// ---- checks for Claude's eyes ----
const sheet = path.join(work, "sheet.jpg");
const n = Math.ceil(total), cols = 6, rows = Math.ceil(n / cols);
ff(["-i", mp4, "-vf", `fps=1,scale=180:-1,tile=${cols}x${rows}:padding=4:color=black`, "-frames:v", "1", "-q:v", "3", sheet]);
for (const [i, at] of [[1, 0.25], [2, 0.6], [3, total - 2.5]].map(([i, x]) => [i, x < 1 ? total * x : x])) {
  const f = path.join(work, `still-${i}.jpg`);
  ff(["-ss", at.toFixed(2), "-i", mp4, "-frames:v", "1", "-q:v", "3", f]);
  stills.push(f);
}
const ld = ff(["-i", mp4, "-af", "ebur128=peak=true", "-f", "null", "-"]);
const lufs = ((ld.stderr || "").match(/I:\s+(-?[\d.]+) LUFS(?![\s\S]*I:\s)/) || [])[1];
out({ ok: true, video: mp4, description: descFile, source: SC.label || null, seconds: +total.toFixed(1), cover: P.bilingual ? null : path.join(folder, "cover" + ({ wide: " - عرضي", square: " - مربع" }[fmt] || "") + ".png"), sheet, stills, loudness_lufs: lufs ? +lufs : null });
