import { Link } from 'react-router-dom';
import { deliveryText, peso } from '../api.js';
import { useCart } from '../cart.jsx';

// The title link covers the whole box while the seller link stays on top
export default function ListingCard({ listing }) {
  const cart = useCart();
  const inCart = cart.has(listing._id);

  return (
    <article className="card">
      <h3>
        <Link className="card-link" to={`/items/${listing._id}`}>{listing.title}</Link>
      </h3>
      <p className="price">{peso.format(listing.price)}</p>
      <p>{listing.category}</p>
      <p>
        Seller{' '}
        <Link className="seller-link" to={`/sellers/${listing.seller._id}`}>{listing.seller.username}</Link>
        {' '}in {listing.seller.city}
      </p>
      <p>{deliveryText(listing)}</p>
      <div className="listing-actions">
        {inCart ? (
          <>
            <Link to="/cart" className="listing-action-primary">View cart</Link>
            <button type="button" className="listing-action-secondary" onClick={() => cart.remove(listing._id)}>
              Remove
            </button>
          </>
        ) : (
          <button type="button" className="listing-action-primary" onClick={() => cart.add(listing._id)}>
            Add to cart
          </button>
        )}
      </div>
    </article>
  );
}
