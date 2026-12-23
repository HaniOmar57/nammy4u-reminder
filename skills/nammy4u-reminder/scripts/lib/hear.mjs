// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: word timing from the voice itself. Runs words.py (faster-whisper, offline once its model is there),
// then lines the heard words up with the known text (the text is never changed: only times are taken from the voice).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { SKILL, bare, weight } from "./common.mjs";

export const MODEL = "large-v3-turbo"; // about 1.6 GB, kept by faster-whisper in ~/.cache/huggingface

export const python = () => {
  const cands = process.platform === "win32" ? [["python"], ["py", "-3"], ["python3"]] : [["python3"], ["python"]];
  for (const [cmd, ...pre] of cands) {
    const r = spawnSync(cmd, [...pre, "-c", "import faster_whisper"], { encoding: "utf8", windowsHide: true, timeout: 60000 });
    if (r.status === 0) return [cmd, ...pre];
  }
  return null;
};

export const hear = (voice, prompt, { download = false } = {}) => {
  const py = python();
  if (!py) return { ok: false, error: "faster-whisper is not installed" };
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nammy4u-"));
  const job = path.join(dir, "job.json"), res = path.join(dir, "res.json");
  fs.writeFileSync(job, JSON.stringify({ voice, prompt, model: MODEL, download, out: res }), "utf8");
  const r = spawnSync(py[0], [...py.slice(1), "-I", path.join(SKILL, "scripts", "words.py"), job], { encoding: "utf8", windowsHide: true, timeout: 30 * 60000, maxBuffer: 1 << 26 });
  let o = { ok: false, error: (r.stderr || "words.py failed").slice(-400) };
  if (fs.existsSync(res)) o = JSON.parse(fs.readFileSync(res, "utf8"));
  fs.rmSync(dir, { recursive: true, force: true });
  return o;
};

const lev = (a, b) => {
  const d = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0]; d[0] = i;
    for (let j = 1; j <= b.length; j++) { const tmp = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = tmp; }
  }
  return d[b.length];
};
const sim = (a, b) => (a || b ? 1 - lev(a, b) / Math.max(a.length, b.length) : 0);
const norm = (w) => bare(w).replace(/[^\p{L}]/gu, "");

// known: the text's words in order; heard: [{w, s, e}]. Returns {times: [{s, e}] per known word, matched: share 0..1}
export const align = (known, heard) => {
  const K = known.map(norm), H = heard.map((h) => norm(h.w));
  const n = K.length, m = H.length, GAP = -0.3;
  const S = Array.from({ length: n + 1 }, (_, i) => new Float64Array(m + 1).fill(i * GAP));
  const B = Array.from({ length: n + 1 }, () => new Int8Array(m + 1));
  for (let j = 1; j <= m; j++) { S[0][j] = j * GAP; B[0][j] = 2; }
  for (let i = 1; i <= n; i++) {
    B[i][0] = 1;
    for (let j = 1; j <= m; j++) {
      const d = S[i - 1][j - 1] + sim(K[i - 1], H[j - 1]) - 0.45, u = S[i - 1][j] + GAP, l = S[i][j - 1] + GAP;
      if (d >= u && d >= l) { S[i][j] = d; B[i][j] = 0; } else if (u >= l) { S[i][j] = u; B[i][j] = 1; } else { S[i][j] = l; B[i][j] = 2; }
    }
  }
  const hit = new Array(n).fill(null);
  for (let i = n, j = m; i > 0 || j > 0;) {
    const b = i && j ? B[i][j] : i ? 1 : 2;
    if (b === 0) { if (sim(K[i - 1], H[j - 1]) >= 0.5) hit[i - 1] = heard[j - 1]; i--; j--; } else if (b === 1) i--; else j--;
  }
  const matched = hit.filter(Boolean).length / Math.max(1, n);
  // words not heard clearly: spread by length between their heard neighbours
  const times = new Array(n);
  let i = 0;
  while (i < n) {
    if (hit[i]) { times[i] = { s: hit[i].s, e: hit[i].e }; i++; continue; }
    let j = i; while (j < n && !hit[j]) j++;
    const a = i > 0 ? times[i - 1].e : (heard[0] ? heard[0].s : 0), b = j < n ? hit[j].s : (heard.length ? heard[heard.length - 1].e : a + 0.4 * (j - i));
    const wt = known.slice(i, j).map(weight), sum = wt.reduce((x, y) => x + y, 0);
    let acc = 0;
    for (let q = i; q < j; q++) { const s = a + ((b - a) * acc) / sum; acc += wt[q - i]; times[q] = { s, e: a + ((b - a) * acc) / sum }; }
    i = j;
  }
  for (let q = 1; q < n; q++) if (times[q].s < times[q - 1].s) times[q].s = times[q - 1].s; // never backwards
  return { times, matched };
};
