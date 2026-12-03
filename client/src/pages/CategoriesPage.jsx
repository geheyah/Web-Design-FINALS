import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { browseUrl, CATEGORIES } from '../categories.js';
import { useFetch, useTitle } from '../api.js';

export default function CategoriesPage() {
  const { data, error, loading } = useFetch('/api/categories');
  useTitle('Categories');

  return (
    <section className="content-page">
      <div className="page-heading">
        <p className="eyebrow">EXPLORE THE MARKETPLACE</p>
        <h1>All categories</h1>
      </div>
      {loading && <p className="status" aria-live="polite">Loading categories…</p>}
      {error && <p className="status" role="alert">{error}</p>}
      <div className="category-list">
        {CATEGORIES.map(category => {
          const count = data?.find(item => item.name === category.name)?.count;
          return (
            <Link className="category-row" to={browseUrl(category.name)} key={category.name}>
              <span className="category-row-icon"><Icon name={category.icon} /></span>
              <span className="category-row-name">{category.name}</span>
              <span className="category-row-count">
                {count === undefined ? '—' : `${count} ${count === 1 ? 'listing' : 'listings'}`}
              </span>
              <span className="category-row-arrow" aria-hidden="true">→</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
