// The address keeps the filters so the back button brings them back
const query = new URLSearchParams(location.search);
const state = { search: (query.get('search') || '').trim(), category: query.get('category') || '' };
let latestRequest = 0;

const categoriesEl = document.getElementById('categories');
const listingsEl = document.getElementById('listings');
const statusEl = document.getElementById('status');
const titleEl = document.getElementById('results-title');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search');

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
  const categories = await getJson('/api/categories');
  const total = categories.reduce((sum, c) => sum + c.count, 0);
  categoriesEl.replaceChildren(
    categoryButton('', 'All', total),
    ...categories.map(c => categoryButton(c.name, c.name, c.count)),
  );
}

// Only the newest request updates the page so fast typing never shows old results
async function loadListings() {
  const requestId = ++latestRequest;
  const params = new URLSearchParams();
  if (state.search) params.set('search', state.search);
  if (state.category) params.set('category', state.category);

  history.replaceState(null, '', params.size ? `/?${params}` : '/');
  titleEl.textContent = state.category || 'All listings';
  statusEl.textContent = 'Loading';

  try {
    const listings = await getJson(`/api/listings?${params}`);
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

searchInput.value = state.search;
loadCategories().catch(err => {
  categoriesEl.replaceChildren(el('p', 'status', err.message));
});
loadListings();
