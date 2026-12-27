import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { whatsappUrl } from '@/data/empresa'

const links = [
  { to: '/', label: 'Início', end: true },
  { to: '/empresa', label: 'A casa' },
  { to: '/portfolio', label: 'Cardápio' },
  { to: '/contato', label: 'Contato' },
]

export function Header() {
  const [aberto, setAberto] = useState(false)

  useEffect(() => {
    document.body.style.overflow = aberto ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [aberto])

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-header__brand" onClick={() => setAberto(false)}>
          Don Salerno
        </Link>

        <nav className={`site-nav${aberto ? ' site-nav--open' : ''}`} aria-label="Principal">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setAberto(false)}
              className={({ isActive }) => (isActive ? 'is-active' : '')}
            >
              {link.label}
            </NavLink>
          ))}
          <a
            className="btn btn--gold site-nav__cta"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setAberto(false)}
          >
            Pedir retirada
          </a>
        </nav>

        <button
          type="button"
          className={`site-header__menu${aberto ? ' site-header__menu--open' : ''}`}
          aria-expanded={aberto}
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setAberto((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
