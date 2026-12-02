import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { useCart } from '../cart.jsx';

// Cart link with a small badge showing how many items are inside
export default function CartButton({ className = '' }) {
  const { ids } = useCart();
  const label = `Cart, ${ids.length} item${ids.length === 1 ? '' : 's'}`;

  return (
    <Link to="/cart" className={`icon-button cart-button ${className}`} aria-label={label}>
      <Icon name="cart" />
      {ids.length > 0 && <span className="cart-count" aria-hidden="true">{ids.length}</span>}
    </Link>
  );
}
