import React from "react";
import CategoryIcon from "./CategoryIcon";

export default function CategoriesPage({ categories }) {
  return (
    <section className="inner-page">
      <div className="page-heading">
        <p className="eyebrow">EXPLORE CATEGORIES</p>
        <h1>All Categories</h1>
      </div>
      <div className="category-grid full-category-grid">
        {categories.map((category) => (
          <a className={`category-card category-${category.color}`} href="#browse" key={category.name}>
            <span className="category-icon"><CategoryIcon type={category.icon} /></span>
            <span className="category-content"><span className="category-name">{category.name}</span><span className="category-count">0 listings</span></span>
            <span className="category-arrow" aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </section>
  );
}
