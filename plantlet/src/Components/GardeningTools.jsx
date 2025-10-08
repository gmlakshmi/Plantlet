// src/Components/GardeningTools.jsx
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Seeds.css";
import { getCart, setCart } from "../utils/CartStorage";

const USD_TO_INR = 83.0;
const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
}); // uses Intl.NumberFormat for INR formatting

const products = [
  { id: "gt1", title: "Hand Trowel",       priceUSD: 6,  tag: "Tool", description: "Stainless steel, ergonomic grip", image: "/tool1.jpg" },
  { id: "gt2", title: "Pruning Shears",    priceUSD: 12, tag: "Tool", description: "Bypass, 8-inch",                image: "/tool2.jpg" },
  { id: "gt3", title: "Garden Gloves",     priceUSD: 4,  tag: "Tool", description: "Nitrile-coated, medium",        image: "/tool3.jpg" },
  { id: "gt4", title: "Watering Can",      priceUSD: 10, tag: "Tool", description: "5L",           image: "/tool4.jpg" },
  { id: "gt4", title: "Bucket",      priceUSD: 10, tag: "Tool", description: "10L Gardening Buckets",           image: "/tool5.jpg" },
  { id: "gt4", title: "Hanging Bucket",      priceUSD: 10, tag: "Tool", description: "3L, Gardening Buckets",           image: "/tool6.jpg" }
];

export default function GardeningTools() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return products;
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(needle) ||
        p.description.toLowerCase().includes(needle)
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
        <h2 className="seeds-title">Gardening Tools</h2>
        <p className="seeds-sub">Essential tools to grow and maintain.</p>

        <form className="seeds-search" role="search" onSubmit={(e) => e.preventDefault()}>
          <input
            type="search"
            name="q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search tools"
            aria-label="Search tools"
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
// Note: adjust image paths (e.g., /trowel.webp) to match available assets in the project.
