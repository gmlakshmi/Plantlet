// src/Components/OrderSuccess.jsx
import React, { useEffect, useMemo, useRef } from "react";
import "./OrderSuccess.css";

function addDays(base, n) {
  const d = new Date(base);
  d.setDate(d.getDate() + n); // safe day math per Date API
  return d;
}

const fmt = new Intl.DateTimeFormat("en-IN", {
  weekday: "short",
  day: "2-digit",
  month: "short",
  year: "numeric"
}); // locale-aware formatting

export default function OrderSuccess() {
  const today = useMemo(() => new Date(), []);                 // order date
  const dispatchBy = useMemo(() => addDays(today, 4), [today]); // still used in timeline
  const eta = useMemo(() => addDays(today, 7), [today]);        // delivery date
  const confettiRef = useRef(null);

  useEffect(() => {
    // One-time confetti burst (CSS-animated pieces)
    const host = confettiRef.current;
    if (!host) return;
    const colors = ["#8BC34A", "#FFC107", "#FF7043", "#4DD0E1", "#BA68C8"];
    const count = 64;
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "confetti-piece";
      s.style.left = `${50 + (Math.random() * 40 - 20)}%`;
      s.style.top = "0";
      s.style.width = s.style.height = `${6 + Math.random() * 8}px`;
      s.style.background = colors[Math.floor(Math.random() * colors.length)];
      s.style.setProperty("--x", `${(Math.random() * 2 - 1) * 220}px`);
      s.style.setProperty("--y", `${-140 - Math.random() * 180}px`);
      host.appendChild(s);
      setTimeout(() => s.remove(), 2200);
    }
  }, []);

  return (
    <main className="os-wrap">
      <section className="os-card" role="status" aria-live="polite">
        <div className="os-hero">
          <svg className="os-tick" viewBox="0 0 72 72" aria-hidden="true">
            <circle className="os-ring" cx="36" cy="36" r="33" />
            <path
              className="os-check"
              d="M20 37 L32 49 L54 24"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <h2 className="os-title">Order successful</h2>
          <p className="os-sub">Thanks for the purchase. A confirmation has been generated.</p>
        </div>

        <div className="os-meta">
          <div className="os-row">
            <span>Order date</span>
            <strong>{fmt.format(today)}</strong>
          </div>
          <div className="os-row">
            <span>Delivery date</span>
            <strong>{fmt.format(eta)}</strong>
          </div>
        </div>

        <div className="os-timeline">
          <div className="os-track">
            <div className="os-progress" style={{ width: "60%" }} />
          </div>
          <ul className="os-steps">
            <li className="done">
              <span className="dot" />
              <div className="step-text">
                <div>Order placed</div>
                <small>{fmt.format(today)}</small>
              </div>
            </li>
            <li className="active">
              <span className="dot" />
              <div className="step-text">
                <div>Processing</div>
                <small>We’re packing with care</small>
              </div>
            </li>
            <li>
              <span className="dot" />
              <div className="step-text">
                <div>Dispatch</div>
                <small>{fmt.format(dispatchBy)}</small>
              </div>
            </li>
            <li>
              <span className="dot" />
              <div className="step-text">
                <div>Delivery ETA</div>
                <small>{fmt.format(eta)}</small>
              </div>
            </li>
          </ul>
        </div>

        <div className="os-actions">
          
          <a className="os-btn ghost" href="/seeds">Continue shopping</a>
        </div>

        <div ref={confettiRef} className="os-confetti" aria-hidden="true" />
      </section>
    </main>
  );
}
