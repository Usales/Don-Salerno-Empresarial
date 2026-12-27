import { Link } from 'react-router-dom'
import { PageIntro } from '@/components/PageIntro'
import { usePageTitle } from '@/hooks/usePageTitle'
import './Pages.css'

export function Sobre() {
  usePageTitle('A casa')

  return (
    <>
      <PageIntro
        kicker="A casa"
        title="Raiz italiana, cozinha de Goiânia."
        text="A Don Salerno é uma pizzaria de Santo Hilário. A receita vem da cozinha, do forno alto e do cuidado com cada pedido."
      />

      <section className="section story-page">
        <div className="container story-page__grid">
          <img
            className="arch-photo"
            src="/hero-pizza-margherita-destaque.png"
            alt="Pizza marguerita da Don Salerno"
            width={520}
            height={640}
          />
          <div>
            <h2>Massa com tempo. Molho do dia.</h2>
            <p className="lead">
              A massa descansa 48 horas. O molho é preparado todo dia, com tomates selecionados. Cada
              pizza é montada na hora, com ingredientes frescos e o mesmo cuidado em cada pedido.
            </p>
            <ul className="gold-list">
              <li>Massa fermentada com tempo, não com pressa</li>
              <li>Molho preparado diariamente</li>
              <li>Ingredientes selecionados e porções honestas</li>
              <li>Atendimento próximo, com retirada no balcão</li>
            </ul>
            <div className="actions">
              <Link to="/portfolio" className="btn btn--gold">
                Ver o cardápio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
