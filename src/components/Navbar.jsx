import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Navigasi utama">
        <NavLink to="/" className="brand" aria-label="Rakata, halaman utama">
          <span className="brand-mark" aria-hidden="true">⌂</span>
          <span>rakata<span className="brand-mark-text">.</span></span>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            Beranda
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            Koleksi Buku
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            Tentang
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            Kontak
          </NavLink>
          <NavLink to="/users" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            Demo API
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
