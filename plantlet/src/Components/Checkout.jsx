// src/Components/Checkout.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import emailjs from "@emailjs/browser"; // npm i @emailjs/browser
import "./Checkout.css";

const USD_TO_INR = 83.0;
const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 });
const CART_KEY = "cart_items";
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || "[]");
const setCart = (items) => localStorage.setItem(CART_KEY, JSON.stringify(items));

// EmailJS config (provided)
const SERVICE_ID = "service_i30udhi";
const TEMPLATE_ID = "template_6vofhet";
const PUBLIC_KEY = "qe1mGw9kEr7dZOzc3"; // ensure this matches the EmailJS dashboard public key

export default function Checkout() {
  const navigate = useNavigate();
  const [cart] = useState(getCart());
  const [paymentMethod, setPaymentMethod] = useState("online"); // "online" | "cod"

  // Toast state
  const [toast, setToast] = useState({ open: false, type: "success", msg: "" });
  const toastTimer = useRef(null);
  const [sending, setSending] = useState(false); // prevent double clicks per EmailJS rate-limit

  function openToast(type, msg, ms = 4000) {
    setToast({ open: true, type, msg });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, open: false })), ms);
  }

  // Init EmailJS once before any send
  useEffect(() => {
    emailjs.init({ publicKey: PUBLIC_KEY });
  }, []);

  const totals = useMemo(() => {
    const subtotalUSD = cart.reduce((s, it) => s + it.priceUSD * it.qty, 0);
    const shippingUSD = cart.length > 0 ? 1.5 : 0;
    const taxUSD = subtotalUSD * 0.05;
    const totalUSD = subtotalUSD + shippingUSD + taxUSD;
    return {
      subtotalINR: inr.format(subtotalUSD * USD_TO_INR),
      shippingINR: inr.format(shippingUSD * USD_TO_INR),
      taxINR: inr.format(taxUSD * USD_TO_INR),
      totalINR: inr.format(totalUSD * USD_TO_INR),
      rawTotalINR: totalUSD * USD_TO_INR,
    };
  }, [cart]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    // Native validation
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Collect user fields for email
    const fd = new FormData(form);
    const fullName = fd.get("name")?.toString() || "";
    const email = fd.get("email")?.toString() || "";

    // Guard invalid/missing email to avoid 422
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      form.reportValidity();
      return;
    }

    // Create order ID
    const orderId = "ORD" + Math.floor(100000 + Math.random() * 900000);

    // Dates: today and +7 days
    const today = new Date();
    const orderDate = today.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    const delivery = new Date(today);
    delivery.setDate(delivery.getDate() + 7);
    const deliveryDate = delivery.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

    // EmailJS template variables (must match template placeholders; To uses {{email}})
    const templateParams = {
      email, // matches {{email}} in the template
      to_name: fullName || "Customer",
      order_id: orderId,
      order_date: orderDate,
      delivery_date: deliveryDate,
      total_inr: totals.totalINR,
      brand: "Plantlet",
      payment_method: paymentMethod === "cod" ? "Cash on Delivery" : "Online Payment",
    };

    try {
      setSending(true); // block double submit due to 1 req/sec limit
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
      openToast("success", "Confirmation email sent.");
    } catch (err) {
      console.error("EmailJS 422 or other error:", err);
      openToast("error", "Email could not be sent. Please try again.");
    } finally {
      setSending(false);
    }

    // Clear cart and go to success page
    setCart([]);
    navigate("/order-success", { state: { orderId, paymentMethod } });
  };

  return (
    <section className="checkout">
      <div className="checkout-container">
        <h2 className="checkout-title">Checkout</h2>
        <p className="checkout-sub">Provide shipping and payment details to place the order.</p>

        <div className="checkout-grid">
          {/* Left: form */}
          <form className="checkout-card" onSubmit={handleSubmit}>
            <div className="checkout-body">
              <h3 className="section-title">Shipping</h3>
              <div className="form-grid">
                <label>
                  Full name
                  <input type="text" name="name" required />
                </label>
                <label>
                  Email
                  <input type="email" name="email" required />
                </label>
                <label className="grid-span-2">
                  Address
                  <input type="text" name="address" required />
                </label>
                <label>
                  City
                  <input type="text" name="city" required />
                </label>
                <label>
                  Postal code
                  <input
                    type="text"
                    name="postal"
                    required
                    pattern="^[0-9]{5,6}$"
                    title="Enter a valid 5-6 digit code"
                  />
                </label>
                <label className="grid-span-2">
                  Country
                  <input type="text" name="country" required />
                </label>
                <label>
                  Phone
                  <input
                    type="tel"
                    name="phone"
                    required
                    inputMode="numeric"
                    pattern="^[0-9]{10}$"
                    title="Enter a valid 10-digit phone number"
                    placeholder="10-digit mobile"
                    autoComplete="tel"
                  />
                </label>
              </div>

              {/* Payment method */}
              <h3 className="section-title">Payment Method</h3>
              <div className="radio-row" role="radiogroup" aria-label="Payment method">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={paymentMethod === "online"}
                    onChange={() => setPaymentMethod("online")}
                    required
                  />
                  Online Payment
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    required
                  />
                  Cash on Delivery
                </label>
              </div>

              {/* Payment details only for Online */}
              {paymentMethod === "online" && (
                <>
                  <h3 className="section-title">Payment</h3>
                  <div className="form-grid">
                    <label className="grid-span-2">
                      Card number
                      <input
                        type="text"
                        name="card"
                        required
                        pattern="^[0-9]{12,19}$"
                        title="Enter 12-19 digits"
                        inputMode="numeric"
                      />
                    </label>
                    <label>
                      Expiry (MM/YY)
                      <input
                        type="text"
                        name="exp"
                        required
                        pattern="^(0[1-9]|1[0-2])\\/\\d{2}$"
                        title="Format MM/YY"
                        inputMode="numeric"
                      />
                    </label>
                    <label>
                      CVV
                      <input
                        type="password"
                        name="cvv"
                        required
                        pattern="^[0-9]{3,4}$"
                        title="3-4 digits"
                        inputMode="numeric"
                      />
                    </label>
                  </div>
                </>
              )}

              <div className="checkout-actions">
                <Link to="/cart" className="btn link-reset">Back to Cart</Link>
                <button className="btn" type="submit" disabled={sending}>
                  {sending ? "Placing..." : paymentMethod === "cod" ? "Place COD Order" : "Place Order"}
                </button>
              </div>
            </div>
          </form>

          {/* Right: order summary */}
          <aside className="checkout-card summary-card">
            <div className="checkout-body">
              <h3 className="section-title">Order Summary</h3>
              <ul className="summary-list">
                {cart.map((it) => (
                  <li key={it.id} className="summary-item">
                    <div className="summary-media">
                      <img src={it.image} alt={it.title} loading="lazy" />
                    </div>
                    <div className="summary-text">
                      <div className="summary-title">{it.title}</div>
                      <div className="summary-sub">
                        Qty: {it.qty} · {inr.format(it.priceUSD * USD_TO_INR)}
                      </div>
                    </div>
                    <div className="summary-amt">
                      {inr.format(it.priceUSD * it.qty * USD_TO_INR)}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="summary-row">
                <span>Subtotal</span><span>{totals.subtotalINR}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span><span>{totals.shippingINR}</span>
              </div>
              <div className="summary-row">
                <span>Tax</span><span>{totals.taxINR}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span><span>{totals.totalINR}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Toast popup */}
      {toast.open && (
        <div
          className={`toast ${toast.type}`}
          role="status"
          aria-live="polite"
          aria-atomic="true"
          style={{
            position: "fixed",
            right: 18,
            bottom: 18,
            display: "grid",
            gridTemplateColumns: "auto 1fr auto",
            gap: 10,
            padding: "12px 14px",
            minWidth: 280,
            maxWidth: 420,
            borderRadius: 12,
            boxShadow: "0 12px 28px rgba(0,0,0,0.18)",
            zIndex: 9999,
            color: toast.type === "success" ? "#0b2e13" : "#881337",
            background: toast.type === "success" ? "#ecfdf3" : "#fff1f2",
            border: `1px solid ${toast.type === "success" ? "#bbf7d0" : "#fecdd3"}`,
            animation: "toast-in 280ms ease-out, toast-out 350ms ease-in 3.8s forwards",
          }}
        >
          <div style={{ fontSize: 20 }}>{toast.type === "success" ? "✅" : "⚠️"}</div>
          <div style={{ fontSize: 14, lineHeight: 1.4 }}>{toast.msg}</div>
          <button
            aria-label="Close"
            onClick={() => setToast((t) => ({ ...t, open: false }))}
            style={{ border: "none", background: "transparent", fontSize: 18, cursor: "pointer" }}
          >
            ×
          </button>
        </div>
      )}

      {/* Keyframes for toast */}
      <style>{`
        @keyframes toast-in { from { transform: translateY(14px) scale(0.98); opacity: 0; } to { transform: translateY(0) scale(1); opacity: 1; } }
        @keyframes toast-out { to { transform: translateY(8px); opacity: 0; } }
      `}</style>
    </section>
  );
}
