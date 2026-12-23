// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: shared helpers. Tools, the engine cache, text helpers, JSON output.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const SKILL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const CACHE = process.env.NAMMY4U_CACHE || path.join(os.homedir(), ".cache", "nammy4u-reminder");
export const ENGINE = path.join(CACHE, "engine");
export const WORK = ".nammy4u";
// the maker's note written into every video's metadata (not shown on screen)
export const MARK = "Made with nammy4u-reminder · n4u-2026"; // the working folder inside the user's folder

export const out = (o) => { console.log(JSON.stringify(o, null, 1)); process.exit(o.ok === false ? 1 : 0); };
export const arg = (name, def = null) => { const i = process.argv.indexOf(name); return i >= 0 ? process.argv[i + 1] : def; };
export const flag = (name) => process.argv.includes(name);

// ---- tools ----
const version = (file) => {
  try { const r = spawnSync(file, ["-version"], { encoding: "utf8", windowsHide: true, timeout: 15000 }); return r.status === 0 ? (r.stdout || "").split(/\r?\n/)[0] : ""; } catch { return ""; }
};
export const tool = (name) => {
  const local = path.join(CACHE, "tools", "node_modules", name === "ffmpeg" ? "ffmpeg-static" : "ffprobe-static");
  const cands = [name];
  if (name === "ffmpeg") cands.push(path.join(local, process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg"));
  else cands.push(path.join(local, "bin", process.platform, process.arch, process.platform === "win32" ? "ffprobe.exe" : "ffprobe"));
  for (const c of cands) { const v = version(c); if (v) return { path: c, version: v }; }
  return null;
};
export const nodeOk = () => parseInt(process.versions.node, 10) >= 20;

// ---- the engine (Remotion), kept once in the cache and fed the skill's source before each render ----
const sameFile = (a, b) => fs.existsSync(a) && fs.existsSync(b) && fs.readFileSync(a, "utf8") === fs.readFileSync(b, "utf8");
export const engineReady = () => fs.existsSync(path.join(ENGINE, "node_modules", "@remotion", "cli", "remotion-cli.js"));
export const syncEngine = ({ install = true } = {}) => {
  fs.mkdirSync(ENGINE, { recursive: true });
  const pkgSrc = path.join(SKILL, "engine", "package.json"), pkgDst = path.join(ENGINE, "package.json");
  const needInstall = !engineReady() || !sameFile(pkgSrc, pkgDst);
  fs.rmSync(path.join(ENGINE, "src"), { recursive: true, force: true });
  fs.cpSync(path.join(SKILL, "engine", "src"), path.join(ENGINE, "src"), { recursive: true });
  fs.copyFileSync(pkgSrc, pkgDst);
  if (needInstall && install) {
    const a = ["install", "--no-audit", "--no-fund"];
    const r = process.platform === "win32"
      ? spawnSync("npm " + a.join(" "), { cwd: ENGINE, shell: true, encoding: "utf8", windowsHide: true })
      : spawnSync("npm", a, { cwd: ENGINE, encoding: "utf8" });
    if (r.status !== 0) return { ok: false, step: "npm install", log: ((r.stdout || "") + (r.stderr || "")).split(/\r?\n/).slice(-15) };
  }
  return { ok: engineReady(), installed: needInstall };
};
export const remotion = (args) => spawnSync(process.execPath, [path.join(ENGINE, "node_modules", "@remotion", "cli", "remotion-cli.js"), ...args], {
  cwd: ENGINE, encoding: "utf8", windowsHide: true, maxBuffer: 1 << 28,
});

// ---- text ----
export const HARAKAT = /[ؐ-ًؚ-ٰٟۖ-ۭـ]/g;
export const bare = (s) => s.replace(HARAKAT, "").replace(/[«»"“”'‘’()\[\]{}﴿﴾.,،:؛;؟?!…\-–—]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").trim();
// alquran.cloud puts «بسم الله الرحمن الرحيم» before the first verse of every surah but al-Fatiha (where it is verse 1)
// and at-Tawba (which has none). It is not part of that verse: take it off.
export const dropBasmala = (text, surah, ayah) => {
  if (ayah !== 1 || surah === 1 || surah === 9) return text;
  const w = text.trim().split(/\s+/);
  return w.slice(0, 4).map(bare).join(" ") === "بسم الله الرحمن الرحيم" ? w.slice(4).join(" ") : text;
};
export const weight = (w) => bare(w).length + 1;
export const words = (s) => s.split(/\s+/).filter(Boolean);
export const readJson = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
export const writeJson = (f, o) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(o, null, 2), "utf8"); };
