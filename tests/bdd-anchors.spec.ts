import { describe, expect, it } from 'vitest';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * BDD 影子锚点门禁（4 断言）：
 *  1. manifest ⇔ src 1:1
 *  2. 镜像头部合法，且 @bdd-hash 与源码内容指纹一致（含 STAR_VERSION 归一化）
 *  3. @bdd-source 指向真实存在的文件
 *  4. 无孤儿镜像（bdd/ 下每个 .feature 都在 manifest 里）
 */

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const rel = (p: string) => p.split('\\').join('/');

interface MirrorEntry { src: string; mirror: string }
interface Manifest {
  repo: string;
  srcRoots: string[];
  extensions: string[];
  expect: { files: number; mirrors: number; anchors: number };
  mirrors: MirrorEntry[];
}

const EXT = new Set<string>();
const SKIP_DIRS = new Set(['node_modules', 'lib', 'dist', 'assets', 'coverage', '.git']);

function readManifest(): Manifest {
  return JSON.parse(readFileSync(join(ROOT, 'scripts', 'bdd-shadow.json'), 'utf8'));
}

function scanSources(manifest: Manifest): string[] {
  for (const e of manifest.extensions) EXT.add(e);
  const out: string[] = [];
  const walk = (dir: string, depth: number) => {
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
      out.push(rel(join(dir, e.name).slice(ROOT.length + 1)));
    }
  };
  for (const root of manifest.srcRoots) walk(join(ROOT, root), 0);
  return out.sort();
}

function walkFeatureFiles(dir: string, out: string[] = []): string[] {
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walkFeatureFiles(p, out);
    else if (e.name.endsWith('.feature')) out.push(rel(p.slice(ROOT.length + 1)));
  }
  return out.sort();
}

function normalizeForHash(text: string): string {
  return text.replace(/\r\n/g, '\n').replace(/(STAR_VERSION\s*=\s*)(['"])[^'"]*\2/g, "$1'<ver>'");
}

function shortHash(text: string): string {
  return createHash('sha256').update(normalizeForHash(text)).digest('hex').slice(0, 12);
}

const manifest = readManifest();
const scanned = scanSources(manifest);
const headers = (text: string) => {
  const lines = text.split(/\r?\n/);
  return {
    source: lines.find((l) => l.startsWith('# @bdd-source:'))?.slice('# @bdd-source:'.length).trim(),
    anchors: lines.filter((l) => l.startsWith('# @bdd-anchor:')).map((l) => l.slice('# @bdd-anchor:'.length).trim()),
    hash: lines.find((l) => l.startsWith('# @bdd-hash:'))?.slice('# @bdd-hash:'.length).trim(),
    lines,
  };
};

describe('bdd-anchors: 影子镜像与源码的 1:1 映射', () => {
  it('ASSERT-1 manifest 与 srcRoots 下的源码 1:1', () => {
    const listed = manifest.mirrors.map((m) => m.src);
    expect(new Set(listed).size).toBe(listed.length);
    expect([...listed].sort()).toEqual(scanned);
    expect(manifest.expect.files).toBe(scanned.length);
    expect(manifest.expect.mirrors).toBe(manifest.mirrors.length);
  });

  it('ASSERT-2 每个镜像头部合法且 @bdd-hash 与源码一致（含 STAR_VERSION 归一化）', () => {
    expect(manifest.mirrors.length).toBeGreaterThan(0);
    const problems: string[] = [];
    for (const entry of manifest.mirrors) {
      const path = join(ROOT, entry.mirror);
      if (!existsSync(path)) {
        problems.push('missing mirror ' + entry.mirror);
        continue;
      }
      const mirrorText = readFileSync(path, 'utf8');
      const h = headers(mirrorText);
      if (!h.source) problems.push('no @bdd-source in ' + entry.mirror);
      if (!h.hash) problems.push('no @bdd-hash in ' + entry.mirror);
      if (h.anchors.length < 1 || h.anchors.length > 6) {
        problems.push('anchor count ' + h.anchors.length + ' in ' + entry.mirror);
      }
      if (!mirrorText.includes('Feature: ')) problems.push('no Feature line in ' + entry.mirror);
      if ((mirrorText.match(/【现状】/g) ?? []).length !== 2) {
        problems.push('not two 【现状】 scenarios in ' + entry.mirror);
      }
      const srcPath = join(ROOT, entry.src);
      if (!existsSync(srcPath)) {
        problems.push('missing source ' + entry.src);
        continue;
      }
      const expected = shortHash(readFileSync(srcPath, 'utf8'));
      if (h.hash !== expected) problems.push('hash drift in ' + entry.mirror + ': ' + h.hash + ' != ' + expected);
    }
    expect(problems).toEqual([]);
  });

  it('ASSERT-3 每个 @bdd-source 都指向真实文件，且与 manifest 条目一致', () => {
    const problems: string[] = [];
    for (const entry of manifest.mirrors) {
      const path = join(ROOT, entry.mirror);
      if (!existsSync(path)) continue;
      const h = headers(readFileSync(path, 'utf8'));
      if (h.source !== entry.src) problems.push('source mismatch in ' + entry.mirror + ': ' + h.source);
      if (h.source && !existsSync(join(ROOT, h.source))) problems.push('source not on disk: ' + h.source);
    }
    expect(problems).toEqual([]);
  });

  it('ASSERT-4 bdd/ 下没有孤儿镜像', () => {
    const listed = new Set(manifest.mirrors.map((m) => m.mirror));
    const orphans = walkFeatureFiles(join(ROOT, 'bdd')).filter((p) => !listed.has(p));
    expect(orphans).toEqual([]);
    for (const entry of manifest.mirrors) {
      expect(existsSync(join(ROOT, entry.mirror))).toBe(true);
    }
  });
});
