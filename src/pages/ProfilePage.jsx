import React from "react";

export default function ProfilePage() {
  return (
    <section className="inner-page profile-page">
      <div className="profile-card">
        <div className="avatar">You</div>
        <div>
          <p className="eyebrow">MY ACCOUNT</p>
          <h1>You</h1>
          <p>example@example.com</p>
        </div>
      </div>
      <div className="profile-menu">
        <a href="#cart"><span>My Cart</span><strong>→</strong></a>
        <a href="#sell"><span>Sell an Item</span><strong>→</strong></a>
        <a href="#browse"><span>My Purchases</span><strong>→</strong></a>
        <a href="#profile"><span>Account Settings</span><strong>→</strong></a>
      </div>
    </section>
  );
}
