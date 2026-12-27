export const empresa = {
  nome: 'Don Salerno',
  razao: 'Don Salerno',
  setor: 'Alimentação',
  cidade: 'Goiânia',
  estado: 'GO',
  endereco: 'Av. Hilário Sebastião de Figueiredo - Santo Hilario, Goiânia - GO, 74780-250',
  enderecoLinhas: [
    'Av. Hilário Sebastião de Figueiredo',
    'Santo Hilário, Goiânia — GO',
    'CEP 74780-250',
  ],
  referencia: 'Ao lado do Armazém Sales',
  telefoneLabel: '+55 62 9444-5929',
  telefoneHref: 'tel:+556294445929',
  whatsappDigits: '556294445929',
  instagramUrl: 'https://www.instagram.com/donsalernopizzaria/',
  horario: 'Quarta a domingo, das 18h às 23h',
  horarioDias: 'Quarta a domingo',
  fechado: 'Fechado às segundas e terças-feiras',
  atendimento: 'Retirada no balcão. Pedidos pelo WhatsApp.',
} as const

export const whatsappUrl = `https://wa.me/${empresa.whatsappDigits}`

const PONTO_REFERENCIA_MAPA = 'Armazém Sales, Goiânia, GO, Brasil'

export const mapaEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(PONTO_REFERENCIA_MAPA)}&hl=pt&z=17&output=embed`
export const mapaAbrirUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(empresa.endereco)}`
