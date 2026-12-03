const { createHash } = require('crypto');
const { CATEGORIES } = require('./models');
const data = require('./data');

const ID_PATTERN = /^[a-f0-9]{24}$/i;
const sellerByUsername = new Map(data.sellers.map(seller => [seller.username, seller]));
const listingByTitle = new Map(data.listings.map(listing => [listing.title, listing]));
const sellerId = username => stableId('seller', username);
const listingId = title => stableId('listing', title);

function stableId(type, key) {
  return createHash('sha256').update(`${type}:${key}`).digest('hex').slice(0, 24);
}

function sendJson(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(value));
}

function maskedWord(word) {
  return word[0] + '*'.repeat(Math.max(word.length - 1, 3));
}

function sellerView(seller) {
  return {
    _id: sellerId(seller.username),
    name: seller.fullName.split(/\s+/).map(maskedWord).join(' '),
    username: maskedWord(seller.username),
    city: seller.city,
  };
}

function listingView(listing) {
  const seller = sellerByUsername.get(listing.seller);
  if (!seller) throw new Error(`Unknown seller ${listing.seller} in server/data.js`);

  return {
    _id: listingId(listing.title),
    title: listing.title,
    category: listing.category,
    price: listing.price,
    allowsPickup: listing.allowsPickup !== false,
    seller: sellerView(seller),
  };
}

function getCategories(res) {
  const counts = new Map(CATEGORIES.map(category => [category, 0]));
  for (const listing of data.listings) {
    counts.set(listing.category, (counts.get(listing.category) || 0) + 1);
  }
  sendJson(res, 200, CATEGORIES.map(name => ({ name, count: counts.get(name) })));
}

function getListings(url, res) {
  const search = (url.searchParams.get('search') || '').trim().slice(0, 100).toLowerCase();
  const category = url.searchParams.get('category') || '';

  if (category && !CATEGORIES.includes(category)) {
    sendJson(res, 400, { error: 'Unknown category' });
    return;
  }

  const listings = data.listings.filter(listing => {
    if (category && listing.category !== category) return false;
    return !search || `${listing.title} ${listing.description || ''}`.toLowerCase().includes(search);
  });

  sendJson(res, 200, listings.slice(0, 100).map(listingView));
}

function getListing(id, res) {
  const listing = [...listingByTitle.values()].find(item => listingId(item.title) === id);
  if (!listing) {
    sendJson(res, 404, { error: 'Item not found' });
    return;
  }

  const seller = sellerByUsername.get(listing.seller);
  const fees = data.feeTable[seller.city] || {};
  sendJson(res, 200, {
    ...listingView(listing),
    description: listing.description || '',
    status: 'Available',
    shippingFees: Object.entries(fees)
      .map(([city, fee]) => ({ city, fee }))
      .sort((a, b) => a.fee - b.fee),
  });
}

function getSeller(id, res) {
  const seller = data.sellers.find(person => sellerId(person.username) === id);
  if (!seller) {
    sendJson(res, 404, { error: 'Seller not found' });
    return;
  }

  const listings = data.listings.filter(listing => listing.seller === seller.username);
  const listingTitles = new Set(listings.map(listing => listing.title));
  const delivered = data.orders.filter(order => (
    listingTitles.has(order.listing) && order.steps[order.steps.length - 1] === 'Delivered'
  )).length;

  sendJson(res, 200, {
    ...sellerView(seller),
    memberSince: null,
    delivered,
    listings: listings.map(listingView),
  });
}

function handleStaticApi(req, url, res) {
  const [, , resource, id, extra] = url.pathname.split('/');

  if (req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed' });
  } else if (url.pathname === '/api/categories') {
    getCategories(res);
  } else if (url.pathname === '/api/listings') {
    getListings(url, res);
  } else if (resource === 'listings' && id && extra === undefined && ID_PATTERN.test(id)) {
    getListing(id, res);
  } else if (resource === 'sellers' && id && extra === undefined && ID_PATTERN.test(id)) {
    getSeller(id, res);
  } else {
    sendJson(res, 404, { error: 'Not found' });
  }
}

module.exports = { handleStaticApi };
