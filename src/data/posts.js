// Artigos do blog.
// Para publicar um artigo novo, copie um bloco { ... } e mude os campos.
// "slug" vira o endereço do artigo: /blog/slug
// "conteudo" é uma lista de parágrafos.

export const CATEGORIAS = ['Todos', 'Saúde mental', 'Primeiros socorros', 'Empresas', 'Mergulho']

export const POSTS = [
  {
    slug: 'sinais-de-ansiedade-em-criancas',
    categoria: 'Saúde mental',
    titulo: 'Como identificar sinais de ansiedade em crianças',
    leitura: '5 min de leitura',
    conteudo: [
      'Texto do artigo escrito pela Kelly. Este é um parágrafo provisório para mostrar como o conteúdo aparece na página.',
      'Cada item da lista "conteudo" vira um parágrafo. Escreva quantos parágrafos precisar.',
    ],
  },
  {
    slug: 'engasgo-primeiros-minutos',
    categoria: 'Primeiros socorros',
    titulo: 'Engasgo: o que fazer nos primeiros minutos',
    leitura: '4 min de leitura',
    conteudo: ['Texto do artigo escrito pela Kelly.'],
  },
  {
    slug: 'saude-mental-no-trabalho',
    categoria: 'Empresas',
    titulo: 'Saúde mental no trabalho: por onde começar',
    leitura: '6 min de leitura',
    conteudo: ['Texto do artigo escrito pela Kelly.'],
  },
  {
    slug: 'mergulho-e-controle-do-medo',
    categoria: 'Mergulho',
    titulo: 'O que o mergulho ensina sobre controlar o medo',
    leitura: '5 min de leitura',
    conteudo: ['Texto do artigo escrito pela Kelly.'],
  },
  {
    slug: 'kit-de-primeiros-socorros-na-escola',
    categoria: 'Primeiros socorros',
    titulo: 'Kit de primeiros socorros na escola: o que não pode faltar',
    leitura: '3 min de leitura',
    conteudo: ['Texto do artigo escrito pela Kelly.'],
  },
  {
    slug: 'conversar-com-adolescentes-sobre-emocoes',
    categoria: 'Saúde mental',
    titulo: 'Como conversar com adolescentes sobre emoções',
    leitura: '5 min de leitura',
    conteudo: ['Texto do artigo escrito pela Kelly.'],
  },
]
