// Single source of truth for business facts.
// Every fact here was checked against ecopergola.ae and ecosmartline.com (Dec 2026).
// Do not add phone numbers, emails or claims that are not verified.

export const site = {
  name: 'Eco Glass',
  domain: 'ecoglass.ae',
  url: 'https://ecoglass.ae',
  legalName: 'Eco Pergola Technical Services LLC',
  tagline: 'Glass & aluminium systems, made in Dubai',
  description:
    'Eco Glass designs, fabricates and installs glass facades, frameless partitions, balustrades, shower enclosures, skylights, glass rooms and aluminium doors and windows across Dubai and the UAE.',
  locale: 'en_AE',
  phone: '+971 4 254 3457',
  phoneHref: '+97142543457',
  whatsapp: '+971 55 339 9107',
  whatsappHref: '971553399107',
  // Confirmed by the owner (Dec 2026). Website inquiries go here.
  email: 'info@ecopergola.ae',
  address: {
    street: 'Al Quoz Industrial Area 3',
    locality: 'Dubai',
    region: 'Dubai',
    country: 'AE',
    countryName: 'United Arab Emirates',
    poBox: '390774',
  },
  mapUrl: 'https://share.google/PFl3lyzcNmGXGipFp',
  hours: { days: 'Monday to Saturday', short: 'Mon to Sat', open: '08:00', close: '18:00', label: '8:00 AM to 6:00 PM' },
  stats: [
    { value: '10+', label: 'years building across the UAE' },
    { value: '100+', label: 'villa, developer and fit-out clients' },
    { value: '3', label: 'ISO certifications' },
    { value: '1', label: 'team from drawing to handover' },
  ],
  iso: [
    { code: 'ISO 9001:2015', title: 'Quality management' },
    { code: 'ISO 14001:2015', title: 'Environmental management' },
    { code: 'ISO 45001:2018', title: 'Occupational health & safety' },
  ],
  isoIssuer: 'QAI Certification Services LLC, Dubai',
  systems: ['Schüco', 'Gutmann', 'Alumil', 'EFP by Kömmerling', 'Altest'],
  emirates: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain'],
  communities: [
    'Palm Jumeirah', 'Dubai Hills Estate', 'Arabian Ranches', 'Emirates Hills', 'Jumeirah',
    'Al Barsha', 'Business Bay', 'Dubai Marina', 'Downtown Dubai', 'Jumeirah Golf Estates',
    'Tilal Al Ghaf', 'Mudon', 'DAMAC Hills', 'Al Furjan', 'The Springs & Meadows', 'Jumeirah Village',
  ],
  // Website developer credit (owner confirmed). This is NOT a company contact number.
  developer: { name: 'Heptix Technologies', url: 'https://heptix.ae/', phone: '+971 58 902 1050', phoneHref: '+971589021050' },
  // ecopergola.ae is the company's MAIN website. Eco Glass is a sub-site / glass division of it.
  parent: { name: 'Eco Pergola', url: 'https://ecopergola.ae', note: 'Main website of Eco Pergola Technical Services LLC' },
  sisters: [
    { name: 'Eco Smart Line', url: 'https://www.ecosmartline.com', note: 'Aluminium & glass systems' },
  ],
};
