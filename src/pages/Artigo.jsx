import { Link, useParams } from 'react-router-dom'
import TituloPagina from '../components/TituloPagina.jsx'
import ChamadaContato from '../components/ChamadaContato.jsx'
import useTituloPagina from '../components/useTituloPagina.js'
import NaoEncontrada from './NaoEncontrada.jsx'
import { POSTS } from '../data/posts.js'
import './Artigo.css'

export default function Artigo() {
  const { slug } = useParams()
  const post = POSTS.find((item) => item.slug === slug)
  useTituloPagina(post ? post.titulo : 'Página não encontrada')

  if (!post) return <NaoEncontrada />

  return (
    <>
      <TituloPagina
        trilha={[{ rotulo: 'Blog', para: '/blog' }, { rotulo: post.titulo }]}
        sobretitulo={post.categoria}
        titulo={post.titulo}
      >
        {post.leitura}
      </TituloPagina>

      <article className="secao fundo-branco">
        <div className="conteudo artigo">
          {post.conteudo.map((paragrafo, i) => (
            <p key={i}>{paragrafo}</p>
          ))}
          <Link to="/blog" className="artigo__voltar">
            ← Voltar para o blog
          </Link>
        </div>
      </article>

      <ChamadaContato />
    </>
  )
}
