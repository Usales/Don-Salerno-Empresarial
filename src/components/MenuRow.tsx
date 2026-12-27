import { brl } from '@/lib/preco'

type MenuRowProps = {
  nome: string
  descricao: string
  precoGrande: number
  precoPequena?: number
}

export function MenuRow({ nome, descricao, precoGrande, precoPequena }: MenuRowProps) {
  return (
    <article className="menu-item">
      <div className="menu-item__top">
        <h3>{nome}</h3>
        <span className="menu-item__dots" aria-hidden />
        <strong>
          {precoPequena != null ? (
            <>
              <span>P {brl(precoPequena)}</span>
              <span>G {brl(precoGrande)}</span>
            </>
          ) : (
            brl(precoGrande)
          )}
        </strong>
      </div>
      <p>{descricao}</p>
    </article>
  )
}
