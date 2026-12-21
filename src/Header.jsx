import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 60);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header id="header" className={scrolled ? 'scrolled' : ''}>
      <div className="wrap nav">
        <Link to="/#home" className="brand" onClick={closeMenu}>
          <div className="brand-icon">🌿</div>
          {pathname === '/' ? 'अमृतवनकुंज' : <>ROOT <span>&</span> ROOF</>}
        </Link>
        <nav className={`navlinks${menuOpen ? ' open' : ''}`} id="navlinks">
          <Link to="/#home" onClick={closeMenu}>Home</Link>
          <Link to="/#about" onClick={closeMenu}>About</Link>
          <Link to="/#services" onClick={closeMenu}>Services</Link>
          <Link to="/#types" onClick={closeMenu}>Garden Types</Link>
          <Link to="/#gallery" onClick={closeMenu}>Gallery</Link>
          <Link to="/#contact" onClick={closeMenu}>Contact</Link>
        </nav>
        <Link to="/#contact" className="nav-cta" onClick={closeMenu}>Plan My Garden {'\u2192'}</Link>
        <button className="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '×' : '☰'}</button>
      </div>
    </header>
  );
}
