import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import TituloPagina from '../components/TituloPagina.jsx'
import ChamadaContato from '../components/ChamadaContato.jsx'
import useTituloPagina from '../components/useTituloPagina.js'
import { AREAS } from '../data/areas.js'
import './Areas.css'

export default function Areas() {
  useTituloPagina('Áreas de atuação')
  const areaAtiva = useAreaVisivel()

  return (
    <>
      <TituloPagina
        trilha={[{ rotulo: 'Áreas de atuação' }]}
        sobretitulo="Áreas de atuação"
        titulo="Um instituto, quatro formas de cuidar"
      >
        Escolha uma área na barra abaixo para ir direto ao que você procura.
      </TituloPagina>

      {/* Barra de navegação entre as áreas (fica presa no topo ao rolar) */}
      <nav className="abas-areas" aria-label="Áreas de atuação">
        <ul className="conteudo abas-areas__lista">
          {AREAS.map((area) => (
            <li key={area.id}>
              <Link
                to={`/areas-de-atuacao#${area.id}`}
                className={[
                  'abas-areas__aba',
                  area.id === 'primeiros-socorros' && 'abas-areas__aba--socorros',
                  area.id === areaAtiva && 'abas-areas__aba--ativa',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-current={area.id === areaAtiva ? 'true' : undefined}
              >
                {area.titulo}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* 01 — Psicologia */}
      <section id="psicologia" className="secao fundo-branco" aria-labelledby="psicologia-titulo">
        <div className="conteudo duas-colunas">
          <div className="pilha">
            <span className="sobretitulo">01 · Psicologia</span>
            <h2 id="psicologia-titulo">Atendimento psicológico com escuta e acolhimento</h2>
            <p className="texto-apoio">
              Texto da Kelly sobre a abordagem, o público atendido e como funciona o
              atendimento.
            </p>
            <ul className="lista-marcadores">
              <li>Atendimento individual</li>
              <li>Orientação para pais e educadores</li>
              <li>Presencial e online</li>
            </ul>
          </div>
          <div className="imagem-provisoria">Foto: consultório / atendimento</div>
        </div>
      </section>

      {/* 02 — Primeiros Socorros (metade vermelha, metade branca) */}
      <section
        id="primeiros-socorros"
        className="socorros"
        aria-labelledby="socorros-titulo"
      >
        <div className="socorros__lado socorros__lado--vermelho escuro">
          <div className="pilha">
            <span className="socorros__selo" aria-hidden="true">
              <svg width="32" height="32" viewBox="0 0 32 32">
                <path d="M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8z" fill="currentColor" />
              </svg>
            </span>
            <span className="sobretitulo">02 · Primeiros socorros</span>
            <h2 id="socorros-titulo">Preparo que salva vidas na escola e no trabalho</h2>
            <p className="texto-apoio">
              Treinamentos práticos, com simulações reais, para que professores, funcionários e
              equipes saibam exatamente o que fazer nos primeiros minutos de uma emergência.
            </p>
          </div>
        </div>

        <div className="socorros__lado socorros__lado--branco">
          <div className="pilha">
            <h3>O que o treinamento cobre</h3>
            <ul className="lista-marcadores socorros__lista">
              <li>Engasgo em crianças e adultos</li>
              <li>Desmaios, convulsões e crises</li>
              <li>Reanimação cardiopulmonar (RCP)</li>
              <li>Queimaduras, cortes e fraturas</li>
              <li>Como acionar o socorro corretamente</li>
            </ul>
            <div className="socorros__destaque">
              <strong>Turmas in company para escolas e empresas</strong>
              <span>Com certificado de participação para cada colaborador.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Consultoria Empresarial */}
      <section
        id="consultoria-empresarial"
        className="secao fundo-areia"
        aria-labelledby="consultoria-titulo"
      >
        <div className="conteudo duas-colunas areas__invertido">
          <div className="imagem-provisoria">Foto: palestra em empresa</div>
          <div className="pilha">
            <span className="sobretitulo">03 · Consultoria empresarial</span>
            <h2 id="consultoria-titulo">Saúde mental e desenvolvimento de equipes</h2>
            <p className="texto-apoio">
              Texto da Kelly sobre diagnóstico de clima, programas de bem-estar e palestras para
              empresas.
            </p>
            <ul className="lista-marcadores">
              <li>Diagnóstico de clima organizacional</li>
              <li>Palestras e rodas de conversa</li>
              <li>Programas contínuos de bem-estar</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 04 — Mergulho */}
      <section id="mergulho" className="secao fundo-oceano escuro" aria-labelledby="mergulho-titulo">
        <div className="conteudo duas-colunas">
          <div className="pilha">
            <span className="sobretitulo">04 · Mergulho</span>
            <h2 id="mergulho-titulo">Onde tudo começou: segurança e confiança na água</h2>
            <p className="texto-apoio">
              Texto da Kelly sobre as atividades de mergulho oferecidas pelo instituto.
            </p>
            <ul className="lista-marcadores areas__lista-dourada">
              <li>Vivências e batismo de mergulho</li>
              <li>Segurança e prevenção na água</li>
              <li>Autocontrole e gestão do medo</li>
            </ul>
          </div>
          <div className="imagem-provisoria imagem-provisoria--escura">Foto: mergulho</div>
        </div>
      </section>

      <ChamadaContato />
    </>
  )
}

// Descobre qual área está no meio da tela para destacar a aba certa.
function useAreaVisivel() {
  const [ativa, setAtiva] = useState(AREAS[0].id)

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) setAtiva(entrada.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    AREAS.forEach((area) => {
      const secao = document.getElementById(area.id)
      if (secao) observador.observe(secao)
    })
    return () => observador.disconnect()
  }, [])

  return ativa
}
