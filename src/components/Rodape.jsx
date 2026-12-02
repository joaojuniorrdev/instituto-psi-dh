import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { PAGINAS } from './Cabecalho.jsx'
import { AREAS } from '../data/areas.js'
import { CONTATO, linkWhatsapp, linkInstagram, linkEmail } from '../config/contato.js'
import './Rodape.css'

export default function Rodape() {
  const ano = new Date().getFullYear()

  return (
    <footer className="rodape escuro">
      <div className="conteudo">
        <div className="rodape__colunas">
          <div className="rodape__marca">
            <Logo claro tamanho="grande" />
            <p className="rodape__descricao">
              Psicologia, primeiros socorros, consultoria empresarial e mergulho.
            </p>
          </div>

          <nav className="rodape__coluna" aria-label="Navegação do rodapé">
            <span className="sobretitulo">Navegação</span>
            <ul>
              {PAGINAS.map((pagina) => (
                <li key={pagina.para}>
                  <Link to={pagina.para}>{pagina.rotulo}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="rodape__coluna">
            <span className="sobretitulo">Áreas</span>
            <ul>
              {AREAS.map((area) => (
                <li key={area.id}>
                  <Link to={`/areas-de-atuacao?area=${area.id}`}>{area.titulo}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rodape__coluna">
            <span className="sobretitulo">Contato</span>
            <ul>
              <li>
                <a href={linkWhatsapp()} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={linkEmail}>E-mail</a>
              </li>
              <li>
                <a href={linkInstagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href={CONTATO.paginaAgendamento} target="_blank" rel="noopener noreferrer">
                  Agendar consulta
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="rodape__direitos">
          © {ano} Instituto PSI&amp;DH · Kelly Cristina — Psicóloga {CONTATO.crp}
        </p>
      </div>
    </footer>
  )
}
