import React, { useEffect, useState } from "react";
import "./App.css";
import HomePage from "./pages/HomePage";
import BrowsePage from "./pages/BrowsePage";
import CategoriesPage from "./pages/CategoriesPage";
import SellPage from "./pages/SellPage";
import CartPage from "./pages/CartPage";
import ProfilePage from "./pages/ProfilePage";
import { categories, products } from "./pages/data";

function Header({ page, cartCount }) {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="BentaOra home">
        <span>Benta</span>
        <img src="/assets/bag-svgrepo-com.svg" alt="" />
        <span>ra</span>
      </a>

      <nav className="primary-nav" aria-label="Main navigation">
        {[["home", "Home"], ["browse", "Browse"], ["categories", "Categories"], ["sell", "Sell Items"]].map(([key, label]) => (
          <a className={page === key ? "active" : ""} href={`#${key}`} key={key}>{label}</a>
        ))}
      </nav>

      <div className="header-actions">
        <a className="header-icon-link" href="#cart" aria-label={`Shopping cart, ${cartCount} items`}>
          <img src="/assets/cart-svgrepo-com.svg" alt="" />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </a>
        <a className="header-icon-link" href="#profile" aria-label="Your profile">
          <img src="/assets/profile-circle.svg" alt="" />
        </a>
      </div>
    </header>
  );
}

function App() {
  const [page, setPage] = useState(() => window.location.hash.slice(1) || "home");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const handleHash = () => setPage(window.location.hash.slice(1) || "home");
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, change) => {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + change } : item)
      .filter((item) => item.quantity > 0));
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const renderPage = () => {
    if (page === "browse") return <BrowsePage products={products} onAdd={addToCart} />;
    if (page === "categories") return <CategoriesPage categories={categories} />;
    if (page === "sell") return <SellPage categories={categories} />;
    if (page === "cart") return <CartPage cart={cart} onUpdateQuantity={updateQuantity} />;
    if (page === "profile") return <ProfilePage />;
    return <HomePage categories={categories} />;
  };

  return (
    <main className="buyer-page">
      <Header page={page} cartCount={cartCount} />
      {renderPage()}
      <div className="page-footer" aria-hidden="true" />
    </main>
  );
}

export default App;
