const statusEl = document.getElementById('status');
const profileEl = document.getElementById('profile');
const listingsEl = document.getElementById('listings');
const listingsTitleEl = document.getElementById('listings-title');

async function loadSeller() {
  const seller = await getJson(`/api/sellers/${encodeURIComponent(pageId())}`);
  const since = new Date(seller.memberSince).toLocaleDateString('en-PH', { month: 'long', year: 'numeric' });
  document.title = `${seller.name} | Benta-ra!`;
  statusEl.remove();

  profileEl.append(
    el('h2', '', seller.name),
    el('p', '', `Username ${seller.username}`),
    el('p', '', `Located in ${seller.city}`),
    el('p', '', `Member since ${since}`),
    el('p', '', `${seller.delivered} completed order${seller.delivered === 1 ? '' : 's'}`),
  );
  profileEl.hidden = false;

  listingsTitleEl.textContent = `Items for sale (${seller.listings.length})`;
  listingsTitleEl.hidden = false;
  listingsEl.replaceChildren(...seller.listings.map(listingCard));
}

loadSeller().catch(err => {
  statusEl.textContent = err.message;
});
