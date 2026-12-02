import ChamadaContato from '../components/ChamadaContato.jsx'
import CardArea from '../components/CardArea.jsx'
import useTituloPagina from '../components/useTituloPagina.js'
import { AREAS } from '../data/areas.js'
import cerebro from '../assets/logo/cerebro.webp'
import './Inicio.css'

const PUBLICOS = ['Escolas', 'Empresas privadas', 'Pacientes']

export default function Inicio() {
  useTituloPagina()

  return (
    <>
      <section className="hero fundo-marinho escuro">
        <div className="conteudo hero__grade">
          <div className="hero__texto">
            <span className="sobretitulo">
              Psicologia · Primeiros socorros · Consultoria · Mergulho
            </span>
            <h1>Cuidar da mente e preparar pessoas para agir quando mais importa.</h1>
            <p className="texto-apoio">
              O Instituto PSI&amp;DH une psicologia, treinamentos de primeiros socorros e
              consultoria para escolas, empresas e pessoas. Uma história que começou no
              mergulho.
            </p>
            <div className="hero__publicos">
              <span>Atendemos:</span>
              <ul>
                {PUBLICOS.map((publico) => (
                  <li key={publico}>{publico}</li>
                ))}
              </ul>
            </div>
          </div>

          <img
            className="hero__arte"
            src={cerebro}
            alt="Ilustração do logo do instituto: um cérebro com uma cena no fundo do mar e uma mergulhadora"
            width="1100"
            height="908"
          />
        </div>
      </section>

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

      <ChamadaContato />
    </>
  )
}
