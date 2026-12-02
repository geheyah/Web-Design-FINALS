import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Icon from './Icon.jsx';
import CartButton from './CartButton.jsx';
import Logo from './Logo.jsx';

// The small header on every page except home with the logo a home button the search bar and the cart
export default function Header() {
  const [params] = useSearchParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onBrowse = pathname === '/browse';
  const urlSearch = onBrowse ? params.get('search') || '' : '';
  const [text, setText] = useState(urlSearch);

  // Keep the box in step when the address changes such as with the back button
  useEffect(() => {
    setText(urlSearch);
  }, [urlSearch]);

  function goToResults(value) {
    const next = new URLSearchParams(onBrowse ? params : undefined);
    if (value.trim()) next.set('search', value.trim());
    else next.delete('search');
    const query = next.toString();
    navigate(query ? `/browse?${query}` : '/browse', { replace: onBrowse });
  }

  // On the results page typing filters after a short pause so every key press does not hit the server
  useEffect(() => {
    if (!onBrowse || text.trim() === urlSearch.trim()) return undefined;
    const timer = setTimeout(() => goToResults(text), 300);
    return () => clearTimeout(timer);
  });

  return (
    <header className="top">
      <Logo />
      <div className="top-actions">
        <Link to="/" className="icon-button" aria-label="Home">
          <Icon name="house" />
        </Link>
        <SearchBar
          value={text}
          onChange={setText}
          onSubmit={() => goToResults(text)}
        />
        <CartButton />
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
        <Icon name="search" />
      </button>
    </form>
  );
}
