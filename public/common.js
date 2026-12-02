const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 });

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function link(href, className, text) {
  const node = el('a', className, text);
  node.href = href;
  return node;
}

async function getJson(path) {
  const res = await fetch(path);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not load the page');
  return data;
}

const itemUrl = id => `item.html?id=${encodeURIComponent(id)}`;
const sellerUrl = id => `seller.html?id=${encodeURIComponent(id)}`;
const pageId = () => new URLSearchParams(location.search).get('id') || '';
const deliveryText = listing => (listing.allowsPickup ? 'Delivery or pick up' : 'Delivery only');

// The title link covers the whole box while the seller link stays on top
function listingCard(listing) {
  const card = el('article', 'card');
  const title = el('h3');
  title.append(link(itemUrl(listing._id), 'card-link', listing.title));
  const seller = el('p', '', 'Seller ');
  seller.append(
    link(sellerUrl(listing.seller._id), 'seller-link', listing.seller.username),
    ` in ${listing.seller.city}`,
  );
  card.append(
    title,
    el('p', 'price', peso.format(listing.price)),
    el('p', '', listing.category),
    seller,
    el('p', '', deliveryText(listing)),
  );
  return card;
}
