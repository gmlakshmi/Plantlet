// src/CommunityCTA.jsx
import React from "react";
import { Link } from "react-router-dom";  // add this
import "./CommunityCTA.css";

export default function CommunityCTA() {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <h2 className="cta-title">Join the Plantlet Community</h2>
        <p className="cta-sub">
         Plantlet is the easiest place to buy seeds because it combines a curated, wide selection 
         with a smooth cart‑to‑checkout experience and clear post‑purchase updates, so growers spend
          less time searching and more time growing. Shoppers also get the inherent benefits of buying 
          seeds online—convenience, detailed product information,
          and doorstep delivery—wrapped in a UI that’s fast, friendly, and built for repeat success.
        </p>

       
      </div>
    </section>
  );
}
