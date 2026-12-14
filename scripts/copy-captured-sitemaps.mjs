#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const to = join(root, 'public');
const origin = 'https://fengp.design';
const names = JSON.parse(readFileSync(join(root, 'baseline/sitemaps.json'), 'utf8'));
const routes = JSON.parse(readFileSync(join(root, 'baseline/routes.json'), 'utf8'))
  .filter((route) => route.status === 200 && route.kind === 'page' && !route.noindex)
  .map((route) => route.path);
const projects = routes.filter((path) => path.startsWith('/project/'));
const pages = routes.filter((path) => !path.startsWith('/project/'));
const xmlStart = '<?xml version="1.0" encoding="UTF-8"?>\n';
const loc = (path) => `${origin}${path}`.replaceAll('&', '&amp;');
const urlset = (paths) => `${xmlStart}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((path) => `  <url><loc>${loc(path)}</loc></url>`).join('\n')}\n</urlset>\n`;
mkdirSync(to, { recursive: true });
for (const name of names) {
  if (name === 'sitemap_index.xml') continue;
  const contents = name === 'project-sitemap.xml' ? projects
    : name === 'page-sitemap.xml' ? pages : [];
  writeFileSync(join(to, name), urlset(contents));
}
const children = names.filter((name) => name !== 'sitemap_index.xml');
const index = `${xmlStart}<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${children.map((name) => `  <sitemap><loc>${origin}/${name}</loc></sitemap>`).join('\n')}\n</sitemapindex>\n`;
writeFileSync(join(to, 'sitemap_index.xml'), index);
console.log(`Generated ${names.length} sitemap files for ${routes.length} indexable pages.`);
