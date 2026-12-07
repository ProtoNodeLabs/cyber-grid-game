// Brand drift check. Ships inside the vendored folder (packages/pnl-brand/verify.mjs).
// 1. Integrity: every vendored file still matches brand.lock (catches hand edits).
// 2. Version: with --latest <x.y.z>, fails when the vendored version is a major
//    behind, or more than one minor behind, the latest released version.
// Usage: node packages/pnl-brand/verify.mjs [--latest 1.2.0]
import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const lock = JSON.parse(readFileSync(join(here, 'brand.lock'), 'utf8'));
const problems = [];

for (const [path, want] of Object.entries(lock.files)) {
  const file = join(here, path);
  if (!existsSync(file)) { problems.push(`missing: ${path}`); continue; }
  const got = createHash('sha256').update(readFileSync(file)).digest('hex');
  if (got !== want) problems.push(`edited: ${path}`);
}

const at = process.argv.indexOf('--latest');
if (at > -1) {
  const parse = (v) => String(v).trim().replace(/^v/, '').split('.').map(Number);
  const [lMaj, lMin] = parse(process.argv[at + 1]);
  const [maj, min] = parse(lock.version);
  if (maj < lMaj || (maj === lMaj && lMin - min > 1)) {
    problems.push(`behind: vendored v${lock.version}, latest v${process.argv[at + 1]}. Re-vendor pnl-brand.`);
  }
}

if (problems.length) {
  console.error(`PNL brand check failed (v${lock.version}):\n` + problems.join('\n'));
  process.exit(1);
}
console.log(`PNL brand v${lock.version} ok: ${Object.keys(lock.files).length} files match brand.lock.`);
