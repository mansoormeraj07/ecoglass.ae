// Buyer guides published under /guides/. Original wording; no prices; no new company facts.
// Each guide: slug, title (H1), seoTitle (<60), metaDescription (120-160), answer (direct answer),
// sections: [[heading, [paragraphs]]], compare (optional table), faqs, services (related service slugs).

import { COST_ANSWER } from './content.mjs';

export const guides = [
  {
    slug: 'toughened-vs-laminated-glass',
    title: 'Toughened vs laminated glass: which one do you need?',
    seoTitle: 'Toughened vs Laminated Glass: Which to Use? | Eco Glass',
    metaDescription:
      'Toughened or laminated glass for showers, partitions, balustrades and skylights in Dubai? How each one is made, how it breaks and where each is used.',
    published: '2026-12-14',
    answer:
      'Toughened (tempered) glass is heat-treated so it is much stronger than ordinary glass and breaks into small blunt pieces, which makes it the usual choice for shower enclosures, partitions and doors. Laminated glass bonds two or more panes with a plastic interlayer so broken glass stays in place, which is why it is used where glass protects a fall or sits overhead, such as balustrades, skylights and canopies.',
    sections: [
      ['How toughened glass is made', [
        'Ordinary (annealed) glass is cut to size, then heated close to its softening point and cooled very quickly with air. This puts the surface in compression and makes the pane several times stronger than the same glass untreated.',
        'Because of this process, toughened glass cannot be cut or drilled afterwards. Every hole, notch and edge has to be made before toughening, which is why accurate site measurement and shop drawings matter so much.',
      ]],
      ['How laminated glass is made', [
        'Laminated glass is two or more panes bonded together with a tough plastic interlayer, such as PVB or a stiffer ionoplast layer. The panes can be ordinary or toughened glass.',
        'If a pane breaks, the pieces stick to the interlayer and the panel stays in its frame or fixings. The interlayer also cuts some noise and most UV light.',
      ]],
      ['How they break', [
        'Toughened glass shatters completely into small, blunt, cube-like pieces. That greatly reduces the risk of deep cuts, but the opening is left empty.',
        'Laminated glass cracks in a spider-web pattern but holds together. The barrier, roof or screen is still there until the panel is replaced.',
      ]],
      ['Heat soaking', [
        'Very rarely, toughened glass can break on its own because of a tiny impurity in the glass called a nickel sulphide inclusion. A heat soak test after toughening is used to reduce this risk, and it is worth asking about for glass that is large, overhead or hard to replace.',
      ]],
      ['Which glass goes where', [
        'Shower enclosures, frameless partitions, glass doors and most windows normally use toughened glass. Balustrades, skylights, glass roofs, canopies and walk-on glass normally use laminated glass, very often laminated toughened. Facades often combine both in double-glazed units.',
        'The final choice depends on the size of the panel, how it is fixed, how high it is and the rules that apply to the building. On our projects the glass type and thickness are confirmed by our engineers on the shop drawings.',
      ]],
    ],
    compare: {
      title: 'Toughened vs laminated glass at a glance',
      head: ['', 'Toughened (tempered)', 'Laminated'],
      rows: [
        ['Strength', 'Several times stronger than ordinary glass', 'Depends on the panes used; laminated toughened is very strong'],
        ['When it breaks', 'Shatters into small blunt pieces, the opening is left empty', 'Cracks but stays in place, held by the interlayer'],
        ['Cutting after production', 'Not possible', 'Possible for laminated ordinary glass, not for laminated toughened'],
        ['Noise and UV', 'Little effect', 'Reduces some noise and blocks most UV'],
        ['Typical uses', 'Shower glass, partitions, doors, windows', 'Balustrades, skylights, glass roofs, canopies, walk-on glass'],
      ],
    },
    faqs: [
      ['Is tempered glass the same as toughened glass?', 'Yes. Tempered and toughened are two names for the same heat-treated safety glass.'],
      ['Can glass be both toughened and laminated?', 'Yes. Laminated toughened glass bonds two or more toughened panes with an interlayer, combining strength with the way laminated glass stays in place when broken. It is common for balustrades and overhead glass.'],
      ['Which glass is best for a glass balustrade?', 'Usually laminated toughened glass, because it protects people from a fall even if one pane breaks.'],
      ['Which glass is used for shower enclosures?', 'Toughened safety glass. It is strong enough for daily use and breaks into small blunt pieces if it ever breaks.'],
      ['Why can’t toughened glass be cut on site?', 'Cutting or drilling releases the stress created during toughening and the pane shatters. All cutting and drilling happens before the glass is toughened.'],
      ['How much does toughened or laminated glass cost?', COST_ANSWER],
    ],
    services: ['glass-balustrades-handrails', 'shower-enclosures', 'frameless-glass-partitions', 'skylights-glass-roofs', 'glass-canopies'],
  },
  {
    slug: 'sliding-vs-bifold-doors',
    title: 'Sliding vs bifold doors: which is right for your villa?',
    seoTitle: 'Sliding vs Bifold Doors in Dubai: Which to Choose?',
    metaDescription:
      'Sliding or bifold doors for a Dubai villa, terrace or glass room? How each opens, the view, sealing against heat and sand, thresholds and which suits you.',
    published: '2026-12-21',
    answer:
      'Choose sliding doors if you want the widest uninterrupted glass, the slimmest frames and doors that are easy to use every day with the air conditioning on. Choose bifold doors if you want to open almost the whole wall to a terrace, pool or garden, and you accept more frames in the view when they are closed.',
    sections: [
      ['How each one opens', [
        'Sliding doors are made of a few large panels that run on tracks and slide past one another. With two tracks, about half of the opening is clear; with three tracks, about two thirds. Pocket sliding doors disappear into the wall and clear the whole opening, but the wall has to be built for them.',
        'Bifold doors are made of narrower panels hinged together. They fold like a concertina and stack neatly at one or both ends, so almost the full width of the opening becomes clear.',
      ]],
      ['The view when the doors are closed', [
        'In Dubai, glass doors stay closed for much of the year while the air conditioning runs. That is where sliding doors shine: fewer, bigger panes and, on minimalist systems, very slim frames, so the view reads almost as one sheet of glass.',
        'Bifold panels are narrower, so a closed bifold door has more vertical frames across the view. Some people like the rhythm; others prefer the clean look of large sliding panes.',
      ]],
      ['Opening up in the cooler months', [
        'From late autumn to spring, many villas open up to the garden. Bifold doors win here, because the whole wall can fold away and the inside and outside become one space. They are a favourite for pool decks, glass rooms, majlis extensions and restaurants.',
      ]],
      ['Heat, dust and sealing', [
        'Both types can perform well in the UAE when built on a tested aluminium system with thermally broken profiles, double glazing and good gaskets. Sliding doors rely on brushes and seals along the track; bifold doors close onto compression seals at each panel.',
        'Sand on the track is the main enemy of any door. A good drainage detail, a track that is easy to clean and stainless steel rollers keep a door running smoothly for years.',
      ]],
      ['Thresholds and floors', [
        'Both systems can have a flush threshold, giving a level floor from inside to out. A flush threshold needs careful drainage on the outside, especially for doors exposed to wind-driven rain. A slightly raised threshold seals better on exposed elevations.',
      ]],
      ['Everyday use and space', [
        'Sliding doors take no space in the room and are easy to open a little for fresh air. Bifold doors usually include a single lead panel that opens like a normal door for everyday access, with the rest folded back only when you want the full opening. The stacked panels need space on the inside or outside when open.',
      ]],
    ],
    compare: {
      title: 'Sliding vs bifold doors at a glance',
      head: ['', 'Sliding doors', 'Bifold doors'],
      rows: [
        ['Clear opening', 'Part of the width, or full width with pocket doors', 'Almost the full width'],
        ['View when closed', 'Large panes, slim frames', 'More frames across the view'],
        ['Everyday access', 'Slide one panel open', 'Open the lead panel like a door'],
        ['Space when open', 'None', 'Room for the stacked panels'],
        ['Best for', 'Living rooms facing a view, apartments, homes that stay closed with AC', 'Terraces, pool decks, glass rooms, restaurants that open up'],
      ],
    },
    faqs: [
      ['Are bifold doors or sliding doors better for Dubai heat?', 'Both can work well. What matters most is a thermally broken aluminium system, double glazing with a solar control or low-e coating and good seals, not the opening type.'],
      ['Do bifold doors let sand in?', 'Not when they are closed on good compression seals with a well-drained threshold. Like any door, the track and seals should be kept clean.'],
      ['Can sliding doors open the full width?', 'Only as pocket doors that slide into a cavity in the wall. Standard sliding doors leave at least one panel in the opening.'],
      ['Which is better for a glass room?', 'Bifold walls are popular when you want to open the room fully to the garden in winter. Sliding walls suit glass rooms where the view and large panes matter more.'],
      ['Which doors last longer?', 'On a quality system with proper installation and basic cleaning of tracks and seals, both last for many years. Bifold doors have more hinges and moving parts to look after.'],
      ['How much do sliding or bifold doors cost?', COST_ANSWER],
    ],
    services: ['sliding-bifold-pivot-doors', 'glass-rooms', 'aluminium-windows'],
  },
  {
    slug: 'frameless-vs-framed-shower',
    title: 'Frameless vs framed shower glass: which should you choose?',
    seoTitle: 'Frameless vs Framed Shower Glass in Dubai | Eco Glass',
    metaDescription:
      'Frameless, semi-framed or framed shower glass for a Dubai bathroom? Compare thickness, leaks, cleaning, hard water, doors and small bathroom layouts.',
    published: '2026-12-28',
    answer:
      'Choose frameless shower glass if you want an open look and easy cleaning, and your walls are solid and reasonably straight. Choose semi-framed or framed glass if the walls are uneven, the glass needs more support or you want extra sealing at the edges. All of them should use toughened safety glass made to site measurements.',
    sections: [
      ['What the names mean', [
        'A frameless enclosure uses thicker glass that supports itself, held by hinges, clamps or a slim wall channel. A semi-framed enclosure has aluminium on some edges, often at the walls or along the top. A framed enclosure has a profile around every panel and the door.',
        'The words are used loosely, so ask to see on a drawing exactly which edges will have metal on them.',
      ]],
      ['Glass thickness', [
        'Frameless showers commonly use 8 mm or 10 mm toughened glass, because the glass carries its own weight. Framed showers can use thinner glass, often around 5 mm or 6 mm, because the frame does part of the work.',
        'Thicker is not always better. A heavier door needs stronger hinges and a wall that can hold them.',
      ]],
      ['Leaks and splashes', [
        'No enclosure with a door is sealed like a tank. Frameless doors have small gaps closed by clear strips, and good alignment keeps water in. Framed doors have more overlap at the edges, which is more forgiving.',
        'Layout matters as much as the frame. Point the shower head away from the door, and make sure the floor falls towards the drain rather than towards the opening.',
      ]],
      ['Cleaning and hard water', [
        'Mineral marks are the most common complaint about shower glass in Dubai. Frameless glass has fewer corners and tracks where soap and scale can collect, so it is quicker to wipe.',
        'A squeegee after each shower does more than any product. A water-repellent coating can make cleaning easier, but it wears off over time and does not replace wiping.',
      ]],
      ['Small bathrooms', [
        'Clear frameless glass keeps the room visually open. If a hinged door would hit the toilet or basin, consider a sliding door, a door that opens both ways or a fixed screen.',
        'A fixed walk-in screen has no moving parts, but it needs enough length to stop splashes. In a very short space, a door usually keeps the floor drier.',
      ]],
      ['Walls, floors and fixings', [
        'Frameless hinges put real weight on the wall. Solid block or concrete is ideal. Lightweight partition walls may need reinforcement behind the tiles, which is easiest to add before tiling.',
        'Glass should be measured after the tiles are finished, because a few millimetres decide whether the door closes properly.',
      ]],
    ],
    compare: {
      title: 'Frameless vs semi-framed vs framed at a glance',
      head: ['', 'Frameless', 'Semi-framed', 'Framed'],
      rows: [
        ['Look', 'Most open and modern', 'Light, with some metal', 'Metal around every panel'],
        ['Common glass thickness', '8 mm or 10 mm', '6 mm to 8 mm', '5 mm or 6 mm'],
        ['Cleaning', 'Easiest', 'Moderate', 'Most corners to clean'],
        ['Uneven walls', 'Least forgiving', 'More forgiving', 'Most forgiving'],
        ['Splash control', 'Good with careful alignment', 'Good', 'Very good'],
        ['Best for', 'Main bathrooms and renovations with solid walls', 'Apartments and family bathrooms', 'Practical, hard-working bathrooms'],
      ],
    },
    faqs: [
      ['Do frameless showers leak?', 'A well-measured and well-aligned frameless shower keeps water in during normal use, but it is not completely watertight. Seals on the door edges and a floor that falls to the drain make the biggest difference.'],
      ['Is 8 mm or 10 mm glass better for a shower?', 'Both work well. 8 mm suits most enclosures, while 10 mm feels more solid and suits taller or wider panels. The door size, hinges and wall decide which is right.'],
      ['When should shower glass be measured?', 'After the wall and floor tiles are finished. Toughened glass cannot be trimmed later, so it must be made to the final sizes.'],
      ['Which shower is best for a small bathroom?', 'Clear glass with a sliding door or a compact fixed screen usually works best, because nothing swings into the room.'],
      ['How do I stop water marks on shower glass?', 'Wipe the glass with a squeegee after every shower and clean it weekly with a mild, non-abrasive cleaner. Keep vinegar and other acids away from marble and natural stone.'],
      ['How often should shower seals be replaced?', 'Replace them when they turn hard, yellow or loose, or when water starts to escape. The strips are designed to be changed without replacing the glass.'],
      ['How much does a frameless shower cost in Dubai?', COST_ANSWER],
    ],
    services: ['shower-enclosures', 'frameless-glass-partitions', 'aluminium-windows'],
  },
  {
    slug: 'curtain-wall-types',
    title: 'Curtain wall types explained: stick, unitised and spider',
    seoTitle: 'Curtain Wall Types: Stick, Unitised, Spider | Eco Glass',
    metaDescription:
      'Stick, unitised, structural glazed or spider? A plain guide to curtain wall types for Dubai buildings, with heat, water, testing and maintenance advice.',
    published: '2026-12-28',
    answer:
      'A stick curtain wall is assembled piece by piece on site and suits smaller or irregular facades. A unitised curtain wall arrives as finished glazed panels and suits large, repetitive elevations. Spider glazing holds glass at points without a grid and suits lobbies and feature walls. In Dubai, the glass and thermal break matter as much as the system type.',
    sections: [
      ['What a curtain wall does', [
        'A curtain wall is an outer skin that hangs on the building and does not hold it up. It carries its own weight and the wind, and passes both back to the floor slabs. It also has to keep out water, dust, heat and noise.',
      ]],
      ['Stick curtain walls', [
        'Vertical mullions are fixed to the slabs first, then horizontal transoms, then the glass. The parts are easy to transport and can be adjusted to suit corners and irregular shapes.',
        'The trade-off is time and care on site. More joints are made at height, so the quality of the sealing depends on the installers and on regular checks.',
      ]],
      ['Unitised curtain walls', [
        'Panels, often one storey high, are assembled, glazed and sealed in a workshop, then lifted and interlocked on the building. Site work is faster and the critical seals are made under controlled conditions.',
        'Unitised systems need more design work before the first panel is made, and accurate brackets on the slab. They make most sense when the same panel repeats many times.',
      ]],
      ['Structural glazed and capped finishes', [
        'Both stick and unitised walls can look different from outside. A capped system has visible aluminium strips over the joints. A structural glazed system bonds the glass to the frame with structural silicone, so the outside looks smooth.',
        'Structural silicone is a load-bearing joint, so preparation, curing and quality checks are essential. Bonding in a workshop is easier to control than bonding on site.',
      ]],
      ['Spider glazing', [
        'Stainless steel fittings hold the glass near the corners, supported by steel, glass fins or cables. It gives the clearest view, but it needs a support structure of its own and is normally kept for entrances, lobbies and showrooms rather than a whole tower.',
      ]],
      ['Heat, water and testing in the UAE', [
        'Ask for the performance of the whole wall, not only the centre of the glass, because the frame and edges let heat through too. Thermally broken profiles and solar control double glazing reduce the load on the air conditioning.',
        'A tested system has been checked for air leakage, water penetration and wind resistance. On larger projects the consultant may also ask for a project mock-up or water tests on site.',
      ]],
      ['Care over the years', [
        'Clean the glass and frames regularly, keep the drainage slots clear and have gaskets and sealants inspected. Agree the cleaning access and the way to replace a panel before the design is approved.',
      ]],
    ],
    compare: {
      title: 'Curtain wall types at a glance',
      head: ['', 'Stick', 'Unitised', 'Spider'],
      rows: [
        ['Assembled', 'On site, piece by piece', 'In the workshop, as finished panels', 'On site, onto a support structure'],
        ['Site speed', 'Slower', 'Faster once panels arrive', 'Depends on the support structure'],
        ['Design time before work starts', 'Shorter', 'Longer', 'Longer, engineered for each wall'],
        ['Irregular shapes', 'Easy to adapt', 'Best with repeated panels', 'Possible, with special fittings'],
        ['Look', 'Aluminium grid or smooth structural glazing', 'Aluminium grid or smooth structural glazing', 'Frameless'],
        ['Best for', 'Low and mid-rise, showrooms, villas', 'Large elevations and towers', 'Lobbies, entrances, feature walls'],
      ],
    },
    faqs: [
      ['Which curtain wall is best for a low-rise building?', 'Usually a stick system, because it adapts to the building and does not need the repetition that makes unitised panels worthwhile.'],
      ['Is a unitised curtain wall better than a stick system?', 'Not always. Unitised is faster on site and sealed in controlled conditions, which suits large repetitive facades. Stick is more practical for small or irregular ones.'],
      ['What is a structural glazed curtain wall?', 'One where structural silicone bonds the glass to the frame, so there are no visible aluminium caps outside. It can be a stick or a unitised system.'],
      ['Should a curtain wall in Dubai be double glazed?', 'For an air-conditioned building, yes in almost every case. Double glazing with a solar control or low-e coating cuts heat gain and noise. Single glazing is mainly for internal screens or unconditioned spaces.'],
      ['How long does a curtain wall last?', 'A well-built aluminium curtain wall is expected to last for decades. Gaskets and sealants age sooner than the frame, so they need inspection and occasional replacement.'],
      ['How much does a curtain wall cost in Dubai?', COST_ANSWER],
    ],
    services: ['glass-facades-curtain-walls', 'spider-glass-systems', 'aluminium-windows'],
  },
];
