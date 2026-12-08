import { useState } from 'react';

function Header({ logoText, navLinks, theme, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleToggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header>
      <nav className={isMenuOpen ? 'active' : ''}>
        <div className="logo">{logoText}</div>

        <button
          id="hamburger"
          className="hamburger"
          onClick={handleToggleMenu}
          aria-label="Otwórz lub zamknij menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        <ul id="nav-menu">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={handleLinkClick}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          id="theme-toggle"
          className="btn"
          onClick={onToggleTheme}
        >
          {theme === 'dark' ? 'Jasny motyw' : 'Ciemny motyw'}
        </button>
      </nav>
    </header>
  );
}

export default Header;