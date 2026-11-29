const state = { search: '', category: '' };
let latestRequest = 0;

const categoriesEl = document.getElementById('categories');
const listingsEl = document.getElementById('listings');
const statusEl = document.getElementById('status');
const titleEl = document.getElementById('results-title');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search');

const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 });

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function categoryButton(name, label, count) {
  const button = el('button', '', label);
  button.type = 'button';
  button.dataset.category = name;
  button.setAttribute('aria-pressed', String(name === state.category));
  if (count !== undefined) button.append(el('span', 'count', `(${count})`));
  button.addEventListener('click', () => {
    state.category = name;
    for (const other of categoriesEl.children) {
      other.setAttribute('aria-pressed', String(other.dataset.category === name));
    }
    loadListings();
  });
  return button;
}

async function loadCategories() {
  const res = await fetch('/api/categories');
  if (!res.ok) throw new Error('Could not load categories');
  const categories = await res.json();
  const total = categories.reduce((sum, c) => sum + c.count, 0);
  categoriesEl.replaceChildren(
    categoryButton('', 'All', total),
    ...categories.map(c => categoryButton(c.name, c.name, c.count)),
  );
}

function listingCard(listing) {
  const card = el('article', 'card');
  card.append(
    el('h3', '', listing.title),
    el('p', 'price', peso.format(listing.price)),
    el('p', '', listing.category),
    el('p', '', `Seller ${listing.seller} in ${listing.city}`),
    el('p', '', listing.allowsPickup ? 'Delivery or pick up' : 'Delivery only'),
  );
  return card;
}

// Only the newest request updates the page so fast typing never shows old results
async function loadListings() {
  const requestId = ++latestRequest;
  const params = new URLSearchParams();
  if (state.search) params.set('search', state.search);
  if (state.category) params.set('category', state.category);

  titleEl.textContent = state.category || 'All listings';
  statusEl.textContent = 'Loading';

  try {
    const res = await fetch(`/api/listings?${params}`);
    if (!res.ok) throw new Error('Could not load listings');
    const listings = await res.json();
    if (requestId !== latestRequest) return;

    listingsEl.replaceChildren(...listings.map(listingCard));
    const what = state.search ? ` for "${state.search}"` : '';
    statusEl.textContent = listings.length
      ? `${listings.length} listing${listings.length === 1 ? '' : 's'}${what}`
      : `No listings found${what}`;
  } catch (err) {
    if (requestId !== latestRequest) return;
    listingsEl.replaceChildren();
    statusEl.textContent = err.message;
  }
}

let typingTimer;
searchInput.addEventListener('input', () => {
  clearTimeout(typingTimer);
  typingTimer = setTimeout(() => {
    state.search = searchInput.value.trim();
    loadListings();
  }, 300);
});

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  clearTimeout(typingTimer);
  state.search = searchInput.value.trim();
  loadListings();
});

loadCategories().catch(err => {
  categoriesEl.replaceChildren(el('p', 'status', err.message));
});
loadListings();
