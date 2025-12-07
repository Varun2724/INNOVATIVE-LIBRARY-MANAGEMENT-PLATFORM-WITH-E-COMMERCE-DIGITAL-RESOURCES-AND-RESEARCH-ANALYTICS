export default function Navbar({ onCartClick }) {
  return (
    <header className="nav">
      <div className="nav-left">
        <span className="logo-glyph">📚</span>
        <div>
          <h1 className="logo-text">Innovative Library</h1>
          <p className="logo-sub">Library · E‑Commerce · Analytics</p>
        </div>
      </div>
      <nav className="nav-links">
        <a href="#catalog">Catalog</a>
        <a href="#shop">Shop</a>
        <a href="#analytics">Insights</a>
        <button className="btn tiny ghost" onClick={onCartClick}>
          View Cart
        </button>
      </nav>
    </header>
  );
}
