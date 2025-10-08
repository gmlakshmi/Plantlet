// src/Components/TrackOrder.jsx
import React, { useMemo } from "react";
import "./TrackOrder.css";

const fmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric"
});

const defaultOrder = {
  id: "PLNT-48219",
  placedAt: new Date(),
  processingAt: null,
  dispatchedAt: null,
  outForDeliveryAt: null,
  deliveredAt: null,
  status: "processing"
};

const stepsDef = [
  { key: "placed", label: "Order placed", field: "placedAt" },
  { key: "processing", label: "Processing", field: "processingAt" },
  { key: "dispatched", label: "Dispatched", field: "dispatchedAt" },
  { key: "ofd", label: "Out for delivery", field: "outForDeliveryAt" },
  { key: "delivered", label: "Delivered", field: "deliveredAt" }
];

export default function TrackOrder({ order = defaultOrder }) {
  const currentIndex = useMemo(
    () => stepsDef.findIndex((s) => s.key === order.status),
    [order.status]
  );

  return (
    <main className="to-wrap">
      <section className="to-card" role="status" aria-live="polite">
        <header className="to-head">
          <div>
            <h2>Track order</h2>
            <p className="muted">Order ID: <strong>{order.id}</strong></p>
          </div>
          <span className={`badge ${order.status}`}>{labelFor(order.status)}</span>
        </header>

        <div className="to-track">
          <div className="bar">
            <div
              className="fill"
              style={{ width: `${(currentIndex / (stepsDef.length - 1)) * 100}%` }}
            />
          </div>

          <ul className="steps">
            {stepsDef.map((s, i) => {
              const done = i < currentIndex;
              const active = i === currentIndex;
              const dateVal = order[s.field];
              return (
                <li key={s.key} className={`${done ? "done" : ""} ${active ? "active" : ""}`}>
                  <span className="dot" />
                  <div className="txt">
                    <div className="lbl">{s.label}</div>
                    <small className="muted">
                      {dateVal ? fmt.format(new Date(dateVal)) : i <= currentIndex ? "Today" : "Pending"}
                    </small>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <footer className="to-actions">
          <a href="/orders" className="btn ghost">All orders</a>
          <a href="/support" className="btn primary">Need help?</a>
        </footer>
      </section>
    </main>
  );
}

function labelFor(status) {
  switch (status) {
    case "placed": return "Placed";
    case "processing": return "Processing";
    case "dispatched": return "Dispatched";
    case "ofd": return "Out for delivery";
    case "delivered": return "Delivered";
    default: return "Unknown";
  }
}
