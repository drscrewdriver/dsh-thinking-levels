#!/usr/bin/env node
/**
 * gen-bdd-shadow.mjs —— BDD 影子镜像生成器（自包含，零依赖）。
 *
 * 唯一映射真源是 scripts/bdd-shadow.json：1 个 src 文件 = 1 个 bdd 镜像。
 * 本脚本只负责「按 manifest 把镜像写到 bdd/<与 src 同路径>.feature」，
 * 内容全部由源码派生，因此是幂等的：同样的源码 + 同样的 manifest → 同样的字节。
 * 本批不发版，镜像不带版本行，映射只在 manifest。
 *
 *   node scripts/gen-bdd-shadow.mjs                  打印用法并退 0
 *   node scripts/gen-bdd-shadow.mjs --init           扫 srcRoots 重建 manifest
 *   node scripts/gen-bdd-shadow.mjs --write          按 manifest 写全部镜像
 *   node scripts/gen-bdd-shadow.mjs --all            同 --write（终态铺底/审计用）
 *   node scripts/gen-bdd-shadow.mjs --src src/a.ts   按源码路径生成
 *   node scripts/gen-bdd-shadow.mjs --check          只比对，不写；有漂移退码 1
 *
 * 镜像格式（Gherkin，锚点用 `#` 注释，供 bdd-anchors 核对测试正则解析）：
 *   # @bdd-source: src/a.ts    —— 必须是存在的 src 文件
 *   # @bdd-anchor: <symbol>    —— ≥1 个，取自源码的实际导出面（≤6）
 *   # @bdd-hash: <sha256/12>   —— 源码内容指纹（先归一 STAR_VERSION 字面量）
 *   Feature: <name>            —— 两个【现状】Scenario
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = join(ROOT, 'scripts', 'bdd-shadow.json');

const USAGE = [
  'gen-bdd-shadow — BDD 影子镜像生成器',
  '',
  '用法:',
  '  node scripts/gen-bdd-shadow.mjs --init           扫 srcRoots 重建 manifest',
  '  node scripts/gen-bdd-shadow.mjs --write          按 manifest 写全部镜像',
  '  node scripts/gen-bdd-shadow.mjs --all            同 --write',
  '  node scripts/gen-bdd-shadow.mjs --src <path>     按源码路径生成',
  '  node scripts/gen-bdd-shadow.mjs --check          只比对，漂移退 1',
].join('\n');

const args = process.argv.slice(2);
const CHECK = args.includes('--check');
const INIT = args.includes('--init');
const WRITE = args.includes('--write') || args.includes('--all');
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const wantSrc = flag('--src');

if (args.length === 0) {
  console.log(USAGE);
  process.exit(0);
}

const DEFAULT_ROOTS = ['src'];
const DEFAULT_EXT = ['.ts', '.tsx', '.js', '.mjs', '.cjs'];
const SKIP_DIRS = new Set(['node_modules', 'lib', 'dist', 'assets', 'coverage', '.git']);

function loadManifest() {
  if (!existsSync(MANIFEST_PATH)) {
    console.error('gen-bdd-shadow: scripts/bdd-shadow.json missing (run --init)');
    process.exit(2);
  }
  const raw = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
  return {
    ...raw,
    srcRoots: raw.srcRoots ?? DEFAULT_ROOTS,
    extensions: raw.extensions ?? DEFAULT_EXT,
    mirrors: Array.isArray(raw.mirrors) ? raw.mirrors : [],
  };
}

const rel = (p) => p.split('\\').join('/');

function scanSources(manifest) {
  const roots = manifest.srcRoots.length > 0 ? manifest.srcRoots : DEFAULT_ROOTS;
  const ext = new Set(manifest.extensions.length > 0 ? manifest.extensions : DEFAULT_EXT);
  const out = [];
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
        if (SKIP_DIRS.has(e.name)) continue;
        walk(join(dir, e.name), depth + 1);
        continue;
      }
      const name = rel(e.name);
      if (!ext.has(name.slice(name.lastIndexOf('.')))) continue;
      if (name.endsWith('.d.ts') || name.endsWith('.d.mts')) continue;
      out.push(rel(join(dir, e.name).slice(ROOT.length + 1)));
    }
  };
  for (const root of roots) walk(join(ROOT, root), 0);
  return out.sort();
}

function mirrorOf(src) {
  const stem = src.replace(/\.[^./\\]+$/, '');
  return 'bdd/' + stem + '.feature';
}

const ANCHOR_PATTERNS = [
  /^\s*export\s+(?:declare\s+)?(?:async\s+)?function\s+([A-Za-z_$][\w$]*)/,
  /^\s*export\s+(?:declare\s+)?(?:abstract\s+)?class\s+([A-Za-z_$][\w$]*)/,
  /^\s*export\s+(?:declare\s+)?(?:interface|type|enum)\s+([A-Za-z_$][\w$]*)/,
  /^\s*export\s+(?:const|let|var)\s+([A-Za-z_$][\w$]*)/,
  /^\s*export\s+default\s+(?:async\s+)?(?:function|class)\s+([A-Za-z_$][\w$]*)/,
];
const PS_FUNCTION = /^\s*function\s+([A-Za-z0-9_-]+)/;

function extractAnchors(text, src) {
  const found = [];
  const seen = new Set();
  const push = (name) => {
    if (name && !seen.has(name)) {
      seen.add(name);
      found.push(name);
    }
  };
  const ps = src.endsWith('.ps1');
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line.startsWith('//') || line.startsWith('*') || line.startsWith('/*')) continue;
    if (line.startsWith('#')) continue;
    if (ps) {
      const m = line.match(PS_FUNCTION);
      if (m && !line.toLowerCase().startsWith('function global')) push(m[1]);
      continue;
    }
    const reexport = line.match(/^\s*export\s*\{([^}]*)\}/);
    if (reexport) {
      for (const part of reexport[1].split(',')) {
        const name = part.trim().split(/\s+as\s+/).pop();
        if (/^[A-Za-z_$][\w$]*$/.test(name ?? '')) push(name);
      }
      continue;
    }
    for (const re of ANCHOR_PATTERNS) {
      const m = line.match(re);
      if (m) {
        push(m[1]);
        break;
      }
    }
  }
  if (found.length === 0) found.push('module');
  return found.slice(0, 6);
}

const STAR_LITERAL = /(STAR_VERSION\s*=\s*)(['"])[^'"]*\2/g;

export function normalizeForHash(text) {
  return text.replace(/\r\n/g, '\n').replace(STAR_LITERAL, "$1'<ver>'");
}

function contentTypeName(src) {
  const stem = src.replace(/\.[^./\\]+$/, '');
  const root = stem.match(/^(?:[^/]*\/)*(?:src|client\/src|packages\/[^/]+\/src)\//);
  return (root ? stem.slice(root[0].length) : stem);
}

function render(src, manifest) {
  const srcPath = join(ROOT, src);
  if (!existsSync(srcPath)) throw new Error('missing source: ' + src);
  const text = readFileSync(srcPath, 'utf8');
  const anchors = extractAnchors(text, src);
  const hash = createHash('sha256').update(normalizeForHash(text)).digest('hex').slice(0, 12);
  const mirror = mirrorOf(src);
  const name = contentTypeName(src);
  const anchorList = anchors.map((a) => '`' + a + '`').join('、');
  const lines = [
    '# @bdd-source: ' + src,
    ...anchors.map((a) => '# @bdd-anchor: ' + a),
    '# @bdd-hash: ' + hash,
    '',
    'Feature: ' + name,
    '  作为本仓维护者',
    '  我需要 ' + src + ' 的对外行为被规格化描述',
    '  以便该文件的公开契约被改动时能先被门禁拦下',
    '',
    '  Scenario: 【现状】' + name + ' 的导出面与锚点一致',
    '    Given 源码文件 "' + src + '" 存在于当前工作树',
    '    And 其导出面包含 ' + anchorList,
    '    When 运行本仓门禁测试（含 bdd-anchors 核对）',
    '    Then 镜像 ' + mirror + ' 的锚点与源码导出一一对应',
    '',
    '  Scenario: 【现状】' + name + ' 的镜像与源码同 commit 维护',
    '    Given 源码文件 "' + src + '" 的内容指纹记录在镜像头部',
    '    When 源码被修改而镜像未随之重生成',
    '    Then `npm run bdd:check` 列出该镜像漂移并退码 1',
    '',
  ];
  return { content: lines.join('\n'), hash, anchors, mirror };
}

function writeManifest(manifest) {
  const payload = {
    $schema: 'bdd-shadow/1',
    repo: manifest.repo,
    srcRoots: manifest.srcRoots,
    extensions: manifest.extensions,
    expect: manifest.expect,
    mirrors: manifest.mirrors,
  };
  writeFileSync(MANIFEST_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
}

if (INIT) {
  const manifest = existsSync(MANIFEST_PATH) ? loadManifest() : {
    repo: JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).name,
    srcRoots: DEFAULT_ROOTS,
    extensions: DEFAULT_EXT,
    mirrors: [],
  };
  const files = scanSources(manifest);
  const mirrors = files.map((src) => ({ src, mirror: mirrorOf(src) }));
  const anchors = files.reduce((n, src) => n + extractAnchors(readFileSync(join(ROOT, src), 'utf8'), src).length, 0);
  manifest.mirrors = mirrors;
  manifest.expect = { files: files.length, mirrors: mirrors.length, anchors };
  writeManifest(manifest);
  console.log('gen-bdd-shadow --init: ' + mirrors.length + ' mirror(s) listed (' + manifest.repo + ')');
  process.exit(0);
}

const manifest = loadManifest();

if (!CHECK && !WRITE && wantSrc === undefined) {
  console.log(USAGE);
  process.exit(0);
}

let targets;
if (wantSrc !== undefined) {
  const norm = rel(wantSrc);
  const entry = manifest.mirrors.find((m) => m.src === norm);
  if (!entry) {
    console.error('gen-bdd-shadow: no manifest entry for ' + norm);
    process.exit(2);
  }
  targets = [entry];
} else {
  targets = manifest.mirrors;
}

let changed = 0;
let unchanged = 0;
const drift = [];

// manifest ⇔ src 1:1（--check 时报出未登记与失效条目）
if (CHECK) {
  const scanned = scanSources(manifest);
  const listed = new Set(manifest.mirrors.map((m) => m.src));
  for (const src of scanned) {
    if (!listed.has(src)) drift.push('unlisted ' + src);
  }
  const existing = new Set(scanned);
  for (const entry of manifest.mirrors) {
    if (!existing.has(entry.src)) drift.push('missing-src ' + entry.src);
  }
  if (manifest.expect && manifest.expect.mirrors !== manifest.mirrors.length) {
    drift.push('expect.mirrors ' + manifest.expect.mirrors + ' != ' + manifest.mirrors.length);
  }
  if (manifest.expect && manifest.expect.files !== scanned.length) {
    drift.push('expect.files ' + manifest.expect.files + ' != ' + scanned.length);
  }
}

for (const entry of targets) {
  if (!existsSync(join(ROOT, entry.src))) {
    drift.push('missing-src ' + entry.src);
    continue;
  }
  const target = join(ROOT, entry.mirror);
  const rendered = render(entry.src, manifest);
  const current = existsSync(target) ? readFileSync(target, 'utf8') : null;
  if (current === rendered.content) {
    unchanged += 1;
    if (!CHECK) console.log('unchanged ' + entry.mirror);
    continue;
  }
  if (CHECK) {
    drift.push((current === null ? 'missing ' : 'drift ') + entry.mirror);
    continue;
  }
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, rendered.content, 'utf8');
  changed += 1;
  console.log((current === null ? 'created ' : 'updated ') + entry.mirror);
}

if (CHECK) {
  if (drift.length > 0) {
    for (const line of drift) console.log(line);
    console.error('gen-bdd-shadow --check: ' + drift.length + ' problem(s), ' + unchanged + ' up to date');
    process.exit(1);
  }
  console.log('gen-bdd-shadow --check: ' + unchanged + ' mirror(s) up to date (' + manifest.repo + ')');
  process.exit(0);
}

console.log('gen-bdd-shadow: ' + changed + ' written, ' + unchanged + ' unchanged (' + manifest.repo + ')');
