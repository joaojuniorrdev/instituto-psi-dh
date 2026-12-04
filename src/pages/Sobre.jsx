import { useEffect, useRef } from 'react'
import BarraAbas, { useAbaAtiva } from '../components/BarraAbas.jsx'
import TituloPagina from '../components/TituloPagina.jsx'
import ChamadaContato from '../components/ChamadaContato.jsx'
import useTituloPagina from '../components/useTituloPagina.js'
import { CONTATO } from '../config/contato.js'
import { MARCOS, PILARES, COMO_TRABALHAMOS } from '../data/sobre.js'
import fotoKellyRetrato from '../assets/kelly/kelly-retrato.jpg'
import fotoKellyPerfil from '../assets/kelly/kelly-perfil.jpg'
import './Sobre.css'

// Abas da página. O endereço guarda a aba aberta: /sobre?secao=quem-conduz
// Os textos editáveis (linha do tempo, missão, como trabalhamos) ficam em src/data/sobre.js
const SECOES = [
  { id: 'trajetoria', rotulo: 'Trajetória' },
  { id: 'quem-conduz', rotulo: 'Quem conduz' },
  { id: 'missao-e-valores', rotulo: 'Missão e valores' },
]

export default function Sobre() {
  useTituloPagina('Sobre')
  const ativa = useAbaAtiva('secao', SECOES)

  return (
    <>
      <TituloPagina
        trilha={[{ rotulo: 'Sobre' }]}
        sobretitulo="Sobre o instituto"
        titulo="Cuidado, preparo e propósito"
      >
        Conheça a trajetória, quem conduz e o que move o Instituto PSI&amp;DH.
      </TituloPagina>

      <BarraAbas abas={SECOES} ativa={ativa} parametro="secao" rotulo="Seções da página Sobre" />

      {/* A key faz o conteúdo novo entrar com a animação a cada troca de aba */}
      <div key={ativa} className="painel-aba">
        {ativa === 'trajetoria' && <Trajetoria />}
        {ativa === 'quem-conduz' && <QuemConduz />}
        {ativa === 'missao-e-valores' && <MissaoValores />}
      </div>

      <ChamadaContato />
    </>
  )
}

/* ---------- Quem conduz ---------- */
// Informações e fotos tiradas da landing page da Kelly (kellyferreirapsicologa.com.br)
// Em ordem cronológica: primeiros socorros → mergulho → psicologia
const FORMACAO = [
  { titulo: 'Instrutora de Primeiros Socorros', detalhe: 'Cruz Vermelha Brasileira' },
  { titulo: 'Atuação em emergências', detalhe: 'Defesa Civil do Rio de Janeiro' },
  { titulo: 'Instrutora de Mergulho', detalhe: 'PADI' },
  { titulo: 'Psicologia Hospitalar', detalhe: 'Especialização' },
  { titulo: 'Neuropsicologia', detalhe: 'Especialização' },
  { titulo: 'Psicopatologia', detalhe: 'Especialização' },
]

function QuemConduz() {
  return (
    <>
      <section className="secao fundo-branco" aria-labelledby="kelly-titulo">
        <div className="conteudo duas-colunas">
          <div className="pilha">
            <span className="sobretitulo">Quem conduz o instituto</span>
            <h2 id="kelly-titulo">Kelly Cristina Bento Ferreira</h2>
            <p className="sobre__registro">Psicóloga · {CONTATO.crp}</p>
            <p className="texto-apoio">
              Começou como instrutora de primeiros socorros da Cruz Vermelha Brasileira,
              tornou-se instrutora de mergulho da PADI e, depois, psicóloga, com especialização
              em Psicologia Hospitalar, Neuropsicologia e Psicopatologia.
            </p>
            <p className="texto-apoio">
              À frente do Instituto PSI&amp;DH, une a psicologia aos anos de atuação com a
              sociedade e com o mercado de trabalho: cursos e capacitações em primeiros
              socorros, palestras sobre saúde mental e consultoria em desenvolvimento humano
              para empresas.
            </p>
          </div>

          <figure className="sobre__retrato">
            <img
              src={fotoKellyRetrato}
              alt="Kelly Cristina, de jaleco branco, sentada em seu consultório ao lado de livros de psicologia"
              width="540"
              height="751"
            />
          </figure>
        </div>
      </section>

      <section className="secao fundo-neutro" aria-labelledby="formacao-titulo">
        <div className="conteudo">
          <div className="cabecalho-secao">
            <span className="sobretitulo">Formação e certificações</span>
            <h2 id="formacao-titulo">Preparo técnico em cada frente do instituto</h2>
          </div>

          <ul className="sobre__formacao">
            {FORMACAO.map((item) => (
              <li key={item.titulo} className="sobre__formacao-item">
                <h3>{item.titulo}</h3>
                <p>{item.detalhe}</p>
              </li>
            ))}
          </ul>

          <blockquote className="sobre__lema">
            <p className="sobre__lema-titulo">“Gostar de gente”</p>
            <p>
              Compreender as pessoas vai além de ter diplomas. É preciso ter empatia, habilidade
              técnica para interpretar sinais e sensibilidade para entrar na vida do outro sem
              invadir o seu espaço.
            </p>
            <footer>Missão de vida e valores da Kelly</footer>
          </blockquote>
        </div>
      </section>

      {/* Direciona para a landing page de atendimento psicológico */}
      <section className="sobre__atendimento escuro" aria-labelledby="atendimento-titulo">
        <div className="conteudo sobre__atendimento-grade">
          <img
            className="sobre__atendimento-foto"
            src={fotoKellyPerfil}
            alt="Kelly Cristina sorrindo, de macacão branco"
            loading="lazy"
            width="540"
            height="1115"
          />
          <div className="pilha">
            <span className="sobretitulo">Atendimento psicológico</span>
            <h2 id="atendimento-titulo">Procura terapia com a Kelly?</h2>
            <p className="texto-apoio">
              O atendimento clínico (individual, de casal e de família) tem uma página própria,
              com especialidades, como funcionam as sessões, locais e horários. Presencial em
              Nova Iguaçu e no Centro do Rio, ou online.
            </p>
            <a
              className="botao botao--primario"
              href={CONTATO.paginaAgendamento}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ir para a página de atendimento ↗
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

/* ---------- Trajetória (linha do tempo) ---------- */
function Trajetoria() {
  const linha = useLinhaDoTempo()

  return (
    <section className="secao fundo-neutro" aria-labelledby="historia-titulo">
      <div className="conteudo">
        <div className="cabecalho-secao historia__cabecalho">
          <span className="sobretitulo">Nossa trajetória</span>
          <h2 id="historia-titulo">Dos primeiros socorros à psicologia</h2>
          <p className="texto-apoio">
            Primeiro a instrução em primeiros socorros, depois o mergulho e, por fim, a
            psicologia. Cada etapa somou uma nova forma de preparar e cuidar de pessoas.
          </p>
        </div>

        <ol className="linha-tempo" ref={linha}>
          {/* Parte verde da linha, que cresce conforme a rolagem */}
          <span className="linha-tempo__progresso" aria-hidden="true" />
          {MARCOS.map((marco) => (
            <li key={marco.titulo} className="linha-tempo__marco">
              <span className="linha-tempo__quando">{marco.quando}</span>
              <span className="linha-tempo__ponto" aria-hidden="true" />
              <div className="linha-tempo__texto">
                <h3>{marco.titulo}</h3>
                <p className="texto-apoio">{marco.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Missão e valores ---------- */
function MissaoValores() {
  return (
    <>
      <section className="secao fundo-branco" aria-labelledby="missao-titulo">
        <div className="conteudo">
          <div className="cabecalho-secao">
            <span className="sobretitulo">Missão e valores</span>
            <h2 id="missao-titulo">O que nos move</h2>
          </div>

          <div className="sobre__pilares">
            {PILARES.map((pilar) => (
              <div key={pilar.titulo} className="sobre__pilar">
                <h3>{pilar.titulo}</h3>
                <p className="texto-apoio">{pilar.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="secao fundo-neutro" aria-labelledby="valores-titulo">
        <div className="conteudo">
          <div className="cabecalho-secao">
            <span className="sobretitulo">Valores e princípios</span>
            <h2 id="valores-titulo">Como trabalhamos</h2>
          </div>

          <ul className="sobre__valores">
            {COMO_TRABALHAMOS.map((valor, i) => (
              <li key={valor.titulo} className="sobre__valor">
                <span className="sobre__valor-numero">{String(i + 1).padStart(2, '0')}</span>
                <h3>{valor.titulo}</h3>
                <p className="texto-apoio">{valor.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

// Linha do tempo animada pela rolagem:
// - a linha verde cresce até o meio da tela;
// - os pontos acendem quando a etapa passa pelo meio da tela;
// - cada etapa fica nítida no centro da tela e se move um pouco mais devagar
//   que a rolagem (efeito parallax), com o ano em uma "camada" mais ao fundo.
// Os valores vão direto no CSS (variáveis), sem redesenhar a página a cada rolagem.
function useLinhaDoTempo() {
  const linha = useRef(null)

  useEffect(() => {
    const lista = linha.current
    if (!lista) return
    const progresso = lista.querySelector('.linha-tempo__progresso')
    const marcos = [...lista.querySelectorAll('.linha-tempo__marco')]
    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)')
    let quadro = 0

    function atualizar() {
      quadro = 0
      const meio = window.innerHeight / 2
      const caixa = lista.getBoundingClientRect()
      const preenchido = Math.min(Math.max((meio - caixa.top) / caixa.height, 0), 1)
      progresso.style.transform = `scaleY(${preenchido})`

      marcos.forEach((marco) => {
        const r = marco.getBoundingClientRect()
        const distancia = r.top + r.height / 2 - meio
        const foco = 1 - Math.min(Math.abs(distancia) / (window.innerHeight * 0.45), 1)
        const mover = semMovimento.matches ? 0 : 1
        marco.style.setProperty('--foco', semMovimento.matches ? 1 : foco.toFixed(3))
        marco.style.setProperty('--desvio-ano', `${(distancia * 0.3 * mover).toFixed(1)}px`)
        marco.style.setProperty('--desvio-texto', `${(distancia * 0.12 * mover).toFixed(1)}px`)
        marco.classList.toggle('linha-tempo__marco--aceso', distancia <= 0)
      })
    }

    function pedirAtualizacao() {
      if (!quadro) quadro = requestAnimationFrame(atualizar)
    }

    atualizar()
    window.addEventListener('scroll', pedirAtualizacao, { passive: true })
    window.addEventListener('resize', pedirAtualizacao)
    return () => {
      cancelAnimationFrame(quadro)
      window.removeEventListener('scroll', pedirAtualizacao)
      window.removeEventListener('resize', pedirAtualizacao)
    }
  }, [])

  return linha
}
