import { site } from '../data/site.mjs';
import { services } from '../data/services.mjs';
import { icons } from './icons.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const waLink = (text = 'Hello Eco Glass, I would like a quotation.') =>
  `https://wa.me/${site.whatsappHref}?text=${encodeURIComponent(text)}`;

const nav = [
  ['/', 'Home'],
  ['/services/', 'Services'],
  ['/guides/', 'Guides'],
  ['/about/', 'About'],
  ['/contact/', 'Contact'],
];

export const logo = `<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true">
  <rect x="5" y="9" width="20" height="26" rx="2" fill="currentColor" opacity=".18"/>
  <rect x="15" y="5" width="20" height="26" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M19 13l8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
</svg>`;

function header(path) {
  const links = nav
    .map(([href, label]) => {
      const active = href === '/' ? path === '/' : path.startsWith(href);
      return `<a href="${href}"${active ? ' aria-current="page"' : ''}>${label}</a>`;
    })
    .join('');
  return `<div class="topbar"><div class="wrap topbar-inner"><span>Eco Glass is the glass division of <strong>${site.parent.name}</strong></span><a href="${site.parent.url}" target="_blank" rel="noopener">Visit main website ${site.parent.url.replace('https://', '')} ${icons.arrow}</a></div></div>
<header class="site-header" data-header>
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="${site.name} home">${logo}<span>Eco<em>Glass</em></span></a>
    <nav class="main-nav" id="main-nav" aria-label="Main">${links}
      <a class="nav-cta" href="${waLink()}" target="_blank" rel="noopener">Get a quote</a>
    </nav>
    <button class="menu-btn" type="button" aria-controls="main-nav" aria-expanded="false" data-menu>${icons.menu}<span class="sr-only">Menu</span></button>
  </div>
</header>`;
}

function footer() {
  const year = new Date().getFullYear();
  const svc = services.map((s) => `<li><a href="/services/${s.slug}/">${esc(s.title)}</a></li>`).join('');
  const sisters = [{ ...site.parent, name: `${site.parent.name} (main website)` }, ...site.sisters]
    .map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.name}</a><small>${s.note}</small></li>`)
    .join('');
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <a class="brand brand-light" href="/">${logo}<span>Eco<em>Glass</em></span></a>
      <p>${esc(site.tagline)}. Designed, fabricated and installed by one in-house team from our workshop in Al Quoz, Dubai.</p>
      <p class="iso-line">${site.iso.map((i) => i.code).join(' · ')}</p>
    </div>
    <div>
      <h2 class="footer-h">Services</h2>
      <ul class="footer-list">${svc}<li><a href="/guides/">Buyer guides</a></li></ul>
    </div>
    <div>
      <h2 class="footer-h">Visit or call</h2>
      <ul class="footer-list contact-list">
        <li>${icons.pin}<span>${site.address.street}<br>${site.address.locality}, UAE · P.O. Box ${site.address.poBox}</span></li>
        <li>${icons.phone}<a href="tel:${site.phoneHref}">${site.phone}</a></li>
        <li>${icons.whatsapp}<a href="${waLink()}" target="_blank" rel="noopener">${site.whatsapp}</a></li>
        <li>${icons.mail}<a href="mailto:${site.email}">${site.email}</a></li>
        <li>${icons.clock}<span>${site.hours.short}, ${site.hours.label}</span></li>
      </ul>
    </div>
    <div>
      <h2 class="footer-h">Our group</h2>
      <ul class="footer-list sister-list">${sisters}</ul>
    </div>
  </div>
  <div class="wrap footer-base">
    <p>© ${year} ${site.name} · ${site.legalName}</p>
    <p class="dev-credit">Developed by <a href="${site.developer.url}" target="_blank" rel="noopener">${site.developer.name}</a> · <a href="tel:${site.developer.phoneHref}">${site.developer.phone}</a> · <a href="/sitemap.xml">Sitemap</a></p>
  </div>
</footer>
<a class="wa-float" href="${waLink()}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${icons.whatsapp}</a>`;
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${site.url}/#business`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/assets/img/logo.svg`,
    image: `${site.url}/assets/img/og-image.png`,
    description: site.description,
    telephone: site.phone,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postOfficeBoxNumber: site.address.poBox,
      addressCountry: site.address.country,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: site.hours.open,
        closes: site.hours.close,
      },
    ],
    areaServed: site.emirates.map((e) => ({ '@type': 'AdministrativeArea', name: e })),
    hasMap: site.mapUrl,
    parentOrganization: { '@type': 'Organization', name: site.parent.name, legalName: site.legalName, url: site.parent.url },
    contactPoint: [
      { '@type': 'ContactPoint', telephone: site.phone, contactType: 'customer service', email: site.email, areaServed: 'AE' },
      { '@type': 'ContactPoint', telephone: site.whatsapp, contactType: 'sales', areaServed: 'AE', description: 'WhatsApp' },
    ],
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${site.url}${path}`,
    })),
  };
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

export function page({ path, title, description, body, schema = [], bodyClass = '', rawTitle = false, ogType = 'website' }) {
  const canonical = `${site.url}${path}`;
  // Cloudflare (in front of the site) rewrites email addresses to "[email protected]" for anyone
  // without JavaScript, including search and AI crawlers. The email_off comments switch that off.
  // rawTitle: the title is already complete (brand included), so it is used as is.
  const fullTitle = path === '/' || rawTitle ? title : `${title} | ${site.name} Dubai`;
  const ld = [organizationSchema(), ...schema]
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('\n');
  return `<!doctype html>
<html lang="en-AE">
<!--email_off-->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#0f2324">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="msvalidate.01" content="2725906AF4D955A384011A9A158DD5C8">
<meta name="geo.region" content="AE-DU">
<meta name="geo.placename" content="Dubai">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=Manrope:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/assets/css/style.css">
${ld}
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">Skip to content</a>
${header(path)}
<main id="main">
${body}
</main>
${footer()}
<script src="/assets/js/main.js" defer></script>
</body>
<!--/email_off-->
</html>
`;
}
