import { Link, useParams } from 'react-router-dom';
import ListingCard from '../components/ListingCard.jsx';
import { useFetch, useTitle } from '../api.js';

export default function SellerPage() {
  const { id } = useParams();
  const { data: seller, error, loading } = useFetch(`/api/sellers/${encodeURIComponent(id)}`);
  useTitle(seller?.name);

  return (
    <>
      <p><Link to="/browse">Back to all listings</Link></p>
      {loading && <p className="status">Loading</p>}
      {error && <p className="status">{error}</p>}
      {seller && !loading && (
        <>
          <section className="panel">
            <h2>{seller.name}</h2>
            <p>Username {seller.username}</p>
            <p>Located in {seller.city}</p>
            {seller.memberSince && (
              <p>Member since {new Date(seller.memberSince).toLocaleDateString('en-PH', { month: 'long', year: 'numeric' })}</p>
            )}
            <p>{seller.delivered} completed order{seller.delivered === 1 ? '' : 's'}</p>
          </section>
          <section>
            <h2>Items for sale ({seller.listings.length})</h2>
            <div className="listings">
              {seller.listings.map(listing => (
                <ListingCard key={listing._id} listing={listing} />
              ))}
            </div>
          </section>
        </>
      )}
    </>
  );
}
