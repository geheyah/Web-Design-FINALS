// All names and prices here are made up sample values
const sellers = [
  { fullName: 'Maria Santos', username: 'mariasells', city: 'Manila' },
  { fullName: 'Jose Reyes', username: 'joseshop', city: 'Quezon City' },
  { fullName: 'Ana Cruz', username: 'anacruz', city: 'Makati' },
  { fullName: 'Paolo Garcia', username: 'paologoods', city: 'Pasig' },
];

const customers = [
  { fullName: 'Juan Dela Cruz', username: 'juandc', city: 'Manila' },
  { fullName: 'Liza Ramos', username: 'lizar', city: 'Quezon City' },
  { fullName: 'Mark Villanueva', username: 'markv', city: 'Makati' },
  { fullName: 'Carla Mendoza', username: 'carlam', city: 'Pasig' },
  { fullName: 'Ryan Bautista', username: 'ryanb', city: 'Quezon City' },
];

const listings = [
  { seller: 'mariasells', title: 'Wireless Mouse', category: 'Electronics', price: 350 },
  { seller: 'joseshop', title: 'Mechanical Keyboard', category: 'Electronics', price: 1500 },
  { seller: 'anacruz', title: 'Bluetooth Speaker', category: 'Electronics', price: 900 },
  { seller: 'paologoods', title: 'Phone Charger', category: 'Electronics', price: 250 },
  { seller: 'mariasells', title: 'Cotton Shirt', category: 'Clothing', price: 200 },
  { seller: 'joseshop', title: 'Denim Jacket', category: 'Clothing', price: 850 },
  { seller: 'anacruz', title: 'Running Shorts', category: 'Clothing', price: 300 },
  { seller: 'paologoods', title: 'Hoodie', category: 'Clothing', price: 650 },
  { seller: 'mariasells', title: 'Desk Lamp', category: 'Home', price: 450 },
  { seller: 'joseshop', title: 'Storage Box', category: 'Home', price: 180 },
  { seller: 'anacruz', title: 'Electric Kettle', category: 'Home', price: 700 },
  { seller: 'paologoods', title: 'Throw Pillow', category: 'Home', price: 220 },
];

// Each order covers one status
const orders = [
  { customer: 'juandc', listing: 'Mechanical Keyboard', status: 'Paid' },
  { customer: 'lizar', listing: 'Desk Lamp', status: 'Shipped Out' },
  { customer: 'markv', listing: 'Hoodie', status: 'Delivered' },
  { customer: 'carlam', listing: 'Bluetooth Speaker', status: 'Cancelled' },
  { customer: 'ryanb', listing: 'Storage Box', status: 'Refunded' },
];

// Rows are the seller city and columns are the customer city
const feeTable = {
  'Manila': { 'Manila': 50, 'Quezon City': 80, 'Makati': 70, 'Pasig': 90 },
  'Quezon City': { 'Manila': 80, 'Quezon City': 50, 'Makati': 90, 'Pasig': 75 },
  'Makati': { 'Manila': 70, 'Quezon City': 90, 'Makati': 50, 'Pasig': 65 },
  'Pasig': { 'Manila': 90, 'Quezon City': 75, 'Makati': 65, 'Pasig': 50 },
};

const shippingFees = Object.entries(feeTable).flatMap(([originCity, row]) =>
  Object.entries(row).map(([destinationCity, fee]) => ({ originCity, destinationCity, fee }))
);

module.exports = { sellers, customers, listings, orders, shippingFees };
