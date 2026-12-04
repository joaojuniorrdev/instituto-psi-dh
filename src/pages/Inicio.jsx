import { useRef } from 'react'
import { Link } from 'react-router-dom'
import ChamadaContato from '../components/ChamadaContato.jsx'
import CardArea from '../components/CardArea.jsx'
import useTituloPagina from '../components/useTituloPagina.js'
import useParallaxPonteiro from '../components/useParallaxPonteiro.js'
import { AREAS } from '../data/areas.js'
import { ETAPAS_TRAJETORIA } from '../data/sobre.js'
import { linkWhatsapp } from '../config/contato.js'
import fotoQuadro from '../assets/fotos/servico-quadro.jpg'
import fotoTreinamento from '../assets/fotos/socorros-adultos.jpg'
import fotoPrancheta from '../assets/fotos/servico-prancheta.jpg'
import fotoConsultoria from '../assets/fotos/consultoria.jpg'
import './Inicio.css'

const PUBLICOS = ['Escolas', 'Empresas', 'Pessoas']

export default function Inicio() {
  useTituloPagina()
  const heroRef = useRef(null)
  useParallaxPonteiro(heroRef)

  return (
    <>
      {/* ---------- Abertura com profundidade ----------
          De trás para a frente: foto de ambiente desfocada, brilho, moldura, foto
          principal (palestra), foto de treinamento e foto de consultoria.
          Cada camada tem uma --profundidade: quanto maior, mais ela se move com o
          mouse e com a rolagem. */}
      <section className="inicio-hero escuro" ref={heroRef} aria-labelledby="hero-titulo">
        <div className="inicio-hero__fundo" aria-hidden="true">
          <img
            className="inicio-hero__ambiente"
            src={fotoPrancheta}
            alt=""
            width="1280"
            height="852"
          />
          <span className="inicio-hero__brilho" />
        </div>

        <div className="conteudo inicio-hero__grade">
          <div className="inicio-hero__conteudo">
            <span className="sobretitulo inicio-hero__sobretitulo">Instituto PSI&amp;DH</span>
            <h1 id="hero-titulo">
              Cuidar da mente e <em>preparar pessoas</em> para agir quando mais importa.
            </h1>
            <p className="inicio-hero__apoio">
              Treinamentos de primeiros socorros, consultoria em desenvolvimento humano e
              atendimento psicológico para escolas, empresas e pessoas.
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

          <div className="inicio-hero__palco">
            <div
              className="inicio-hero__camada inicio-hero__camada--moldura"
              style={{ '--profundidade': 0.35 }}
              aria-hidden="true"
            >
              <span className="inicio-hero__moldura" />
            </div>

            <div
              className="inicio-hero__camada inicio-hero__camada--principal"
              style={{ '--profundidade': 0.6 }}
            >
              <div className="inicio-hero__quadro">
                <img
                  src={fotoQuadro}
                  alt="Profissional em pé escrevendo em um quadro branco"
                  width="1024"
                  height="683"
                  fetchPriority="high"
                />
              </div>
            </div>

            <div
              className="inicio-hero__camada inicio-hero__camada--secundaria"
              style={{ '--profundidade': 1 }}
            >
              <div className="inicio-hero__quadro">
                <img
                  src={fotoTreinamento}
                  alt="Instrutora orientando um participante em treinamento de reanimação"
                  width="1024"
                  height="681"
                />
              </div>
            </div>

            <div
              className="inicio-hero__camada inicio-hero__camada--frente"
              style={{ '--profundidade': 1.4 }}
            >
              <div className="inicio-hero__quadro">
                <img
                  src={fotoConsultoria}
                  alt="Reunião de consultoria com anotações em um caderno"
                  width="960"
                  height="643"
                />
              </div>
            </div>
          </div>
        </div>

        <span className="inicio-hero__rolar" aria-hidden="true">
          Role para conhecer
        </span>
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
