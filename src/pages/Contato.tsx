import { PageIntro } from '@/components/PageIntro'
import { empresa, mapaAbrirUrl, mapaEmbedUrl, whatsappUrl } from '@/data/empresa'
import { usePageTitle } from '@/hooks/usePageTitle'
import './Pages.css'

export function Contato() {
  usePageTitle('Contato')

  return (
    <>
      <PageIntro
        kicker="Visite"
        title="Peça uma pizza."
        text="Retirada no balcão, pelo WhatsApp ou telefone. Não fazemos entregas."
      />

      <section className="section">
        <div className="container contact-grid">
          <div>
            <h3>Onde estamos</h3>
            {empresa.enderecoLinhas.map((linha) => (
              <p key={linha}>{linha}</p>
            ))}
            <p>{empresa.referencia}</p>
            <h3>Horário</h3>
            <p>{empresa.horario}</p>
            <p>{empresa.fechado}</p>
            <h3>Fale conosco</h3>
            <p>
              <a href={empresa.telefoneHref}>{empresa.telefoneLabel}</a>
            </p>
            <div className="actions">
              <a className="btn btn--gold" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Pedir retirada
              </a>
              <a className="text-link" href={empresa.instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </div>
          </div>
          <div>
            <div className="map-embed">
              <iframe
                title="Localização Don Salerno"
                src={mapaEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <p>
              <a className="text-link" href={mapaAbrirUrl} target="_blank" rel="noopener noreferrer">
                Abrir endereço no Google Maps
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
