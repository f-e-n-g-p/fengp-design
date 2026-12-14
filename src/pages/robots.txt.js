// Built to dist/robots.txt. Blocks everything until a release build sets PUBLIC_INDEXABLE=true.
// Replace the indexable body with the live site's robots.txt from capture/ when it differs.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { INDEXABLE } from '../lib/site.mjs';

export function GET() {
  const body = INDEXABLE
    ? readFileSync(join(process.cwd(), 'capture/robots.txt'), 'utf8')
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
