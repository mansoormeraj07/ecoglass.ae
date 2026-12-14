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
];
