// Post-build sanity check: every local asset exists, every #anchor has a target,
// every <img> has alt + width/height, and external links are listed for review.
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const html = readFileSync(join(dist, 'index.html'), 'utf8');
let errors = 0;
const fail = (m) => {
  errors++;
  console.error('✗', m);
};

// 1. Local assets (src, srcset, href) resolve to files in dist
const refs = new Set();
for (const m of html.matchAll(/\s(?:src|href)="(\/[^"#?]+)"/g)) refs.add(m[1]);
for (const m of html.matchAll(/\s(?:srcset|imagesrcset)="([^"]+)"/g))
  m[1].split(',').forEach((p) => refs.add(p.trim().split(/\s+/)[0]));
for (const r of refs) {
  if (!r.startsWith('/')) continue;
  const f = join(dist, r);
  if (!existsSync(f) || !statSync(f).size) fail(`missing asset ${r}`);
}
console.log(`✓ ${refs.size} local asset references checked`);

// 2. In-page anchors
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const anchors = new Set([...html.matchAll(/href="#([^"]*)"/g)].map((m) => m[1]).filter(Boolean));
for (const a of anchors) if (!ids.has(a)) fail(`anchor #${a} has no target`);
console.log(`✓ ${anchors.size} in-page anchors checked`);

// 3. Images: alt + intrinsic size
const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
for (const tag of imgs) {
  if (!/\salt="/.test(tag)) fail(`img without alt: ${tag.slice(0, 80)}`);
  if (!/\swidth="\d+"/.test(tag) || !/\sheight="\d+"/.test(tag)) fail(`img without width/height: ${tag.slice(0, 80)}`);
}
console.log(`✓ ${imgs.length} images have alt text and dimensions`);

// 4. No placeholder links
const dead = [...html.matchAll(/href="#"/g)].length;
const waOnly = [...html.matchAll(/class="[^"]*wa-only[^"]*" href="#"/g)].length;
if (dead !== waOnly) fail(`${dead - waOnly} placeholder href="#" links found`);
console.log('✓ no placeholder links (WhatsApp links are removed at runtime unless a number is configured)');

// 5. External links for review
const ext = [...new Set([...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]))];
console.log('\nExternal links:\n  ' + ext.join('\n  '));

if (errors) {
  console.error(`\n${errors} problem(s) found`);
  process.exit(1);
}
console.log('\nAll checks passed.');
