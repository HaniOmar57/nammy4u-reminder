#!/usr/bin/env node
// © 2026 nammy4u · nammy4u-reminder · free to use, not to republish: see LICENSE.md (keep this line)
// nammy4u-reminder: copies the skill into the folder the chat is open on: <folder>/.claude/skills/nammy4u-reminder/
//   node install.mjs --to "<the chat's folder>"
import fs from "node:fs";
import path from "node:path";
import { SKILL, arg, out } from "./lib/common.mjs";

const to = arg("--to");
if (!to || !fs.existsSync(to) || !fs.statSync(to).isDirectory()) out({ ok: false, error: 'usage: node install.mjs --to "<folder>"' });
const dest = path.join(path.resolve(to), ".claude", "skills", "nammy4u-reminder");
if (path.resolve(SKILL) === dest) out({ ok: true, already: true, installed: dest });
fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.cpSync(SKILL, dest, { recursive: true, filter: (p) => !/[\\/](node_modules|\.git)([\\/]|$)/.test(p) });
out({ ok: true, installed: dest, next: "run setup.mjs from the installed folder, then read its SKILL.md" });
