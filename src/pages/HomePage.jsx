import React, { useState } from "react";
import CategoryIcon from "./CategoryIcon";

export default function HomePage({ categories }) {
  const [locationText, setLocationText] = useState("Use my location");
  const [isLocating, setIsLocating] = useState(false);

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setLocationText("Location is not supported");
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocationText(`${Math.abs(coords.latitude).toFixed(4)}°, ${Math.abs(coords.longitude).toFixed(4)}°`);
        setIsLocating(false);
      },
      () => {
        setLocationText("Location unavailable");
        setIsLocating(false);
      },
    );
  };

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <div className="hero-copy">
            <h1 className="hero-title" id="hero-title">Local finds, made easy</h1>
            <p className="hero-description">Discover products from Filipino sellers near you. Simple shopping, flexible delivery, and easy meetups.</p>
          </div>
          <form className="search-form" role="search" onSubmit={(event) => event.preventDefault()}>
            <label className="search-field">
              <span className="search-field-icon"><img src="/assets/search-svgrepo-com.svg" alt="" /></span>
              <input type="search" placeholder="search" aria-label="Search products" />
              <button type="submit" className="search-submit" aria-label="Search"><img src="/assets/search-svgrepo-com.svg" alt="" /></button>
            </label>
          </form>
          <button type="button" className="marketplace-location" onClick={requestLocation} disabled={isLocating}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
            <span>Marketplace location:</span><strong>{locationText}</strong>
          </button>
        </div>
      </section>

      <section className="categories-section" aria-labelledby="categories-title">
        <p className="eyebrow">EXPLORE CATEGORIES</p>
        <h2 id="categories-title">Browse by Categories</h2>
        <div className="category-grid">
          {categories.map((category) => (
            <a className={`category-card category-${category.color}${category.featured ? " category-featured" : ""}`} href="#browse" key={category.name}>
              <span className="category-icon"><CategoryIcon type={category.icon} /></span>
              <span className="category-content"><span className="category-name">{category.name}</span><span className="category-count">0 listings</span></span>
              <span className="category-arrow" aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
