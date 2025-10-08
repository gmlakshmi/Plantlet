// src/Components/SeedsPage.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./SeedsPage.css";

const products = [
  {
    id: "veg",
    title: "Vegetable Seeds",
    description: "Grow fresh vegetables at home.",
    image: "/vegetable.jpg",
    to: "/seeds"   // separate page
  },
  {
    id: "fruit",
    title: "Fruit Seeds",
    description: "Sweet and flavorful fruits.",
    image: "/fruit.jpg",
    to: "/seeds/fruits"       // separate page
  },
  {
    id: "spinach",
    title: "Spinach Seeds",
    description: "Leafy greens packed with nutrients.",
    image: "/spinach.jpg",
    to: "/seeds/spinach"      // separate page
  },
  {
    id: "grain",
    title: "Grain Seeds",
    description: "Staple grains for your garden.",
    image: "/grain.jpg",
    to: "/seeds/grains"       // separate page
  }
];

export default function SeedsPage() {
  return (
    <section id="seedspage" className="seeds">
      <div className="seeds-container">
        <h2 className="seeds-title">Seeds</h2>
        <p className="seeds-sub">Explore our curated selection of high-quality seeds.</p>

        <div className="seeds-grid">
          {products.map((p) => (
            <article key={p.id} className="seed-card">
              <Link to={p.to} className="seed-media link-reset">
                <img src={p.image} alt={p.title} loading="lazy" />
              </Link>

              <div className="seed-body">
                <Link to={p.to} className="link-reset">
                  <h3 className="seed-name">{p.title}</h3>
                </Link>
                <p className="seed-desc">{p.description}</p>

                <div className="seed-row">
                  <Link to={p.to} className="btn-outline link-reset">View Details</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
