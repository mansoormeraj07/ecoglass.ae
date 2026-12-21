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
];
