import { useEffect, useState } from "react";
import apiClient from "../apiClient";

export default function BookGrid({ onAddToCart }) {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    apiClient
      .get("/books")
      .then((res) => setBooks(res.data))
      .finally(() => setLoading(false));
  }, []);

  const filtered = query
    ? books.filter((b) =>
        b.title.toLowerCase().includes(query.toLowerCase().trim())
      )
    : books;

  return (
    <section id="catalog" className="section">
      <div className="section-header">
        <h3>Smart Catalog</h3>
        <input
          className="search"
          placeholder="Search by title…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      {loading && <p className="muted">Loading books…</p>}
      <div className="grid">
        {filtered.map((book) => (
          <article key={book.id} className="card book-card">
            <div className="book-cover">
              {book.coverUrl ? (
                <img src={book.coverUrl} alt={book.title} />
              ) : (
                <div className="cover-placeholder">📘</div>
              )}
              <span className="chip">{book.category || "General"}</span>
            </div>
            <div className="book-body">
              <h4>{book.title}</h4>
              <p className="muted">by {book.author}</p>
              <p className="desc">
                {book.description
                  ? book.description.slice(0, 110) + "…"
                  : "No description available."}
              </p>
              <div className="book-footer">
                <span className="price">₹{book.price}</span>
                <button
                  className="btn tiny"
                  onClick={() =>
                    onAddToCart({
                      id: `book-${book.id}`,
                      name: book.title,
                      price: book.price,
                      type: "BOOK"
                    })
                  }
                >
                  Add to cart
                </button>
              </div>
            </div>
          </article>
        ))}
        {!loading && filtered.length === 0 && (
          <p className="muted">No books found. Try a different keyword.</p>
        )}
      </div>
    </section>
  );
}
