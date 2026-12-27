import { useState } from "react";
import { books } from "../data/books";
import BookCard from "../components/BookCard";

function ProductList() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase("id");
  const filteredBooks = books.filter((book) =>
    `${book.title} ${book.genre} ${book.year} ${book.author}`
      .toLocaleLowerCase("id")
      .includes(normalizedQuery),
  );

  return (
    <section>
      <header className="page-heading">
        <span className="eyebrow">Jelajahi Rakata</span>
        <h1>Koleksi buku</h1>
        <p>
          Dari kisah yang menggetarkan hingga wawasan yang membuka pikiran.
          Temukan buku yang tepat untuk menemanimu membaca.
        </p>
      </header>

      <div className="catalog-toolbar">
        <p className="catalog-count" aria-live="polite">
          Menampilkan {filteredBooks.length} dari {books.length} buku
        </p>
        <input
          className="search-field"
          type="search"
          aria-label="Cari buku berdasarkan judul, penulis, genre, atau tahun"
          placeholder="Cari judul, penulis, genre, atau tahun..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="product-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => <BookCard key={book.id} book={book} />)
        ) : (
          <p className="empty-state">
            Buku tidak ditemukan. Coba kata kunci atau genre lain.
          </p>
        )}
      </div>
    </section>
  );
}

export default ProductList;
