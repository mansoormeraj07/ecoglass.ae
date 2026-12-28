import { site } from './data/site.mjs';
import { services } from './data/services.mjs';
import { serviceContent } from './data/content.mjs';
import { guides } from './data/guides.mjs';
import { icons } from './lib/icons.mjs';
import { page, esc, waLink, breadcrumbSchema, faqSchema } from './lib/layout.mjs';

/* ---------- shared blocks ---------- */

const process = [
  ['Site visit & measurement', 'Send drawings or photos on WhatsApp. We visit, measure and listen to what you need.'],
  ['Written quotation', 'A clear quotation with the scope, the systems and a programme for the work.'],
  ['Shop drawings', 'Our engineers draw every detail in-house to match the architect’s plans.'],
  ['Workshop fabrication', 'Aluminium is cut, finished and assembled in our Al Quoz workshop.'],
  ['Installation by our crew', 'Our own team installs on site. No subcontracting.'],
  ['Care after handover', 'Maintenance and repairs when you need them, under one contract.'],
];

const generalFaqs = [
  ['What does Eco Glass do?', 'We supply, fabricate and install glass and aluminium systems: facades and curtain walls, partitions, balustrades, shower enclosures, skylights, glass rooms, doors, windows and canopies. We also handle repairs.'],
  ['Do you work on villas and commercial projects?', 'Both. We work for villa owners, developers, consultants, fit-out companies and main contractors.'],
  ['Which emirates do you cover?', 'We are based in Dubai and take projects in Abu Dhabi, Sharjah, Ajman and the other emirates on request.'],
  ['How do I get a quotation?', `Email ${site.email}, send drawings or a few photos on WhatsApp (${site.whatsapp}) or call ${site.phone}. We arrange a free site visit and measurement, then send a written quotation.`],
  ['How long does a project take?', 'It depends on the products and finishes. Every quotation includes a programme so you know the timeline before you commit.'],
];

const breadcrumbs = (items) =>
  `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items
    .map(([name, href], i) =>
      i === items.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${href}">${esc(name)}</a></li>`
    )
    .join('')}</ol></nav>`;

const faqList = (faqs) =>
  `<div class="faq">${faqs
    .map(([q, a]) => `<details><summary>${esc(q)}<span class="faq-plus" aria-hidden="true"></span></summary><p>${esc(a)}</p></details>`)
    .join('')}</div>`;

const serviceCards = (list = services) =>
  `<ul class="pane-grid" role="list">${list
    .map(
      (s, i) => `<li class="pane reveal">
      <a href="/services/${s.slug}/">
        <span class="pane-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="pane-icon">${icons[s.icon]}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.short)}</p>
        <span class="pane-more">Explore ${icons.arrow}</span>
      </a>
    </li>`
    )
    .join('')}</ul>`;

const quoteForm = (preselect = '') => `<form class="quote-form" data-quote data-email="${site.email}" novalidate>
  <div class="field"><label for="q-name">Your name</label><input id="q-name" name="name" autocomplete="name" required></div>
  <div class="field"><label for="q-phone">Phone or WhatsApp</label><input id="q-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></div>
  <div class="field"><label for="q-service">Service</label><select id="q-service" name="service">
    ${services.map((s) => `<option${s.title === preselect ? ' selected' : ''}>${esc(s.title)}</option>`).join('')}
    <option>Other</option></select></div>
  <div class="field"><label for="q-emirate">Emirate</label><select id="q-emirate" name="emirate">
    ${site.emirates.map((e) => `<option>${e}</option>`).join('')}</select></div>
  <div class="field field-wide"><label for="q-details">Project details</label><textarea id="q-details" name="details" rows="4" placeholder="Location, sizes, timeline. You can send drawings or photos in WhatsApp next."></textarea></div>
  <div class="field-wide form-foot">
    <button class="btn btn-solid" type="submit" name="via" value="email">${icons.mail} Send by email</button>
    <button class="btn btn-line" type="submit" name="via" value="whatsapp">${icons.whatsapp} Send on WhatsApp</button>
    <p class="form-note">Your inquiry goes to ${site.email}, or to our WhatsApp if you prefer. It opens your email or WhatsApp app with the details filled in.</p>
    <p class="form-error" role="alert" hidden>Please add your name and phone number.</p>
  </div>
</form>`;

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const bySlug = (slug) => services.find((s) => s.slug === slug);

const answerBox = (text) => `<div class="answer-box"><p class="eyebrow">Quick answer</p><p>${esc(text)}</p></div>`;

const compareTable = (c) => `<div class="compare-scroll" role="region" aria-label="${esc(c.title)}" tabindex="0"><table class="compare">
  <thead><tr>${c.head.map((h, i) => (i === 0 ? '<td></td>' : `<th scope="col">${esc(h)}</th>`)).join('')}</tr></thead>
  <tbody>${c.rows.map(([label, ...cells]) => `<tr><th scope="row">${esc(label)}</th>${cells.map((x) => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody>
</table></div>`;

const guideLinks = (slugs = []) =>
  slugs
    .map((g) => guides.find((x) => x.slug === g))
    .filter(Boolean)
    .map((g) => `<a href="/guides/${g.slug}/">${esc(g.title)}</a>`)
    .join(', ');

const ctaBand = (heading = 'Tell us about your project.') => `<section class="cta-band">
  <div class="wrap cta-inner">
    <div>
      <p class="eyebrow eyebrow-light">Free site visit & measurement</p>
      <h2 class="display">${heading}</h2>
    </div>
    <div class="cta-actions">
      <a class="btn btn-light" href="${waLink()}" target="_blank" rel="noopener">${icons.whatsapp} WhatsApp ${site.whatsapp}</a>
      <a class="btn btn-ghost-light" href="tel:${site.phoneHref}">${icons.phone} Call ${site.phone}</a>
    </div>
  </div>
</section>`;

/* ---------- home ---------- */

function home() {
  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Glass & aluminium · Dubai, UAE</p>
      <h1 class="display hero-title">Light, <em>held</em><br>in place.</h1>
      <p class="lead">Facades, frameless partitions, balustrades, skylights and glass doors. Designed, fabricated in our Al Quoz workshop and installed by our own crew.</p>
      <div class="hero-actions">
        <a class="btn btn-solid" href="${waLink()}" target="_blank" rel="noopener">${icons.whatsapp} Get a free quote</a>
        <a class="btn btn-line" href="/services/">See our services ${icons.arrow}</a>
      </div>
      <ul class="hero-facts" role="list">
        <li><strong>10+</strong> years in the UAE</li>
        <li><strong>ISO</strong> 9001 · 14001 · 45001</li>
        <li><strong>In-house</strong> drawing to handover</li>
      </ul>
    </div>
    <div class="hero-art" aria-hidden="true" data-parallax>
      <div class="sun"></div>
      <div class="glass g1" data-depth="10"></div>
      <div class="glass g2" data-depth="22"></div>
      <div class="glass g3" data-depth="34"><span></span></div>
      <div class="frame-line" data-depth="16"></div>
      <p class="hero-caption">Fig. 01 · Measured on site. Made in Al Quoz.</p>
    </div>
  </div>
</section>

<section class="section section-tight home-answer">
  <div class="wrap">
    ${answerBox(`Eco Glass is the glass division of Eco Pergola (${site.legalName}), based in Al Quoz, Dubai. We design, fabricate and install glass facades and curtain walls, frameless glass partitions, glass balustrades, shower enclosures, skylights, glass rooms, sliding and bifold doors, aluminium windows, glass canopies and spider glazing for villas and commercial projects across the UAE, with a free site visit and written quote.`)}
    <p class="section-intro">New to glass? Read our <a href="/guides/">buyer guides</a>, such as <a href="/guides/toughened-vs-laminated-glass/">toughened vs laminated glass</a>, <a href="/guides/sliding-vs-bifold-doors/">sliding vs bifold doors</a>, <a href="/guides/frameless-vs-framed-shower/">frameless vs framed showers</a> and <a href="/guides/curtain-wall-types/">curtain wall types</a>. For pergolas and metal works, visit our main website <a href="${site.parent.url}">ecopergola.ae</a>.</p>
  </div>
</section>

<section class="marquee" aria-label="What we install">
  <div class="marquee-track">${[...services, ...services].map((s) => `<span>${esc(s.title)}</span>`).join('')}</div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">What we make</p>
      <h2 class="display">Ten glass systems.<br><em>One team</em> behind every one.</h2>
      <p class="section-intro">From a single shower screen to a full building facade, the same engineers, workshop and installers handle your project.</p>
    </div>
    ${serviceCards()}
  </div>
</section>

<section class="section section-ink">
  <div class="wrap split">
    <div class="sticky-col">
      <p class="eyebrow eyebrow-light">How we work</p>
      <h2 class="display">Drawing to handover, <em>without handing off.</em></h2>
      <p class="section-intro light">We keep design, fabrication and installation in-house. One contract, one team and one point of contact from the first visit to after-sales care.</p>
      <a class="btn btn-light" href="${waLink('Hello Eco Glass, I would like to book a site visit.')}" target="_blank" rel="noopener">Book a site visit ${icons.arrow}</a>
    </div>
    <ol class="steps" role="list">
      ${process.map(([t, d], i) => `<li class="step reveal"><span class="step-n">${String(i + 1).padStart(2, '0')}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <ul class="stats" role="list">
      ${site.stats.map((s) => `<li class="reveal"><span class="stat-v">${s.value}</span><span class="stat-l">${s.label}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section-mist">
  <div class="wrap two-col">
    <div>
      <p class="eyebrow">Certified</p>
      <h2 class="display">Quality you can <em>check.</em></h2>
      <p class="section-intro">Our company is certified for glass and aluminium systems fabrication, installation and maintenance by ${site.isoIssuer}.</p>
      <ul class="iso-list" role="list">
        ${site.iso.map((i) => `<li><span class="iso-code">${i.code}</span><span>${i.title}</span></li>`).join('')}
      </ul>
    </div>
    <div>
      <p class="eyebrow">Systems we install</p>
      <h2 class="display">Tested systems, <em>approved</em> by consultants.</h2>
      <p class="section-intro">We work with aluminium systems that developers and consultants already know and approve.</p>
      <ul class="systems" role="list">${site.systems.map((s) => `<li>${s}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">Where we work</p>
      <h2 class="display">Across Dubai, <em>and beyond.</em></h2>
      <p class="section-intro">Based in Al Quoz. We regularly work in these communities, and take projects in the other emirates on request.</p>
    </div>
    <ul class="chips" role="list">${site.communities.map((c) => `<li>${c}</li>`).join('')}</ul>
  </div>
</section>

<section class="section section-mist">
  <div class="wrap two-col">
    <div>
      <p class="eyebrow">Questions</p>
      <h2 class="display">Good to <em>know.</em></h2>
    </div>
    ${faqList(generalFaqs)}
  </div>
</section>

<section class="section" id="quote">
  <div class="wrap two-col">
    <div>
      <p class="eyebrow">Request a quote</p>
      <h2 class="display">Start with a <em>free</em> site visit.</h2>
      <p class="section-intro">Share a few details and we will reply on WhatsApp. You can also call us ${site.hours.short}, ${site.hours.label}.</p>
      <ul class="contact-cards" role="list">
        <li>${icons.phone}<a href="tel:${site.phoneHref}">${site.phone}</a></li>
        <li>${icons.whatsapp}<a href="${waLink()}" target="_blank" rel="noopener">${site.whatsapp}</a></li>
        <li>${icons.mail}<a href="mailto:${site.email}">${site.email}</a></li>
        <li>${icons.pin}<span>${site.address.street}, Dubai</span></li>
      </ul>
    </div>
    ${quoteForm()}
  </div>
</section>`;

  return page({
    path: '/',
    title: 'Eco Glass | Glass Facades, Partitions & Balustrades in Dubai',
    description:
      'Glass facades, frameless partitions, balustrades, shower enclosures, skylights and glass doors, made and installed in Dubai. ISO certified. Free site visit.',
    body,
    bodyClass: 'home',
    schema: [faqSchema(generalFaqs)],
  });
}

/* ---------- services index ---------- */

function servicesIndex() {
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${breadcrumbs([['Home', '/'], ['Services', '/services/']])}
    <p class="eyebrow">Services</p>
    <h1 class="display">Glass & aluminium systems, <em>made to measure.</em></h1>
    <p class="lead">Every system is drawn, fabricated and installed by our own team in Dubai.</p>
    ${answerBox("Eco Glass installs ten glass and aluminium systems in Dubai and the UAE: curtain walls, glass partitions, balustrades, shower enclosures, skylights, glass rooms, sliding and bifold doors, aluminium windows, glass canopies and spider glazing. Every project starts with a free site visit and a written quote.")}
  </div>
</section>
<section class="section section-tight">
  <div class="wrap">${serviceCards()}</div>
</section>
<section class="section section-mist">
  <div class="wrap">
    <div class="section-head"><p class="eyebrow">Our main website</p><h2 class="display">Pergolas, cladding & <em>metal works.</em></h2>
    <p class="section-intro">For aluminium pergolas, cladding, louvers and architectural metal works, visit our main website <a href="https://ecopergola.ae" target="_blank" rel="noopener">Eco Pergola (ecopergola.ae)</a>.</p></div>
  </div>
</section>
${ctaBand()}`;
  return page({
    path: '/services/',
    title: 'Glass & Aluminium Services in Dubai | Eco Glass',
    rawTitle: true,
    description:
      'Curtain walls, glass partitions, balustrades, shower enclosures, skylights, glass rooms, sliding and bifold doors, windows and canopies in Dubai.',
    body,
    schema: [
      breadcrumbSchema([['Home', '/'], ['Services', '/services/']]),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: `${site.url}/services/${s.slug}/` })),
      },
    ],
  });
}

/* ---------- service detail ---------- */

function servicePage(s, i) {
  const path = `/services/${s.slug}/`;
  const c = serviceContent[s.slug] || {};
  const others = c.related?.length ? c.related.map(bySlug).filter(Boolean) : services.filter((o) => o.slug !== s.slug).slice(0, 3);
  const faqs = [...(c.faqs || []), ...s.faqs, generalFaqs[3]];
  const body = `
<section class="page-hero service-hero">
  <div class="wrap service-hero-grid">
    <div>
      ${breadcrumbs([['Home', '/'], ['Services', '/services/'], [s.title, path]])}
      <p class="eyebrow">${String(i + 1).padStart(2, '0')} · ${esc(s.keyword)}</p>
      <h1 class="display">${esc(s.title)}</h1>
      <p class="lead">${esc(s.intro)}</p>
      ${c.answer ? answerBox(c.answer) : ''}
      <div class="hero-actions">
        <a class="btn btn-solid" href="${waLink(`Hello Eco Glass, I would like a quotation for ${s.title.toLowerCase()}.`)}" target="_blank" rel="noopener">${icons.whatsapp} Quote on WhatsApp</a>
        <a class="btn btn-line" href="tel:${site.phoneHref}">${icons.phone} ${site.phone}</a>
      </div>
    </div>
    <div class="service-emblem" aria-hidden="true">${icons[s.icon]}</div>
  </div>
</section>

<section class="section section-tight">
  <div class="wrap">
    <h2 class="display h-sm">What we offer</h2>
    <ul class="feature-grid" role="list">
      ${s.features.map(([t, d]) => `<li class="reveal"><span class="feature-tick">${icons.check}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}
    </ul>
  </div>
</section>
${c.compare ? `
<section class="section section-tight">
  <div class="wrap">
    <p class="eyebrow">Compare</p>
    <h2 class="display h-sm">${esc(c.compare.title)}</h2>
    ${c.compare.intro ? `<p class="section-intro compare-intro">${esc(c.compare.intro)}</p>` : ''}
    ${compareTable(c.compare)}
  </div>
</section>` : ''}
${c.guide ? `
<section class="section section-tight">
  <div class="wrap two-col">
    <div>
      <p class="eyebrow">Buyer guide</p>
      <h2 class="display h-sm">${esc(c.guide.title)}</h2>
      ${c.guides?.length ? `<p class="section-intro">Read more: ${guideLinks(c.guides)}.</p>` : ''}
    </div>
    <ol class="guide-list">${c.guide.items.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>
  </div>
</section>` : ''}

<section class="section section-mist">
  <div class="wrap two-col">
    <div>
      <p class="eyebrow">Where it is used</p>
      <h2 class="display h-sm">Typical projects</h2>
      <ul class="chips chips-left" role="list">${s.uses.map((u) => `<li>${esc(u)}</li>`).join('')}</ul>
    </div>
    <div>
      <p class="eyebrow">How it works</p>
      <h2 class="display h-sm">From visit to handover</h2>
      <ol class="mini-steps">${process.map(([t]) => `<li>${t}</li>`).join('')}</ol>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap two-col">
    <div><p class="eyebrow">FAQ</p><h2 class="display h-sm">${esc(s.title)}: questions</h2></div>
    ${faqList(faqs)}
  </div>
</section>

<section class="section section-mist">
  <div class="wrap">
    <h2 class="display h-sm">Related services</h2>
    ${serviceCards(others)}
  </div>
</section>

<section class="section" id="quote">
  <div class="wrap two-col">
    <div><p class="eyebrow">Request a quote</p><h2 class="display">Get a price for <em>${esc(s.title.toLowerCase())}.</em></h2>
    <p class="section-intro">Free site visit and measurement in Dubai.</p></div>
    ${quoteForm(s.title)}
  </div>
</section>`;

  return page({
    path,
    title: c.seoTitle || `${s.title} in Dubai`,
    rawTitle: Boolean(c.seoTitle),
    description: c.metaDescription || `${s.short} Free site visit and quote from Eco Glass, Dubai.`,
    body,
    schema: [
      breadcrumbSchema([['Home', '/'], ['Services', '/services/'], [s.title, path]]),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${site.url}${path}#service`,
        name: s.title,
        alternateName: s.keyword,
        serviceType: s.title,
        description: c.answer || s.intro,
        url: `${site.url}${path}`,
        provider: { '@id': `${site.url}/#business` },
        brand: { '@type': 'Brand', name: site.name },
        areaServed: site.emirates.map((e) => ({ '@type': 'AdministrativeArea', name: e })),
        audience: { '@type': 'Audience', audienceType: s.uses.join(', ') },
        isRelatedTo: others.map((o) => ({ '@type': 'Service', name: o.title, url: `${site.url}/services/${o.slug}/` })),
      },
      faqSchema(faqs),
    ],
  });
}

/* ---------- guides ---------- */

function guidesIndex() {
  const path = '/guides/';
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${breadcrumbs([['Home', '/'], ['Guides', path]])}
    <p class="eyebrow">Buyer guides</p>
    <h1 class="display">Glass, <em>explained plainly.</em></h1>
    <p class="lead">Straight answers to the questions we hear on site visits across Dubai, written by the Eco Glass team.</p>
  </div>
</section>
<section class="section section-tight">
  <div class="wrap">
    <ul class="sister-cards" role="list">
      ${guides.map((g) => `<li><a href="/guides/${g.slug}/"><h2 class="guide-card-h">${esc(g.title)}</h2><p>${esc(g.metaDescription)}</p><span class="pane-more">Read the guide ${icons.arrow}</span></a></li>`).join('')}
    </ul>
  </div>
</section>
${ctaBand()}`;
  return page({
    path,
    title: 'Glass Buyer Guides for Dubai',
    description: 'Plain-English guides to choosing glass in Dubai: glass types, sliding vs bifold doors, shower glass and curtain wall types, from Eco Glass.',
    body,
    schema: [
      breadcrumbSchema([['Home', '/'], ['Guides', path]]),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Glass buyer guides',
        url: `${site.url}${path}`,
        hasPart: guides.map((g) => ({ '@type': 'Article', headline: g.title, url: `${site.url}/guides/${g.slug}/` })),
      },
    ],
  });
}

function guidePage(g) {
  const path = `/guides/${g.slug}/`;
  const crumbs = [['Home', '/'], ['Guides', '/guides/'], [g.title, path]];
  const related = g.services.map(bySlug).filter(Boolean);
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${breadcrumbs(crumbs)}
    <p class="eyebrow">Buyer guide · Eco Glass, Dubai</p>
    <h1 class="display">${esc(g.title)}</h1>
    ${answerBox(g.answer)}
  </div>
</section>
<section class="section section-tight">
  <div class="wrap two-col">
    <div><p class="eyebrow">In this guide</p><ol class="mini-steps">${g.sections.map(([h]) => `<li><a href="#${slugify(h)}">${esc(h)}</a></li>`).join('')}</ol></div>
    <article class="prose guide-body">
      ${g.sections.map(([h, ps]) => `<h2 class="display h-sm" id="${slugify(h)}">${esc(h)}</h2>${ps.map((p) => `<p>${esc(p)}</p>`).join('')}`).join('\n')}
    </article>
  </div>
</section>
${g.compare ? `<section class="section section-mist"><div class="wrap"><p class="eyebrow">Compare</p><h2 class="display h-sm">${esc(g.compare.title)}</h2>${compareTable(g.compare)}</div></section>` : ''}
<section class="section">
  <div class="wrap two-col">
    <div><p class="eyebrow">FAQ</p><h2 class="display h-sm">Common questions</h2></div>
    ${faqList(g.faqs)}
  </div>
</section>
<section class="section section-mist">
  <div class="wrap">
    <h2 class="display h-sm">Related services</h2>
    ${serviceCards(related)}
    <p class="section-intro">Eco Glass is the glass division of Eco Pergola. For pergolas, cladding and metal works, visit our main website <a href="${site.parent.url}">ecopergola.ae</a>.</p>
  </div>
</section>
${ctaBand('Not sure what you need? Ask us.')}`;
  return page({
    path,
    title: g.seoTitle,
    rawTitle: true,
    description: g.metaDescription,
    body,
    ogType: 'article',
    schema: [
      breadcrumbSchema(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: g.title,
        description: g.metaDescription,
        abstract: g.answer,
        datePublished: g.published,
        dateModified: g.updated || g.published,
        url: `${site.url}${path}`,
        mainEntityOfPage: `${site.url}${path}`,
        inLanguage: 'en-AE',
        author: { '@id': `${site.url}/#business` },
        publisher: { '@id': `${site.url}/#business` },
        image: `${site.url}/assets/img/og-image.png`,
        about: related.map((s) => ({ '@type': 'Service', name: s.title, url: `${site.url}/services/${s.slug}/` })),
      },
      faqSchema(g.faqs),
    ],
  });
}

/* ---------- about ---------- */

function about() {
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${breadcrumbs([['Home', '/'], ['About', '/about/']])}
    <p class="eyebrow">About Eco Glass · part of <a href="https://ecopergola.ae" target="_blank" rel="noopener">Eco Pergola</a></p>
    <h1 class="display">Built in Al Quoz. <em>Installed across the UAE.</em></h1>
    <p class="lead">Eco Glass is part of ${site.legalName}, a Dubai company with more than ten years in UAE construction and over a hundred clients, from villa owners to developers and fit-out contractors.</p>
  </div>
</section>

<section class="section section-tight">
  <div class="wrap">
    <ul class="stats" role="list">
      ${site.stats.map((s) => `<li class="reveal"><span class="stat-v">${s.value}</span><span class="stat-l">${s.label}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section-ink">
  <div class="wrap three-col">
    <div class="value reveal"><span class="value-n">01</span><h2>Quality you can check</h2><p>Our quality management system is certified to ISO 9001:2015.</p></div>
    <div class="value reveal"><span class="value-n">02</span><h2>Safe sites</h2><p>Our occupational health and safety system is certified to ISO 45001:2018.</p></div>
    <div class="value reveal"><span class="value-n">03</span><h2>Responsible materials</h2><p>Our environmental management system is certified to ISO 14001:2015.</p></div>
  </div>
</section>

<section class="section">
  <div class="wrap two-col">
    <div>
      <p class="eyebrow">In-house, end to end</p>
      <h2 class="display">One team, <em>no subcontracting.</em></h2>
    </div>
    <div class="prose">
      <p>Our engineers prepare shop drawings. Our Al Quoz workshop cuts, finishes and assembles the aluminium. Our own crew installs on site. Keeping it all in-house means one contract, one warranty and one point of contact for you.</p>
      <p>Certificates are issued by ${site.isoIssuer} for glass and aluminium systems fabrication, installation and maintenance.</p>
      <p>We install tested aluminium systems including ${site.systems.join(', ')}.</p>
    </div>
  </div>
</section>

<section class="section section-mist">
  <div class="wrap">
    <div class="section-head"><p class="eyebrow">Our group</p><h2 class="display">Part of <em>Eco Pergola</em></h2><p class="section-intro">Eco Glass is the glass division of Eco Pergola. For the full company, all services and projects, visit the main website.</p></div>
    <ul class="sister-cards" role="list">
      ${[{ ...site.parent, name: 'Eco Pergola · main website' }, ...site.sisters].map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener"><h3>${s.name}</h3><p>${s.note}</p><span class="pane-more">Visit site ${icons.arrow}</span></a></li>`).join('')}
    </ul>
  </div>
</section>
${ctaBand('Let’s build something clear.')}`;
  return page({
    path: '/about/',
    title: 'About Eco Glass | Glass Division of Eco Pergola, Dubai',
    rawTitle: true,
    description: `Eco Glass is part of ${site.legalName}, Al Quoz, Dubai. 10+ years in UAE construction, 100+ clients, ISO 9001, 14001 and 45001 certified.`,
    body,
    schema: [breadcrumbSchema([['Home', '/'], ['About', '/about/']])],
  });
}

/* ---------- contact ---------- */

function contact() {
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${breadcrumbs([['Home', '/'], ['Contact', '/contact/']])}
    <p class="eyebrow">Contact</p>
    <h1 class="display">Let’s talk <em>glass.</em></h1>
    <p class="lead">Email us, send drawings or photos on WhatsApp, or call. We arrange a free site visit, measure, and send a written quotation.</p>
  </div>
</section>
<section class="section section-tight">
  <div class="wrap two-col">
    <ul class="contact-big" role="list">
      <li>${icons.phone}<div><span>Phone</span><a href="tel:${site.phoneHref}">${site.phone}</a></div></li>
      <li>${icons.whatsapp}<div><span>WhatsApp</span><a href="${waLink()}" target="_blank" rel="noopener">${site.whatsapp}</a></div></li>
      <li>${icons.mail}<div><span>Email</span><a href="mailto:${site.email}">${site.email}</a></div></li>
      <li>${icons.pin}<div><span>Workshop & office</span><p>${site.address.street}<br>Dubai, ${site.address.countryName}<br>P.O. Box ${site.address.poBox}</p><a class="link" href="${site.mapUrl}" target="_blank" rel="noopener">Directions on Google ${icons.arrow}</a></div></li>
      <li>${icons.clock}<div><span>Hours</span><p>${site.hours.days}<br>${site.hours.label}</p></div></li>
    </ul>
    ${quoteForm()}
  </div>
</section>
<section class="map-wrap" aria-label="Map">
  <iframe title="Map of Al Quoz Industrial Area 3, Dubai" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    src="https://www.google.com/maps?q=${encodeURIComponent('Al Quoz Industrial Area 3, Dubai')}&output=embed"></iframe>
</section>`;
  return page({
    path: '/contact/',
    title: 'Contact Eco Glass Dubai | Free Site Visit & Quote',
    rawTitle: true,
    description: `Call ${site.phone} or WhatsApp ${site.whatsapp}. Eco Glass, Al Quoz Industrial Area 3, Dubai. Open ${site.hours.short}, ${site.hours.label}.`,
    body,
    schema: [breadcrumbSchema([['Home', '/'], ['Contact', '/contact/']])],
  });
}

/* ---------- 404 ---------- */

function notFound() {
  const body = `<section class="page-hero not-found"><div class="wrap">
    <p class="eyebrow">Error 404</p>
    <h1 class="display">This pane is <em>missing.</em></h1>
    <p class="lead">The page you are looking for has moved or does not exist.</p>
    <div class="hero-actions"><a class="btn btn-solid" href="/">Back to home</a><a class="btn btn-line" href="/services/">View services</a></div>
  </div></section>`;
  return page({ path: '/404.html', title: 'Page not found', description: 'Page not found.', body }).replace(
    '<meta name="robots" content="index, follow, max-image-preview:large">',
    '<meta name="robots" content="noindex">'
  );
}

export function allPages() {
  return [
    ['index.html', home(), '/'],
    ['services/index.html', servicesIndex(), '/services/'],
    ...services.map((s, i) => [`services/${s.slug}/index.html`, servicePage(s, i), `/services/${s.slug}/`]),
    ['guides/index.html', guidesIndex(), '/guides/'],
    ...guides.map((g) => [`guides/${g.slug}/index.html`, guidePage(g), `/guides/${g.slug}/`]),
    ['about/index.html', about(), '/about/'],
    ['contact/index.html', contact(), '/contact/'],
    ['404.html', notFound(), null],
  ];
}
