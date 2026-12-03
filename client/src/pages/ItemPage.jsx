import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { browseUrl, iconFor } from '../categories.js';
import { deliveryText, peso, useFetch, useTitle } from '../api.js';
import { useCart } from '../cart.jsx';

// Image on the left and the description with details on the right
export default function ItemPage() {
  const { id } = useParams();
  const { data: item, error, loading } = useFetch(`/api/listings/${encodeURIComponent(id)}`);
  useTitle(item?.title);

  if (loading) return <p className="status">Loading</p>;
  if (error) {
    return (
      <>
        <p className="status">{error}</p>
        <p><Link to="/browse">Back to all listings</Link></p>
      </>
    );
  }

  return (
    <article className="item">
      <div className="item-image">
        <Icon name={iconFor(item.category)} className="item-image-icon" />
        <span>No photo yet</span>
      </div>

      <div className="item-info">
        <p className="item-label">Item description</p>
        <h2>{item.title}</h2>
        <p className="price">{peso.format(item.price)}</p>
        <p className="item-description">{item.description || 'The seller has not added a description yet.'}</p>

        <dl>
          <Row label="Status">{item.status}</Row>
          <Row label="Category">
            <Link to={browseUrl(item.category)}>{item.category}</Link>
          </Row>
          <Row label="Seller">
            <Link to={`/sellers/${item.seller._id}`}>{item.seller.name}</Link>
          </Row>
          <Row label="Location">{item.seller.city}</Row>
          <Row label="Delivery">{deliveryText(item)}</Row>
        </dl>

        <h3>Shipping from {item.seller.city}</h3>
        <table>
          <thead>
            <tr>
              <th scope="col">Ship to</th>
              <th scope="col" className="number">Fee</th>
            </tr>
          </thead>
          <tbody>
            {item.shippingFees.map(rate => (
              <tr key={rate.city}>
                <td>{rate.city}</td>
                <td className="number">{peso.format(rate.fee)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {item.allowsPickup && <p className="note">Pick up has no shipping fee</p>}

        <CartAction item={item} />
      </div>
    </article>
  );
}

function Row({ label, children }) {
  return (
    <div className="row">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

// The button sits under all the details so customers read them before adding the item
function CartAction({ item }) {
  const cart = useCart();

  if (item.status !== 'Available') {
    return (
      <div className="cart-action">
        <button type="button" className="add-to-cart" disabled>Sold out</button>
      </div>
    );
  }

  if (cart.has(item._id)) {
    return (
      <div className="cart-action">
        <p className="cart-added" role="status">This item is in your cart</p>
        <Link to="/cart" className="add-to-cart">View cart</Link>
        <button type="button" className="text-button" onClick={() => cart.remove(item._id)}>Remove</button>
      </div>
    );
  }

  return (
    <div className="cart-action">
      <p className="note">Read the description and shipping fees above before adding this item</p>
      <button type="button" className="add-to-cart" onClick={() => cart.add(item._id)}>
        <img src="/assets/cart-svgrepo-com.svg" alt="" />
        Add to cart
      </button>
    </div>
  );
}
