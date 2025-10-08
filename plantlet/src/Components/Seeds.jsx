// src/Components/Seeds.jsx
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
  { id: "p1", title: "Tomato Seeds", priceUSD: 3, tag: "Seeds", description: "1Kg", image: "/tomato.jpg" },
  { id: "p2", title: "Onion Seeds", priceUSD: 2, tag: "Seeds", description: "1Kg", image: "/onion.jpg" },
  { id: "p3", title: "Pumpkin Seeds", priceUSD: 3, tag: "Seeds", description: "1Kg", image: "/pumpkin.jpg" },
  { id: "p4", title: "Chilli Seeds", priceUSD: 5, tag: "Seeds", description: "1Kg", image: "/chilli.jpg" },
  { id: "p5", title: "Cabbage Seeds ", priceUSD: 4, tag: "Seeds",description:"1Kg", image: "/cabbage.jpg" },
    { id: "p6", title: "Brinjal Seeds ", priceUSD: 2, tag: "Seeds",description:"1Kg",  image: "/brinjal.jpg" },
      { id: "p7", title: "Broccoli Seeds", priceUSD: 1, tag: "Seeds", description: "1Kg", image: "/broccoli.jpg" },
        { id: "p4", title: "Kovakkai Seeds", priceUSD: 5, tag: "Seeds", description: "1Kg", image: "/kovaikai.jpg" }

];

export default function Seeds() {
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
        <h2 className="seeds-title">Seeds</h2>
        <p className="seeds-sub">Explore our curated selection of high-quality seeds.</p>

        <form className="seeds-search" role="search" onSubmit={(e) => e.preventDefault()}>
          <input
            type="search"
            name="q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search seeds, e.g., tomato or lettuce"
            aria-label="Search seeds"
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
