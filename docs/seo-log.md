# ecoglass.ae weekly SEO log

One entry per weekly run (newest first): date, numbers, keywords, competitors and what changed.

## 2026-12-28 (week 3)

**Numbers**
- Google Search Console: still not readable (SEO Gets needs a paid subscription). Nothing to compare with last week.
- Bing: no data source connected.
- OpenSEO: 1 credit left; rank tracker and AI visibility tracker not run, so there are no positions or AI visibility data.

**Health**
- Live home, /services/, canopy and shower pages, sitemap.xml (17 URLs), robots.txt and llms.txt all load. Contacts are correct.
- Last "Publish to cPanel" run (2026-12-21) succeeded; IndexNow answered 200. No open "Weekly maintenance: problems found" issues.

**Services this week:** glass canopies, spider glazing, curtain walls, shower enclosures. All 10 services now have a comparison table, buyer guide and question FAQs.

**Keywords:** glass canopy Dubai, spider glazing Dubai, curtain wall company Dubai, shower glass Dubai, frameless vs framed shower, stick vs unitised curtain wall.

**Competitors read:** delightifm.com (canopies: mostly fabric and steel, little on glass), alabbargroup.com (point-fixed facades: engineering detail, no FAQ), technal.com Middle East (single glazed curtain wall), burhani.glass (shower enclosures, 7 FAQs), glassworld.pages.dev (shower types, no FAQ), dubaiclean.com (shower partitions). Technical background: pilkington.com, constructionspecifier.com, heatandplumb.com.

**Changes**
- Canopies and spider pages: fuller quick answers, new meta descriptions, first comparison tables (cantilever vs tie-rod vs framed; steel vs glass fin vs cable supports), 6-step buyer guides and 12 new FAQs.
- Curtain wall and shower pages: 8 new FAQs and links to the new guides.
- New guides: /guides/frameless-vs-framed-shower/ and /guides/curtain-wall-types/ (Article + FAQPage + BreadcrumbList), linked from the service pages, home page and llms.txt. Sitemap: 17 to 19 URLs.
- "Guides" added to the main menu, so every page links to the guides.

**Next week:** second pass on glass partitions and balustrades, plus two others from the rotation. Ideas: "glass partition vs drywall" and "glass balustrade types" guides.

## 2026-12-21 (week 2)

**Numbers**
- Google Search Console: still not readable. SEO Gets needs a paid subscription; OpenSEO has no Search Console link and 1 credit left. No numbers to compare with last week.
- Bing: no data source connected.
- OpenSEO rank tracker and AI visibility tracker: not run (would spend credits), so no positions or AI visibility data yet.

**Health**
- Live home, /services/, service pages, sitemap.xml (16 URLs), robots.txt and llms.txt all load. Contacts on the live site are correct.
- Last "Publish to cPanel" run (2026-12-14) succeeded; IndexNow answered 200.
- Issue #15 ("Weekly maintenance: problems found") was a false alarm: the GitHub runner could not reach ecosmartline.com (code 000), so the WhatsApp check said "CHANGED". Read via WebFetch, ecosmartline.com still shows +971 55 339 9107. The maintenance check now uses a browser user agent with retries, treats ecosmartline.com as warn-only, skips the contact comparison when a sister site cannot be read, and also checks /llms.txt.

**Services this week:** skylights, glass rooms, sliding/bifold/pivot doors, aluminium windows.

**Keywords:** skylight Dubai, walk-on glass Dubai, glass room Dubai, sunroom Dubai, bifold doors Dubai, sliding doors Dubai, sliding vs bifold doors, aluminium windows Dubai, guillotine windows Dubai, tilt and turn windows.

**Competitors read:** almada-me.com (bifold doors: thresholds, bifold vs sliding table, specs), nerdbot.com article for Solo Dream (aluminium vs glass vs uPVC folding doors), radyinterior.ae (modern skylights), easternherald.com article for Mazari Contracting (types of aluminium doors and windows), window-land.vercel.app (Meadows glass room project). Gaps we filled: none of them gave a direct answer at the top; the skylight and window pages had no FAQ, no type comparison, and nothing on leaks, waterproofing, dust or heat; the glass room page had no buyer advice.

**Changes**
- Skylights, glass rooms, doors and windows pages: new quick answers, titles and meta descriptions, a comparison table each (fixed vs opening vs walk-on skylights; glass room vs pergola vs conservatory; sliding vs bifold vs pivot doors; sliding vs casement vs guillotine windows), a 5-6 step buyer guide each, and 21 new question FAQs (FAQPage schema). Cost questions use the standard answer.
- New guide: /guides/sliding-vs-bifold-doors/ (Article + FAQPage + BreadcrumbList), linked from the doors, glass rooms and windows pages, the home page and llms.txt. Sitemap now has 17 URLs.
- Home page: new "Quick answer" block that says what Eco Glass is (glass division of Eco Pergola), lists all 10 services and links to the guides and ecopergola.ae. Services index: quick answer too.

**Next week:** glass canopies, spider glazing, curtain walls, shower enclosures (rotation). Ideas: "glass partition vs drywall" guide, "frameless vs framed shower" guide.

## 2026-12-14 (week 1)

**Numbers**
- Google Search Console: not readable this week. The SEO Gets connector needs a paid SEO Gets subscription, and OpenSEO has no Search Console link (and 1 credit left). The site went live on 2026-12-08, so there is almost no data yet anyway.
- Bing: no data source connected (SEO Gets has Bing unlinked).
- OpenSEO rank tracker (20 Dubai keywords): never run, positions empty. AI visibility tracker: paused, no results. Nothing was run, because it would spend credits.

**Health**
- Live home, /services/, service pages, sitemap.xml (14 URLs), robots.txt and llms.txt all load.
- Last "Publish to cPanel" run (2026-12-09) succeeded; IndexNow answered 202.
- No open "Weekly maintenance: problems found" issues.
- Found: Cloudflare email obfuscation showed the email as "[email protected]" to crawlers and AI tools. Fixed with `<!--email_off-->` around the page.

**Services this week:** curtain walls, glass partitions, glass balustrades, shower enclosures.

**Keywords:** glass partitions Dubai, frameless glass partition Dubai, glass balustrade Dubai, glass railing Dubai, shower glass Dubai, shower enclosure Dubai, curtain wall company Dubai, glass facade Dubai, toughened vs laminated glass.

**Competitors read:** burhani.glass (partitions, shower cabins), crystalcasa.ae (shower glass), window-land.vercel.app (balustrade glass specs), technal.com Middle East (double glazed curtain wall), dubaiclean.com (office partition trends). They cover partition styles and glass options, shower types and cleaning, glass thickness, balustrade fixing types, and single vs double glazing. None gave a direct answer at the top, and few had comparison tables.

**Changes**
- Direct "Quick answer" at the top of all 10 service pages (for AI answers and snippets), naming Eco Glass as the glass division of Eco Pergola.
- New titles (under 60 characters) and meta descriptions (120-160) for all service pages, plus home, services, about, contact. The build check now enforces these lengths.
- Comparison tables and buyer guides on 4 pages: stick vs unitised vs spider facades; frameless vs slim-frame vs framed partitions; balustrade fixing methods; frameless vs semi-framed vs walk-in shower glass.
- 25 new question-style FAQs on service pages (plus 6 in the guide) (FAQPage schema), including a cost answer on every service page: depends on size and specification, free site visit and written quote.
- Related services chosen by topic instead of the first three in the list.
- Richer Service schema (@id, alternateName, brand, audience, isRelatedTo).
- New guide section: /guides/ and /guides/toughened-vs-laminated-glass/ (Article + FAQPage + BreadcrumbList), linked from service pages and the footer; links back to ecopergola.ae.
- llms.txt now lists each service's direct answer, the guides and the pricing rule.

**Next week:** skylights, glass rooms, sliding/bifold doors, aluminium windows (rotation). Ideas: a "glass partition vs drywall" or "bifold vs sliding doors" comparison guide.
