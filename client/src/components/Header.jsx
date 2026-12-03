import { Link, useLocation } from 'react-router-dom';
import CartButton from './CartButton.jsx';
import Logo from './Logo.jsx';

export default function Header() {
  const { pathname } = useLocation();
  const active = pathname.startsWith('/items/') || pathname.startsWith('/sellers/')
    ? '/browse'
    : pathname;

  return (
    <header className="site-header">
      <Logo />
      <nav className="primary-nav" aria-label="Main navigation">
        {[
          ['/', 'Home'],
          ['/browse', 'Browse'],
          ['/categories', 'Categories'],
          ['/sell', 'Sell Items'],
        ].map(([to, label]) => (
          <Link key={to} to={to} className={active === to ? 'active' : ''} aria-current={active === to ? 'page' : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <CartButton />
        <Link to="/profile" className={`profile-link ${active === '/profile' ? 'active' : ''}`} aria-label="Your profile">
          <img src="/assets/profile-circle.svg" alt="" />
        </Link>
      </div>
    </header>
  );
}

export function SearchBar({ value, onChange, onSubmit, id = 'search' }) {
  return (
    <form
      className="search"
      role="search"
      onSubmit={event => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <label htmlFor={id} className="hidden">Search listings</label>
      <input
        id={id}
        type="search"
        placeholder="Search"
        autoComplete="off"
        maxLength={100}
        value={value}
        onChange={event => onChange(event.target.value)}
      />
      <button type="submit" aria-label="Search">
        <img src="/assets/search-svgrepo-com.svg" alt="" />
      </button>
    </form>
  );
}
