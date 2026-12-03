import React, { useState } from "react";

export default function SellPage({ categories }) {
  const [submitted, setSubmitted] = useState(false);

  const submitItem = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="inner-page sell-page">
      <div className="page-heading">
        <p className="eyebrow">START SELLING</p>
        <h1>Sell an Item</h1>
      </div>
      {submitted ? (
        <div className="success-card">
          <span>✓</span>
          <h2>Your item is ready for review</h2>
          <p>We will publish it after a quick check.</p>
          <button type="button" onClick={() => setSubmitted(false)}>Add another item</button>
        </div>
      ) : (
        <form className="sell-form" onSubmit={submitItem}>
          <label>Item name<input required name="name" placeholder="e.g. Denim jacket" /></label>
          <label>Category<select name="category" required><option value="">Choose a category</option>{categories.map((item) => <option key={item.name}>{item.name}</option>)}</select></label>
          <label>Price (₱)<input required name="price" type="number" min="1" placeholder="0" /></label>
          <label>Location<input required name="location" placeholder="Your city" /></label>
          <label className="full-field">Description<textarea name="description" rows="5" placeholder="Describe the item, condition, and delivery options" /></label>
          <button className="primary-button full-field" type="submit">Post item</button>
        </form>
      )}
    </section>
  );
}
