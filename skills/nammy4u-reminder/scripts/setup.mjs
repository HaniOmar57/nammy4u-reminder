#!/usr/bin/env node
// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: gets this computer ready. Checks Node and FFmpeg, installs the Remotion engine into
// ~/.cache/nammy4u-reminder/engine (about 250 MB, once) and its headless browser (about 100 MB, once).
//   node setup.mjs --check     (says what is there; installs nothing)
//   node setup.mjs             (installs what is missing)
import { CACHE, ENGINE, engineReady, flag, nodeOk, out, remotion, syncEngine, tool } from "./lib/common.mjs";
import { MODEL, hear, python } from "./lib/hear.mjs";

// word timing (optional): node setup.mjs --words  downloads the speech model once (about 1.6 GB). Ask the user first.
if (flag("--words")) {
  if (!python()) out({ ok: false, error: "faster-whisper is missing: ask the user, then: python -m pip install faster-whisper" });
  const h = hear("-", "", { download: true });
  out(h.ok ? { ok: true, words: "ready", model: MODEL } : { ok: false, error: h.error });
}

const ffmpeg = tool("ffmpeg"), ffprobe = tool("ffprobe");
const state = { node: { version: process.versions.node, ok: nodeOk() }, ffmpeg: ffmpeg ? ffmpeg.version : "missing", ffprobe: ffprobe ? ffprobe.version : "missing", engine: engineReady() ? "ready" : "missing", cache: CACHE };
const missing = [];
if (!state.node.ok) missing.push("Node.js 20 أو أحدث");
if (!ffmpeg || !ffprobe) missing.push("FFmpeg");
if (flag("--check")) out({ ok: true, ...state, missing, ready: missing.length === 0 && state.engine === "ready" });

if (!state.node.ok) out({ ok: false, ...state, missing, error: "Node.js is too old: install the LTS first." });
const e = syncEngine();
if (!e.ok) out({ ok: false, ...state, ...e });
const b = remotion(["browser", "ensure"]);
if (b.status !== 0) out({ ok: false, step: "remotion browser ensure", log: ((b.stdout || "") + (b.stderr || "")).split(/\r?\n/).slice(-12) });
out({ ok: missing.length === 0, ...state, engine: "ready", engine_folder: ENGINE, missing,
  ...(missing.includes("FFmpeg") ? { ffmpeg_hint: "Windows: winget install Gyan.FFmpeg ; macOS: download from https://evermeet.cx/ffmpeg/ — ask the user first." } : {}) });
