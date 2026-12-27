import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact-layout">
      <header className="page-heading">
        <span className="eyebrow">Mari terhubung</span>
        <h1>Hubungi kami</h1>
        <p>Sampaikan pertanyaan, rekomendasi, atau masukan tentang katalog Rakata.</p>
      </header>
      <div className="contact-grid">
        <aside className="contact-aside">
          <h2>Kami siap mendengar.</h2>
          <p>Pesanmu akan membantu kami menghadirkan pengalaman membaca yang lebih baik.</p>
        </aside>
        {submitted ? (
          <div className="success-state" role="status">
            <span className="eyebrow">Berhasil</span>
            <h2>Pesan terkirim</h2>
            <p>Terima kasih telah menghubungi Rakata.</p>
            <button className="button button-secondary" type="button" onClick={() => setSubmitted(false)}>
              Kirim pesan lagi
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="contact-name">Nama</label>
              <input id="contact-name" type="text" required />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input id="contact-email" type="email" required />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">Pesan</label>
              <textarea id="contact-message" required rows={5} />
            </div>
            <button className="button form-submit" type="submit">Kirim pesan</button>
          </form>
        )}
      </div>
    </section>
  );
}

export default Contact;
