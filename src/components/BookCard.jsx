import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <Link className="product-card" to={`/products/${book.id}`}>
      <div className="product-image-wrap">
        <img className="product-image" src={book.image} alt={`Cover ${book.title}`} />
        <span className="poster-overlay" aria-hidden="true" />
        <span className="poster-year">{book.year}</span>
      </div>
      <div className="product-card-body">
        <span className="product-category">{book.genre}</span>
        <h2>{book.title}</h2>
        <div className="book-card-meta">
          <span>{book.pages}</span>
          <span className="book-rating">★ {book.rating}</span>
        </div>
      </div>
    </Link>
  );
}

export default BookCard;
