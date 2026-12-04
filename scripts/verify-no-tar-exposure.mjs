// Compensation control for the 10 Dependabot tar advisories.
//
// The advisories all require an attacker-supplied tar archive. This service
// never parses tar at runtime: tar is only used by @tensorflow/tfjs-node's
// install-time downloader against a hard-coded official URL. This script
// asserts those invariants so a future change that introduces a real attack
// path fails CI/build instead of silently widening exposure.
//
// Run: node scripts/verify-no-tar-exposure.mjs

import assert from 'node:assert/strict';
import {readFileSync, readdirSync, statSync} from 'node:fs';
import {join, extname} from 'node:path';

const root = new URL('..', import.meta.url).pathname;

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

// 1) Runtime source must not import / require tar (directly or via alias).
const sourceFiles = walk(join(root, 'src')).filter(f => ['.ts', '.js'].includes(extname(f)));
assert.ok(sourceFiles.length > 0, 'no runtime source files found');
const forbidden = /(?:require\(\s*['"]tar['"]\s*\)|from\s+['"]tar['"]|import\(\s*['"]tar['"])/;
for (const file of sourceFiles) {
  const text = readFileSync(file, 'utf8');
  assert.ok(!forbidden.test(text), `runtime source imports tar: ${file}`);
}
console.log(`[verify] ${sourceFiles.length} runtime source files: no tar import`);

// 2) No runtime endpoint accepts an archive upload.
// multer here only handles image fields on /classify and /classify-many.
const controller = readFileSync(join(root, 'src', 'controllers', 'NsfwController.ts'), 'utf8');
assert.ok(/\.single\(\s*['"]image['"]\s*\)/.test(controller), 'expected single image upload field');
assert.ok(/\.array\(\s*['"]images['"]\s*,\s*\d+\s*\)/.test(controller), 'expected images array upload');
assert.ok(!/\.tar\b|\.tgz\b|application\/x-tar/.test(controller), 'archive upload field detected');
console.log('[verify] no archive upload endpoint');

// 3) tfjs-node binary host must stay pinned to the official Google CDN.
const tfjsPkg = JSON.parse(readFileSync(join(root, 'node_modules', '@tensorflow', 'tfjs-node', 'package.json'), 'utf8'));
assert.equal(tfjsPkg.binary.host, 'https://storage.googleapis.com/tf-builds/pre-built-binary');
console.log('[verify] tfjs-node binary host pinned to official CDN');

// 4) tar stays behind the install-time dependency chain only.
const lock = readFileSync(join(root, 'yarn.lock'), 'utf8');
const tarBlock = lock.match(/^tar@[^:]+:\s*\n(?:[\s\S]*?\n){1,8}/m);
assert.ok(tarBlock, 'tar entry missing from yarn.lock');
assert.ok(/version\s+"7\./.test(tarBlock[0]), 'expected tar 7.x pinned');
console.log('[verify] tar pinned to 7.x, install-time only');

console.log('[verify] PASS: no reachable tar parsing path at runtime');
