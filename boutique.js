// Boutique Naturise : filtres, tri, panier et commande WhatsApp.
(() => {
  const WHATSAPP = '221774401669';
  const CART_KEY = 'naturise-panier';
  const produits = window.PRODUITS || [];
  const categories = window.CATEGORIES || {};
  const fcfa = (n) => `${n.toLocaleString('fr-FR').replace(/ | /g, ' ')} FCFA`;
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
  const $ = (s) => document.querySelector(s);

  const grid = $('[data-grid]');
  const count = $('[data-count]');
  const empty = $('[data-empty]');
  const form = $('[data-filters]');
  const title = $('[data-title]');

  function card(p) {
    const promo = p.ancienPrix && p.ancienPrix > p.prix;
    const pct = promo ? Math.round((1 - p.prix / p.ancienPrix) * 100) : 0;
    const wa = new URL(`https://wa.me/${WHATSAPP}`);
    wa.searchParams.set('text', `Bonjour NATURISE, je suis intéressé(e) par : ${p.marque} ${p.nom} (${p.format}) – ${fcfa(p.prix)}`);
    return `<article class="product-card">
      <div class="product-media" data-zoom="${p.id}" role="button" tabindex="0" aria-label="Agrandir la photo : ${p.nom}">
        ${promo ? `<span class="badge badge-promo">-${pct}%</span>` : ''}
        ${p.vedette ? '<span class="badge badge-star">★ Vedette</span>' : ''}
        <img src="/${p.image}" alt="${p.nom}" loading="lazy" width="400" height="400">
      </div>
      <div class="product-body">
        <p class="product-brand">${p.marque}</p>
        <h3 class="product-name">${p.nom}</h3>
        <p class="product-format">${p.format}</p>
        <p class="product-price">${fcfa(p.prix)} ${promo ? `<s>${fcfa(p.ancienPrix)}</s>` : ''}</p>
        <p class="product-stock ${p.stock ? '' : 'is-out'}">${p.stock ? '● En stock · Livraison rapide' : '● Rupture de stock'}</p>
        <button class="button button-primary product-add" type="button" data-add="${p.id}" ${p.stock ? '' : 'disabled'}>🛒 Ajouter au panier</button>
        <a class="button product-wa" href="${wa}" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </article>`;
  }

  if (!form) {
    if (grid) {
      const limit = Number(grid.dataset.limit) || 8;
      grid.innerHTML = produits.filter((p) => p.vedette).concat(produits.filter((p) => !p.vedette)).slice(0, limit).map(card).join('');
    }
  } else initShop();

  function initShop() {
  // Remplir les listes de catégories et de marques
  const catBox = $('[data-cat-options]');
  for (const [key, label] of Object.entries(categories)) {
    const n = produits.filter((p) => p.categorie === key).length;
    catBox.insertAdjacentHTML('beforeend',
      `<label class="check"><input type="radio" name="categorie" value="${key}"> ${label} <span>(${n})</span></label>`);
  }
  const brandSelect = form.elements.marque;
  for (const m of [...new Set(produits.map((p) => p.marque))].sort()) {
    brandSelect.add(new Option(m, m));
  }

  // État depuis l'URL
  const params = new URLSearchParams(location.search);
  if (params.get('categorie')) form.querySelector(`[value="${CSS.escape(params.get('categorie'))}"]`)?.click();
  let chip = params.get('vue') || 'tous';
  const q = params.get('q') || '';
  const searchInput = $('[data-search]');
  if (searchInput) searchInput.value = q;

  function render() {
    const f = new FormData(form);
    const cat = f.get('categorie') || '';
    const marque = f.get('marque') || '';
    const min = Number(f.get('min')) || 0;
    const max = Number(f.get('max')) || Infinity;
    const words = norm(searchInput?.value || '').split(/\s+/).filter(Boolean);
    let list = produits.filter((p) =>
      (!cat || p.categorie === cat)
      && (!marque || p.marque === marque)
      && p.prix >= min && p.prix <= max
      && (!f.get('promo') || p.ancienPrix)
      && (!f.get('vedette') || p.vedette)
      && (chip !== 'promo' || p.ancienPrix)
      && (chip !== 'vedette' || p.vedette)
      && words.every((w) => norm(`${p.nom} ${p.marque} ${categories[p.categorie]}`).includes(w)));
    const tri = f.get('tri');
    if (tri === 'prix-asc') list.sort((a, b) => a.prix - b.prix);
    if (tri === 'prix-desc') list.sort((a, b) => b.prix - a.prix);
    if (tri === 'nom') list.sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));

    grid.innerHTML = list.map(card).join('');
    count.textContent = `${list.length} produit${list.length > 1 ? 's' : ''}`;
    empty.hidden = list.length > 0;
    title.textContent = cat ? categories[cat] : 'Tous nos produits';
    const lead = document.querySelector('.shop-lead');
    if (lead) {
      lead.dataset.base ??= lead.textContent;
      const leads = {
        'vitamines-complements': 'Vitamines, minéraux et super-aliments pour l’énergie et les défenses au quotidien.',
        'nutrition-sportive': 'Protéines, BCAA et récupération pour progresser à la salle comme sur le terrain.',
        'aromatherapie': 'Huiles essentielles et végétales pures pour se détendre et prendre soin de soi.',
        'soins-de-la-peau': 'Sérums, crèmes et huiles pour une peau nette, hydratée et éclatante.'
      };
      lead.textContent = leads[cat] || lead.dataset.base;
    }
    const heroImg = document.querySelector('.shop-hero > img');
    if (heroImg) {
      const src = cat ? `/img/categories/${cat}.webp` : '/img/boutique-hero.webp';
      if (!heroImg.src.endsWith(src)) heroImg.src = src;
      heroImg.parentElement.classList.toggle('is-cat', Boolean(cat));
    }
    for (const c of document.querySelectorAll('[data-chip]')) c.setAttribute('aria-pressed', String(c.dataset.chip === chip));
  }

  form.addEventListener('input', render);
  form.addEventListener('submit', (e) => { e.preventDefault(); render(); document.body.classList.remove('filters-open'); });
  form.addEventListener('reset', () => setTimeout(() => { chip = 'tous'; if (searchInput) searchInput.value = ''; render(); }));
  searchInput?.addEventListener('input', render);
  $('[data-search-form]')?.addEventListener('submit', (e) => { e.preventDefault(); render(); grid.scrollIntoView({ behavior: 'smooth' }); });
  for (const c of document.querySelectorAll('[data-chip]')) c.addEventListener('click', () => { chip = c.dataset.chip; render(); });
  $('[data-filters-toggle]')?.addEventListener('click', () => document.body.classList.toggle('filters-open'));
  render();
  }

  // ── Panier ──
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch { cart = {}; }
  const dialog = $('[data-cart]');
  const save = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {} };

  function renderCart() {
    const lines = Object.entries(cart).map(([id, qty]) => ({ p: produits.find((x) => x.id === id), qty })).filter((l) => l.p);
    const total = lines.reduce((s, l) => s + l.p.prix * l.qty, 0);
    const nb = lines.reduce((s, l) => s + l.qty, 0);
    for (const el of document.querySelectorAll('[data-cart-count]')) el.textContent = nb;
    $('[data-cart-total]').textContent = fcfa(total);
    $('[data-cart-empty]').hidden = lines.length > 0;
    $('[data-cart-items]').innerHTML = lines.map(({ p, qty }) => `<li>
      <img src="/${p.image}" alt="" width="56" height="56">
      <div><strong>${p.nom}</strong><small>${fcfa(p.prix)}</small></div>
      <div class="qty"><button type="button" data-qty="${p.id}" data-d="-1" aria-label="Moins">−</button><span>${qty}</span><button type="button" data-qty="${p.id}" data-d="1" aria-label="Plus">+</button></div>
    </li>`).join('');
    const order = $('[data-cart-order]');
    order.hidden = !lines.length;
    const msg = ['Bonjour NATURISE, je souhaite commander :',
      ...lines.map(({ p, qty }) => `• ${qty} x ${p.marque} ${p.nom} (${p.format}) – ${fcfa(p.prix * qty)}`),
      `Total : ${fcfa(total)}`].join('\n');
    const url = new URL(`https://wa.me/${WHATSAPP}`);
    url.searchParams.set('text', msg);
    order.href = url;
  }

  // Photo produit en grand
  function openZoom(id) {
    const p = (window.PRODUITS || []).find((x) => x.id === id);
    if (!p) return;
    let dlg = document.querySelector('.zoom-dialog');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'zoom-dialog';
      document.body.appendChild(dlg);
      dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-zoom-close]')) dlg.close(); });
    }
    const promo = p.ancienPrix && p.ancienPrix > p.prix;
    dlg.innerHTML = `
      <button class="zoom-close" type="button" data-zoom-close aria-label="Fermer">✕</button>
      <img src="/${p.image}" alt="${p.nom}">
      <div class="zoom-info">
        <p class="product-brand">${p.marque}</p>
        <h2>${p.nom}</h2>
        <p class="product-format">${p.format}</p>
        <p class="product-price">${fcfa(p.prix)} ${promo ? `<s>${fcfa(p.ancienPrix)}</s>` : ''}</p>
        <button class="button button-primary product-add" type="button" data-add="${p.id}" ${p.stock ? '' : 'disabled'}>🛒 Ajouter au panier</button>
      </div>`;
    dlg.showModal();
  }
  document.addEventListener('keydown', (e) => {
    const z = e.target.closest?.('[data-zoom]');
    if (z && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openZoom(z.dataset.zoom); }
  });

  document.addEventListener('click', (e) => {
    const zoom = e.target.closest('[data-zoom]');
    if (zoom) { openZoom(zoom.dataset.zoom); return; }
    const add = e.target.closest('[data-add]');
    if (add) {
      cart[add.dataset.add] = (cart[add.dataset.add] || 0) + 1;
      save(); renderCart();
      add.textContent = '✓ Ajouté';
      setTimeout(() => { add.textContent = '🛒 Ajouter au panier'; }, 1200);
    }
    const q = e.target.closest('[data-qty]');
    if (q) {
      const id = q.dataset.qty;
      cart[id] = (cart[id] || 0) + Number(q.dataset.d);
      if (cart[id] <= 0) delete cart[id];
      save(); renderCart();
    }
    if (e.target.closest('[data-cart-open]')) dialog.showModal();
  });

  renderCart();
})();
