import { Link } from 'react-router-dom'
import './CardPost.css'

// Card de um artigo do blog.
export default function CardPost({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="card-post">
      {/* Troque pela imagem do artigo: <img src={...} alt="..." /> */}
      <div className="card-post__imagem" aria-hidden="true">
        Imagem do post
      </div>
      <div className="card-post__texto">
        <span className="sobretitulo">{post.categoria}</span>
        <h3>{post.titulo}</h3>
        <span className="card-post__meta">{post.leitura}</span>
      </div>
    </Link>
  )
}
