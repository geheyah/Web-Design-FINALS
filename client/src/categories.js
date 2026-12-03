// Category names and icon files match the API's category values.
export const CATEGORIES = [
  { name: 'Fashion', icon: 'fashion' },
  { name: 'Home & Living', icon: 'home' },
  { name: 'Food & Drinks', icon: 'food' },
  { name: 'Sports & Outdoors', icon: 'sports' },
  { name: 'Electronics', icon: 'electronics' },
  { name: 'Beauty & Care', icon: 'beauty' },
  { name: 'Baby & Kids', icon: 'baby' },
  { name: 'Books & Hobbies', icon: 'books' },
];

export const iconFor = name => CATEGORIES.find(c => c.name === name)?.icon || 'all';

export const browseUrl = category => (category ? `/browse?category=${encodeURIComponent(category)}` : '/browse');
