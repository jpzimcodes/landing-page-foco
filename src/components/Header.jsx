import { useState } from 'react'
import { menuLinks } from '../data/content.js'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen((open) => !open)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#inicio" className="header__logo">
          Foco<span>.</span>
        </a>

        <button
          type="button"
          className="header__toggle"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav
          id="menu-principal"
          className={menuOpen ? 'header__nav header__nav--open' : 'header__nav'}
        >
          <ul>
            {menuLinks.map((link) => (
              <li key={link.id}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
