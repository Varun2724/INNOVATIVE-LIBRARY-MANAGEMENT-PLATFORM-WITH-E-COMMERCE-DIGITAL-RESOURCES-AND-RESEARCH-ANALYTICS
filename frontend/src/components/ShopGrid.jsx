import { useEffect, useState } from "react";
import apiClient from "../apiClient";

export default function ShopGrid({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    apiClient
      .get("/products")
      .then((res) => setProducts(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="shop" className="section">
      <div className="section-header">
        <h3>E‑Commerce · Library Store</h3>
        <p className="muted">
          Offer accessories and devices that complement your library experience.
        </p>
      </div>
      {loading && <p className="muted">Loading products…</p>}
      <div className="grid">
        {products.map((p) => (
          <article key={p.id} className="card book-card">
            <div className="book-cover">
              {p.imageUrl ? (
                <img src={p.imageUrl} alt={p.name} />
              ) : (
                <div className="cover-placeholder">🛒</div>
              )}
              <span className="chip">{p.category || "General"}</span>
            </div>
            <div className="book-body">
              <h4>{p.name}</h4>
              <p className="desc">
                {p.description
                  ? p.description.slice(0, 110) + "…"
                  : "No description available."}
              </p>
              <div className="book-footer">
                <span className="price">₹{p.price}</span>
                <button
                  className="btn tiny"
                  onClick={() =>
                    onAddToCart({
                      id: `product-${p.id}`,
                      name: p.name,
                      price: p.price,
                      type: "PRODUCT"
                    })
                  }
                >
                  Add to cart
                </button>
              </div>
            </div>
          </article>
        ))}
        {!loading && products.length === 0 && (
          <p className="muted">No products defined yet.</p>
        )}
      </div>
    </section>
  );
}
