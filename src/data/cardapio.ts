export type ItemCardapio = {
  slug: string
  nome: string
  linha: 'Clássicas' | 'Especiais' | 'Doces'
  descricao: string
  precoGrande: number
  precoPequena: number
}

export const pizzasInstitucionais: ItemCardapio[] = [
  {
    slug: 'mussarela',
    nome: 'Mussarela',
    linha: 'Clássicas',
    descricao: 'Molho de tomate, mussarela, tomate e orégano.',
    precoPequena: 39.9,
    precoGrande: 69.99,
  },
  {
    slug: 'calabresa',
    nome: 'Calabresa',
    linha: 'Clássicas',
    descricao: 'Molho de tomate, mussarela, calabresa, cebola e orégano.',
    precoPequena: 39.9,
    precoGrande: 69.99,
  },
  {
    slug: 'marguerita',
    nome: 'Marguerita',
    linha: 'Clássicas',
    descricao: 'Molho de tomate, mussarela, tomate, parmesão, manjericão e orégano.',
    precoPequena: 39.9,
    precoGrande: 64.99,
  },
  {
    slug: 'portuguesa',
    nome: 'Portuguesa',
    linha: 'Clássicas',
    descricao: 'Molho de tomate, mussarela, presunto, ovo, cebola, ervilha e orégano.',
    precoPequena: 49.9,
    precoGrande: 69.99,
  },
  {
    slug: 'presunto-mussarela',
    nome: 'Presunto e Mussarela',
    linha: 'Clássicas',
    descricao: 'Molho de tomate, mussarela, presunto, tomate e orégano.',
    precoPequena: 39.9,
    precoGrande: 59.99,
  },
  {
    slug: 'napolitana',
    nome: 'Napolitana',
    linha: 'Clássicas',
    descricao: 'Molho de tomate, mussarela, tomate, parmesão, alho frito e orégano.',
    precoPequena: 49.9,
    precoGrande: 69.99,
  },
  {
    slug: 'frango-catupiry',
    nome: 'Frango com Catupiry',
    linha: 'Especiais',
    descricao: 'Molho de tomate, mussarela, frango desfiado, catupiry e orégano.',
    precoPequena: 49.99,
    precoGrande: 74.99,
  },
  {
    slug: 'bacon',
    nome: 'Bacon',
    linha: 'Especiais',
    descricao: 'Molho de tomate, mussarela, bacon, cebola e orégano.',
    precoPequena: 45.9,
    precoGrande: 69.99,
  },
  {
    slug: 'quatro-queijos',
    nome: 'Quatro Queijos',
    linha: 'Especiais',
    descricao: 'Molho de tomate, mussarela, provolone, catupiry, gorgonzola, parmesão e orégano.',
    precoPequena: 49.9,
    precoGrande: 69.99,
  },
  {
    slug: 'milho-bacon',
    nome: 'Milho com Bacon',
    linha: 'Especiais',
    descricao: 'Molho de tomate, mussarela, milho, bacon e orégano.',
    precoPequena: 45.9,
    precoGrande: 69.99,
  },
  {
    slug: 'moda-da-casa',
    nome: 'À Moda da Casa',
    linha: 'Especiais',
    descricao: 'Molho de tomate, mussarela, calabresa, presunto, bacon, cebola e orégano.',
    precoPequena: 39.9,
    precoGrande: 79.99,
  },
  {
    slug: 'carne-seca',
    nome: 'Carne Seca com Catupiry',
    linha: 'Especiais',
    descricao: 'Molho de tomate, mussarela, carne seca, catupiry, cebola e orégano.',
    precoPequena: 59.9,
    precoGrande: 79.99,
  },
  {
    slug: 'chocolate',
    nome: 'Chocolate',
    linha: 'Doces',
    descricao: 'Chocolate ao leite, granulado de chocolate e leite condensado.',
    precoPequena: 39.9,
    precoGrande: 69.99,
  },
  {
    slug: 'banana-canela',
    nome: 'Banana com Canela',
    linha: 'Doces',
    descricao: 'Mussarela, banana, leite condensado e canela com açúcar.',
    precoPequena: 39.9,
    precoGrande: 49.99,
  },
]

export const linhasCardapio = ['Clássicas', 'Especiais', 'Doces'] as const
