import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
if (pkg.dependencies && Object.keys(pkg.dependencies).length > 0) {
  console.error(
    `RUY dependency check failed: runtime "dependencies" must remain empty (found: ${Object.keys(pkg.dependencies).join(', ')})`
  );
  process.exit(1);
}

const PRIVATE_NAMES_RE = /\b(logpose|admin-io|suzume|wall-e)\b/i;
const SCAN_ROOTS = ['src', 'stories', 'README.md', 'NEW_COMPONENTS.md'];

function walkFiles(targetPath) {
  const full = path.join(rootDir, targetPath);
  if (!fs.existsSync(full)) return [];
  const stat = fs.statSync(full);
  if (stat.isFile()) return [full];
  const files = [];
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    const child = path.join(targetPath, entry.name);
    files.push(...walkFiles(child));
  }
  return files;
}

const violations = [];
for (const root of SCAN_ROOTS) {
  for (const file of walkFiles(root)) {
    const rel = path.relative(rootDir, file);
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, idx) => {
      const m = line.match(PRIVATE_NAMES_RE);
      if (m) {
        violations.push(`${rel}:${idx + 1} — private app name "${m[0]}" must not appear in public RUY repo`);
      }
    });
  }
}

if (violations.length > 0) {
  console.error('RUY security check failed:\n' + violations.map((v) => `  - ${v}`).join('\n'));
  process.exit(1);
}

console.log('RUY security check passed (0 runtime dependencies, 0 private app references).');
