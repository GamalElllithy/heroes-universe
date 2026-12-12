// GitHub Pages post-build: prefix runtime "/images/..." references with the repo base
// path, and provide a 404.html so client-side routes resolve on deep links.
import { readdirSync, readFileSync, writeFileSync, copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BASE = '/heroes-universe';
const dist = 'dist';
const assetsDir = join(dist, 'assets');

for (const name of readdirSync(assetsDir)) {
  if (!/\.(js|css)$/.test(name)) continue;
  const file = join(assetsDir, name);
  const before = readFileSync(file, 'utf8');
  const after = before.replace(/(?<!heroes-universe)\/images\//g, `${BASE}/images/`);
  if (after !== before) {
    writeFileSync(file, after);
    console.log('patched image paths in', name);
  }
}

copyFileSync(join(dist, 'index.html'), join(dist, '404.html'));
console.log('wrote dist/404.html');
