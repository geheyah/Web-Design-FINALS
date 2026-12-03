import { Link } from 'react-router-dom';

export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`logo ${className}`} aria-label="Bentara home">
      <span>Benta</span>
      <img src="/assets/bag-svgrepo-com.svg" alt="" />
      <span>ra</span>
    </Link>
  );
}
