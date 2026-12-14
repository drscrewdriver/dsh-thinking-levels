#!/usr/bin/env node
/**
 * test-shadow.mjs —— TDD 引用门禁（自包含，零依赖）。
 *
 * 对 srcRoots 下每个源码文件，要求仓库测试面里至少有一处引用它：
 * 引用 = 测试文本出现该文件的仓根相对路径，或它的文件名去扩展名后作为独立标识符出现。
 * 生成物 / 纯类型 / locale 表等不可测项走 scripts/test-shadow.allow.json 豁免，
 * 每条例外必须写 reason；允许清单只减不增。
 *
 *   node scripts/test-shadow.mjs            打印未引用清单（有则退 1）
 *   node scripts/test-shadow.mjs --check    门禁用：列出未引用 src，有则退 1
 */

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = join(ROOT, 'scripts', 'bdd-shadow.json');
const ALLOW_PATH = join(ROOT, 'scripts', 'test-shadow.allow.json');

const CHECK = process.argv.includes('--check');
const EXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.cjs', '.ps1']);
const SKIP_DIRS = new Set(['node_modules', 'lib', 'dist', 'assets', 'coverage', '.git', 'bdd']);
const TEST_DIR_RE = /^(?:test|tests|__tests__|test-dist)$/;
const CODE_RE = /\.(ts|tsx|js|mjs|cjs|ps1)$/;

const rel = (p) => p.split('\\').join('/');

if (!existsSync(MANIFEST_PATH)) {
  console.error('test-shadow: scripts/bdd-shadow.json missing');
  process.exit(2);
}
const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
const roots = manifest.srcRoots && manifest.srcRoots.length > 0 ? manifest.srcRoots : ['src'];

const allow = existsSync(ALLOW_PATH) ? JSON.parse(readFileSync(ALLOW_PATH, 'utf8')) : [];
const allowSet = new Map();
for (const entry of allow) {
  const key = typeof entry === 'string' ? entry : entry.src;
  if (key) allowSet.set(key, entry);
}

const sources = [];
const walk = (dir, depth) => {
  if (depth > 12) return;
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) walk(join(dir, e.name), depth + 1);
      continue;
    }
    if (!EXT.has(e.name.slice(e.name.lastIndexOf('.')))) continue;
    if (e.name.endsWith('.d.ts') || e.name.endsWith('.d.mts')) continue;
    sources.push(rel(join(dir, e.name).slice(ROOT.length + 1)));
  }
};
for (const root of roots) walk(join(ROOT, root), 0);

// 测试面：test/tests 目录下的代码/脚本，以及任意 *.spec.* / *.test.*
const testFiles = [];
const walkTests = (dir, depth) => {
  if (depth > 12) return;
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) walkTests(join(dir, e.name), depth + 1);
      continue;
    }
    if (!CODE_RE.test(e.name) || e.name.endsWith('.d.ts')) continue;
    const relDir = rel(dir.slice(ROOT.length + 1));
    const inTestDir = relDir.split('/').some((seg) => TEST_DIR_RE.test(seg));
    const named = /\.(spec|test)\.[cm]?[jt]sx?$/.test(e.name);
    if (inTestDir || named) testFiles.push(join(dir, e.name));
  }
};
walkTests(ROOT, 0);

const corpus = testFiles.map((p) => readFileSync(p, 'utf8')).join('\n');
const tokens = new Set(corpus.split(/[^A-Za-z0-9_$-]+/));

function referencedBy(src) {
  if (corpus.includes(src)) return true;
  const stem = src.slice(src.lastIndexOf('/') + 1).replace(/\.[^.]+$/, '');
  return tokens.has(stem);
}

const unreferenced = [];
const allowed = [];
for (const src of sources.sort()) {
  if (referencedBy(src)) continue;
  if (allowSet.has(src)) {
    allowed.push(src);
    continue;
  }
  unreferenced.push(src);
}

for (const src of unreferenced) console.log('unreferenced ' + src);
if (allowed.length > 0) console.log('allow-listed ' + allowed.length + ': ' + allowed.join(', '));

if (CHECK) {
  if (unreferenced.length > 0) {
    console.error('test-shadow --check: ' + unreferenced.length + ' unreferenced src file(s), ' + allowed.length + ' allow-listed');
    process.exit(1);
  }
  console.log('test-shadow --check: ' + sources.length + ' src file(s) all referenced (' + allowed.length + ' allow-listed)');
  process.exit(0);
}
console.log('test-shadow: ' + sources.length + ' src file(s), ' + unreferenced.length + ' unreferenced, ' + allowed.length + ' allow-listed');
