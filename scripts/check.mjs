// Site health check, run in CI and by the weekly maintenance workflow.
// Checks: SEO tags, one <h1>, valid JSON-LD, internal links resolve, sitemap matches pages,
// and that only verified phone numbers appear.
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

const root = 'dist';
const allowedPhones = ['+971 4 254 3457', '+97142543457', '+971 55 339 9107', '971553399107'];
const errors = [];

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (p.endsWith('.html')) out.push(p);
  }
  return out;
}
const exists = async (p) => { try { await stat(p); return true; } catch { return false; } };

const files = await walk(root);
for (const f of files) {
  const html = await readFile(f, 'utf8');
  const is404 = f.endsWith('404.html');
  const need = [/<title>[^<]{10,70}<\/title>/, /<meta name="description" content="[^"]{50,175}">/, /<link rel="canonical"/, /<html lang=/];
  if (!is404) need.forEach((re) => { if (!re.test(html)) errors.push(`${f}: missing or bad ${re}`); });
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${f}: expected 1 <h1>, found ${h1}`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch { errors.push(`${f}: invalid JSON-LD`); }
  }
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
    let target = join(root, href);
    if (href.endsWith('/')) target = join(target, 'index.html');
    if (!(await exists(target))) errors.push(`${f}: broken link ${href}`);
  }
  for (const [m] of html.matchAll(/\+?971[\s\d]{7,14}\d/g)) {
    if (!allowedPhones.includes(m.trim())) errors.push(`${f}: unverified phone number "${m}"`);
  }
}

const sitemap = await readFile(join(root, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>https:\/\/ecoglass\.ae([^<]*)<\/loc>/g)].map((m) => m[1]);
for (const l of locs) if (!(await exists(join(root, l, 'index.html')))) errors.push(`sitemap: ${l} has no page`);

if (errors.length) { console.error(errors.join('\n')); console.error(`\n${errors.length} problem(s)`); process.exit(1); }
console.log(`OK: ${files.length} HTML files, ${locs.length} sitemap URLs`);
