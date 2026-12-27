# Praktikum 12 — Rakata, Katalog Buku

Website katalog buku multi-halaman menggunakan React, Vite, dan React Router
DOM. Jelajahi daftar buku, cari berdasarkan judul/penulis/genre/tahun, lalu buka
halaman detail tiap buku.

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

## Halaman

- `/` — Beranda
- `/products` — Koleksi buku
- `/products/:id` — Detail buku berdasarkan URL parameter
- `/about` — Tentang website
- `/contact` — Formulir kontak simulasi
- `/users` — Contoh data user dari JSONPlaceholder API
- URL lain — Halaman 404

Navbar menggunakan `NavLink` untuk menandai halaman aktif. Halaman detail
membaca parameter `id` dengan `useParams` dan menyediakan tombol kembali dengan
`useNavigate`. Route halaman berbagi layout Navbar dan Footer. Data koleksi buku
disimpan lokal agar daftar dan detail dapat digunakan tanpa API buku eksternal.
