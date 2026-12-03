import React, { useState } from "react";

export default function BrowsePage({ products, onAdd }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(products.map((product) => product.category))];
  const visible = products.filter((product) =>
    (category === "All" || product.category === category) &&
    `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section className="inner-page browse-page">
      <div className="page-heading">
        <p className="eyebrow">MARKETPLACE</p>
        <h1>Browse Items</h1>
      </div>
      <div className="browse-tools">
        <label className="search-field">
          <span className="search-field-icon"><img src="/assets/search-svgrepo-com.svg" alt="" /></span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} type="search" placeholder="Search products" />
        </label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter category">
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div className="product-grid">
        {visible.map((product) => (
          <article className="product-card" key={product.id}>
            <div className={`product-image product-${product.color}`}><span>{product.category.slice(0, 1)}</span></div>
            <div className="product-info">
              <p className="product-category">{product.category}</p>
              <h3>{product.name}</h3>
              <p className="product-location">{product.location}</p>
              <div className="product-bottom"><strong>₱{product.price.toLocaleString()}</strong><button type="button" onClick={() => onAdd(product)}>Add to cart</button></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
