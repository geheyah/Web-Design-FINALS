const mongoose = require('mongoose');
const { Seller, Customer, Listing, Order, ShippingFee } = require('./models');
const data = require('./data');

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);

  // Running this again erases these five collections before refilling them
  for (const Model of [Seller, Customer, Listing, Order, ShippingFee]) {
    await Model.init();
    await Model.deleteMany({});
  }

  await ShippingFee.insertMany(data.shippingFees);
  const sellers = await Seller.insertMany(data.sellers);
  const customers = await Customer.insertMany(data.customers);

  const listings = await Listing.insertMany(data.listings.map(({ seller, ...listing }) => ({
    ...listing,
    sellerId: sellers.find(s => s.username === seller)._id,
  })));

  for (const order of data.orders) {
    const customer = customers.find(c => c.username === order.customer);
    const listing = listings.find(l => l.title === order.listing);
    const seller = sellers.find(s => s._id.equals(listing.sellerId));

    // The fee depends on the seller city and the customer city
    const rate = await ShippingFee.findOne({
      originCity: seller.city,
      destinationCity: customer.city,
    });
    if (!rate) throw new Error(`No shipping rate from ${seller.city} to ${customer.city}`);

    await Order.create({
      customerId: customer._id,
      sellerId: seller._id,
      listingId: listing._id,
      itemPrice: listing.price,
      shippingFee: rate.fee,
      status: order.status,
    });
  }

  console.log('Sample data added');
}

seed()
  .catch(err => {
    console.error(err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
