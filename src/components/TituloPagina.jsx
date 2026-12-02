import { Link } from 'react-router-dom'
import './TituloPagina.css'

// Faixa azul no topo das páginas internas (Sobre, Áreas, Blog, Contato...)
export default function TituloPagina({ trilha, sobretitulo, titulo, children }) {
  return (
    <section className="titulo-pagina escuro">
      <div className="conteudo titulo-pagina__conteudo">
        <nav aria-label="Você está em" className="titulo-pagina__trilha">
          <Link to="/">Início</Link>
          {trilha.map((item) => (
            <span key={item.rotulo}>
              {' / '}
              {item.para ? <Link to={item.para}>{item.rotulo}</Link> : item.rotulo}
            </span>
          ))}
        </nav>
        {sobretitulo && <span className="sobretitulo">{sobretitulo}</span>}
        <h1>{titulo}</h1>
        {children && <p className="texto-apoio">{children}</p>}
      </div>
    </section>
  )
}
