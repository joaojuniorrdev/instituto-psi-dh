import { useState } from 'react'
import TituloPagina from '../components/TituloPagina.jsx'
import CardPost from '../components/CardPost.jsx'
import useTituloPagina from '../components/useTituloPagina.js'
import { CATEGORIAS, POSTS } from '../data/posts.js'
import { CONTATO, linkInstagram } from '../config/contato.js'
import './Blog.css'

const POR_PAGINA = 6

export default function Blog() {
  useTituloPagina('Blog')
  const [categoria, setCategoria] = useState('Todos')
  const [quantidade, setQuantidade] = useState(POR_PAGINA)

  const filtrados =
    categoria === 'Todos' ? POSTS : POSTS.filter((post) => post.categoria === categoria)
  const visiveis = filtrados.slice(0, quantidade)

  function escolherCategoria(nova) {
    setCategoria(nova)
    setQuantidade(POR_PAGINA)
  }

  return (
    <>
      <TituloPagina
        trilha={[{ rotulo: 'Blog' }]}
        sobretitulo="Blog"
        titulo="Conteúdos para cuidar de quem você ama"
      >
        Artigos sobre saúde mental, primeiros socorros, vida nas empresas e mergulho.
      </TituloPagina>

      <section className="secao fundo-neutro blog">
        <div className="conteudo blog__conteudo">
          <div className="blog__filtros" role="group" aria-label="Filtrar por assunto">
            {CATEGORIAS.map((item) => (
              <button
                key={item}
                type="button"
                className={`blog__filtro${item === categoria ? ' blog__filtro--ativo' : ''}`}
                aria-pressed={item === categoria}
                onClick={() => escolherCategoria(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {visiveis.length > 0 ? (
            <div className="blog__grade">
              {visiveis.map((post) => (
                <CardPost key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="texto-apoio">Ainda não há artigos neste assunto.</p>
          )}

          {visiveis.length < filtrados.length && (
            <button
              type="button"
              className="botao botao--escuro blog__mais"
              onClick={() => setQuantidade((q) => q + POR_PAGINA)}
            >
              Carregar mais artigos
            </button>
          )}

          <p className="blog__instagram">
            Acompanhe também no Instagram:{' '}
            <a href={linkInstagram} target="_blank" rel="noopener noreferrer">
              @{CONTATO.instagram}
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
