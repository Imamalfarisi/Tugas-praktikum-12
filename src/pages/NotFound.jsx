import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <h2>Halaman tidak ditemukan</h2>
      <p>Sepertinya cerita yang kamu cari tidak ada di katalog ini.</p>
      <Link className="button button-primary" to="/">
        Kembali ke beranda
      </Link>
    </section>
  );
}

export default NotFound;
