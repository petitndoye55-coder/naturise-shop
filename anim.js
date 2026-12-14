// Animations Naturise : apparitions au défilement, en-tête, compteurs, panier, effets au survol.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  root.classList.add('js-anim');

  // 0. Lien de menu actif selon la page / catégorie
  const here = location.pathname.replace(/\/$/, '/index.html');
  const cat = new URLSearchParams(location.search).get('categorie');
  for (const a of document.querySelectorAll('.category-links a, .utility-links a')) {
    const u = new URL(a.href);
    const samePage = u.pathname === here || (u.pathname === '/boutique.html' && here === '/boutique');
    if (samePage && (u.searchParams.get('categorie') || null) === (cat || null)) a.setAttribute('aria-current', 'page');
  }
  const actif = document.querySelector('.category-links a[aria-current]');
  if (actif) { const bar = actif.parentElement; bar.scrollLeft = actif.offsetLeft - (bar.clientWidth - actif.offsetWidth) / 2; }

  // 1. Entrée de la bannière
  requestAnimationFrame(() => root.classList.add('is-loaded'));

  // 2. Apparition au défilement (avec cascade)
  const groups = ['.trust-bar', '.cat-tiles', '.product-grid', '.steps-list', '.values', '.articles', '.contact-grid'];
  const singles = ['.section-head', '.wa-band-inner', '.split', '.footer-grid', '.shop-head', '.shop-filters'];
  const io = reduce ? null : new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  function mark(el, delay = 0) {
    if (el.dataset.reveal) return;
    el.dataset.reveal = '1';
    el.style.setProperty('--d', `${delay}ms`);
    if (io) io.observe(el); else el.classList.add('in');
  }
  function scan() {
    for (const s of singles) document.querySelectorAll(s).forEach((el) => mark(el));
    for (const g of groups) document.querySelectorAll(g).forEach((box) => {
      [...box.children].forEach((child, i) => mark(child, Math.min(i, 8) * 70));
    });
  }
  scan();
  // la grille produits est redessinée par les filtres : on réanime les nouvelles cartes
  const grid = document.querySelector('[data-grid]');
  if (grid) new MutationObserver(scan).observe(grid, { childList: true });

  // 3. En-tête qui se compacte + barre de progression de lecture
  const header = document.querySelector('.site-header');
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.append(bar);
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      header?.classList.toggle('is-scrolled', y > 40);
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (!reduce) {
        const v = document.querySelector('.hero-visual');
        if (v && y < 900) v.style.transform = `translateY(${y * 0.08}px)`;
      }
      ticking = false;
    });
  }, { passive: true });

  // 4. Compteurs des chiffres clés
  const stats = document.querySelectorAll('.hero-stats strong');
  for (const el of stats) {
    const m = el.textContent.match(/^(\d+)(.*)$/);
    if (!m || reduce) continue;
    const target = Number(m[1]), suffix = m[2];
    el.textContent = `0${suffix}`;
    setTimeout(() => {
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / 1400);
        el.textContent = `${Math.round(target * (1 - Math.pow(1 - p, 3)))}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, 500);
  }

  // 5. Ajout au panier : produit qui « vole » vers le panier + rebond du compteur
  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (!add) return;
    const counters = document.querySelectorAll('[data-cart-count]');
    counters.forEach((c) => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
    add.classList.remove('added'); void add.offsetWidth; add.classList.add('added');
    if (reduce) return;
    const img = add.closest('.product-card')?.querySelector('img');
    const target = [...document.querySelectorAll('[data-cart-open]')].find((b) => b.offsetParent !== null && b.getBoundingClientRect().top >= 0);
    if (!img || !target) return;
    const a = img.getBoundingClientRect(), b = target.getBoundingClientRect();
    const fly = img.cloneNode();
    fly.className = 'fly-to-cart';
    Object.assign(fly.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
    document.body.append(fly);
    fly.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1, borderRadius: '16px' },
      { transform: `translate(${(b.left + b.width / 2) - (a.left + a.width / 2)}px, ${(b.top + b.height / 2) - (a.top + a.height / 2)}px) scale(.12)`, opacity: .6, borderRadius: '50%' },
    ], { duration: 750, easing: 'cubic-bezier(.5,-0.2,.3,1)' }).onfinish = () => fly.remove();
  });

  // 6. Effet « aimant » et reflet sur les boutons principaux (souris uniquement)
  if (!reduce && matchMedia('(hover: hover)').matches) {
    for (const btn of document.querySelectorAll('.button-fluo, .button-primary, .cart-button')) {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty('--mx', `${e.clientX - r.left}px`);
        btn.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    }
    // inclinaison 3D légère des cartes catégories
    for (const tile of document.querySelectorAll('.cat-tile')) {
      tile.addEventListener('pointermove', (e) => {
        const r = tile.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        tile.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      });
      tile.addEventListener('pointerleave', () => { tile.style.transform = ''; });
    }
  }
})();
