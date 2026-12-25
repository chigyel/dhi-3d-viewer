
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Our Businesses', href: '#businesses' },
    { name: 'News & Updates', href: '#news' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="nav-brand">
        <span className="brand-mark">DHI</span>
        <span className="brand-description">
          DRUK HOLDING AND INVESTMENTS
        </span>
      </a>

      <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
  );
}
