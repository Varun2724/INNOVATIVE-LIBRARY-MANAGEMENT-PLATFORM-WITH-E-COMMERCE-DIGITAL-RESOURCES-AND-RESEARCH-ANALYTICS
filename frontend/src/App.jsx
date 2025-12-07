import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import BookGrid from "./components/BookGrid.jsx";
import ShopGrid from "./components/ShopGrid.jsx";
import AnalyticsPanel from "./components/AnalyticsPanel.jsx";
import CartDrawer from "./components/CartDrawer.jsx";

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (item) => {
    setCartItems((prev) => [...prev, item]);
    setCartOpen(true);
  };

  return (
    <div className="app-shell">
      <Navbar onCartClick={() => setCartOpen(true)} />
      <main className="main">
        <Hero />
        <BookGrid onAddToCart={handleAddToCart} />
        <ShopGrid onAddToCart={handleAddToCart} />
        <AnalyticsPanel />
      </main>
      <footer className="footer">
        <span>Innovative Library Management Platform · Library + E‑Commerce + Analytics demo</span>
      </footer>
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onClear={() => setCartItems([])}
      />
    </div>
  );
}
