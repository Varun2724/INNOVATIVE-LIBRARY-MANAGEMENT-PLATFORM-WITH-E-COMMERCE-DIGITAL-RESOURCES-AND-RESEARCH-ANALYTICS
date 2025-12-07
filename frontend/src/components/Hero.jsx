export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2>One platform for readers, buyers & researchers.</h2>
        <p>
          Blend library services, curated e‑commerce, and analytics into a single
          modern workspace your users will actually enjoy using.
        </p>
        <div className="hero-actions">
          <a href="#catalog">
            <button className="btn primary">Explore Library</button>
          </a>
          <a href="#shop">
            <button className="btn ghost">Visit Shop</button>
          </a>
        </div>
      </div>
      <div className="hero-panel">
        <div className="stat-card">
          <span className="stat-label">Titles indexed</span>
          <span className="stat-value">5</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Commerce items</span>
          <span className="stat-value">4</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Sample revenue</span>
          <span className="stat-value">₹5,597+</span>
        </div>
      </div>
    </section>
  );
}
