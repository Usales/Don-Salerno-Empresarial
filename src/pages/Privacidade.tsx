import { PageIntro } from '@/components/PageIntro'
import { empresa } from '@/data/empresa'
import { usePageTitle } from '@/hooks/usePageTitle'
import './Pages.css'

export function Privacidade() {
  usePageTitle('Privacidade')

  return (
    <>
      <PageIntro
        kicker="LGPD"
        title="Política de privacidade"
        text="Este site apresenta a casa e os canais oficiais. Não há cadastro nem carrinho."
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          <p>
            Ao falar conosco por WhatsApp, telefone ou Instagram, os dados enviados são usados apenas
            para atendimento. Não vendemos informações pessoais.
          </p>
          <p>
            Dúvidas: {empresa.telefoneLabel} · {empresa.endereco}.
          </p>
        </div>
      </section>
    </>
  )
}
