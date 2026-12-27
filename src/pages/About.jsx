function About() {
  return (
    <section>
      <header className="page-heading">
        <span className="eyebrow">Cerita di balik Rakata</span>
        <h1>Tentang kami</h1>
        <p>Ruang kecil untuk merayakan buku dan cerita yang membuat kita merasa, berpikir, dan melihat dunia dengan cara berbeda.</p>
      </header>
      <div className="content-panel">
        <h2>Dibuat untuk pencinta cerita</h2>
        <p>
          Rakata adalah katalog buku sederhana yang menyajikan pilihan bacaan
          lintas genre beserta sinopsis, informasi penulis, dan penerbitnya.
          Website ini dibuat sebagai proyek Praktikum Teknologi Web untuk
          mempraktikkan React dan navigasi multi-halaman.
        </p>
        <p>
          Di balik tampilannya, Rakata menggunakan React Router untuk nested
          route, navigasi aktif, serta halaman detail yang membaca parameter
          dari URL. Koleksi buku dan pencarian membantu pengunjung menemukan
          cerita yang ingin mereka baca.
        </p>
      </div>
    </section>
  );
}

export default About;
