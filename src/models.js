const { Schema, model } = require('mongoose');

// Change these lists to match the cities and categories you support
const CITIES = ['Manila', 'Quezon City', 'Makati', 'Pasig'];
const CATEGORIES = ['Electronics', 'Clothing', 'Home'];
const STATUSES = ['Paid', 'Shipped Out', 'Delivered', 'Cancelled', 'Refunded'];

const text = { type: String, required: true };
const city = { ...text, enum: CITIES };
const money = { type: Number, required: true, min: 0 };
const ref = name => ({ type: Schema.Types.ObjectId, ref: name, required: true });

const person = { fullName: text, username: { ...text, unique: true }, city };

const sellerSchema = new Schema(person);
const customerSchema = new Schema(person);

const listingSchema = new Schema({
  sellerId: ref('Seller'),
  title: text,
  category: { ...text, enum: CATEGORIES },
  price: money,
});

// The order keeps its own copy of the price and shipping fee
const orderSchema = new Schema({
  customerId: ref('Customer'),
  sellerId: ref('Seller'),
  listingId: ref('Listing'),
  itemPrice: money,
  shippingFee: money,
  status: { ...text, enum: STATUSES, default: 'Paid' },
}, { timestamps: true });

const shippingFeeSchema = new Schema({
  originCity: city,
  destinationCity: city,
  fee: money,
});

// Each pair of cities can only have one fee
shippingFeeSchema.index({ originCity: 1, destinationCity: 1 }, { unique: true });

module.exports = {
  CITIES,
  CATEGORIES,
  STATUSES,
  Seller: model('Seller', sellerSchema),
  Customer: model('Customer', customerSchema),
  Listing: model('Listing', listingSchema),
  Order: model('Order', orderSchema),
  ShippingFee: model('ShippingFee', shippingFeeSchema),
};
