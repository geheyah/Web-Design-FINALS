const { Seller, Listing, Order, ShippingFee, CATEGORIES } = require('./models');
const { handleStaticApi } = require('./static-routes');

const ID_PATTERN = /^[a-f0-9]{24}$/i;
const withSeller = { path: 'sellerId', populate: { path: 'cityId', select: 'name' } };

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

// Search text is escaped so it is matched as plain words
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Only masked names and the city ever leave the server
function sellerView(seller) {
  const { _id, name, username } = seller.toPublic();
  return { _id, name, username, city: seller.cityId?.name || '' };
}

function listingView(listing, seller) {
  return {
    _id: listing._id,
    title: listing.title,
    category: listing.category,
    price: listing.price,
    allowsPickup: listing.allowsPickup,
    seller: sellerView(seller),
  };
}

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
    .populate(withSeller);

  sendJson(res, 200, listings
    .filter(listing => listing.sellerId)
    .map(listing => listingView(listing, listing.sellerId)));
}

// One item with the fixed shipping fee from the seller city to every city
async function getListing(id, res) {
  const listing = ID_PATTERN.test(id)
    ? await Listing.findOne({ _id: id, status: { $ne: 'Hidden' } }).populate(withSeller)
    : null;
  if (!listing || !listing.sellerId) {
    sendJson(res, 404, { error: 'Item not found' });
    return;
  }

  const fees = await ShippingFee.find({ originCityId: listing.sellerId.cityId?._id })
    .populate('destinationCityId', 'name')
    .sort({ fee: 1 });

  sendJson(res, 200, {
    ...listingView(listing, listing.sellerId),
    description: listing.description,
    status: listing.status,
    shippingFees: fees
      .filter(rate => rate.destinationCityId)
      .map(rate => ({ city: rate.destinationCityId.name, fee: rate.fee })),
  });
}

// A seller profile with items for sale and how many orders were delivered
async function getSeller(id, res) {
  const seller = ID_PATTERN.test(id) ? await Seller.findById(id).populate('cityId', 'name') : null;
  if (!seller) {
    sendJson(res, 404, { error: 'Seller not found' });
    return;
  }

  const [listings, delivered] = await Promise.all([
    Listing.find({ sellerId: seller._id, status: 'Available' }).sort({ createdAt: -1 }).limit(100),
    Order.countDocuments({ sellerId: seller._id, status: 'Delivered' }),
  ]);

  sendJson(res, 200, {
    ...sellerView(seller),
    memberSince: seller.createdAt,
    delivered,
    listings: listings.map(listing => listingView(listing, seller)),
  });
}

async function handleApi(req, url, res) {
  if (!process.env.MONGODB_URI) {
    handleStaticApi(req, url, res);
    return;
  }

  const [, , resource, id, extra] = url.pathname.split('/');

  if (req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed' });
  } else if (url.pathname === '/api/categories') {
    await getCategories(res);
  } else if (url.pathname === '/api/listings') {
    await getListings(url, res);
  } else if (resource === 'listings' && id && extra === undefined) {
    await getListing(id, res);
  } else if (resource === 'sellers' && id && extra === undefined) {
    await getSeller(id, res);
  } else {
    sendJson(res, 404, { error: 'Not found' });
  }
}

module.exports = { handleApi };
