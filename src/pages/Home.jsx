import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">Katalog buku pilihan</span>
          <h1>Cerita yang tinggal <span>lebih lama.</span></h1>
          <p className="hero-copy">
            Temukan buku istimewa dari berbagai genre, jelajahi cerita di
            baliknya, dan pilih bacaan berikutnya di Rakata.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/products">
              Jelajahi koleksi <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button-secondary" to="/about">
              Tentang Rakata
            </Link>
          </div>
        </div>
      </section>

      <section className="feature-strip" aria-label="Tentang koleksi">
        <div className="feature">
          <strong>Pilihan terkurasi</strong>
          <p>Kumpulan cerita lintas genre yang layak masuk rak bacaanmu.</p>
        </div>
        <div className="feature">
          <strong>Detail lengkap</strong>
          <p>Kenali sinopsis, penulis, penerbit, dan informasi setiap buku.</p>
        </div>
        <div className="feature">
          <strong>Temukan favoritmu</strong>
          <p>Cari judul atau genre untuk menemukan cerita yang tepat.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
