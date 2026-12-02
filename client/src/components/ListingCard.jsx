import { Link } from 'react-router-dom';
import { deliveryText, peso } from '../api.js';

// The title link covers the whole box while the seller link stays on top
export default function ListingCard({ listing }) {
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
    </article>
  );
}
