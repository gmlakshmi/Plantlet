// src/Components/ProductDetail.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Seeds.css";

const USD_TO_INR = 83.0;
const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 });
const CART_KEY = "cart_items";
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || "[]");
const setCart = (items) => localStorage.setItem(CART_KEY, JSON.stringify(items));

export default function ProductDetail() {
  const { state: p } = useLocation();
  const navigate = useNavigate();
  if (!p) return <p style={{ padding: 24 }}>No product data.</p>;

  const addToCart = () => {
    const cart = getCart();
    const idx = cart.findIndex((it) => it.id === p.id);
    if (idx >= 0) cart[idx].qty += 1;
    else cart.push({ id: p.id, title: p.title, image: p.image, priceUSD: p.priceUSD, qty: 1 });
    setCart(cart);
    navigate("/cart");
  };

  return (
    <section className="seeds">
      <div className="seeds-container">
        <h2 className="seeds-title">{p.title}</h2>
        <div className="seeds-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div className="seed-card">
            <div className="seed-media"><img src={p.image} alt={p.title} /></div>
          </div>
          <div className="seed-card">
            <div className="seed-body">
              <span className="tag">Seeds</span>
              <h3 className="seed-name">{inr.format(p.priceUSD * USD_TO_INR)}</h3>
              <p className="seed-desc">{p.description}</p>
              <div className="seed-row">
                <button className="btn-outline" onClick={addToCart}>Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
