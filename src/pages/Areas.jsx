import BarraAbas, { useAbaAtiva } from '../components/BarraAbas.jsx'
import TituloPagina from '../components/TituloPagina.jsx'
import ChamadaContato from '../components/ChamadaContato.jsx'
import useTituloPagina from '../components/useTituloPagina.js'
import { AREAS } from '../data/areas.js'
import fotoSocorrosEscola from '../assets/fotos/socorros-escola.jpg'
import fotoSocorrosAdultos from '../assets/fotos/socorros-adultos.jpg'
import fotoSocorrosDea from '../assets/fotos/socorros-dea.jpg'
import fotoSnorkel from '../assets/fotos/mergulho-snorkel.jpg'
import fotoMergulhador from '../assets/fotos/mergulho.jpg'
import fotoSalvamento from '../assets/fotos/mergulho-salvamento.jpg'
import './Areas.css'

// Abas da página. O endereço guarda a área aberta: /areas-de-atuacao?area=mergulho
// Primeiros socorros em vermelho e mergulho em azul, também na barra de abas
const CLASSE_ABA = {
  'primeiros-socorros': 'barra-abas__aba--socorros',
  mergulho: 'barra-abas__aba--mergulho',
}

const ABAS = AREAS.map((area) => ({
  id: area.id,
  rotulo: area.titulo,
  classe: CLASSE_ABA[area.id],
}))

export default function Areas() {
  useTituloPagina('Áreas de atuação')
  const ativa = useAbaAtiva('area', ABAS)

  return (
    <>
      <TituloPagina
        trilha={[{ rotulo: 'Áreas de atuação' }]}
        sobretitulo="Áreas de atuação"
        titulo="Um instituto, quatro formas de cuidar"
      >
        Escolha uma área na barra abaixo para ver o que o instituto oferece.
      </TituloPagina>

      <BarraAbas abas={ABAS} ativa={ativa} parametro="area" rotulo="Áreas de atuação" />

      {/* A key faz o conteúdo novo entrar com a animação a cada troca de aba */}
      <div key={ativa} className="painel-aba">
        {ativa === 'psicologia' && <Psicologia />}
        {ativa === 'primeiros-socorros' && <PrimeirosSocorros />}
        {ativa === 'consultoria-empresarial' && <Consultoria />}
        {ativa === 'mergulho' && <Mergulho />}
      </div>

      <ChamadaContato />
    </>
  )
}

/* ---------- 01 — Psicologia ---------- */
function Psicologia() {
  return (
    <section className="secao fundo-branco" aria-labelledby="psicologia-titulo">
      <div className="conteudo duas-colunas">
        <div className="pilha">
          <span className="sobretitulo">01 · Psicologia</span>
          <h2 id="psicologia-titulo">Atendimento psicológico com escuta e acolhimento</h2>
          <p className="texto-apoio">
            Texto da Kelly sobre a abordagem, o público atendido e como funciona o atendimento.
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
  )
}

/* ---------- 02 — Primeiros Socorros (metade vermelha, metade branca + fotos) ---------- */
const FOTOS_SOCORROS = [
  {
    src: fotoSocorrosEscola,
    alt: 'Jovens praticando massagem cardíaca em bonecos de treinamento',
    legenda: 'Escolas',
  },
  {
    src: fotoSocorrosAdultos,
    alt: 'Instrutora orientando um adulto durante o treino de reanimação cardiopulmonar',
    legenda: 'Empresas e equipes',
  },
  {
    src: fotoSocorrosDea,
    alt: 'Participante aplicando as pás do desfibrilador em um boneco de treinamento',
    legenda: 'Uso do desfibrilador (DEA)',
  },
]

function PrimeirosSocorros() {
  return (
    <>
      <section className="socorros" aria-labelledby="socorros-titulo">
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

      <section className="secao-fotos socorros__fotos" aria-label="Fotos de treinamentos de primeiros socorros">
        <div className="conteudo galeria">
          {FOTOS_SOCORROS.map((foto) => (
            <figure key={foto.legenda} className="galeria__item">
              <img src={foto.src} alt={foto.alt} loading="lazy" width="1024" height="681" />
              <figcaption>{foto.legenda}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  )
}

/* ---------- 03 — Consultoria Empresarial ---------- */
function Consultoria() {
  return (
    <section className="secao fundo-neutro" aria-labelledby="consultoria-titulo">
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
  )
}

/* ---------- 04 — Mergulho ---------- */
const FOTOS_MERGULHO = [
  {
    src: fotoMergulhador,
    alt: 'Mergulhador com cilindro observando um peixe entre corais',
    legenda: 'Vivências de mergulho',
  },
  {
    src: fotoSalvamento,
    alt: 'Equipe de salva-vidas em roda na areia durante um treinamento',
    legenda: 'Segurança e prevenção na água',
  },
]

function Mergulho() {
  return (
    <>
      <section className="secao fundo-azul escuro mergulho" aria-labelledby="mergulho-titulo">
        <div className="conteudo duas-colunas">
          <div className="pilha">
            <span className="sobretitulo">04 · Mergulho</span>
            <h2 id="mergulho-titulo">Segurança e confiança na água</h2>
            <p className="texto-apoio">
              Texto da Kelly sobre as atividades de mergulho oferecidas pelo instituto.
            </p>
            <ul className="lista-marcadores mergulho__lista">
              <li>Vivências e batismo de mergulho</li>
              <li>Segurança e prevenção na água</li>
              <li>Autocontrole e gestão do medo</li>
            </ul>
          </div>
          <img
            className="areas__foto"
            src={fotoSnorkel}
            alt="Pessoa mergulhando de snorkel em água azul e cristalina"
            width="1280"
            height="960"
          />
        </div>
      </section>

      <section className="secao-fotos mergulho__fotos" aria-label="Fotos de mergulho e segurança na água">
        <div className="conteudo galeria galeria--duas">
          {FOTOS_MERGULHO.map((foto) => (
            <figure key={foto.legenda} className="galeria__item">
              <img src={foto.src} alt={foto.alt} loading="lazy" width="960" height="640" />
              <figcaption>{foto.legenda}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  )
}
