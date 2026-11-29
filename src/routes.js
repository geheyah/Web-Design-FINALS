const { Listing, CATEGORIES } = require('./models');

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

// Search text is escaped so it is matched as plain words
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Category names with how many items in each are still for sale
async function getCategories(res) {
  const counts = await Listing.aggregate([
    { $match: { status: 'Available' } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
  ]);
  const byName = Object.fromEntries(counts.map(c => [c._id, c.count]));
  sendJson(res, 200, CATEGORIES.map(name => ({ name, count: byName[name] || 0 })));
}

// Items for sale filtered by search words and category with sellers masked
async function getListings(url, res) {
  const search = (url.searchParams.get('search') || '').trim().slice(0, 100);
  const category = url.searchParams.get('category') || '';

  if (category && !CATEGORIES.includes(category)) {
    sendJson(res, 400, { error: 'Unknown category' });
    return;
  }

  const filter = { status: 'Available' };
  if (category) filter.category = category;
  if (search) {
    const pattern = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ title: pattern }, { description: pattern }];
  }

  const listings = await Listing.find(filter)
    .sort({ createdAt: -1 })
    .limit(100)
    .populate({ path: 'sellerId', populate: { path: 'cityId', select: 'name' } });

  sendJson(res, 200, listings.map(listing => {
    const seller = listing.sellerId.toPublic();
    return {
      _id: listing._id,
      title: listing.title,
      category: listing.category,
      price: listing.price,
      allowsPickup: listing.allowsPickup,
      seller: seller.username,
      city: listing.sellerId.cityId?.name || '',
    };
  }));
}

async function handleApi(req, url, res) {
  if (req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed' });
  } else if (url.pathname === '/api/categories') {
    await getCategories(res);
  } else if (url.pathname === '/api/listings') {
    await getListings(url, res);
  } else {
    sendJson(res, 404, { error: 'Not found' });
  }
}

module.exports = { handleApi };
