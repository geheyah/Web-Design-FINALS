// All names and prices here are made up sample values
const cities = [
  { name: 'Manila', province: 'Metro Manila' },
  { name: 'Quezon City', province: 'Metro Manila' },
  { name: 'Makati', province: 'Metro Manila' },
  { name: 'Pasig', province: 'Metro Manila' },
];

// Five sample users in total with two sellers and three customers
const sellers = [
  { fullName: 'Maria Santos', username: 'mariasells', city: 'Manila' },
  { fullName: 'Jose Reyes', username: 'joseshop', city: 'Quezon City' },
];

const customers = [
  { fullName: 'Juan Dela Cruz', username: 'juandc', city: 'Manila' },
  { fullName: 'Liza Ramos', username: 'lizar', city: 'Quezon City' },
  { fullName: 'Carla Mendoza', username: 'carlam', city: 'Pasig' },
];

const listings = [
  { seller: 'mariasells', title: 'Wireless Mouse', category: 'Electronics', price: 350 },
  { seller: 'joseshop', title: 'Mechanical Keyboard', category: 'Electronics', price: 1500 },
  { seller: 'mariasells', title: 'Bluetooth Speaker', category: 'Electronics', price: 900 },
  { seller: 'joseshop', title: 'Phone Charger', category: 'Electronics', price: 250 },
  { seller: 'mariasells', title: 'Cotton Shirt', category: 'Clothing', price: 200 },
  { seller: 'joseshop', title: 'Denim Jacket', category: 'Clothing', price: 850, allowsPickup: false },
  { seller: 'mariasells', title: 'Running Shorts', category: 'Clothing', price: 300 },
  { seller: 'joseshop', title: 'Hoodie', category: 'Clothing', price: 650 },
  { seller: 'mariasells', title: 'Desk Lamp', category: 'Home', price: 450 },
  { seller: 'joseshop', title: 'Storage Box', category: 'Home', price: 180 },
  { seller: 'mariasells', title: 'Electric Kettle', category: 'Home', price: 700 },
  { seller: 'joseshop', title: 'Throw Pillow', category: 'Home', price: 220 },
];

// Each order goes through these steps after being placed as Paid
const orders = [
  { customer: 'juandc', listing: 'Mechanical Keyboard', method: 'Delivery', steps: [] },
  { customer: 'lizar', listing: 'Desk Lamp', method: 'Delivery', steps: ['Shipped Out'] },
  { customer: 'carlam', listing: 'Hoodie', method: 'Delivery', steps: ['Shipped Out', 'Delivered'] },
  { customer: 'carlam', listing: 'Phone Charger', method: 'Pick Up', pickupLocation: 'Mall main entrance', steps: ['Ready for Pick Up'] },
  { customer: 'lizar', listing: 'Running Shorts', method: 'Pick Up', pickupLocation: 'Train station exit', steps: ['Ready for Pick Up', 'Delivered'] },
  { customer: 'juandc', listing: 'Bluetooth Speaker', method: 'Delivery', steps: ['Cancelled'] },
  { customer: 'lizar', listing: 'Storage Box', method: 'Delivery', steps: ['Shipped Out', 'Delivered', 'Refunded'] },
];

// Rows are the seller city and columns are the customer city
const feeTable = {
  'Manila': { 'Manila': 50, 'Quezon City': 80, 'Makati': 70, 'Pasig': 90 },
  'Quezon City': { 'Manila': 80, 'Quezon City': 50, 'Makati': 90, 'Pasig': 75 },
  'Makati': { 'Manila': 70, 'Quezon City': 90, 'Makati': 50, 'Pasig': 65 },
  'Pasig': { 'Manila': 90, 'Quezon City': 75, 'Makati': 65, 'Pasig': 50 },
};

module.exports = { cities, sellers, customers, listings, orders, feeTable };
