// src/Components/FruitsSeeds.jsx
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Seeds.css";
import { getCart, setCart } from "../utils/CartStorage"; // correct case for Vite

const USD_TO_INR = 83.0;
const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const products = [
  { id: "fr1", title: "Dragon Seeds", priceUSD: 3, tag: "Fruit", description: "1Kg", image: "/dragon.jpg" },
  { id: "fr2", title: "Custard Apple Seeds", priceUSD: 3, tag: "Fruit", description: "1Kg", image: "/seetha.jpg" },
  { id: "fr3", title: "Guava Seeds", priceUSD: 2, tag: "Fruit", description: "1Kg", image: "/gova.jpg" },
  { id: "fr4", title: "Sapota Seeds", priceUSD: 2, tag: "Fruit", description: "1Kg", image: "/sapota.jpg" },
  
  { id: "fr5", title: " Papaya Seeds", priceUSD: 2, tag: "Fruit", description: "1Kg", image: "/pappaya.jpg" },
  
  { id: "fr6", title: "Watermelon Seeds", priceUSD: 2, tag: "Fruit", description: "1Kg", image: "/watermelon.jpg" },
];

export default function FruitsSeeds() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return products;
    return products.filter(
      (p) => p.title.toLowerCase().includes(needle) || p.description.toLowerCase().includes(needle)
    );
  }, [q]);

  const addToCart = (p) => {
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
        <h2 className="seeds-title">Fruit Seeds</h2>
        <p className="seeds-sub">Explore our curated fruit seed collection.</p>

        <form className="seeds-search" role="search" onSubmit={(e) => e.preventDefault()}>
          <input
            type="search"
            name="q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search fruit seeds"
            aria-label="Search fruit seeds"
          />
        </form>

        <div className="seeds-grid">
          {filtered.map((p) => {
            const priceINR = inr.format(p.priceUSD * USD_TO_INR);
            return (
              <article key={p.id} className="seed-card">
                <div className="seed-media">
                  <img src={p.image} alt={p.title} loading="lazy" />
                </div>
                <div className="seed-body">
                  <span className="tag">{p.tag}</span>
                  <h3 className="seed-name">{p.title}</h3>
                  <p className="seed-desc">{p.description}</p>
                  <div className="seed-row">
                    <span className="price">{priceINR}</span>
                    <button className="btn-outline" type="button" onClick={() => addToCart(p)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
