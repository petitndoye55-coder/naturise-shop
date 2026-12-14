const selectionStorageKey = 'naturise-selection';
const whatsappNumber = '221774401669';
const frenchSort = new Intl.Collator('fr', { sensitivity: 'base' });

function searchText(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/œ/g, 'oe');
}

function initCatalogue() {
  const catalogue = document.querySelector('[data-catalogue]');
  const grid = catalogue?.querySelector('[data-cards]');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll(':scope > article[data-category][data-title]'));
  const categories = new Set(cards.map((card) => card.dataset.category));
  const indexedCards = cards.map((card) => ({
    card,
    text: searchText([
      card.dataset.title,
      card.dataset.category,
      card.dataset.keywords ?? '',
      card.querySelector('p')?.textContent ?? '',
    ].join(' ')),
  }));
  const form = document.querySelector('[data-search-form]');
  const search = form?.querySelector('[name="q"]');
  const sort = catalogue.querySelector('[data-sort]');
  const defaultSort = sort?.value;
  sort?.closest('[data-sort-control]')?.removeAttribute('hidden');
  const resultCount = catalogue.querySelector('[data-result-count]');
  const empty = catalogue.querySelector('[data-empty]');
  const filterLinks = document.querySelectorAll('a[data-filter]');
  let category = '';
  let query = '';

  function updateResults() {
    const words = searchText(query).split(/\s+/).filter(Boolean);
    let count = 0;
    for (const { card, text } of indexedCards) {
      const matches = (!category || card.dataset.category === category)
        && words.every((word) => text.includes(word));
      card.hidden = !matches;
      if (matches) count += 1;
    }

    for (const link of filterLinks) {
      if (link.dataset.filter === category) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    if (resultCount) resultCount.textContent = `${count} gamme${count > 1 ? 's' : ''}`;
    if (empty) empty.hidden = count !== 0;
  }

  function applySort() {
    const order = [...cards];
    if (sort?.value === 'name-asc') {
      order.sort((a, b) => frenchSort.compare(a.dataset.title, b.dataset.title));
    }
    if (sort?.value === 'name-desc') {
      order.sort((a, b) => frenchSort.compare(b.dataset.title, a.dataset.title));
    }
    grid.append(...order);
  }

  function readLocation() {
    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get('categorie');
    category = categories.has(requestedCategory) ? requestedCategory : '';
    query = params.get('q')?.trim() ?? '';
    if (search) search.value = query;
    updateResults();
  }

  function writeLocation({ jump = false } = {}) {
    const url = new URL(window.location.href);
    if (category) url.searchParams.set('categorie', category);
    else url.searchParams.delete('categorie');
    if (query) url.searchParams.set('q', query);
    else url.searchParams.delete('q');
    if (jump && catalogue.id) url.hash = catalogue.id;

    if (url.href !== window.location.href) {
      if (jump) window.history.pushState(null, '', url);
      else window.history.replaceState(null, '', url);
    }
    if (jump) catalogue.scrollIntoView();
  }

  for (const link of filterLinks) {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      category = categories.has(link.dataset.filter) ? link.dataset.filter : '';
      updateResults();
      writeLocation({ jump: true });
    });
  }

  search?.addEventListener('input', () => {
    query = search.value.trim();
    updateResults();
    writeLocation();
  });
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    query = search?.value.trim() ?? '';
    updateResults();
    writeLocation({ jump: true });
  });
  sort?.addEventListener('change', applySort);

  for (const reset of catalogue.querySelectorAll('[data-reset]')) {
    reset.addEventListener('click', (event) => {
      event.preventDefault();
      category = '';
      query = '';
      if (search) search.value = '';
      if (sort) {
        sort.value = defaultSort;
        applySort();
      }
      updateResults();
      writeLocation();
      if (reset.closest('[data-empty]')) {
        (catalogue.querySelector('[data-sort]') ?? filterLinks[0])?.focus();
      }
    });
  }

  window.addEventListener('popstate', readLocation);
  readLocation();
}

function readSelection() {
  const items = new Map();
  try {
    const saved = JSON.parse(window.localStorage.getItem(selectionStorageKey) ?? '[]');
    if (Array.isArray(saved)) {
      for (const item of saved) {
        if (typeof item?.category === 'string' && typeof item.title === 'string') {
          items.set(item.category, item.title);
        }
      }
    }
  } catch {
    // The drawer can still be used when browser storage is unavailable.
  }
  return items;
}

function initSelection() {
  const dialog = document.querySelector('[data-selection-dialog]');
  if (typeof dialog?.showModal !== 'function') return;

  const list = dialog.querySelector('[data-selection-items]');
  const empty = dialog.querySelector('[data-selection-empty]');
  const link = dialog.querySelector('[data-selection-link]');
  const close = dialog.querySelector('form[method="dialog"] button');
  const counts = document.querySelectorAll('[data-selection-count]');
  const statuses = document.querySelectorAll('[data-selection-status]');
  const cards = document.querySelectorAll('[data-cards] > article[data-category][data-title]');
  let items = readSelection();

  function announce(message) {
    for (const status of statuses) status.textContent = message;
  }

  function remember() {
    try {
      const storedItems = Array.from(items, ([category, title]) => ({ category, title }));
      window.localStorage.setItem(selectionStorageKey, JSON.stringify(storedItems));
    } catch {
      // Keep the current selection available even when it cannot be saved.
    }
  }

  function render() {
    const hasItems = items.size > 0;
    for (const count of counts) count.textContent = String(items.size);
    if (empty) empty.hidden = hasItems;
    if (link) {
      if (hasItems) {
        const message = ['Bonjour NATURISE, je souhaite connaître les produits disponibles dans ces gammes :',
          ...Array.from(items.values(), (title) => `• ${title}`)].join('\n');
        const url = new URL(`https://wa.me/${whatsappNumber}`);
        url.searchParams.set('text', message);
        link.href = url.href;
      } else {
        link.removeAttribute('href');
      }
      link.hidden = !hasItems;
    }

    for (const card of cards) {
      const add = card.querySelector('[data-add]');
      if (!add) continue;
      const selected = items.has(card.dataset.category);
      add.dataset.selected = String(selected);
      add.setAttribute('aria-disabled', String(selected));
      add.setAttribute('aria-label', selected
        ? `Dans ma sélection : ${card.dataset.title}`
        : `Ajouter à ma sélection : ${card.dataset.title}`);
      const label = add.querySelector('[data-add-label]');
      if (label) label.textContent = selected ? 'Dans ma sélection' : 'Ajouter à ma sélection';
    }

    if (!list) return;
    list.replaceChildren();
    for (const [category, title] of items) {
      const row = document.createElement('li');
      const name = document.createElement('span');
      name.textContent = title;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'selection-remove';
      remove.textContent = 'Retirer';
      remove.setAttribute('aria-label', `Retirer ${title} de ma sélection`);
      remove.addEventListener('click', () => {
        const index = Array.from(items.keys()).indexOf(category);
        items.delete(category);
        remember();
        render();
        announce(`${title} a été retiré de votre sélection.`);
        const remaining = list.querySelectorAll('.selection-remove');
        if (remaining.length) remaining[Math.min(index, remaining.length - 1)].focus();
        else close?.focus();
      });
      row.append(name, remove);
      list.append(row);
    }
  }

  for (const opener of document.querySelectorAll('[data-selection-open]')) {
    opener.hidden = false;
    opener.addEventListener('click', () => {
      if (!dialog.open) dialog.showModal();
    });
  }
  for (const card of cards) {
    const add = card.querySelector('[data-add]');
    if (!add) continue;
    add.hidden = false;
    add.addEventListener('click', () => {
      const { category, title } = card.dataset;
      if (items.has(category)) return;
      items.set(category, title);
      remember();
      render();
      announce(`Gamme ajoutée à votre sélection : ${title}.`);
    });
  }
  window.addEventListener('storage', (event) => {
    if (event.key !== selectionStorageKey && event.key !== null) return;
    items = readSelection();
    render();
  });
  render();
}

initCatalogue();
initSelection();
