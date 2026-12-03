import { Link } from 'react-router-dom';
import { useTitle } from '../api.js';

export default function SellPage() {
  useTitle('Sell an item');

  return (
    <section className="content-page">
      <div className="page-heading">
        <p className="eyebrow">START SELLING</p>
        <h1>Sell an item</h1>
      </div>
      <div className="notice-card">
        <span className="notice-icon" aria-hidden="true">i</span>
        <div>
          <h2>Seller listings aren’t available yet</h2>
          <p>
            This marketplace currently supports browsing and shopping. It does not have seller
            accounts or a listing submission service, so an item cannot be posted from this page.
          </p>
          <Link className="primary-button" to="/browse">Browse items</Link>
        </div>
      </div>
    </section>
  );
}
