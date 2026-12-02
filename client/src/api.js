import { useEffect, useState } from 'react';

export const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 });

export const deliveryText = listing => (listing.allowsPickup ? 'Delivery or pick up' : 'Delivery only');

export async function getJson(path, signal) {
  const res = await fetch(path, { signal });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not load the page');
  return data;
}

// Loads data from the server again whenever the path changes and ignores answers that arrive too late
export function useFetch(path) {
  const [state, setState] = useState({ data: null, error: '', loading: true });

  useEffect(() => {
    const controller = new AbortController();
    setState(old => ({ ...old, error: '', loading: true }));
    getJson(path, controller.signal)
      .then(data => setState({ data, error: '', loading: false }))
      .catch(err => {
        if (err.name !== 'AbortError') setState({ data: null, error: err.message, loading: false });
      });
    return () => controller.abort();
  }, [path]);

  return state;
}

// Sets the browser tab title while a page is on screen
export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Bentara` : 'Bentara';
  }, [title]);
}
