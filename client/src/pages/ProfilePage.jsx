import { Link } from 'react-router-dom';
import { useTitle } from '../api.js';
import { useCart } from '../cart.jsx';

export default function ProfilePage() {
  const { ids } = useCart();
  useTitle('Your profile');

  return (
    <section className="content-page">
      <div className="page-heading">
        <p className="eyebrow">YOUR ACCOUNT</p>
        <h1>Your profile</h1>
      </div>
      <div className="notice-card">
        <span className="profile-avatar" aria-hidden="true">?</span>
        <div>
          <h2>Account sign-in isn’t available yet</h2>
          <p>
            There are no customer accounts or profile details connected to this marketplace.
            Your saved cart is available on this device.
          </p>
          <div className="profile-actions">
            <Link className="primary-button" to="/cart">View cart ({ids.length})</Link>
            <Link className="text-link" to="/browse">Continue browsing →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
