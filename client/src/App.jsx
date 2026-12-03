import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import BrowsePage from './pages/BrowsePage.jsx';
import CartPage from './pages/CartPage.jsx';
import CategoriesPage from './pages/CategoriesPage.jsx';
import HomePage from './pages/HomePage.jsx';
import ItemPage from './pages/ItemPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import SellerPage from './pages/SellerPage.jsx';
import SellPage from './pages/SellPage.jsx';

// Each route picks which page component to show for the address in the browser
export default function App() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <>
      <Header />
      <main className={isHome ? 'main-home' : ''}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/sell" element={<SellPage />} />
          <Route path="/items/:id" element={<ItemPage />} />
          <Route path="/sellers/:id" element={<SellerPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

function NotFound() {
  return (
    <>
      <p className="status">Page not found</p>
      <p><Link to="/">Back to home</Link></p>
    </>
  );
}
