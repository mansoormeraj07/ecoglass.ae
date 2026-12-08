(() => {
  const header = document.querySelector('[data-header]');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const btn = document.querySelector('[data-menu]');
  if (btn) {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      document.body.classList.toggle('menu-open', !open);
    });
  }

  // Reveal on scroll
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }),
      { rootMargin: '0px 0px -8% 0px' }
    );
    items.forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
  } else {
    items.forEach((el) => el.classList.add('is-in'));
  }

  // Gentle parallax on the hero glass panes
  const art = document.querySelector('[data-parallax]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (art && !reduce && window.matchMedia('(pointer: fine)').matches) {
    const layers = art.querySelectorAll('[data-depth]');
    art.closest('.hero').addEventListener('pointermove', (e) => {
      const r = art.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      layers.forEach((l) => {
        const d = Number(l.dataset.depth);
        l.style.translate = `${(-x * d).toFixed(1)}px ${(-y * d).toFixed(1)}px`;
      });
    });
  }

  // Quote form: build a WhatsApp message (no data is stored by the site)
  document.querySelectorAll('[data-quote]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const via = (e.submitter && e.submitter.value) || 'email';
      const f = new FormData(form);
      const name = String(f.get('name') || '').trim();
      const phone = String(f.get('phone') || '').trim();
      const err = form.querySelector('.form-error');
      if (!name || !phone) { err.hidden = false; return; }
      err.hidden = true;
      const lines = [
        'Hello Eco Glass, I would like a quotation.',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service: ${f.get('service')}`,
        `Emirate: ${f.get('emirate')}`,
      ];
      const details = String(f.get('details') || '').trim();
      if (details) lines.push(`Details: ${details}`);
      if (via === 'whatsapp') {
        window.open(`https://wa.me/971553399107?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
      } else {
        const subject = `Website inquiry: ${f.get('service')} (${name})`;
        window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      }
    });
  });
})();
