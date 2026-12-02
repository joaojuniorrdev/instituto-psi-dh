import { Link } from 'react-router-dom'
import ChamadaContato from '../components/ChamadaContato.jsx'
import CardArea from '../components/CardArea.jsx'
import useTituloPagina from '../components/useTituloPagina.js'
import { AREAS } from '../data/areas.js'
import { linkWhatsapp } from '../config/contato.js'
import fotoHero from '../assets/fotos/hero-mar.jpg'
import fotoHistoria from '../assets/fotos/historia-pier.jpg'
import './Inicio.css'

const PUBLICOS = ['Escolas', 'Empresas', 'Pessoas']

export default function Inicio() {
  useTituloPagina()

  return (
    <>
      {/* ---------- Abertura: foto grande com mensagem de boas-vindas ---------- */}
      <section className="inicio-hero escuro">
        <img
          className="inicio-hero__foto"
          src={fotoHero}
          alt=""
          width="1920"
          height="1280"
          fetchPriority="high"
        />
        <div className="conteudo inicio-hero__conteudo">
          <span className="sobretitulo">Psicologia · Primeiros socorros · Consultoria · Mergulho</span>
          <h1>Cuidar da mente e preparar pessoas para agir quando mais importa.</h1>
          <p className="inicio-hero__apoio">
            O Instituto PSI&amp;DH une psicologia, treinamentos de primeiros socorros e
            consultoria para escolas, empresas e pessoas. Uma história que começou no mergulho.
          </p>
          <div className="inicio-hero__acoes">
            <a
              className="botao botao--primario"
              href={linkWhatsapp()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Fale com o instituto
            </a>
            <Link className="botao botao--contorno" to="/areas-de-atuacao">
              Conhecer as áreas
            </Link>
          </div>
          <ul className="inicio-hero__publicos" aria-label="Quem atendemos">
            {PUBLICOS.map((publico) => (
              <li key={publico}>{publico}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Faixa de destaque ---------- */}
      <section className="inicio-faixa" aria-label="Nosso jeito de cuidar">
        <div className="conteudo">
          <p className="inicio-faixa__frase">
            <strong>Preparar</strong> pessoas, <strong>fortalecer</strong> equipes e{' '}
            <strong>cuidar</strong> de quem cuida.
          </p>
        </div>
      </section>

      {/* ---------- Áreas de atuação ---------- */}
      <section className="secao fundo-areia" aria-labelledby="areas-titulo">
        <div className="conteudo">
          <div className="cabecalho-secao">
            <span className="sobretitulo">Áreas de atuação</span>
            <h2 id="areas-titulo">Um instituto, quatro formas de cuidar</h2>
            <p className="texto-apoio">
              Cada área nasceu de uma etapa da trajetória da Kelly e hoje se completa: cuidar
              das pessoas, prepará-las para emergências e fortalecer organizações.
            </p>
          </div>

          <div className="inicio__areas">
            {AREAS.map((area) => (
              <CardArea key={area.id} area={area} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- História: foto grande ---------- */}
      <section className="inicio-historia escuro" aria-labelledby="historia-titulo">
        <img className="inicio-historia__foto" src={fotoHistoria} alt="" loading="lazy" />
        <div className="conteudo inicio-historia__conteudo">
          <span className="sobretitulo">Nossa origem</span>
          <h2 id="historia-titulo">Uma história que começou no mergulho</h2>
          <p className="inicio-historia__apoio">
            Do cuidado com o outro debaixo d’água nasceu a vontade de preparar pessoas para
            cuidarem umas das outras, em escolas, empresas e no dia a dia.
          </p>
          <Link className="botao botao--contorno" to="/sobre?secao=origem">
            Conheça nossa história
          </Link>
        </div>
      </section>

      <ChamadaContato />
    </>
  )
}
