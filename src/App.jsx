import React, { useState } from "react";
import "./App.css";

const categories = [
  { name: "Fashion", color: "fashion", icon: "bag", featured: true },
  { name: "Electronics", color: "electronics", icon: "sparkle" },
  { name: "Home & Living", color: "home", icon: "home" },
  { name: "Beauty & Care", color: "beauty", icon: "leaf" },
  { name: "Food & Drinks", color: "food", icon: "cup" },
  { name: "Baby & Kids", color: "baby", icon: "sparkle" },
  { name: "Sports & Outdoors", color: "sports", icon: "sprout" },
  { name: "Books & Hobbies", color: "books", icon: "book" },
];

function CategoryIcon({ type }) {
  const iconProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (type) {
    case "bag":
      return (
        <svg {...iconProps}>
          <path d="M5 8h14l1 13H4L5 8Z" />
          <path d="M9 9V6a3 3 0 0 1 6 0v3" />
        </svg>
      );
    case "sparkle":
      return (
        <svg {...iconProps}>
          <path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" />
          <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
        </svg>
      );
    case "home":
      return (
        <svg {...iconProps}>
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v12h14V9M9 21v-7h6v7" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...iconProps}>
          <path d="M20 4C11 4 5 8 5 14a5 5 0 0 0 5 5c6 0 10-6 10-15Z" />
          <path d="M4 21c3-5 7-8 12-11" />
        </svg>
      );
    case "cup":
      return (
        <svg {...iconProps}>
          <path d="M5 9h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V9Z" />
          <path d="M17 11h1a3 3 0 0 1 0 6h-2M8 3v3M12 2v4" />
        </svg>
      );
    case "sprout":
      return (
        <svg {...iconProps}>
          <path d="M12 21v-9" />
          <path d="M12 14c-5 0-8-3-8-8 5 0 8 3 8 8ZM12 17c0-5 3-8 8-8 0 5-3 8-8 8Z" />
        </svg>
      );
    case "book":
      return (
        <svg {...iconProps}>
          <path d="M5 4h5a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H5V4Z" />
          <path d="M19 4h-3a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h3V4Z" />
        </svg>
      );
    default:
      return null;
  }
}

function App() {
  const [locationText, setLocationText] = useState("Use my location");
  const [isLocating, setIsLocating] = useState(false);

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setLocationText("Location is not supported by this browser");
      return;
    }

    setIsLocating(true);
    setLocationText("Getting your location...");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const latitude = `${Math.abs(coords.latitude).toFixed(4)}° ${coords.latitude >= 0 ? "N" : "S"}`;
        const longitude = `${Math.abs(coords.longitude).toFixed(4)}° ${coords.longitude >= 0 ? "E" : "W"}`;
        setLocationText(`${latitude}, ${longitude}`);
        setIsLocating(false);
      },
      (error) => {
        const messages = {
          1: "Location permission denied",
          2: "Current location unavailable",
          3: "Location request timed out",
        };
        setLocationText(messages[error.code] || "Unable to get your location");
        setIsLocating(false);
      },
      { enableHighAccuracy: false, maximumAge: 60000, timeout: 10000 },
    );
  };

  return (
    <main className="buyer-page">
      <header className="site-header">
        <a className="brand" href="#" aria-label="BentaOra home">
          <span>Benta</span>
          <img src="/assets/bag-svgrepo-com.svg" alt="" />
          <span>ra</span>
        </a>

        <nav className="primary-nav" aria-label="Main navigation">
          {["Home", "Browse", "Categories", "Sell Items"].map((item, index) => (
            <a href="#" key={`${item}-${index}`}>
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button type="button" aria-label="Shopping cart">
            <img src="/assets/cart-svgrepo-com.svg" alt="" />
          </button>
          <button type="button" aria-label="Your profile">
            <img src="/assets/profile-circle.svg" alt="" />
          </button>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <div className="hero-copy">
            <h1 className="hero-title" id="hero-title">
              Local finds, made easy
            </h1>
            <p className="hero-description">
              Discover products from Filipino sellers near you. Simple shopping,
              flexible delivery, and easy meetups.
            </p>
          </div>
          <form className="search-form" role="search" onSubmit={(event) => event.preventDefault()}>
            <label className="search-field">
              <span className="search-field-icon" aria-hidden="true">
                <img src="/assets/search-svgrepo-com.svg" alt="" />
              </span>
              <input type="search" placeholder="search" aria-label="Search products" />
              <button type="submit" className="search-submit" aria-label="Search">
                <img src="/assets/search-svgrepo-com.svg" alt="" />
              </button>
            </label>
          </form>
          <button
            type="button"
            className="marketplace-location"
            onClick={requestLocation}
            disabled={isLocating}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span>Marketplace location:</span>
            <strong aria-live="polite">{locationText}</strong>
          </button>
        </div>
      </section>

      <section className="categories-section" aria-labelledby="categories-title">
        <p className="eyebrow">EXPLORE CATEGORIES</p>
        <h2 id="categories-title">Browse by Categories</h2>

        <div className="category-grid">
          {categories.map((category) => (
            <a
              className={`category-card category-${category.color}${category.featured ? " category-featured" : ""}`}
              href="#"
              key={category.name}
              aria-label={`${category.name}, 0 listings`}
            >
              <span className="category-icon">
                <CategoryIcon type={category.icon} />
              </span>
              <span className="category-content">
                <span className="category-name">{category.name}</span>
                <span className="category-count">0 listings</span>
              </span>
              <span className="category-arrow" aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </section>

      <div className="page-footer" aria-hidden="true" />
    </main>
  );
}

export default App;
