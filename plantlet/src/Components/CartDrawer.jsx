// src/Components/CartDrawer.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { CART_KEY } from "./Seeds";

const USD_TO_INR = 83.0;
const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const readCart = () => JSON.parse(localStorage.getItem(CART_KEY) || "[]");
const writeCart = (items) => localStorage.setItem(CART_KEY, JSON.stringify(items));

export default function CartDrawer({ open, onClose }) {
  const [items, setItems] = useState([]);
  const titleId = "cart-title";
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (open) {
      setItems(readCart());
      document.body.style.overflow = "hidden";
      setTimeout(() => closeBtnRef.current?.focus(), 0);
    } else {
      document.body.style.overflow = "";
    }
    return () => (document.body.style.overflow = "");
  }, [open]);

  useEffect(() => {
    writeCart(items);
  }, [items]);

  const subtotal = useMemo(
    () => items.reduce((sum, it) => sum + it.priceUSD * USD_TO_INR * it.qty, 0),
    [items]
  );

  const changeQty = (id, next) => {
    setItems((prev) =>
      prev
        .map((it) => (it.id === id ? { ...it, qty: Math.max(1, next) } : it))
    );
  };

  const inc = (id) => changeQty(id, (items.find((i) => i.id === id)?.qty || 0) + 1);
  const dec = (id) => {
    const current = items.find((i) => i.id === id)?.qty || 1;
    if (current <= 1) {
      setItems((prev) => prev.filter((i) => i.id !== id));
    } else {
      changeQty(id, current - 1);
    }
  };
  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  if (!open) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
      >
        <header className="cart-head">
          <h2 id={titleId}>Shopping Cart ({items.reduce((n, i) => n + i.qty, 0)})</h2>
          <button
            className="icon-btn"
            aria-label="Close cart"
            onClick={onClose}
            ref={closeBtnRef}
          >
            ×
          </button>
        </header>

        {items.length === 0 ? (
          <p className="muted">No items yet</p>
        ) : (
          <ul className="cart-list">
            {items.map((it) => {
              const unitINR = inr.format(it.priceUSD * USD_TO_INR);
              const lineINR = inr.format(it.priceUSD * USD_TO_INR * it.qty);
              return (
                <li key={it.id} className="cart-item">
                  <img className="thumb" src={it.image} alt={it.title} />
                  <div className="info">
                    <div className="name">{it.title}</div>
                    <div className="unit">{unitINR}</div>
                    <div className="qty-row">
                      <button className="qty-btn" aria-label={`Decrease ${it.title}`} onClick={() => dec(it.id)}>−</button>
                      <input
                        className="qty-input"
                        type="number"
                        min="1"
                        value={it.qty}
                        onChange={(e) => {
                          const v = parseInt(e.target.value || "1", 10);
                          changeQty(it.id, isNaN(v) ? 1 : v);
                        }}
                        aria-label={`Quantity for ${it.title}`}
                      />
                      <button className="qty-btn" aria-label={`Increase ${it.title}`} onClick={() => inc(it.id)}>+</button>
                      <button className="icon-btn" aria-label={`Remove ${it.title}`} onClick={() => remove(it.id)}>🗑</button>
                    </div>
                  </div>
                  <div className="line">{lineINR}</div>
                </li>
              );
            })}
          </ul>
        )}

        <footer className="cart-foot">
          <div className="sub-row">
            <span>Subtotal</span>
            <span>{inr.format(subtotal)}</span>
          </div>
          <button className="checkout-btn" type="button">Proceed to Checkout</button>
        </footer>
      </aside>
    </div>
  );
}
