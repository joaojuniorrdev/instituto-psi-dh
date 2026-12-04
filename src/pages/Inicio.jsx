import { Link } from 'react-router-dom'
import ChamadaContato from '../components/ChamadaContato.jsx'
import CardArea from '../components/CardArea.jsx'
import useTituloPagina from '../components/useTituloPagina.js'
import { AREAS } from '../data/areas.js'
import { ETAPAS_TRAJETORIA } from '../data/sobre.js'
import { linkWhatsapp } from '../config/contato.js'
import fotoQuadro from '../assets/fotos/servico-quadro.jpg'
import fotoTreinamento from '../assets/fotos/socorros-adultos.jpg'
import fotoPrancheta from '../assets/fotos/servico-prancheta.jpg'
import './Inicio.css'

const PUBLICOS = ['Escolas', 'Empresas', 'Pessoas']

export default function Inicio() {
  useTituloPagina()

  return (
    <>
      {/* ---------- Abertura: texto à esquerda e mosaico de fotos de trabalho ---------- */}
      <section className="inicio-hero">
        <div className="conteudo inicio-hero__grade">
          <div className="inicio-hero__conteudo">
            <span className="sobretitulo">
              Psicologia · Primeiros socorros · Consultoria · Mergulho
            </span>
            <h1>Cuidar da mente e preparar pessoas para agir quando mais importa.</h1>
            <p className="inicio-hero__apoio">
              O Instituto PSI&amp;DH oferece treinamentos de primeiros socorros, consultoria em
              desenvolvimento humano e atendimento psicológico para escolas, empresas e pessoas.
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
              <Link className="botao botao--contorno-escuro" to="/areas-de-atuacao">
                Conhecer as áreas
              </Link>
            </div>
            <ul className="inicio-hero__publicos" aria-label="Quem atendemos">
              {PUBLICOS.map((publico) => (
                <li key={publico}>{publico}</li>
              ))}
            </ul>
          </div>

          <div className="inicio-hero__mosaico">
            <img
              className="inicio-hero__foto inicio-hero__foto--alta"
              src={fotoQuadro}
              alt="Profissional em pé escrevendo em um quadro branco"
              width="1024"
              height="683"
              fetchPriority="high"
            />
            <img
              className="inicio-hero__foto"
              src={fotoTreinamento}
              alt="Instrutora orientando um participante em treinamento de reanimação"
              width="1024"
              height="681"
            />
            <img
              className="inicio-hero__foto"
              src={fotoPrancheta}
              alt="Mãos preenchendo uma lista de verificação em uma prancheta"
              width="1280"
              height="852"
            />
          </div>
        </div>
      </section>

      {/* ---------- Faixa de destaque ---------- */}
      <section className="inicio-faixa" aria-label="Nosso jeito de trabalhar">
        <div className="conteudo">
          <p className="inicio-faixa__frase">
            <strong>Preparar</strong> pessoas, <strong>fortalecer</strong> equipes e{' '}
            <strong>cuidar</strong> de quem cuida.
          </p>
        </div>
      </section>

      {/* ---------- Áreas de atuação ---------- */}
      <section className="secao fundo-neutro" aria-labelledby="areas-titulo">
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

      {/* ---------- Trajetória em três etapas ---------- */}
      <section className="secao fundo-escuro escuro" aria-labelledby="trajetoria-titulo">
        <div className="conteudo">
          <div className="cabecalho-secao">
            <span className="sobretitulo">Nossa trajetória</span>
            <h2 id="trajetoria-titulo">Uma trajetória construída em três etapas</h2>
            <p className="texto-apoio">
              Primeiro a instrução em primeiros socorros, depois o mergulho e, por fim, a
              psicologia. Cada etapa somou uma nova forma de preparar e cuidar de pessoas.
            </p>
          </div>

          <ol className="inicio-etapas">
            {ETAPAS_TRAJETORIA.map((etapa, i) => (
              <li key={etapa.titulo} className="inicio-etapas__item">
                <span className="inicio-etapas__numero">{String(i + 1).padStart(2, '0')}</span>
                <h3>{etapa.titulo}</h3>
                <p>{etapa.resumo}</p>
              </li>
            ))}
          </ol>

          <Link className="botao botao--contorno inicio-etapas__botao" to="/sobre">
            Conheça a trajetória completa
          </Link>
        </div>
      </section>

      <ChamadaContato />
    </>
  )
}
