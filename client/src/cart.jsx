import { createContext, useContext, useEffect, useState } from 'react';

const KEY = 'bentara-cart';
const CartContext = createContext(null);

// Only listing ids are saved so the cart page always shows the latest price and status from the server
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved.filter(id => /^[a-f0-9]{24}$/i.test(id)) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [ids, setIds] = useState(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(ids));
  }, [ids]);

  // Another open tab changing the cart updates this tab too
  useEffect(() => {
    const onStorage = event => {
      if (event.key === KEY) setIds(load());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const cart = {
    ids,
    has: id => ids.includes(id),
    add: id => setIds(old => (old.includes(id) ? old : [...old, id])),
    remove: id => setIds(old => old.filter(other => other !== id)),
  };

  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
