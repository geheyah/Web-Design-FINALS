import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import ListingCard from '../components/ListingCard.jsx';
import { SearchBar } from '../components/Header.jsx';
import { CATEGORIES } from '../categories.js';
import { useFetch, useTitle } from '../api.js';

// The address holds the search and category so the back button and shared links keep the filters
export default function BrowsePage() {
  const [params, setParams] = useSearchParams();
  const search = params.get('search') || '';
  const category = params.get('category') || '';
  const [text, setText] = useState(search);
  const listings = useFetch(`/api/listings?${params}`);
  useTitle(category || (search ? `Search ${search}` : 'All listings'));

  useEffect(() => {
    setText(search);
  }, [search]);

  function updateSearch(value) {
    const next = new URLSearchParams(params);
    if (value.trim()) next.set('search', value.trim());
    else next.delete('search');
    setParams(next, { replace: true });
  }

  useEffect(() => {
    if (text.trim() === search.trim()) return undefined;
    const timer = setTimeout(() => updateSearch(text), 300);
    return () => clearTimeout(timer);
  }, [text, search]);

  function pickCategory(name) {
    const next = new URLSearchParams(params);
    if (name) next.set('category', name);
    else next.delete('category');
    setParams(next, { replace: true });
  }

  const options = [{ name: '', icon: 'all' }, ...CATEGORIES];

  return (
    <div className="browse-page">
      <div className="page-heading">
        <p className="eyebrow">MARKETPLACE</p>
        <h1>Browse items</h1>
      </div>
      <div className="browse-search">
        <SearchBar
          value={text}
          onChange={setText}
          onSubmit={() => updateSearch(text)}
        />
      </div>
      <div className="chips" role="group" aria-label="Filter by category">
        {options.map(option => (
          <button
            key={option.name || 'all'}
            type="button"
            aria-pressed={option.name === category}
            onClick={() => pickCategory(option.name)}
          >
            <Icon name={option.icon} />
            {option.name || 'All'}
          </button>
        ))}
      </div>

      <section>
        <h2>{category || 'All listings'}</h2>
        <p className="status" aria-live="polite">{statusText(listings, search)}</p>
        <div className="listings">
          {!listings.error && listings.data?.map(listing => (
            <ListingCard key={listing._id} listing={listing} />
          ))}
        </div>
      </section>
    </div>
  );
}

function statusText({ data, error, loading }, search) {
  if (loading) return 'Loading';
  if (error) return error;
  const what = search ? ` for "${search}"` : '';
  if (!data.length) return `No listings found${what}`;
  return `${data.length} listing${data.length === 1 ? '' : 's'}${what}`;
}
