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
      ['Should I choose a stick or a unitised curtain wall?', 'Stick suits smaller or irregular facades because it is adjusted on site. Unitised suits large elevations with repeated panels because the panels arrive already glazed. See our guide to curtain wall types.'],
      ['Is single or double glazing better for a curtain wall?', 'Double glazing, for any air-conditioned space in the UAE. It cuts heat and noise. Single glazing is mainly used for internal screens and covered areas that are not cooled.'],
      ['What is structural glazing?', 'A finish where structural silicone bonds the glass to the aluminium behind it, so the outside of the facade looks smooth with no visible caps.'],
      ['Why do curtain walls leak, and can it be prevented?', 'The usual causes are aged gaskets, failed sealant and blocked drainage slots. A tested system, careful installation and regular inspection prevent most leaks.'],
      ['How much does a curtain wall cost in Dubai?', COST_ANSWER],
      ['Can you add a glass facade to an existing building or villa?', 'Often, yes. We visit the site, check the structure and the openings, and propose a system that suits it.'],
    ],
    related: ['spider-glass-systems', 'sliding-bifold-pivot-doors', 'aluminium-windows'],
    guides: ['curtain-wall-types', 'toughened-vs-laminated-glass'],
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
      ['Frameless or semi-framed: which is better?', 'Frameless looks cleaner and is easier to wipe down. Semi-framed is a practical choice for apartments and rentals. See our frameless vs framed shower guide for a full comparison.'],
      ['What is the difference between a shower screen and a shower enclosure?', 'A screen is one or two fixed panels with an open entry. An enclosure surrounds the shower and closes with a door, so it holds in more water and steam.'],
      ['Which shower glass is best for a small bathroom?', 'Clear glass keeps the room looking open. A sliding door or a fixed screen avoids a door swinging into the toilet or basin.'],
      ['Do glass shower enclosures leak?', 'Small gaps around a door are normal and are closed with clear seals. Accurate measurement, good alignment and a floor that falls to the drain keep the water inside.'],
      ['When should the shower glass be measured?', 'After the wall and floor tiles are finished. Toughened glass cannot be cut later, so it has to be made to the final sizes.'],
      ['How do I remove hard water marks from shower glass?', 'Use a squeegee after each shower and clean weekly with a mild, non-abrasive glass cleaner or diluted white vinegar. Keep vinegar off marble and natural stone, and avoid scouring pads that scratch the glass.'],
      ['How much does a shower enclosure cost in Dubai?', COST_ANSWER],
    ],
    related: ['frameless-glass-partitions', 'skylights-glass-roofs', 'aluminium-windows'],
    guides: ['frameless-vs-framed-shower', 'toughened-vs-laminated-glass'],
  },

  'skylights-glass-roofs': {
    seoTitle: 'Skylights Dubai | Walk-On Glass & Glass Roofs | Eco Glass',
    metaDescription:
      'Fixed, opening and walk-on skylights, glass domes and glass roofs for Dubai villas, lobbies and atriums. Laminated solar control glass. Free site visit.',
    answer:
      'Eco Glass, the glass division of Eco Pergola in Dubai, builds fixed, opening and walk-on skylights, glass domes and glass roofs with aluminium framing for villa stairwells, lobbies, atriums and courtyards. In the UAE heat, a skylight should use laminated solar control glass, a proper upstand and a drained frame, and we check the roof structure on a free site visit first.',
    compare: {
      title: 'Fixed vs opening vs walk-on skylights',
      intro: 'The three skylight types people in Dubai ask us about most. The best one depends on where it sits, whether you need fresh air and whether anyone will stand on it.',
      head: ['', 'Fixed skylight', 'Opening (vented) skylight', 'Walk-on glass'],
      rows: [
        ['What it does', 'Brings daylight in, stays sealed', 'Brings daylight in and opens to let hot air out', 'Lets light through a floor or roof terrace you can walk on'],
        ['Glass', 'Laminated, usually double glazed with solar control', 'Laminated, double glazed, on an opening frame', 'Thick multi-layer laminated toughened glass with an anti-slip surface'],
        ['Good for', 'Stairwells, corridors, voids, atriums', 'Kitchens, bathrooms, stair cores that trap heat', 'Roof terraces and courtyards above a room, light wells'],
        ['Things to plan', 'Heat gain and cleaning access', 'Rain and dust sensors, motor or manual opening', 'Loads, slip resistance and how the glass is supported'],
      ],
    },
    guide: {
      title: 'Planning a skylight in a Dubai villa',
      items: [
        ['Control the heat first', 'Glass on a flat roof faces the strongest sun of the day. Ask for double glazing with a solar control or low-e coating, and think about size: a smaller well-placed skylight often lights a room better than a large hot one.'],
        ['Use safety glass overhead', 'The inner pane of any roof glazing should be laminated, so a broken pane stays in place instead of falling. See our guide on toughened vs laminated glass.'],
        ['Get the waterproofing right', 'Most skylight leaks come from the joint between the frame and the roof, not the glass. A raised upstand, a drained frame and a properly finished roof membrane matter more than anything else.'],
        ['Plan for dust and cleaning', 'Sand settles on roof glass quickly in the UAE. A small fall on the glass helps rain and washing water run off, and there should be safe access to clean it.'],
        ['Check the structure', 'Cutting a new opening in an existing roof may need a structural check and, in many communities, an approval. We look at this on the site visit.'],
      ],
    },
    faqs: [
      ['What glass is used for skylights?', 'Glass overhead is normally laminated, so it stays in place if it breaks, and in the UAE it usually has a solar control or low-e coating in a double-glazed unit to limit heat.'],
      ['Do skylights make a room hot in Dubai?', 'They can if the glass is wrong. Solar control double glazing, a sensible size and, where needed, an opening vent or shading keep the heat down while still bringing in daylight.'],
      ['Do glass skylights leak?', 'A well-built skylight should not. Leaks almost always come from a poor upstand or roof joint, so the frame, drainage and waterproofing detail are as important as the glass.'],
      ['What is walk-on glass?', 'A glass floor or roof panel strong enough to walk on, made from several layers of laminated toughened glass with an anti-slip finish, so daylight can reach the room below.'],
      ['Can a skylight open for ventilation?', 'Yes. Opening skylights can be manual or motorised and let hot air escape from stairwells, kitchens and bathrooms.'],
      ['How much does a skylight cost in Dubai?', COST_ANSWER],
    ],
    related: ['glass-rooms', 'glass-canopies', 'glass-facades-curtain-walls'],
    guides: ['toughened-vs-laminated-glass'],
  },

  'glass-rooms': {
    seoTitle: 'Glass Rooms Dubai | Sunrooms & Garden Rooms | Eco Glass',
    metaDescription:
      'Glass rooms and sunrooms for Dubai villa gardens, terraces and roof decks, with glass or solid roofs and sliding or bifold glass walls. Made to measure.',
    answer:
      'Eco Glass, part of Eco Pergola in Al Quoz, designs and builds glass rooms for villa gardens, terraces, roof decks and majlis extensions in Dubai. Each one combines an aluminium frame, a glass or solid roof and sliding or bifold glass walls, and is planned around heat, shade and air conditioning so it can be used in the UAE summer.',
    compare: {
      title: 'Glass room vs pergola vs conservatory',
      intro: 'All three add outdoor living space to a villa. They differ in how enclosed they are and how you use them through the year.',
      head: ['', 'Glass room', 'Aluminium pergola', 'Traditional conservatory'],
      rows: [
        ['Enclosure', 'Fully enclosed with glass walls that open', 'Open sides, covered or louvred roof', 'Fully enclosed, often with low walls'],
        ['Roof', 'Glass, solid insulated panels or louvres', 'Fixed or opening louvres', 'Usually all glass'],
        ['Use in summer', 'Yes, with solar control glass, shade and air conditioning', 'Shade only, best in cooler months', 'Often too hot without heavy shading'],
        ['Good for', 'Garden lounges, majlis, home office, dining', 'Shade over terraces, pools and parking', 'Cooler climates'],
      ],
    },
    guide: {
      title: 'How to plan a glass room for the UAE climate',
      items: [
        ['Decide how you will use it', 'A sitting room, majlis, dining area or home office each needs different light, privacy and cooling. Start with the use, then choose the roof and walls.'],
        ['Choose the roof carefully', 'A full glass roof gives the most light but the most heat. A solid insulated roof with a skylight strip, or an opening louvre roof, is often more comfortable in Dubai.'],
        ['Use solar control glass', 'Double glazing with a solar control or low-e coating on the walls and roof keeps the room cooler and cuts the air conditioning load.'],
        ['Plan the opening walls', 'Sliding walls keep a slim look and big panes. Bifold walls open almost the full width to the garden. See our guide on sliding vs bifold doors.'],
        ['Think about shade, power and drainage', 'Blinds, ceiling fans, air conditioning, lighting, sockets and rainwater drainage are far easier to plan at the drawing stage than after the room is built.'],
        ['Check community rules', 'Many Dubai communities have rules for structures in gardens and on roofs. We advise on what is needed during the site visit.'],
      ],
    },
    faqs: [
      ['Can you use a glass room in the Dubai summer?', 'Yes, if it is designed for it. Solar control double glazing, a shaded or insulated roof and air conditioning make a glass room usable all year.'],
      ['What is the difference between a glass room and a pergola?', 'A pergola is a shade structure with open sides. A glass room is fully enclosed with glass walls that can open, so it can be cooled and used as a real room.'],
      ['Should a glass room have a glass roof?', 'Not always. A full glass roof gives the most daylight but also the most heat. Many villa owners choose a solid insulated roof or a louvre roof with some glass.'],
      ['Can you build a glass room on a roof terrace?', 'Often, yes. We check the structure, drainage and community rules on the site visit before proposing a design.'],
      ['Can a glass room be added to an existing pergola?', 'In many cases glass walls can be added around an aluminium pergola. Our main company Eco Pergola builds the pergolas, so both can be planned together.'],
      ['How much does a glass room cost in Dubai?', COST_ANSWER],
    ],
    related: ['sliding-bifold-pivot-doors', 'skylights-glass-roofs', 'glass-canopies'],
    guides: ['sliding-vs-bifold-doors'],
  },

  'sliding-bifold-pivot-doors': {
    seoTitle: 'Sliding & Bifold Doors Dubai | Pivot Doors | Eco Glass',
    metaDescription:
      'Minimalist sliding doors, aluminium bifold doors and pivot entrance doors for Dubai villas, terraces and shopfronts, on tested systems. Free site visit.',
    answer:
      'Eco Glass, the glass division of Eco Pergola in Dubai, supplies and installs minimalist sliding doors, aluminium bifold doors and pivot entrance doors on tested systems including Schüco, Gutmann, Alumil, EFP by Kömmerling and Altest. Sliding doors suit wide views and large panes; bifold doors suit openings you want to open almost completely.',
    compare: {
      title: 'Sliding vs bifold vs pivot doors',
      intro: 'Three ways to put a large glass door in a villa or shopfront. The right one depends on how wide the opening is, how often it is fully opened and the look you want.',
      head: ['', 'Sliding doors', 'Bifold doors', 'Pivot doors'],
      rows: [
        ['How it opens', 'Large panels slide past each other on a track', 'Narrower panels fold and stack to one or both sides', 'One large leaf turns on a pivot set in from the edge'],
        ['Clear opening', 'Part of the width (one panel stays behind another) unless pocketed into the wall', 'Almost the full width', 'One wide leaf'],
        ['Glass and view', 'Largest panes and slimmest frames when closed', 'More frames in the view when closed', 'One big pane, a statement entrance'],
        ['Good for', 'Living rooms facing a view, apartments, everyday use', 'Terraces, pool decks, glass rooms, restaurants', 'Villa main entrances'],
        ['Space needed', 'None in the room', 'Space for the stacked panels', 'Room for the leaf to swing'],
      ],
    },
    guide: {
      title: 'Choosing large glass doors for a Dubai villa',
      items: [
        ['Pick the opening type by how you live', 'If the doors stay closed most of the year with the AC on, a minimalist sliding door gives the best view. If you often open the whole wall in winter, bifold doors are worth it.'],
        ['Ask for thermally broken profiles', 'A thermal break in the aluminium stops heat travelling through the frame. With double glazing it keeps rooms cooler and reduces condensation.'],
        ['Choose the threshold carefully', 'A flush threshold gives a level floor from inside to outside but needs good drainage outside. A raised threshold keeps out wind-driven rain and sand better.'],
        ['Check seals and rollers', 'In dusty, humid conditions, good gaskets, brushes and stainless steel rollers decide how well a door slides after a few years.'],
        ['Use safety glass', 'Glass doors use toughened or laminated safety glass, often in double-glazed units. See our toughened vs laminated glass guide.'],
      ],
    },
    faqs: [
      ['Which is better, sliding or bifold doors?', 'Neither is better for every home. Sliding doors give bigger panes and slimmer frames; bifold doors open almost the full width. Read our sliding vs bifold doors guide for a full comparison.'],
      ['Are bifold doors good in Dubai?', 'Yes, on a tested aluminium system with thermally broken profiles, good seals and the right threshold for the location. They are popular for terraces, pool decks and glass rooms.'],
      ['What is a minimalist sliding door?', 'A sliding door with very slim aluminium frames, sometimes hidden in the floor and ceiling, so the glass panes look almost frameless.'],
      ['Can sliding doors be fully hidden in the wall?', 'Yes. Pocket sliding doors slide into a cavity in the wall. This has to be planned before the wall is built or rebuilt.'],
      ['What is a pivot door?', 'A door that turns on a pivot set in from its edge instead of side hinges, which allows a very large and heavy leaf. It is often used as a villa main entrance.'],
      ['How much do sliding or bifold doors cost in Dubai?', COST_ANSWER],
    ],
    related: ['aluminium-windows', 'glass-rooms', 'glass-facades-curtain-walls'],
    guides: ['sliding-vs-bifold-doors', 'toughened-vs-laminated-glass'],
  },

  'aluminium-windows': {
    seoTitle: 'Aluminium Windows Dubai | Guillotine & Sliding | Eco Glass',
    metaDescription:
      'Made-to-measure aluminium sliding, casement, tilt and turn and guillotine windows with thermally broken profiles and double glazing for Dubai villas and shops.',
    answer:
      'Eco Glass, part of Eco Pergola in Al Quoz, makes aluminium sliding, hinged, casement and vertical sliding guillotine windows to measure for villas, apartments, restaurants and commercial buildings in Dubai. For the UAE climate we recommend thermally broken profiles with double glazing, chosen to cut heat, noise and dust.',
    compare: {
      title: 'Sliding vs casement vs guillotine windows',
      intro: 'The window types we fit most often. They differ in how they open, how well they seal and where they fit best.',
      head: ['', 'Sliding window', 'Casement / tilt and turn', 'Guillotine (vertical sliding)'],
      rows: [
        ['How it opens', 'Sashes slide sideways on a track', 'Sash swings open on hinges, or tilts in at the top', 'Large glass panels slide up and down, often motorised'],
        ['Sealing against dust and heat', 'Good with quality brushes and gaskets', 'Very good, the sash presses onto the seals', 'Good when closed'],
        ['Space needed', 'None, opens within the frame', 'Room for the sash to swing', 'None, glass moves vertically'],
        ['Good for', 'Bedrooms, living rooms, apartments', 'Bathrooms, kitchens, high-rise, where sealing matters', 'Restaurants, cafe counters, kitchens and terraces that open up'],
      ],
    },
    guide: {
      title: 'How to choose aluminium windows in the UAE',
      items: [
        ['Ask for a thermal break', 'A thermally broken profile has an insulating strip between the inside and outside aluminium, so the frame does not carry outside heat into the room.'],
        ['Choose the glass for the side of the house', 'West and south facing windows take the most sun. Double glazing with a solar control or low-e coating makes the biggest difference there.'],
        ['Think about noise', 'Near main roads or the airport, laminated glass in a double-glazed unit cuts noise far better than single glazing.'],
        ['Check the seals', 'Gaskets and brushes keep out sand and dust. Casement and tilt and turn windows usually seal tighter than sliding windows.'],
        ['Plan the replacement in an occupied home', 'Old windows can be replaced room by room so the villa stays in use. We agree the sequence with you before we start.'],
      ],
    },
    faqs: [
      ['Which windows are best for Dubai villas?', 'Thermally broken aluminium windows with double glazing suit the UAE climate best. The opening type depends on the room: sliding for living areas, casement or tilt and turn where sealing matters most.'],
      ['What is a guillotine window?', 'A large vertical sliding window whose glass panels move up and down, usually by motor, so a restaurant, kitchen or terrace can be opened fully and closed again.'],
      ['Are aluminium windows better than uPVC in Dubai?', 'Aluminium is stronger, allows slimmer frames and larger panes, and does not soften in strong heat. With a thermal break it also insulates well, which is why it is the usual choice for villas here.'],
      ['Does double glazing reduce heat?', 'Yes. Double glazing with a solar control or low-e coating cuts the heat coming through the glass and lowers the load on the air conditioning.'],
      ['What is a tilt and turn window?', 'A window that tilts in at the top for safe ventilation, or swings fully open like a door for cleaning, from one handle.'],
      ['How much do aluminium windows cost in Dubai?', COST_ANSWER],
    ],
    related: ['sliding-bifold-pivot-doors', 'glass-facades-curtain-walls', 'glass-rooms'],
    guides: ['sliding-vs-bifold-doors'],
  },

  'glass-canopies': {
    seoTitle: 'Glass Canopy Dubai | Entrance & Walkway | Eco Glass',
    metaDescription:
      'Glass canopies for villa entrances, office doors, walkways and terraces in Dubai. Compare cantilever, tie-rod and framed types. Free site visit and quote.',
    answer:
      'Eco Glass, the glass division of Eco Pergola in Dubai, designs and installs glass canopies over villa and office entrances, walkways and terraces, with metal brackets and frames made in our Al Quoz workshop. A canopy normally needs laminated safety glass, a slight fall for drainage and fixings designed for wind, and we check the wall on a free site visit first.',
    compare: {
      title: 'Cantilever vs tie-rod vs framed glass canopies',
      intro: 'The main difference is how the weight of the glass and the push and pull of the wind get back to the building.',
      head: ['', 'Cantilever canopy', 'Tie-rod canopy', 'Framed canopy on posts'],
      rows: [
        ['How it is held', 'Brackets or a wall channel at the back edge only', 'Fixings at the wall plus rods running up to the wall above', 'A metal frame carries the glass, with posts to the ground'],
        ['Look', 'Cleanest, glass appears to float', 'Light, with visible rods', 'More solid, the frame becomes part of the design'],
        ['What the wall must do', 'Resist strong bending at the fixing line', 'Take fixings at two levels', 'Less work, because the posts share the load'],
        ['Good for', 'Compact shelter over a single door', 'Villa and office entrances', 'Walkways, terraces and wider areas'],
        ['Check first', 'Wall strength and how far it projects', 'Clear wall space above the door', 'Post positions and foundations'],
      ],
    },
    guide: {
      title: 'What to check before ordering a glass canopy',
      items: [
        ['Start with the wall', 'Solid concrete takes fixings very differently from hollow blockwork or a clad wall. The structure behind the finish often decides which type of canopy is possible.'],
        ['Use glass that stays up if it breaks', 'Glass above people should be laminated, so a cracked pane is held by its interlayer. Bolted canopies usually use laminated toughened glass, because the areas around the holes are highly stressed. See our toughened vs laminated glass guide.'],
        ['Design for wind from below', 'Wind can lift a canopy as well as press down on it. Brackets, rods and anchors must work in both directions.'],
        ['Decide where the water goes', 'A small fall stops water and dust from sitting on the glass. Plan whether it drains to a gutter at the wall or off the front edge, away from the doorway.'],
        ['Be realistic about shade', 'Clear glass shelters you from rain but gives little shade. Tinted, frosted, printed or solar control glass softens the sun. If deep shade is the main aim, a louvred pergola from our main company Eco Pergola may suit you better.'],
        ['Plan the cleaning', 'Dust shows on overhead glass. Think about how the top will be reached safely before you fix the size and height.'],
      ],
    },
    faqs: [
      ['What type of glass is used for a canopy?', 'Normally laminated safety glass, often made from toughened panes. If a pane breaks, the interlayer holds the pieces together instead of letting them fall on people below.'],
      ['How thick should canopy glass be?', 'There is no single thickness. It depends on the panel size, the projection, the supports and the wind load, so it should be worked out for each canopy and shown on the shop drawings.'],
      ['Does a glass canopy give shade?', 'Clear glass gives very little. Tinted, frosted, printed or solar control glass reduces glare and heat, but a solid or louvred roof gives deeper shade.'],
      ['Which is better, a glass or a polycarbonate canopy?', 'Glass stays clearer, resists scratches and looks more permanent. Polycarbonate is much lighter and hard to break, but it scratches more easily and can discolour with years of sun. For a main entrance, most people prefer the look of glass.'],
      ['Do I need approval for a canopy in Dubai?', 'Changes to the outside of a villa or building often need approval from the community developer or the relevant authority. Check before work starts. We can advise on the drawings you will need.'],
      ['How do you clean a glass canopy?', 'Rinse off loose dust first, then use a soft cloth or squeegee with a mild glass cleaner. Never stand or lean on a canopy that was not designed for it.'],
      ['How much does a glass canopy cost in Dubai?', COST_ANSWER],
    ],
    related: ['skylights-glass-roofs', 'spider-glass-systems', 'glass-rooms'],
    guides: ['toughened-vs-laminated-glass'],
  },

  'spider-glass-systems': {
    seoTitle: 'Spider Glazing Dubai | Point-Fixed Glass | Eco Glass',
    metaDescription:
      'Spider glazing for lobbies, showroom fronts and double-height walls in Dubai. Compare steel, glass fin and cable supports, glass types, sealing and care.',
    answer:
      'Eco Glass, part of Eco Pergola in Al Quoz, engineers and installs spider (point-fixed) glazing in Dubai, where stainless steel fittings hold glass panels near their corners so a lobby, showroom front or double-height wall reads as one clear surface. The fittings pass the load to steel, glass fins or tensioned cables behind the glass, and silicone joints keep the weather out.',
    compare: {
      title: 'What holds up a spider glass wall?',
      intro: 'The spider fittings are only the connection. The structure behind them carries the wind and the weight, and it changes how the wall looks from inside.',
      head: ['', 'Steel posts or trusses', 'Glass fins', 'Cables or tension rods'],
      rows: [
        ['How it works', 'Steel members stand behind the glass and carry the fittings', 'Vertical glass blades stiffen the wall at the joints', 'Tensioned stainless steel lines hold the fittings in place'],
        ['Look from inside', 'Visible steel, can be a feature', 'Very transparent, glass on glass', 'Very light, thin lines only'],
        ['Demand on the building', 'Moderate', 'Fins need secure support at the top, bottom or both', 'High, the building must resist the cable tension'],
        ['Good for', 'Showroom fronts and most feature walls', 'Lobbies where clarity matters most', 'Tall atriums designed for it from the start'],
      ],
    },
    guide: {
      title: 'Planning a spider glass wall in Dubai',
      items: [
        ['Fix the support structure early', 'Steel, fins and cables all load the building differently. Choose the support while the slab edges and beams can still be coordinated.'],
        ['Get the holes right the first time', 'Most spider systems bolt through holes drilled before the glass is toughened. The glass cannot be cut or drilled afterwards, so accurate site measurement and approved shop drawings come first.'],
        ['Ask about heat soak testing', 'Toughened glass can, very rarely, break because of a tiny impurity. A heat soak test weeds out most of the panes at risk, which matters on a wall that is hard to reach.'],
        ['Deal with the sun', 'A large clear wall facing west will heat the space behind it. Solar control coatings, insulated units made for point fixing, or shading should be part of the design.'],
        ['Allow for movement', 'Buildings move and glass expands. Swivel fittings and flexible silicone joints let panels move slightly without stressing the glass.'],
        ['Think about replacement', 'Ask how one panel would be reached and changed, and keep a record of the glass sizes and specification.'],
      ],
    },
    faqs: [
      ['What is spider glazing?', 'A frameless glass wall in which stainless steel fittings with two, three or four arms hold the panels near their corners. It is also called point-fixed or bolted glazing.'],
      ['What is the difference between spider glazing and a curtain wall?', 'A curtain wall holds glass along its edges in an aluminium grid. Spider glazing holds it at points, so there is no grid in the view. Curtain walls suit whole elevations; spider glazing suits lobbies, entrances and feature walls.'],
      ['What glass is used in spider glazing?', 'Toughened glass, usually heat soak tested, and often laminated toughened glass where people are below or a fall is possible. The thickness is calculated for the panel size and wind load.'],
      ['Can spider glazing be double glazed?', 'Yes. Insulated units can be made for point fixing. They need special edge and hole details, so this should be decided at the design stage.'],
      ['Is spider glazing waterproof?', 'The joints between panels are sealed with weather silicone, which keeps rain and dust out when it is applied properly. The seals should be inspected from time to time and renewed when they age.'],
      ['Does spider glazing need maintenance?', 'Yes, but not much: regular cleaning, plus periodic checks of the silicone joints, the bolts and the stainless steel. Near the sea, rinse the fittings more often to remove salt.'],
      ['How much does spider glazing cost in Dubai?', COST_ANSWER],
    ],
    related: ['glass-facades-curtain-walls', 'glass-canopies', 'sliding-bifold-pivot-doors'],
    guides: ['curtain-wall-types', 'toughened-vs-laminated-glass'],
  },
};
