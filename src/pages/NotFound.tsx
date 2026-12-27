import { Link } from 'react-router-dom'
import { PageIntro } from '@/components/PageIntro'
import { usePageTitle } from '@/hooks/usePageTitle'

export function NotFound() {
  usePageTitle('Página não encontrada')

  return (
    <>
      <PageIntro
        kicker="404"
        title="Esta página não existe."
        text="Volte ao início para conhecer a Don Salerno."
      />
      <section className="section">
        <div className="container">
          <Link to="/" className="btn btn--gold">
            Ir para o início
          </Link>
        </div>
      </section>
    </>
  )
}
