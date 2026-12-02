const mongoose = require('mongoose');
const { Schema, model } = mongoose;

// Updates are checked by the same rules as new records
mongoose.set('runValidators', true);

// These names must match the category cards on the browse page exactly
const CATEGORIES = [
  'Fashion',
  'Electronics',
  'Home & Living',
  'Beauty & Care',
  'Food & Drinks',
  'Baby & Kids',
  'Sports & Outdoors',
  'Books & Hobbies',
];
const LISTING_STATUSES = ['Available', 'Sold', 'Hidden'];
const DELIVERY_METHODS = ['Delivery', 'Pick Up'];
const ORDER_STATUSES = ['Paid', 'Shipped Out', 'Ready for Pick Up', 'Delivered', 'Cancelled', 'Refunded'];

// Each status lists what it can change into for each delivery method
const NEXT_STATUS = {
  'Delivery': {
    'Paid': ['Shipped Out', 'Cancelled'],
    'Shipped Out': ['Delivered'],
    'Delivered': ['Refunded'],
    'Cancelled': ['Refunded'],
    'Refunded': [],
  },
  'Pick Up': {
    'Paid': ['Ready for Pick Up', 'Cancelled'],
    'Ready for Pick Up': ['Delivered', 'Cancelled'],
    'Delivered': ['Refunded'],
    'Cancelled': ['Refunded'],
    'Refunded': [],
  },
};

const text = { type: String, required: true, trim: true };
const ref = name => ({ type: Schema.Types.ObjectId, ref: name, required: true });
const pesos = min => ({
  type: Number,
  required: true,
  min,
  validate: { validator: Number.isInteger, message: '{PATH} must be in whole pesos' },
});
const fixed = field => ({ ...field, immutable: true });

const citySchema = new Schema({
  name: { ...text, maxlength: 60 },
  province: { ...text, maxlength: 60 },
});

// The same city name can exist in different provinces
citySchema.index({ name: 1, province: 1 }, { unique: true });

const maskWord = word => word[0] + '*'.repeat(Math.max(word.length - 1, 3));

function personSchema() {
  const schema = new Schema({
    fullName: { ...text, maxlength: 100 },
    username: {
      ...text,
      lowercase: true,
      unique: true,
      match: [/^[a-z0-9_]{3,20}$/, 'Username must be 3 to 20 letters numbers or underscores'],
    },
    cityId: ref('City'),
  }, { timestamps: true });

  // Other users only ever see this masked version of a person
  schema.methods.toPublic = function toPublic() {
    return {
      _id: this._id,
      name: this.fullName.split(/\s+/).map(maskWord).join(' '),
      username: maskWord(this.username),
      cityId: this.cityId,
    };
  };

  return schema;
}

const listingSchema = new Schema({
  sellerId: fixed(ref('Seller')),
  title: { ...text, maxlength: 100 },
  description: { type: String, trim: true, maxlength: 1000, default: '' },
  category: { ...text, enum: CATEGORIES },
  price: pesos(1),
  imageUrls: {
    type: [{ type: String, trim: true }],
    validate: { validator: urls => urls.length <= 5, message: 'A listing can have up to 5 images' },
  },
  allowsPickup: { type: Boolean, default: true },
  status: { ...text, enum: LISTING_STATUSES, default: 'Available' },
}, { timestamps: true });

listingSchema.index({ category: 1, status: 1 });
listingSchema.index({ sellerId: 1, status: 1 });

// The order copies item and city details so old orders stay correct after edits
const orderSchema = new Schema({
  customerId: fixed(ref('Customer')),
  sellerId: fixed(ref('Seller')),
  listingId: fixed(ref('Listing')),
  itemTitle: fixed(text),
  itemPrice: fixed(pesos(1)),
  originCityId: fixed(ref('City')),
  destinationCityId: fixed(ref('City')),
  deliveryMethod: fixed({ ...text, enum: DELIVERY_METHODS }),
  shippingFee: fixed(pesos(0)),
  total: fixed(pesos(1)),
  pickupLocation: { type: String, trim: true, maxlength: 200 },
  status: { ...text, enum: ORDER_STATUSES, default: 'Paid' },
  statusHistory: [{
    _id: false,
    status: { ...text, enum: ORDER_STATUSES },
    at: { type: Date, default: Date.now },
  }],
}, { timestamps: true });

orderSchema.index({ customerId: 1, createdAt: -1 });
orderSchema.index({ sellerId: 1, status: 1 });

// Remember the saved status so the next change can be checked against it
orderSchema.post('init', function rememberStatus() {
  this.$locals.savedStatus = this.status;
});

orderSchema.pre('validate', function checkOrder() {
  const isPickup = this.deliveryMethod === 'Pick Up';

  if (isPickup && this.shippingFee !== 0) {
    this.invalidate('shippingFee', 'Pick up orders have no shipping fee');
  }
  if (!isPickup && this.pickupLocation) {
    this.invalidate('pickupLocation', 'Only pick up orders have a pickup location');
  }
  if (this.status === 'Ready for Pick Up' && !this.pickupLocation) {
    this.invalidate('pickupLocation', 'Set a pickup location before marking it ready');
  }
  if (this.total !== this.itemPrice + this.shippingFee) {
    this.invalidate('total', 'Total must be the item price plus the shipping fee');
  }

  if (this.isNew) {
    if (this.status !== 'Paid') this.invalidate('status', 'New orders must start as Paid');
  } else if (this.isModified('status')) {
    const from = this.$locals.savedStatus;
    const allowed = NEXT_STATUS[this.deliveryMethod]?.[from] || [];
    if (!allowed.includes(this.status)) {
      this.invalidate('status', `A ${this.deliveryMethod} order cannot go from ${from} to ${this.status}`);
    }
  }
});

orderSchema.pre('save', function recordStatus() {
  if (this.isNew || this.isModified('status')) {
    this.statusHistory.push({ status: this.status });
  }
});

orderSchema.post('save', function rememberSavedStatus() {
  this.$locals.savedStatus = this.status;
});

// Status changes must go through save so the rules above always run
const bulkWrites = ['updateOne', 'updateMany', 'findOneAndUpdate', 'replaceOne', 'findOneAndReplace'];
orderSchema.pre(bulkWrites, function blockStatusEdits() {
  const update = this.getUpdate() || {};
  const parts = [update, update.$set, update.$unset, update.$setOnInsert, update.$push, update.$rename];
  const fields = parts.filter(Boolean).flatMap(Object.keys);
  if (fields.some(f => f === 'status' || f.startsWith('statusHistory'))) {
    throw new Error('Change order status with updateOrderStatus in server/orders.js');
  }
});

const shippingFeeSchema = new Schema({
  originCityId: ref('City'),
  destinationCityId: ref('City'),
  fee: pesos(0),
});

// Each pair of cities can only have one fee
shippingFeeSchema.index({ originCityId: 1, destinationCityId: 1 }, { unique: true });

module.exports = {
  CATEGORIES,
  LISTING_STATUSES,
  DELIVERY_METHODS,
  ORDER_STATUSES,
  NEXT_STATUS,
  City: model('City', citySchema),
  Seller: model('Seller', personSchema()),
  Customer: model('Customer', personSchema()),
  Listing: model('Listing', listingSchema),
  Order: model('Order', orderSchema),
  ShippingFee: model('ShippingFee', shippingFeeSchema),
};
