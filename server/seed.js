const mongoose = require('mongoose');
const { City, Seller, Customer, Listing, Order, ShippingFee } = require('./models');
const { placeOrder, updateOrderStatus } = require('./orders');
const data = require('./data');

const MODELS = [City, Seller, Customer, Listing, Order, ShippingFee];

// Every pair of cities needs a fee or some customers could never order
function buildShippingFees(cityIds) {
  const names = Object.keys(cityIds);
  const missing = names.flatMap(from => names
    .filter(to => !Number.isInteger(data.feeTable[from]?.[to]))
    .map(to => `${from} to ${to}`));
  if (missing.length) throw new Error(`Missing shipping fees for ${missing.join(', ')}`);

  return names.flatMap(from => names.map(to => ({
    originCityId: cityIds[from],
    destinationCityId: cityIds[to],
    fee: data.feeTable[from][to],
  })));
}

function lookup(map, key, kind) {
  if (!map[key]) throw new Error(`Unknown ${kind} ${key} in server/data.js`);
  return map[key];
}

async function seed() {
  const reset = process.argv.includes('--reset');
  await mongoose.connect(process.env.MONGODB_URI);

  const counts = await Promise.all(MODELS.map(Model => Model.estimatedDocumentCount()));
  if (counts.some(count => count > 0) && !reset) {
    throw new Error('The database already has data so run npm run seed:reset to erase it and start over');
  }

  // Reset only empties these six collections and rebuilds their indexes
  for (const Model of MODELS) {
    await Model.deleteMany({});
    await Model.syncIndexes();
  }

  const cities = await City.insertMany(data.cities);
  const cityIds = Object.fromEntries(cities.map(c => [c.name, c._id]));
  await ShippingFee.insertMany(buildShippingFees(cityIds));

  const withCity = person => {
    const { city, ...rest } = person;
    return { ...rest, cityId: lookup(cityIds, city, 'city') };
  };
  const sellers = await Seller.insertMany(data.sellers.map(withCity));
  const customers = await Customer.insertMany(data.customers.map(withCity));
  const sellerIds = Object.fromEntries(sellers.map(s => [s.username, s._id]));
  const customerIds = Object.fromEntries(customers.map(c => [c.username, c._id]));

  const listings = await Listing.insertMany(data.listings.map(({ seller, ...listing }) => ({
    ...listing,
    sellerId: lookup(sellerIds, seller, 'seller'),
  })));
  const listingIds = Object.fromEntries(listings.map(l => [l.title, l._id]));

  // Sample orders use the same rules as the app so they are always valid
  for (const sample of data.orders) {
    let order = await placeOrder({
      customerId: lookup(customerIds, sample.customer, 'customer'),
      listingId: lookup(listingIds, sample.listing, 'listing'),
      deliveryMethod: sample.method,
    });
    for (const status of sample.steps) {
      order = await updateOrderStatus({
        orderId: order._id,
        sellerId: order.sellerId,
        status,
        pickupLocation: status === 'Ready for Pick Up' ? sample.pickupLocation : undefined,
      });
    }
  }

  console.log('Sample data added');
}

seed()
  .catch(err => {
    console.error(err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
