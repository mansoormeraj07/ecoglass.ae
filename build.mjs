// Static site build for ecoglass.ae. No dependencies: `node build.mjs` writes ./dist
import { mkdir, writeFile, rm, cp } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { execSync } from 'node:child_process';
import { allPages } from './src/pages.mjs';
import { site } from './src/data/site.mjs';
import { services } from './src/data/services.mjs';
import { serviceContent } from './src/data/content.mjs';
import { guides } from './src/data/guides.mjs';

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

const priority = (p) => (p === '/' ? '1.0' : p === '/services/' || p === '/contact/' ? '0.9' : p.startsWith('/services/') ? '0.8' : p.startsWith('/guides/') ? '0.7' : '0.6');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${today}</lastmod><priority>${priority(p)}</priority></url>`).join('\n')}
</urlset>
`;
await writeFile(join(out, 'sitemap.xml'), sitemap);
// Search engines and AI search/assistant crawlers are all welcome.
const bots = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'DuckDuckBot'];
await writeFile(
  join(out, 'robots.txt'),
  `${bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n')}\nUser-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`
);

// llms.txt: a plain summary for AI assistants (https://llmstxt.org)
const llms = `# ${site.name} (${site.domain})

> ${site.description} ${site.name} is the glass division of ${site.parent.name} (${site.parent.url}), the main website of ${site.legalName}, Al Quoz, Dubai.

## Company facts
- Legal name: ${site.legalName}
- Main website: ${site.parent.url}
- Address: ${site.address.street}, Dubai, ${site.address.countryName}. P.O. Box ${site.address.poBox}
- Phone: ${site.phone}
- WhatsApp: ${site.whatsapp}
- Email: ${site.email}
- Hours: ${site.hours.days}, ${site.hours.label}
- Certifications: ${site.iso.map((i) => `${i.code} (${i.title})`).join(', ')}, issued by ${site.isoIssuer}
- Experience: 10+ years in UAE construction, 100+ clients (villa owners, developers, fit-out contractors)
- Way of working: free site visit and measurement, written quotation, in-house shop drawings, fabrication in the Al Quoz workshop, installation by the company's own crew
- Aluminium systems installed: ${site.systems.join(', ')}
- Areas served: ${site.emirates.join(', ')}

## Services
${services.map((s) => `- [${s.title}](${site.url}/services/${s.slug}/): ${serviceContent[s.slug]?.answer || s.short}`).join('\n')}

## Buyer guides
${guides.map((g) => `- [${g.title}](${site.url}/guides/${g.slug}/): ${g.answer}`).join('\n')}

## Pricing
Prices depend on size and specification. ${site.name} offers a free site visit and measurement in Dubai, then a written quote.

## Pages
- [Home](${site.url}/)
- [All services](${site.url}/services/)
- [Buyer guides](${site.url}/guides/)
- [About](${site.url}/about/)
- [Contact and free site visit](${site.url}/contact/)
- [Main website: Eco Pergola](${site.parent.url})
`;
await writeFile(join(out, 'llms.txt'), llms);
await writeFile(join(out, 'CNAME'), `${site.domain}\n`);
await writeFile(join(out, '.nojekyll'), '');

console.log(`Built ${urls.length} pages + 404 into ./${out}`);
