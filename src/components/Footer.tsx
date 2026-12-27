import { Link } from 'react-router-dom'
import { empresa } from '@/data/empresa'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__brand">{empresa.nome}</p>
        <p>© {year} {empresa.nome}. Santo Hilário, Goiânia.</p>
        <nav aria-label="Rodapé">
          <Link to="/empresa">A casa</Link>
          <Link to="/portfolio">Cardápio</Link>
          <Link to="/contato">Contato</Link>
          <Link to="/privacidade">Privacidade</Link>
        </nav>
      </div>
    </footer>
  )
}
