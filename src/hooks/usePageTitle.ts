import { useEffect } from 'react'

const BASE = 'Don Salerno'

export function usePageTitle(titulo: string) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | ${BASE}` : `${BASE} | Pizzaria em Goiânia`
  }, [titulo])
}
