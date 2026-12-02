// Each category has its icon file and a made up count for the home page tiles
export const CATEGORIES = [
  { name: 'Fashion', icon: 'fashion', estimate: '250+' },
  { name: 'Home & Living', icon: 'home', estimate: '200+' },
  { name: 'Food & Drinks', icon: 'food', estimate: '100+' },
  { name: 'Sports & Outdoors', icon: 'sports', estimate: '120+' },
  { name: 'Electronics', icon: 'electronics', estimate: '150+' },
  { name: 'Beauty & Care', icon: 'beauty', estimate: '100+' },
  { name: 'Baby & Kids', icon: 'baby', estimate: '80+' },
  { name: 'Books & Hobbies', icon: 'books', estimate: '90+' },
];

export const ALL_ESTIMATE = '1,000+';

export const iconFor = name => CATEGORIES.find(c => c.name === name)?.icon || 'all';

export const browseUrl = category => (category ? `/browse?category=${encodeURIComponent(category)}` : '/browse');
