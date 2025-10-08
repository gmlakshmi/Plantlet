// src/Components/GrainSeeds.jsx
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Seeds.css";
import { getCart, setCart } from "../utils/CartStorage";

const USD_TO_INR = 83.0;
const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const products = [
  { id: "gr1", title: "Corn Grain Seeds", priceUSD: 3, tag: "Grain", description: "1Kg", image: "/corn.webp" },
  { id: "gr2", title: " Pearl millet Seeds", priceUSD: 2, tag: "Grain", description: "1Kg", image: "/kampu.jpg" },
  { id: "gr3", title: "Ragi millet Seeds", priceUSD: 4, tag: "Grain", description: "1Kg", image: "/kelvaraku.jpg" },
  
  { id: "gr4", title: "Sorghum millet seeds", priceUSD: 5, tag: "Grain", description: "1Kg", image: "/cholam.jpg" }
];

export default function GrainSeeds() {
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
        <h2 className="seeds-title">Grain Seeds</h2>
        <p className="seeds-sub">Staple grains to cultivate.</p>

        <form className="seeds-search" role="search" onSubmit={(e) => e.preventDefault()}>
          <input
            type="search"
            name="q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search grain seeds"
            aria-label="Search grain seeds"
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
