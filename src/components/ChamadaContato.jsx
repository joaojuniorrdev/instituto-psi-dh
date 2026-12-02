import { linkWhatsapp } from '../config/contato.js'
import './ChamadaContato.css'

// Faixa "Vamos conversar?" que fecha as páginas.
export default function ChamadaContato() {
  return (
    <section className="chamada-contato escuro" aria-labelledby="chamada-titulo">
      <div className="conteudo chamada-contato__conteudo">
        <span className="sobretitulo">Vamos conversar?</span>
        <h2 id="chamada-titulo">Conte o que a sua escola, empresa ou você precisa</h2>
        <p className="texto-apoio">
          O primeiro contato é rápido e sem compromisso. A Kelly responde pessoalmente e
          indica o melhor caminho.
        </p>
        <a
          className="botao botao--primario"
          href={linkWhatsapp()}
          target="_blank"
          rel="noopener noreferrer"
        >
          Fazer primeiro contato
        </a>
      </div>
    </section>
  )
}
