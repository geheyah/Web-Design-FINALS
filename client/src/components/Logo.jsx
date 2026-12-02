import { Link } from 'react-router-dom';

export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`logo ${className}`}>
      <img src="/logo.png" alt="Bentara, local finds made easy" width="1270" height="311" />
    </Link>
  );
}
