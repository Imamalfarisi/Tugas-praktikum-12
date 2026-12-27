import { useParams, useNavigate } from "react-router-dom";
import { books } from "../data/books";
import NotFound from "./NotFound";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = books.find((item) => item.id === id);

  if (!book) return <NotFound />;

  return (
    <article className="product-detail">
      <div className="detail-image">
        <img src={book.image} alt={`Cover buku ${book.title}`} />
      </div>
      <div className="detail-copy">
        <span className="eyebrow">Pilihan Rakata</span>
        <h1>{book.title}</h1>
        <div className="detail-meta">
          <span className="detail-chip">{book.year}</span>
          <span className="detail-chip">{book.genre}</span>
          <span className="detail-chip">{book.pages}</span>
          <span className="detail-chip detail-rating">★ {book.rating}</span>
        </div>
        <p>{book.synopsis}</p>

        <section className="detail-section">
          <h2>Penulis</h2>
          <p>{book.author}</p>
        </section>
        <section className="detail-section">
          <h2>Penerbit</h2>
          <p>{book.publisher}</p>
        </section>

        <button
          className="button button-secondary back-button"
          type="button"
          onClick={() => navigate(-1)}
        >
          <span aria-hidden="true">←</span> Kembali
        </button>
      </div>
    </article>
  );
}

export default ProductDetail;
