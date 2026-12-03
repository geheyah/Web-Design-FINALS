import React from "react";

export default function CartPage({ cart, onUpdateQuantity }) {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <section className="inner-page cart-page">
      <div className="page-heading">
        <p className="eyebrow">YOUR ORDERS</p>
        <h1>My Cart</h1>
      </div>
      {cart.length === 0 ? (
        <div className="empty-card"><h2>Your cart is empty</h2><p>Browse local finds and add something you like.</p><a className="primary-button" href="#browse">Browse items</a></div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <div className={`cart-thumb product-${item.color}`}>{item.category.slice(0, 1)}</div>
                <div className="cart-item-info"><p>{item.category}</p><h3>{item.name}</h3><strong>₱{item.price.toLocaleString()}</strong></div>
                <div className="quantity-control"><button type="button" onClick={() => onUpdateQuantity(item.id, -1)}>−</button><span>{item.quantity}</span><button type="button" onClick={() => onUpdateQuantity(item.id, 1)}>+</button></div>
              </article>
            ))}
          </div>
          <aside className="order-summary"><h2>Order Summary</h2><div><span>Subtotal</span><strong>₱{subtotal.toLocaleString()}</strong></div><button type="button" className="primary-button">Proceed to checkout</button></aside>
        </div>
      )}
    </section>
  );
}
