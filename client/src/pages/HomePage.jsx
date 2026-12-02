import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CartButton from '../components/CartButton.jsx';
import Icon from '../components/Icon.jsx';
import { SearchBar } from '../components/Header.jsx';
import { ALL_ESTIMATE, CATEGORIES, browseUrl } from '../categories.js';
import { useTitle } from '../api.js';

// The home page is only the logo the search bar and one big tile per category
export default function HomePage() {
  const [text, setText] = useState('');
  const navigate = useNavigate();
  useTitle('');

  function search() {
    const value = text.trim();
    navigate(value ? `/browse?search=${encodeURIComponent(value)}` : '/browse');
  }

  return (
    <div className="home">
      <CartButton className="home-cart" />
      <h1 className="home-logo">
        <img src="/logo.png" alt="Bentara, local finds made easy" width="1270" height="311" />
      </h1>

      <div className="home-search">
        <label htmlFor="home-search" className="home-search-label">Search</label>
        <SearchBar id="home-search" value={text} onChange={setText} onSubmit={search} />
      </div>

      <nav className="tiles" aria-label="Categories">
        <Tile to={browseUrl('')} icon="all" name="All" note={`${ALL_ESTIMATE} items`} className="tile-all" />
        {CATEGORIES.map(category => (
          <Tile
            key={category.name}
            to={browseUrl(category.name)}
            icon={category.icon}
            name={category.name}
            note={`${category.estimate} items in this category`}
          />
        ))}
      </nav>
    </div>
  );
}

function Tile({ to, icon, name, note, className = '' }) {
  return (
    <Link to={to} className={`tile ${className}`}>
      <Icon name={icon} className="tile-icon" />
      <span className="tile-name">{name}</span>
      <span className="tile-note">{note}</span>
    </Link>
  );
}
