#!/usr/bin/env node
// Run exact parity gates that GitHub Pages can support, plus the static redirect adapter check.
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const gates = [
  'verify/static-redirect-pages.mjs',
  ...['forms', 'links', 'media', 'redirects', 'routes', 'scripts', 'seo', 'sitemaps', 'text']
    .map((name) => `verify/${name}.mjs`),
];
for (const gate of gates) {
  const result = spawnSync(process.execPath, [join(root, 'scripts', gate)], {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, PUBLIC_INDEXABLE: 'true' },
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
console.log(`GitHub Pages checks: ${gates.length} passed.`);
console.log('Not covered: custom HTTP headers; GitHub Pages does not accept a repository _headers file.');
