import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { Home } from '@/pages/Home'
import { Sobre } from '@/pages/Sobre'
import { Casa } from '@/pages/Casa'
import { Cardapio } from '@/pages/Cardapio'
import { Contato } from '@/pages/Contato'
import { Privacidade } from '@/pages/Privacidade'
import { NotFound } from '@/pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="empresa" element={<Sobre />} />
          <Route path="operacao" element={<Casa />} />
          <Route path="portfolio" element={<Cardapio />} />
          <Route path="contato" element={<Contato />} />
          <Route path="privacidade" element={<Privacidade />} />
          <Route path="sobre" element={<Navigate to="/empresa" replace />} />
          <Route path="casa" element={<Navigate to="/empresa" replace />} />
          <Route path="cardapio" element={<Navigate to="/portfolio" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
