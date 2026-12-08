// Small line icons, 24x24, stroke = currentColor.
const wrap = (body) =>
  `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

export const icons = {
  facade: wrap('<rect x="4" y="2.5" width="16" height="19" rx="1"/><path d="M9.3 2.5v19M14.7 2.5v19M4 8.8h16M4 15.2h16"/>'),
  partition: wrap('<path d="M3 21h18M3 3h18"/><path d="M7 3v18M12 3v18M17 3v18"/><path d="M14 10v4"/>'),
  balustrade: wrap('<path d="M2 9h20"/><path d="M3 9v12M21 9v12M2 21h20"/><path d="M6 11.5l3-2.5M11 11.5l3-2.5M16 11.5l3-2.5"/>'),
  shower: wrap('<path d="M5 3v18M5 21h14M19 7v14"/><path d="M5 7h9"/><path d="M15 3a3 3 0 0 1 3 3v1"/><path d="M16 10v.01M18.5 11v.01M17 13v.01"/>'),
  skylight: wrap('<path d="M2 14L12 5l10 9"/><path d="M8 10.5l4-3.5 4 3.5"/><path d="M12 15v3M8 17l-1 2M16 17l1 2"/>'),
  room: wrap('<path d="M3 9l9-5 9 5"/><path d="M4 9v12h16V9"/><path d="M9 21V11h6v10M12 11v10"/>'),
  door: wrap('<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M12 3v18"/><path d="M9.5 11v2M14.5 11v2"/><path d="M15.5 7l2 2"/>'),
  window: wrap('<rect x="5" y="2.5" width="14" height="19" rx="1"/><path d="M5 12h14M12 2.5V12"/><path d="M8 15l3-3"/>'),
  canopy: wrap('<path d="M2 7h20l-3 3H5z"/><path d="M5 10v11M19 10v11M3 21h18"/><path d="M10 21v-6h4v6"/>'),
  spider: wrap('<rect x="3" y="3" width="18" height="18" rx="1"/><circle cx="12" cy="12" r="1.6"/><path d="M12 12L7 7M12 12l5-5M12 12l-5 5M12 12l5 5"/>'),
  phone: wrap('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>'),
  whatsapp: wrap('<path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.5c0 3 2.5 6 5.5 6.5l1.2-1.4-1.8-.9-.8.8c-1.2-.5-2.3-1.6-2.8-2.8l.8-.8-.9-1.8z"/>'),
  pin: wrap('<path d="M12 21s7-6.3 7-11.5A7 7 0 0 0 5 9.5C5 14.7 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  mail: wrap('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6 8.5-6"/>'),
  clock: wrap('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  arrow: wrap('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  check: wrap('<path d="M4 12.5l5 5L20 6.5"/>'),
  menu: wrap('<path d="M3 7h18M3 12h18M3 17h18"/>'),
};
