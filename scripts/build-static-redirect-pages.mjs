#!/usr/bin/env node
// GitHub Pages does not read _redirects. Emit static redirect documents at the old paths.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRedirectsCsv } from './lib/redirects-csv.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const origin = 'https://fengp.design';
const redirects = readRedirectsCsv(join(root, 'redirects.csv'));
const publicRoot = join(root, 'public');
const manifestFile = join(root, '.conversion/static-redirect-files.json');
const previous = existsSync(manifestFile) ? JSON.parse(readFileSync(manifestFile, 'utf8')) : [];
for (const relative of previous) {
  const file = join(publicRoot, relative);
  if (existsSync(file)) rmSync(file);
}
let written = 0;
const generated = [];
for (const entry of redirects) {
  if (entry.from.includes('?') || entry.from.includes('*') || /:\w/.test(entry.from)) continue;
  const path = new URL(entry.from, origin).pathname;
  // An extra slash inside a legacy malformed URL is collapsed by static file servers.
  const relative = decodeURIComponent(path).replace(/^\/+|\/+$/g, '').replace(/\/+/g, '/');
  if (!relative) continue;
  const output = `${relative}/index.html`;
  const file = join(publicRoot, output);
  const target = new URL(entry.to, origin).href;
  const safeTarget = target.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><link rel="canonical" href="${safeTarget}"><meta http-equiv="refresh" content="0;url=${safeTarget}"><title>Redirecting</title></head><body><p>Redirecting to <a href="${safeTarget}">${safeTarget}</a>.</p><script>location.replace(${JSON.stringify(target)})</script></body></html>\n`);
  generated.push(output);
  written += 1;
}
writeFileSync(manifestFile, `${JSON.stringify(generated, null, 2)}\n`);
console.log(`Wrote ${written} static redirect pages; query-string redirects are handled on the home page.`);
