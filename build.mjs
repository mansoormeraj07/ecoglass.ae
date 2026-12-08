// Static site build for ecoglass.ae. No dependencies: `node build.mjs` writes ./dist
import { mkdir, writeFile, rm, cp } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { execSync } from 'node:child_process';
import { allPages } from './src/pages.mjs';
import { site } from './src/data/site.mjs';

const out = 'dist';
// lastmod = date of the last commit, so it only changes when the site really changes.
let today;
try { today = execSync('git log -1 --format=%cs', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch {}
if (!today) today = new Date().toISOString().slice(0, 10);

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp('public', out, { recursive: true });

const urls = [];
for (const [file, html, path] of allPages()) {
  const target = join(out, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
  if (path) urls.push(path);
}

const priority = (p) => (p === '/' ? '1.0' : p === '/services/' || p === '/contact/' ? '0.9' : p.startsWith('/services/') ? '0.8' : '0.6');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${today}</lastmod><priority>${priority(p)}</priority></url>`).join('\n')}
</urlset>
`;
await writeFile(join(out, 'sitemap.xml'), sitemap);
await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
await writeFile(join(out, 'CNAME'), `${site.domain}\n`);
await writeFile(join(out, '.nojekyll'), '');

console.log(`Built ${urls.length} pages + 404 into ./${out}`);
