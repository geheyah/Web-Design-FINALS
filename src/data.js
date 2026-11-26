// All names and prices here are made up sample values
const cities = [
  { name: 'Manila', province: 'Metro Manila' },
  { name: 'Quezon City', province: 'Metro Manila' },
  { name: 'Makati', province: 'Metro Manila' },
  { name: 'Pasig', province: 'Metro Manila' },
];

// Six sample users in total with three sellers and three customers
const sellers = [
  { fullName: 'Maria Santos', username: 'mariasells', city: 'Manila' },
  { fullName: 'Jose Reyes', username: 'joseshop', city: 'Quezon City' },
  { fullName: 'Ana Cruz', username: 'anacruz', city: 'Makati' },
];

const customers = [
  { fullName: 'Juan Dela Cruz', username: 'juandc', city: 'Manila' },
  { fullName: 'Liza Ramos', username: 'lizar', city: 'Quezon City' },
  { fullName: 'Carla Mendoza', username: 'carlam', city: 'Pasig' },
];

// One or two listings per category and every category keeps one item for sale
const listings = [
  { seller: 'mariasells', title: 'Cotton Shirt', category: 'Fashion', price: 200 },
  { seller: 'joseshop', title: 'Denim Jacket', category: 'Fashion', price: 850, allowsPickup: false },
  { seller: 'mariasells', title: 'Bluetooth Speaker', category: 'Electronics', price: 900 },
  { seller: 'joseshop', title: 'Mechanical Keyboard', category: 'Electronics', price: 1500 },
  { seller: 'mariasells', title: 'Desk Lamp', category: 'Home & Living', price: 450 },
  { seller: 'anacruz', title: 'Storage Box', category: 'Home & Living', price: 180 },
  { seller: 'mariasells', title: 'Facial Cleanser', category: 'Beauty & Care', price: 280 },
  { seller: 'anacruz', title: 'Scented Body Lotion', category: 'Beauty & Care', price: 320 },
  { seller: 'anacruz', title: 'Ground Coffee Beans', category: 'Food & Drinks', price: 380 },
  { seller: 'mariasells', title: 'Wooden Toy Blocks', category: 'Baby & Kids', price: 550 },
  { seller: 'anacruz', title: 'Badminton Racket', category: 'Sports & Outdoors', price: 750 },
  { seller: 'joseshop', title: 'Yoga Mat', category: 'Sports & Outdoors', price: 600 },
  { seller: 'mariasells', title: 'Watercolor Paint Set', category: 'Books & Hobbies', price: 420 },
  { seller: 'joseshop', title: 'Jigsaw Puzzle', category: 'Books & Hobbies', price: 350 },
];

// Each order goes through these steps after being placed as Paid
const orders = [
  { customer: 'juandc', listing: 'Mechanical Keyboard', method: 'Delivery', steps: [] },
  { customer: 'lizar', listing: 'Desk Lamp', method: 'Delivery', steps: ['Shipped Out'] },
  { customer: 'carlam', listing: 'Yoga Mat', method: 'Delivery', steps: ['Shipped Out', 'Delivered'] },
  { customer: 'carlam', listing: 'Jigsaw Puzzle', method: 'Pick Up', pickupLocation: 'Mall main entrance', steps: ['Ready for Pick Up'] },
  { customer: 'lizar', listing: 'Cotton Shirt', method: 'Pick Up', pickupLocation: 'Train station exit', steps: ['Ready for Pick Up', 'Delivered'] },
  { customer: 'juandc', listing: 'Bluetooth Speaker', method: 'Delivery', steps: ['Cancelled'] },
  { customer: 'lizar', listing: 'Scented Body Lotion', method: 'Delivery', steps: ['Shipped Out', 'Delivered', 'Refunded'] },
];

// Rows are the seller city and columns are the customer city
const feeTable = {
  'Manila': { 'Manila': 50, 'Quezon City': 80, 'Makati': 70, 'Pasig': 90 },
  'Quezon City': { 'Manila': 80, 'Quezon City': 50, 'Makati': 90, 'Pasig': 75 },
  'Makati': { 'Manila': 70, 'Quezon City': 90, 'Makati': 50, 'Pasig': 65 },
  'Pasig': { 'Manila': 90, 'Quezon City': 75, 'Makati': 65, 'Pasig': 50 },
};

module.exports = { cities, sellers, customers, listings, orders, feeTable };
