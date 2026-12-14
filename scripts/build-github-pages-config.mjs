#!/usr/bin/env node
// GitHub Pages does not interpret _redirects; the static redirect documents are emitted separately.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publicRoot = join(root, 'public');
mkdirSync(publicRoot, { recursive: true });
writeFileSync(join(publicRoot, '_redirects'), '');
console.log('Wrote empty _redirects placeholder; GitHub Pages uses static redirect documents instead.');
