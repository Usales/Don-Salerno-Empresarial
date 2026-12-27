import { MenuRow } from '@/components/MenuRow'
import { PageIntro } from '@/components/PageIntro'
import { linhasCardapio, pizzasInstitucionais } from '@/data/cardapio'
import { usePageTitle } from '@/hooks/usePageTitle'
import './Pages.css'

export function Cardapio() {
  usePageTitle('Cardápio')

  return (
    <>
      <PageIntro
        kicker="O cardápio"
        title="Pizza e o que vai nela."
        text="Pequena, 25 cm e 6 fatias. Grande, 35 cm e 8 fatias."
        align="center"
      />

      {linhasCardapio.map((linha) => (
        <section key={linha} className="section menu-page">
          <div className="container">
            <h2>{linha}</h2>
            <div className="menu-list">
              {pizzasInstitucionais
                .filter((item) => item.linha === linha)
                .map((item) => (
                  <MenuRow
                    key={item.slug}
                    nome={item.nome}
                    descricao={item.descricao}
                    precoPequena={item.precoPequena}
                    precoGrande={item.precoGrande}
                  />
                ))}
            </div>
          </div>
        </section>
      ))}
    </>
  )
}
