// Studio Gloria Issa Venegas — interacción del sitio
(() => {
  const WA = '526862443580';
  const waLink = text => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

  // Todos los enlaces con data-wa abren WhatsApp con el mensaje ya escrito
  const applyWa = el => { if (el.dataset.wa) el.href = waLink(el.dataset.wa); };
  document.querySelectorAll('a[data-wa]').forEach(applyWa);

  // Apertura: al elegir técnica, cambia el botón de cotizar
  const heroQuote = document.querySelector('[data-hero-quote]');
  const heroLabel = heroQuote?.querySelector('span');
  document.querySelectorAll('.ts-sampler > .other button').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = btn.dataset.tecnica;
      heroQuote.dataset.wa = `Hola Gloria, me gustaría una cotización de ${t}.`;
      applyWa(heroQuote);
      heroLabel.textContent = `Cotizar ${t}`;
    });
  });

  // Galería: filtros por técnica
  const filterBtns = document.querySelectorAll('.filters button');
  const items = document.querySelectorAll('[data-gallery] li');
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filterBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    items.forEach(li => { li.hidden = f !== 'todas' && li.dataset.tech !== f; });
  }));

  // Galería: ver foto grande
  const box = document.querySelector('[data-lightbox]');
  const boxImg = box.querySelector('[data-lightbox-img]');
  const boxCap = box.querySelector('[data-lightbox-caption]');
  let opener = null;
  document.querySelectorAll('[data-gallery] button').forEach(btn => btn.addEventListener('click', () => {
    const img = btn.querySelector('img');
    opener = btn;
    boxImg.src = btn.dataset.full;
    boxImg.alt = img.alt;
    boxCap.textContent = `${btn.querySelector('span').textContent}: arriba antes, abajo después`;
    box.showModal();
  }));
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  box.addEventListener('close', () => opener?.focus());

  // Servicios: elegir varios y pedir una sola cotización
  const picked = new Set();
  const bar = document.querySelector('[data-picked]');
  const list = bar.querySelector('[data-picked-list]');
  const send = bar.querySelector('[data-picked-send]');
  const serviceBtns = document.querySelectorAll('[data-service]');
  serviceBtns.forEach(b => b.setAttribute('aria-pressed', 'false'));
  const render = () => {
    bar.hidden = picked.size === 0;
    const names = [...picked];
    list.textContent = names.join(', ');
    const what = names.length === 1 ? names[0] : names.slice(0, -1).join(', ') + ' y ' + names.at(-1);
    send.href = waLink(`Hola Gloria, me gustaría una cotización de: ${what}.`);
  };
  serviceBtns.forEach(b => b.addEventListener('click', () => {
    const s = b.dataset.service;
    picked.has(s) ? picked.delete(s) : picked.add(s);
    b.setAttribute('aria-pressed', String(picked.has(s)));
    render();
  }));
  bar.querySelector('[data-picked-clear]').addEventListener('click', () => {
    picked.clear();
    serviceBtns.forEach(b => b.setAttribute('aria-pressed', 'false'));
    render();
    serviceBtns[0].focus();
  });

  // Botón flotante: se oculta en la portada (ya tiene su botón) y en la sección de ubicación
  const float = document.querySelector('.wa-float');
  const hide = new Set();
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting ? hide.add(e.target) : hide.delete(e.target));
    float.classList.toggle('is-hidden', hide.size > 0);
  }, { threshold: 0.25 });
  ['#inicio', '#visita'].forEach(s => io.observe(document.querySelector(s)));
})();
