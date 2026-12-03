import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CartButton from '../components/CartButton.jsx';
import Icon from '../components/Icon.jsx';
import { SearchBar } from '../components/Header.jsx';
import ListingCard from '../components/ListingCard.jsx';
import { CATEGORIES, browseUrl } from '../categories.js';
import { useFetch, useTitle } from '../api.js';

export default function HomePage() {
  const [text, setText] = useState('');
  const navigate = useNavigate();
  const categoryState = useFetch('/api/categories');
  const listingState = useFetch('/api/listings');
  useTitle('');

  function search() {
    const value = text.trim();
    navigate(value ? `/browse?search=${encodeURIComponent(value)}` : '/browse');
  }

  return (
    <div className="home">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow">BENTARA MARKETPLACE</p>
          <h1 className="hero-title" id="hero-title">Local finds, made easy</h1>
          <p className="hero-description">Discover products from Filipino sellers near you. Browse real listings and find something you love.</p>
          <div className="home-search">
            <SearchBar id="home-search" value={text} onChange={setText} onSubmit={search} />
          </div>
        </div>
      </section>

      <section className="categories-section" aria-labelledby="categories-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE CATEGORIES</p>
            <h2 id="categories-title">Browse by category</h2>
          </div>
          <Link to="/categories" className="text-link">View all categories →</Link>
        </div>
        {categoryState.error && <p className="status" role="alert">{categoryState.error}</p>}
        <nav className="tiles" aria-label="Categories">
          {CATEGORIES.map(category => {
            const count = categoryState.data?.find(item => item.name === category.name)?.count;
            return (
              <Tile
                key={category.name}
                to={browseUrl(category.name)}
                icon={category.icon}
                name={category.name}
                note={count === undefined ? 'Loading listings' : `${count} ${count === 1 ? 'listing' : 'listings'}`}
              />
            );
          })}
        </nav>
      </section>

      <section className="featured-section" aria-labelledby="featured-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FROM THE MARKETPLACE</p>
            <h2 id="featured-title">Latest listings</h2>
          </div>
          <Link to="/browse" className="text-link">Browse all items →</Link>
        </div>
        {listingState.loading && <p className="status" aria-live="polite">Loading listings…</p>}
        {listingState.error && <p className="status" role="alert">{listingState.error}</p>}
        {!listingState.loading && !listingState.error && !listingState.data?.length && (
          <p className="status">There are no items for sale right now.</p>
        )}
        {listingState.data?.length > 0 && (
          <div className="listings">
            {listingState.data.slice(0, 6).map(listing => <ListingCard key={listing._id} listing={listing} />)}
          </div>
        )}
      </section>
    </div>
  );
}

function Tile({ to, icon, name, note }) {
  return (
    <Link to={to} className="tile">
      <Icon name={icon} className="tile-icon" />
      <span className="tile-name">{name}</span>
      <span className="tile-note">{note}</span>
    </Link>
  );
}
