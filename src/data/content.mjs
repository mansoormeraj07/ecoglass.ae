// SEO and buyer-guide content for each service page, kept apart from services.mjs.
// Rules: original wording only, no prices (cost questions get the standard answer),
// and no company facts beyond what src/data/site.mjs already states.
//
// Per service (keyed by slug):
//   seoTitle        full <title>, under 60 characters
//   metaDescription 120-160 characters
//   answer          1-2 sentence direct answer shown at the top of the page (for AI answers and snippets)
//   compare         optional comparison table { title, intro, head: [...], rows: [[...]] }
//   guide           optional buyer guide { title, items: [[heading, text]] }
//   faqs            extra question-style FAQs, added before the service's own FAQs
//   related         slugs of the most relevant other services (internal links)
//   guides          slugs of guides in src/data/guides.mjs that the page should link to

export const COST_ANSWER =
  'It depends on size and specification. We offer a free site visit and measurement in Dubai, then send a written quote.';

export const serviceContent = {
  'glass-facades-curtain-walls': {
    seoTitle: 'Curtain Wall Company in Dubai | Glass Facades | Eco Glass',
    metaDescription:
      'Stick and unitised curtain walls with solar control glass for offices, showrooms and villas in Dubai. Shop drawings, fabrication and installation in-house.',
    answer:
      'Eco Glass, the glass division of Eco Pergola in Al Quoz, designs, fabricates and installs stick and unitised aluminium curtain walls for offices, showrooms, commercial buildings and villa feature walls across Dubai and the UAE. Shop drawings, workshop fabrication and installation are all handled by our own team.',
    compare: {
      title: 'Stick vs unitised vs point-fixed facades',
      intro: 'The three facade types we are asked about most, side by side. The right one depends on the building height, the programme and the look the architect wants.',
      head: ['', 'Stick curtain wall', 'Unitised curtain wall', 'Spider (point-fixed) glazing'],
      rows: [
        ['How it is built', 'Mullions and transoms fixed on site, then glazed piece by piece', 'Complete framed and glazed panels made in the workshop, then lifted into place', 'Glass panels held at the corners by stainless steel fittings on a support structure'],
        ['Site work', 'More work at height on site', 'Less work on site, more in the workshop', 'Depends on the support structure'],
        ['Typical use', 'Low and mid-rise buildings, showroom fronts, villa feature walls', 'Larger elevations and repeated panel sizes', 'Lobbies, showroom fronts, double-height feature walls'],
        ['Look', 'Visible aluminium grid', 'Visible aluminium grid with panel joints', 'Almost frameless, one clear surface'],
      ],
    },
    guide: {
      title: 'Planning a curtain wall in Dubai',
      items: [
        ['Start with the heat', 'In the UAE the glass does most of the work against solar heat. Ask for solar control or low-e double glazing chosen for the orientation of each elevation, not one glass for the whole building.'],
        ['Agree the system early', 'Consultants and developers usually approve a tested aluminium system before shop drawings start. We work with systems including Schüco, Gutmann, Alumil, EFP by Kömmerling and Altest.'],
        ['Get shop drawings before fabrication', 'Every bracket, anchor and joint should be drawn and approved before anything is cut. Our engineers prepare these in-house.'],
        ['Plan access and maintenance', 'Think about how the facade will be cleaned and how a damaged panel would be replaced before the design is fixed.'],
        ['Coordinate with the main contractor', 'Slab edges, embeds and the programme need to line up. We work as a subcontractor to main contractors as well as directly with owners.'],
      ],
    },
    faqs: [
      ['What is the difference between a curtain wall and a window wall?', 'A curtain wall hangs on the outside of the building structure and runs past the floor slabs as one continuous skin. A window wall sits between the slabs, floor by floor. Curtain walls give a more continuous glass look on the elevation.'],
      ['Which glass is best for a curtain wall in Dubai?', 'Usually double glazing with a solar control or low-e coating, chosen to cut heat gain while keeping good daylight. The exact glass is selected for each project and shown in the submittals.'],
      ['How much does a curtain wall cost in Dubai?', COST_ANSWER],
      ['Can you add a glass facade to an existing building or villa?', 'Often, yes. We visit the site, check the structure and the openings, and propose a system that suits it.'],
    ],
    related: ['spider-glass-systems', 'sliding-bifold-pivot-doors', 'aluminium-windows'],
    guides: ['toughened-vs-laminated-glass'],
  },

  'frameless-glass-partitions': {
    seoTitle: 'Glass Partitions Dubai | Frameless & Office | Eco Glass',
    metaDescription:
      'Frameless, slim-frame and framed glass partitions for offices, clinics and homes in Dubai. Clear, frosted or tinted glass with matching doors. Free site visit.',
    answer:
      'Eco Glass, part of Eco Pergola in Al Quoz, supplies and installs frameless, slim-frame and framed glass partitions with matching hinged or sliding glass doors for offices, clinics, shops and homes across Dubai. Each partition is measured on site, drawn in-house and fitted by our own crew.',
    compare: {
      title: 'Frameless vs slim-frame vs framed partitions',
      intro: 'All three divide a space and keep the light. They differ in how much frame you see and how they handle doors and privacy.',
      head: ['', 'Frameless', 'Slim frame', 'Framed'],
      rows: [
        ['What you see', 'Glass with small channels at the top and bottom', 'Thin aluminium profiles around each panel', 'A visible aluminium frame, like a window wall'],
        ['Look', 'Almost invisible, very open', 'Crisp and architectural', 'Solid and traditional'],
        ['Doors', 'Frameless hinged or sliding glass doors', 'Framed glass doors in the same line', 'Framed doors, glass or solid'],
        ['Good for', 'Meeting rooms, reception areas, villas', 'Offices that want a defined grid, clinics', 'Back-of-house rooms, budget-led fit-outs'],
      ],
    },
    guide: {
      title: 'How to choose an office glass partition',
      items: [
        ['Decide how private each room must be', 'Clear glass keeps the floor open. Frosted bands, full frosting or tinted glass give privacy where people need it, such as meeting rooms and clinic consulting rooms.'],
        ['Think about sound early', 'If a meeting room needs to be quiet, say so before the design is fixed. Glass type, seals and the head and floor details all affect how much sound passes through.'],
        ['Plan the doors with the partition', 'Hinged or sliding glass doors built into the same partition line look cleaner and avoid mismatched hardware.'],
        ['Check the building rules', 'Office towers and communities often have fit-out rules and approval steps. We can advise on the drawings you will need.'],
        ['Ask how the work will be done', 'In a working office, installation should be planned to keep noise and disruption low. We agree the sequence with you before we start.'],
      ],
    },
    faqs: [
      ['What thickness of glass is used for frameless partitions?', 'Frameless office partitions commonly use 10 mm or 12 mm toughened glass, depending on the height and span. Our engineers confirm the thickness on the shop drawings.'],
      ['Are glass partitions safe?', 'Partition glass is toughened safety glass, which breaks into small blunt pieces. Laminated glass can be used where extra safety or security is needed. See our guide to toughened vs laminated glass.'],
      ['Do glass partitions block sound?', 'They reduce sound, and the right glass and seals help further. Tell us how quiet a room needs to be and we will recommend a suitable build-up.'],
      ['Can glass partitions be used at home?', 'Yes. We fit them as room dividers, home studies, dressing rooms and kitchen screens in villas and apartments.'],
      ['How much do glass partitions cost in Dubai?', COST_ANSWER],
    ],
    related: ['shower-enclosures', 'sliding-bifold-pivot-doors', 'glass-balustrades-handrails'],
    guides: ['toughened-vs-laminated-glass'],
  },

  'glass-balustrades-handrails': {
    seoTitle: 'Glass Balustrade & Railing Dubai | Eco Glass',
    metaDescription:
      'Glass balustrades and stainless steel handrails for stairs, balconies, terraces and mezzanines in Dubai. Measured on site, drawn and installed by our own team.',
    answer:
      'Eco Glass, the glass division of Eco Pergola in Dubai, designs and installs glass balustrades and stainless steel handrails for villa staircases, balconies, terraces, roof decks and mezzanines across the UAE. Every balustrade is measured on site and shown on shop drawings before fabrication.',
    compare: {
      title: 'Glass balustrade fixing methods compared',
      intro: 'How the glass is held changes the look, the installation and what the floor or stair edge must support.',
      head: ['', 'Base channel (shoe)', 'Spigots', 'Side-mounted standoffs', 'Posts with clamps'],
      rows: [
        ['How it holds the glass', 'Glass sits in a continuous aluminium channel fixed to the floor', 'Short stainless steel posts clamp the glass at the bottom', 'Round fittings bolt the glass to the face of the slab or stair', 'Glass panels clamped between stainless steel posts'],
        ['Look', 'Clean, frameless line', 'Frameless with small visible fittings', 'Glass floats past the edge', 'More traditional, posts visible'],
        ['Typical use', 'Balconies, terraces, mezzanines', 'Terraces, pool areas, roof decks', 'Staircases and voids where floor space matters', 'Long runs and refurbishments'],
        ['Top rail', 'Optional, depending on design and code', 'Optional, depending on design and code', 'Optional, depending on design and code', 'Usually included'],
      ],
    },
    guide: {
      title: 'What to check before you order a glass balustrade',
      items: [
        ['Safety glass', 'Glass that protects people from a fall is normally laminated toughened glass, so it stays in place even if it breaks. Read our toughened vs laminated glass guide.'],
        ['Height and loads', 'The Dubai Building Code and community rules set requirements for barrier height and strength. We design to the rules that apply to your property and show them on the drawings.'],
        ['What it is fixed to', 'The slab edge or stair stringer must be able to take the fixings. We check this on the site visit.'],
        ['Inside or outside', 'External balustrades face sun, sand and humidity. Stainless steel grade, drainage in the channel and sealants should suit outdoor use.'],
        ['Handrail or no handrail', 'A top rail or a separate handrail adds grip on stairs and can be required by the design. Decide this with the glass, not after.'],
      ],
    },
    faqs: [
      ['What glass is used for balustrades?', 'Usually laminated toughened safety glass, with the thickness chosen by our engineers for the height, fixing method and use.'],
      ['Is a glass railing safe for children?', 'A correctly designed glass balustrade has no gaps to climb through and uses laminated safety glass that stays in place if it breaks. We follow the applicable code for height and strength.'],
      ['Can you fit a glass balustrade on an existing staircase?', 'Usually, yes. We measure the stair, check what the glass can be fixed to and propose the fixing method that suits it.'],
      ['How do I keep an outdoor glass balustrade clean?', 'Rinse off dust and sand regularly and clean with a soft cloth and a non-abrasive glass cleaner. Avoid metal scrapers on the glass and harsh chemicals on stainless steel.'],
      ['How much does a glass balustrade cost in Dubai?', COST_ANSWER],
    ],
    related: ['frameless-glass-partitions', 'skylights-glass-roofs', 'glass-canopies'],
    guides: ['toughened-vs-laminated-glass'],
  },

  'shower-enclosures': {
    seoTitle: 'Shower Glass Enclosures Dubai | Frameless | Eco Glass',
    metaDescription:
      'Frameless, semi-framed, corner and walk-in shower glass for villas and apartments in Dubai. Made to site measurements in clear, frosted or tinted glass.',
    answer:
      'Eco Glass, part of Eco Pergola in Al Quoz, measures, supplies and installs frameless, semi-framed, corner and walk-in shower glass enclosures for villas, apartments and hotels in Dubai. Every enclosure is made to site measurements in clear, tinted or frosted toughened safety glass.',
    compare: {
      title: 'Frameless vs semi-framed vs walk-in shower glass',
      intro: 'Pick by the size of the bathroom, the look you want and how much cleaning you are happy to do.',
      head: ['', 'Frameless', 'Semi-framed', 'Walk-in screen'],
      rows: [
        ['What it is', 'Heavy glass panels and door with minimal hinges and clamps', 'Glass with aluminium profiles on some edges', 'One or two fixed glass panels and an open entry, no door'],
        ['Look', 'Clean, open, the most modern', 'Neat and practical', 'Very open, spa style'],
        ['Cleaning', 'Few places for water and soap to collect', 'Profiles need wiping', 'Easiest, no door seals'],
        ['Best for', 'Villa and master bathrooms', 'Apartments and rentals', 'Larger bathrooms with room for an open entry'],
      ],
    },
    guide: {
      title: 'Choosing shower glass for a Dubai bathroom',
      items: [
        ['Measure the real space', 'Walls are rarely perfectly straight. Glass should be made to site measurements, which is why we measure every bathroom before fabrication.'],
        ['Check the floor and drain', 'A walk-in screen needs the floor to fall towards the drain. A hinged door needs space to swing out.'],
        ['Choose the glass', 'Clear glass makes a small bathroom look bigger. Frosted or tinted glass adds privacy. All shower glass should be toughened safety glass.'],
        ['Think about hard water', 'Dubai water can leave marks on glass. Wiping the glass after showering and using a gentle cleaner keeps it clear.'],
        ['Match the fittings', 'Hinges, handles and clamps can be chosen to suit the taps and other bathroom fittings.'],
      ],
    },
    faqs: [
      ['What thickness is frameless shower glass?', 'Frameless enclosures commonly use 8 mm or 10 mm toughened glass. We confirm the right thickness for your layout after measuring.'],
      ['Is shower glass safety glass?', 'Yes. Shower glass should be toughened safety glass, which breaks into small blunt pieces instead of sharp shards.'],
      ['Frameless or semi-framed: which is better?', 'Frameless looks cleaner and is easier to wipe down. Semi-framed is a practical choice for apartments and rentals. The comparison table above shows the main differences.'],
      ['How do I remove hard water marks from shower glass?', 'Use a squeegee after each shower and clean weekly with a mild, non-abrasive glass cleaner or diluted white vinegar. Avoid scouring pads that scratch the glass.'],
      ['How much does a shower enclosure cost in Dubai?', COST_ANSWER],
    ],
    related: ['frameless-glass-partitions', 'skylights-glass-roofs', 'aluminium-windows'],
    guides: ['toughened-vs-laminated-glass'],
  },

  'skylights-glass-roofs': {
    seoTitle: 'Skylights & Glass Roofs in Dubai | Eco Glass',
    metaDescription:
      'Fixed and walk-on skylights, glass domes and glass roofs with aluminium framing for villa stairwells, lobbies and atriums in Dubai. Free site visit and quote.',
    answer:
      'Eco Glass, the glass division of Eco Pergola in Dubai, builds fixed and walk-on skylights, glass domes and glass roofs with aluminium framing for villa stairwells, lobbies, atriums and courtyards. We check the roof structure on a free site visit first.',
    faqs: [
      ['What glass is used for skylights?', 'Glass overhead is normally laminated, so it stays in place if it breaks, and often has a solar control coating to limit heat. See our toughened vs laminated glass guide.'],
      ['How much does a skylight cost in Dubai?', COST_ANSWER],
    ],
    related: ['glass-rooms', 'glass-canopies', 'glass-facades-curtain-walls'],
    guides: ['toughened-vs-laminated-glass'],
  },

  'glass-rooms': {
    seoTitle: 'Glass Rooms & Sunrooms in Dubai | Eco Glass',
    metaDescription:
      'Glass rooms for villa gardens, terraces and roof decks in Dubai, with glass or solid roofs and sliding or bifold glass walls. Designed and built to measure.',
    answer:
      'Eco Glass, part of Eco Pergola in Al Quoz, designs and builds glass rooms for villa gardens, terraces, roof decks and majlis extensions in Dubai, combining aluminium framing, a glass or solid roof and sliding or bifold glass walls.',
    faqs: [['How much does a glass room cost in Dubai?', COST_ANSWER]],
    related: ['sliding-bifold-pivot-doors', 'skylights-glass-roofs', 'glass-canopies'],
  },

  'sliding-bifold-pivot-doors': {
    seoTitle: 'Sliding, Bifold & Pivot Glass Doors Dubai | Eco Glass',
    metaDescription:
      'Minimalist sliding doors, bifold doors and pivot entrance doors on tested aluminium systems for villas, terraces and shopfronts in Dubai. Free site visit.',
    answer:
      'Eco Glass, the glass division of Eco Pergola in Dubai, supplies and installs minimalist sliding doors, bifold doors and pivot entrance doors on tested aluminium systems including Schüco, Gutmann, Alumil, EFP by Kömmerling and Altest.',
    faqs: [['How much do sliding or bifold doors cost in Dubai?', COST_ANSWER]],
    related: ['aluminium-windows', 'glass-rooms', 'glass-facades-curtain-walls'],
  },

  'aluminium-windows': {
    seoTitle: 'Aluminium Windows Dubai | Guillotine & Sliding | Eco Glass',
    metaDescription:
      'Made-to-measure aluminium sliding, casement and guillotine windows with thermally broken profiles and double or laminated glazing for Dubai villas and shops.',
    answer:
      'Eco Glass, part of Eco Pergola in Al Quoz, makes aluminium sliding, hinged, casement and vertical sliding guillotine windows to measure for villas, apartments, restaurants and commercial buildings in Dubai, with thermally broken profiles and double or laminated glazing.',
    faqs: [['How much do aluminium windows cost in Dubai?', COST_ANSWER]],
    related: ['sliding-bifold-pivot-doors', 'glass-facades-curtain-walls', 'glass-rooms'],
  },

  'glass-canopies': {
    seoTitle: 'Glass Canopy Dubai | Entrance & Walkway | Eco Glass',
    metaDescription:
      'Glass canopies over villa entrances, office doors, walkways and terraces in Dubai, with brackets and frames made in our Al Quoz workshop. Free site visit.',
    answer:
      'Eco Glass, the glass division of Eco Pergola in Dubai, designs and installs glass canopies over villa and office entrances, walkways and terraces, with metal brackets and frames made in our Al Quoz workshop.',
    faqs: [['How much does a glass canopy cost in Dubai?', COST_ANSWER]],
    related: ['skylights-glass-roofs', 'spider-glass-systems', 'glass-rooms'],
    guides: ['toughened-vs-laminated-glass'],
  },

  'spider-glass-systems': {
    seoTitle: 'Spider Glazing Dubai | Point-Fixed Glass | Eco Glass',
    metaDescription:
      'Spider fitting glass walls held by stainless steel point fixings for lobbies, showroom fronts and double-height spaces in Dubai. Engineered in-house.',
    answer:
      'Eco Glass, part of Eco Pergola in Al Quoz, engineers and installs spider (point-fixed) glazing, where stainless steel fittings hold glass panels at their corners so a lobby, showroom front or double-height wall reads as one clear surface.',
    faqs: [['How much does spider glazing cost in Dubai?', COST_ANSWER]],
    related: ['glass-facades-curtain-walls', 'glass-canopies', 'sliding-bifold-pivot-doors'],
  },
};
