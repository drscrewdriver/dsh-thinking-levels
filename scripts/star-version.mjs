#!/usr/bin/env node
/**
 * star-version.mjs —— 星标页脚版本单源化（自包含，零依赖）。
 *
 * 唯一真源：本仓 package.json 的 version。本脚本把本仓内所有
 *   STAR_VERSION = "x.y.z"   /   STAR_VERSION = 'x.y.z'
 * 字面量改写成真源当前值；由 package.json 的 prebuild / prepack 钩子自动调用，
 * 因此任何 build / npm pack / npm publish 之前都会重新派生 —— 不再依赖人工跑
 * _tools/star-row/sync.mjs，也不依赖任何仓外路径（CI 只 checkout 单仓）。
 *
 *   node scripts/star-version.mjs            写入（幂等：已一致时不产生 diff）
 *   node scripts/star-version.mjs --check    只比对；有不一致退码 1
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const rootArg = process.argv.indexOf("--root");
const ROOT = rootArg >= 0 ? resolve(process.argv[rootArg + 1]) : join(HERE, "..");
const CHECK = process.argv.includes("--check");

// 只扫会影响产物/源码的目录；scripts 自己不扫，测试目录不扫（断言不得被自愈掩盖）。
const SKIP = new Set(["node_modules", ".git", "scripts", "coverage", ".tmp", ".tempscript", "test", "tests", "__tests__", "test-dist", "runtime", "docs"]);
const EXT = /\.(ts|tsx|js|mjs|cjs|jsx)$/;
const LIT = /(STAR_VERSION\s*=\s*)([\"'])([^\"']*)\2/g;

const pkgPath = join(ROOT, "package.json");
if (!existsSync(pkgPath)) {
  console.error("star-version: no package.json at " + ROOT);
  process.exit(2);
}
const version = JSON.parse(readFileSync(pkgPath, "utf8")).version;
if (typeof version !== "string" || version === "") {
  console.error("star-version: package.json has no version");
  process.exit(2);
}

const files = [];
(function walk(dir, depth) {
  if (depth > 6) return;
  let entries;
  try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (SKIP.has(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, depth + 1);
    else if (EXT.test(e.name)) files.push(p);
  }
})(ROOT, 0);

const rel = (p) => p.slice(ROOT.length + 1).split("\\").join("/");
const stale = [];
for (const p of files) {
  const text = readFileSync(p, "utf8");
  if (!text.includes("STAR_VERSION")) continue;
  let changed = false;
  const next = text.replace(LIT, (m, head, q, old) => {
    if (old === version) return m;
    changed = true;
    stale.push([p, old]);
    return head + q + version + q;
  });
  if (changed && !CHECK) writeFileSync(p, next, "utf8");
}

if (CHECK) {
  if (stale.length) {
    for (const [p, old] of stale) console.error("star-version: " + rel(p) + " has " + old + ", package.json has " + version);
    console.error("star-version: " + stale.length + " stale literal(s) in " + ROOT);
    process.exit(1);
  }
  console.log("star-version: ok " + version + " (" + rel(pkgPath) + ")");
} else {
  for (const [p, old] of stale) console.log("star-version: " + rel(p) + " " + old + " -> " + version);
  console.log("star-version: " + (stale.length ? stale.length + " file(s) updated" : "already in sync") + " (" + version + ")");
}
