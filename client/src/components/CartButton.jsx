import { Link } from 'react-router-dom';
import { useCart } from '../cart.jsx';

// Cart link with a small badge showing how many items are inside
export default function CartButton({ className = '' }) {
  const { ids } = useCart();
  const label = `Cart, ${ids.length} item${ids.length === 1 ? '' : 's'}`;

  return (
    <Link to="/cart" className={`icon-button cart-button ${className}`} aria-label={label}>
      <img src="/assets/cart-svgrepo-com.svg" alt="" />
      {ids.length > 0 && <span className="cart-count" aria-hidden="true">{ids.length}</span>}
    </Link>
  );
}
