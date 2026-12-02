const mongoose = require('mongoose');
const { Seller, Customer, Listing, Order, ShippingFee, DELIVERY_METHODS } = require('./models');

// Only the customer and listing come from the user so prices and fees cannot be faked
async function placeOrder({ customerId, listingId, deliveryMethod }) {
  if (!DELIVERY_METHODS.includes(deliveryMethod)) {
    throw new Error(`Delivery method must be one of ${DELIVERY_METHODS.join(', ')}`);
  }

  return mongoose.connection.transaction(async session => {
    const customer = await Customer.findById(customerId).session(session);
    if (!customer) throw new Error('Customer not found');

    // Claiming the listing in one step stops two people buying the same item
    const listing = await Listing.findOneAndUpdate(
      { _id: listingId, status: 'Available' },
      { status: 'Sold' },
      { returnDocument: 'after', session },
    );
    if (!listing) throw new Error('This item is no longer available');
    if (deliveryMethod === 'Pick Up' && !listing.allowsPickup) {
      throw new Error('The seller does not offer pick up for this item');
    }

    const seller = await Seller.findById(listing.sellerId).session(session);
    if (!seller) throw new Error('Seller not found');

    let shippingFee = 0;
    if (deliveryMethod === 'Delivery') {
      const rate = await ShippingFee.findOne({
        originCityId: seller.cityId,
        destinationCityId: customer.cityId,
      }).session(session);
      if (!rate) throw new Error('There is no shipping rate between these cities yet');
      shippingFee = rate.fee;
    }

    const [order] = await Order.create([{
      customerId: customer._id,
      sellerId: seller._id,
      listingId: listing._id,
      itemTitle: listing.title,
      itemPrice: listing.price,
      originCityId: seller.cityId,
      destinationCityId: customer.cityId,
      deliveryMethod,
      shippingFee,
      total: listing.price + shippingFee,
    }], { session });

    return order;
  });
}

// Sellers move their own orders forward and cancelling puts the item back on sale
async function updateOrderStatus({ orderId, sellerId, status, pickupLocation }) {
  return mongoose.connection.transaction(async session => {
    const order = await Order.findOne({ _id: orderId, sellerId }).session(session);
    if (!order) throw new Error('Order not found for this seller');

    if (pickupLocation !== undefined) order.pickupLocation = pickupLocation;
    order.status = status;
    await order.save({ session });

    if (status === 'Cancelled') {
      await Listing.updateOne(
        { _id: order.listingId, status: 'Sold' },
        { status: 'Available' },
        { session },
      );
    }

    return order;
  });
}

module.exports = { placeOrder, updateOrderStatus };
