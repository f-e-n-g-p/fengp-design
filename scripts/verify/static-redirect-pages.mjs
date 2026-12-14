#!/usr/bin/env node
// Check the browser-level redirect fallback used on GitHub Pages, which cannot return 301/302.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readRedirectsCsv } from '../lib/redirects-csv.mjs';

const root = process.cwd();
const dist = join(root, 'dist');
const rows = readRedirectsCsv(join(root, 'redirects.csv'));
const failures = [];
const queryRows = rows.filter((row) => row.from.includes('?'));
const pathRows = rows.filter((row) => !row.from.includes('?') && !row.from.includes('*') && !/:\w/.test(row.from));
const home = readFileSync(join(dist, 'index.html'), 'utf8');

for (const row of queryRows) {
  const source = new URL(row.from, 'https://fengp.design');
  const key = source.searchParams.get('p');
  const pair = `${JSON.stringify(key)}:${JSON.stringify(row.to)}`;
  if (!home.includes(pair)) failures.push(`${row.from}: query target is missing from the homepage map`);
}

for (const row of pathRows) {
  const pathname = new URL(row.from, 'https://fengp.design').pathname;
  let relative;
  try {
    relative = decodeURIComponent(pathname);
  } catch {
    relative = pathname;
  }
  relative = relative.replace(/^\/+|\/+$/g, '').replace(/\/+/g, '/');
  if (!relative) continue;
  const file = join(dist, relative, 'index.html');
  const target = new URL(row.to, 'https://fengp.design').href;
  if (!existsSync(file)) {
    failures.push(`${row.from}: no static redirect document at ${relative}/index.html`);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  const escaped = target.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  if (!html.includes(`content="0;url=${escaped}"`) || !html.includes(JSON.stringify(target))) {
    failures.push(`${row.from}: redirect document does not point to ${target}`);
  }
}

if (failures.length) {
  console.error(`static redirects: ${failures.length} failed`);
  for (const failure of failures) console.error(`  ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`static redirects: ${pathRows.length} path redirects and ${queryRows.length} query shortlinks checked`);
}
