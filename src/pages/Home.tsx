import { Link } from 'react-router-dom'
import { MenuRow } from '@/components/MenuRow'
import { SectionLabel } from '@/components/SectionLabel'
import { empresa, whatsappUrl } from '@/data/empresa'
import { pizzasInstitucionais } from '@/data/cardapio'
import { usePageTitle } from '@/hooks/usePageTitle'
import './Home.css'

const destaques = pizzasInstitucionais.filter((item) =>
  ['marguerita', 'calabresa', 'frango-catupiry', 'moda-da-casa', 'carne-seca', 'chocolate'].includes(item.slug),
)

const faqs = [
  {
    pergunta: 'Vocês fazem entrega?',
    resposta: 'Não. O atendimento é para retirada no balcão, em Santo Hilário.',
  },
  {
    pergunta: 'Como faço o pedido?',
    resposta: 'Pelo WhatsApp da casa. O pedido chega direto para quem produz a pizza.',
  },
  {
    pergunta: 'Quais são os tamanhos?',
    resposta: 'Pequena, 25 cm com 6 fatias, e grande, 35 cm com 8 fatias.',
  },
  {
    pergunta: 'Qual o horário?',
    resposta: `${empresa.horario}. ${empresa.fechado}.`,
  },
]

export function Home() {
  usePageTitle('Pizzaria em Goiânia')

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <SectionLabel align="left">Forno alto em Goiânia</SectionLabel>
            <h1>Dois dias na massa.<br />Depois, o forno alto.</h1>
            <p className="lead">
              A massa descansa 48 horas. O molho é feito todo dia. Cada pizza é montada na hora, em
              Santo Hilário, com retirada no balcão.
            </p>
            <div className="actions">
              <a className="btn btn--gold" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Pedir retirada
              </a>
              <Link to="/portfolio" className="text-link">
                Ver o cardápio
              </Link>
            </div>
          </div>
          <div className="hero__photos">
            <img
              className="hero__photo hero__photo--main"
              src="/hero-pizza-margherita-destaque.png"
              alt="Pizza marguerita da Don Salerno"
              width={640}
              height={640}
            />
            <img
              className="hero__photo hero__photo--round"
              src="/home-banner-pizza.png"
              alt="Detalhe da pizza marguerita da Don Salerno"
              width={280}
              height={280}
            />
          </div>
        </div>
      </section>

      <section className="stats" aria-label="Números da casa">
        <div className="container stats__grid">
          <div>
            <strong>48 h</strong>
            <span>massa em descanso</span>
          </div>
          <div>
            <strong>Alto</strong>
            <span>forno da casa</span>
          </div>
          <div>
            <strong>25 / 35</strong>
            <span>cm, pequena e grande</span>
          </div>
          <div>
            <strong>Balcão</strong>
            <span>retirada em Santo Hilário</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container menu-board">
          <SectionLabel>O cardápio</SectionLabel>
          <h2>Pizza e o que vai nela</h2>
          <p className="lead menu-board__lead">
            Pequena e grande, com o valor de cada tamanho.
          </p>
          <div className="menu-list">
            {destaques.map((item) => (
              <MenuRow
                key={item.slug}
                nome={item.nome}
                descricao={item.descricao}
                precoPequena={item.precoPequena}
                precoGrande={item.precoGrande}
              />
            ))}
          </div>
          <div className="menu-board__more">
            <Link to="/portfolio" className="text-link">
              Ver a carta completa
            </Link>
          </div>
        </div>
      </section>

      <section className="section story">
        <div className="container story__grid">
          <img
            className="arch-photo"
            src="/hero-pizza-carne-seca-cream-cheese.png"
            alt="Pizza de carne seca da Don Salerno"
            width={520}
            height={640}
          />
          <div>
            <SectionLabel align="left">A casa</SectionLabel>
            <h2>
              Uma cozinha de bairro,
              <br />
              feita na hora.
            </h2>
            <p className="lead">
              Somos uma pizzaria de Goiânia com raízes italianas. A receita vem da cozinha, do forno
              alto e do cuidado com cada pedido.
            </p>
            <ul className="gold-list">
              <li>Massa fermentada com tempo, não com pressa</li>
              <li>Molho preparado diariamente</li>
              <li>Ingredientes selecionados e porções honestas</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section faq">
        <div className="container faq__inner">
          <SectionLabel>Bom saber</SectionLabel>
          <h2>Perguntas do pedido</h2>
          <div className="faq__list">
            {faqs.map((item) => (
              <details key={item.pergunta}>
                <summary>{item.pergunta}</summary>
                <p>{item.resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section visit">
        <div className="container visit__inner">
          <SectionLabel>Visite</SectionLabel>
          <h2>Peça uma pizza</h2>
          <p className="lead visit__lead">
            Retirada no balcão, pelo WhatsApp ou telefone. Sem entrega.
          </p>
          <div className="visit__cols">
            <div>
              <h3>Onde estamos</h3>
              {empresa.enderecoLinhas.map((linha) => (
                <p key={linha}>{linha}</p>
              ))}
              <p>{empresa.referencia}</p>
            </div>
            <div>
              <h3>Horário</h3>
              <p>18h às 23h</p>
              <p>{empresa.horarioDias}</p>
              <p>{empresa.fechado}</p>
            </div>
            <div>
              <h3>Fale conosco</h3>
              <p>
                <a href={empresa.telefoneHref}>{empresa.telefoneLabel}</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
