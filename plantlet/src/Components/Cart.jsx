// src/Components/cart.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./cart.css";
import { getCart, setCart } from "../utils/CartStorage";           // shared storage [web:82]
import { fmtINR, toINR, USD_TO_INR } from "../utils/money";        // shared currency utils [web:68]

export default function Cart() {
  // Load once from localStorage to avoid empty flash [web:174]
  const [items, setItems] = useState(() => getCart());
  const navigate = useNavigate();                                   // programmatic navigation [web:171]

  // Persist whenever items change [web:82]
  useEffect(() => {
    setCart(items);
  }, [items]);

  // Subtotal in INR (to match Seeds page display) [web:68]
  const subtotal = useMemo(
    () => items.reduce((sum, it) => sum + (it.priceUSD * USD_TO_INR) * it.qty, 0),
    [items]
  );

  const qtyOf = (id) => items.find((i) => i.id === id)?.qty || 1;

  const changeQty = (id, next) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, qty: Math.max(1, next) } : it
      )
    );
  };

  const inc = (id) => changeQty(id, qtyOf(id) + 1);

  const dec = (id) => {
    const q = qtyOf(id);
    if (q <= 1) setItems((prev) => prev.filter((i) => i.id !== id));
    else changeQty(id, q - 1);
  };

  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const count = items.reduce((n, i) => n + i.qty, 0);

  return (
    <main className="cart-screen">
      <div className="cart-panel">
        <header className="cart-top">
          <h2>Shopping Cart ({count})</h2>
          <button
            className="icon-btn"
            aria-label="Close cart"
            onClick={() => navigate("/seeds")}
          >
            ×
          </button>
        </header>

        {items.length === 0 ? (
          <div className="empty">
            <p>No items yet.</p>
            <Link className="link" to="/seeds">Continue shopping</Link>
          </div>
        ) : (
          <ul className="cart-list">
            {items.map((it) => {
              const unitINR = fmtINR.format(toINR(it.priceUSD));           // ₹ per unit [web:62]
              const lineINR = fmtINR.format(toINR(it.priceUSD) * it.qty);  // ₹ line total [web:62]
              return (
                <li className="cart-row" key={it.id}>
                  <img className="thumb" src={it.image} alt={it.title} />
                  <div className="info">
                    <div className="name">{it.title}</div>
                    <div className="price">{unitINR}</div>
                    <div className="qty-wrap" aria-label={`Quantity for ${it.title}`}>
                      <button
                        type="button"
                        className="step"
                        onClick={() => dec(it.id)}
                        aria-label={`Decrease ${it.title}`}
                      >
                        −
                      </button>
                      <input
                        type="number"
                        className="qty-input"
                        min="1"
                        value={it.qty}
                        onChange={(e) => {
                          const v = parseInt(e.target.value || "1", 10);
                          changeQty(it.id, Number.isNaN(v) ? 1 : v);
                        }}
                        aria-label="Quantity"
                      />
                      <button
                        type="button"
                        className="step"
                        onClick={() => inc(it.id)}
                        aria-label={`Increase ${it.title}`}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    className="trash"
                    aria-label={`Remove ${it.title}`}
                    onClick={() => remove(it.id)}
                    title="Remove"
                  >
                    🗑
                  </button>

                  <div className="line-total">{lineINR}</div>
                </li>
              );
            })}
          </ul>
        )}

        <footer className="cart-bottom">
          <div className="sub-row">
            <span>Subtotal</span>
            <span>{fmtINR.format(subtotal)}</span>
          </div>

          <button
            type="button"
            className="checkout-btn"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>
        </footer>
      </div>
    </main>
  );
}
