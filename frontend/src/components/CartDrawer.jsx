import { useState } from "react";
import apiClient from "../apiClient";

export default function CartDrawer({ open, onClose, items, onClear }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const total = items.reduce((sum, i) => sum + Number(i.price || 0), 0);

  const handleCheckout = async () => {
    if (!items.length) return;
    setSubmitting(true);
    try {
      await apiClient.post("/orders", {
        customerName: name || "Guest User",
        email: email || "guest@example.com",
        totalAmount: total
      });
      alert("Order placed (demo). Check backend /orders table.");
      onClear();
      setName("");
      setEmail("");
    } catch (e) {
      console.error(e);
      alert("Failed to place order (demo). Check console.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`cart-backdrop ${open ? "open" : ""}`}>
      <aside className="cart-drawer">
        <header className="cart-header">
          <h4>Your Cart</h4>
          <button className="btn tiny ghost" onClick={onClose}>
            Close
          </button>
        </header>
        <div className="cart-body">
          {items.length === 0 && (
            <p className="muted">No items yet. Add books or products to your cart.</p>
          )}
          {items.map((item, idx) => (
            <div key={idx} className="cart-line">
              <div>
                <div className="cart-title">{item.name}</div>
                <div className="muted small">{item.type}</div>
              </div>
              <div className="cart-price">₹{item.price}</div>
            </div>
          ))}
        </div>
        <footer className="cart-footer">
          <div className="cart-total">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
          <div className="cart-form">
            <input
              className="cart-input"
              placeholder="Your name (demo)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="cart-input"
              placeholder="Email (demo)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <button
            className="btn primary"
            disabled={!items.length || submitting}
            onClick={handleCheckout}
          >
            {submitting ? "Placing order..." : "Checkout (Demo)"}
          </button>
        </footer>
      </aside>
    </div>
  );
}
