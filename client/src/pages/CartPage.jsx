import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { iconFor } from '../categories.js';
import { getJson, peso, useTitle } from '../api.js';
import { useCart } from '../cart.jsx';

// Each item becomes its own order later so every item has its own delivery choice and shipping fee
export default function CartPage() {
  const cart = useCart();
  const [found, setFound] = useState({});
  const [city, setCity] = useState('');
  const [methods, setMethods] = useState({});
  useTitle('Cart');

  // Only items not loaded yet are fetched so removing one does not reload the rest
  useEffect(() => {
    const missing = cart.ids.filter(id => !(id in found));
    if (!missing.length) return undefined;
    const controller = new AbortController();
    Promise.all(missing.map(id => getJson(`/api/listings/${id}`, controller.signal)
      .then(item => [id, { item }])
      .catch(err => [id, { error: err.name === 'AbortError' ? null : err.message }])))
      .then(pairs => {
        if (!controller.signal.aborted) setFound(old => ({ ...old, ...Object.fromEntries(pairs) }));
      });
    return () => controller.abort();
  }, [cart.ids, found]);

  const entries = cart.ids.map(id => ({ id, ...found[id] }));
  const loading = entries.some(entry => !entry.item && !entry.error);
  const items = entries.filter(entry => entry.item?.status === 'Available').map(entry => entry.item);
  const cities = [...new Set(items.flatMap(item => item.shippingFees.map(rate => rate.city)))];

  const methodFor = item => (item.allowsPickup ? methods[item._id] || 'Delivery' : 'Delivery');
  const feeFor = item => {
    if (methodFor(item) === 'Pick Up') return 0;
    return item.shippingFees.find(rate => rate.city === city)?.fee ?? null;
  };

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const fees = items.map(feeFor);
  const feesKnown = fees.every(fee => fee !== null);
  const shipping = fees.reduce((sum, fee) => sum + (fee || 0), 0);

  if (!cart.ids.length) {
    return (
      <section className="cart-empty">
        <img src="/assets/cart-svgrepo-com.svg" alt="" className="cart-empty-icon" />
        <h2>Your cart is empty</h2>
        <p className="status">Open an item and read its details to add it here</p>
        <Link to="/browse" className="add-to-cart">Browse listings</Link>
      </section>
    );
  }

  return (
    <div className="cart">
      <section className="cart-items" aria-labelledby="cart-heading">
        <h2 id="cart-heading">Your cart</h2>
        {loading && <p className="status">Loading</p>}
        <ul>
          {entries.map(({ id, item, error }) => {
            if (!item && !error) return null;
            if (!item || item.status !== 'Available') {
              return (
                <li key={id} className="cart-item cart-item-gone">
                  <p>{item ? `${item.title} is sold out` : 'This item is no longer available'}</p>
                  <button type="button" className="text-button" onClick={() => cart.remove(id)}>Remove</button>
                </li>
              );
            }
            const fee = feeFor(item);
            return (
              <li key={id} className="cart-item">
                <div className="cart-thumb">
                  <Icon name={iconFor(item.category)} />
                </div>
                <div className="cart-item-info">
                  <h3><Link to={`/items/${id}`}>{item.title}</Link></h3>
                  <p className="note">
                    From <Link to={`/sellers/${item.seller._id}`}>{item.seller.name}</Link> in {item.seller.city}
                  </p>
                  {item.allowsPickup ? (
                    <label className="cart-method">
                      <span>Get it by</span>
                      <select
                        value={methodFor(item)}
                        onChange={event => setMethods(old => ({ ...old, [id]: event.target.value }))}
                      >
                        <option value="Delivery">Delivery</option>
                        <option value="Pick Up">Pick up in {item.seller.city}</option>
                      </select>
                    </label>
                  ) : (
                    <p className="note">Delivery only</p>
                  )}
                </div>
                <div className="cart-item-cost">
                  <p className="price">{peso.format(item.price)}</p>
                  <p className="note">
                    {methodFor(item) === 'Pick Up' ? 'No shipping fee' : fee === null ? 'Pick a city for shipping' : `+ ${peso.format(fee)} shipping`}
                  </p>
                  <button type="button" className="text-button" onClick={() => cart.remove(id)}>Remove</button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {items.length > 0 && (
        <aside className="cart-summary" aria-label="Order summary">
          <h2>Summary</h2>
          <label className="cart-city">
            <span>Ship to</span>
            <select value={city} onChange={event => setCity(event.target.value)}>
              <option value="">Choose your city</option>
              {cities.map(name => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          <dl>
            <div className="row"><dt>Items</dt><dd className="number">{peso.format(subtotal)}</dd></div>
            <div className="row"><dt>Shipping</dt><dd className="number">{feesKnown ? peso.format(shipping) : 'Choose a city'}</dd></div>
            <div className="row cart-total"><dt>Total</dt><dd className="number">{feesKnown ? peso.format(subtotal + shipping) : '—'}</dd></div>
          </dl>
          <button type="button" className="add-to-cart" disabled>Checkout</button>
          <p className="note">Checkout is not ready yet</p>
        </aside>
      )}
    </div>
  );
}
