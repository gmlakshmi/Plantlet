// src/Components/GrowFeatures.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./GrowFeatures.css";

export default function GrowFeatures() {
  return (
    <section id="growfeatures" className="features">
      <div className="features-container">
        <h2 className="features-title">Everything You Need to Grow</h2>
        <p className="features-sub">
          From the tiniest seeds to the sturdiest tools, our collection is curated for all growers.
        </p>

        <div className="features-grid">
          {/* Quality Seeds -> SeedsPage */}
          <Link to="/seedspage" className="feature-card link-reset">
            <div className="icon-badge"><span className="icon-char">🌱</span></div>
            <h3 className="card-title">Quality Seeds</h3>
            <p className="card-text">Heirloom, organic, and hybrid varieties to start right.</p>
          </Link>

          {/* Durable Tools -> GardeningTools page */}
          <Link to="/gardening-tools" className="feature-card link-reset">
            <div className="icon-badge"><span className="icon-char">🛠️</span></div>
            <h3 className="card-title">Durable Tools</h3>
            <p className="card-text">Ergonomic tools that make gardening a joy.</p>
          </Link>

          
        </div>
      </div>
    </section>
  );
}
