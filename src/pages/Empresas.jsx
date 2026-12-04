import ChamadaContato from '../components/ChamadaContato.jsx'
import useTituloPagina from '../components/useTituloPagina.js'
import './Empresas.css'

const SOLUCOES = [
  ['Treinamento de primeiros socorros', 'Turmas para professores, funcionários e brigadas.'],
  ['Palestras sobre saúde mental', 'Temas como ansiedade, estresse e comunicação.'],
  ['Consultoria organizacional', 'Diagnóstico de clima e plano de ação para equipes.'],
  ['Programas de bem-estar', 'Encontros contínuos de acompanhamento e prevenção.'],
]

const ETAPAS = [
  ['Primeiro contato', 'A escola ou empresa conta a sua necessidade pelo botão de contato.'],
  ['Diagnóstico e proposta', 'A Kelly entende o cenário e envia uma proposta sob medida.'],
  [
    'Execução e acompanhamento',
    'Treinamentos, palestras ou consultoria, com retorno após cada etapa.',
  ],
]

export default function Empresas() {
  useTituloPagina('Para empresas')

  return (
    <>
      <section className="secao fundo-escuro escuro">
        <div className="conteudo empresas__grade">
          <div className="pilha">
            <span className="sobretitulo">Para escolas e empresas</span>
            <h1 className="empresas__titulo">Soluções sob medida para a sua instituição</h1>
            <p className="texto-apoio">
              Programas presenciais, adaptados à realidade de cada escola ou empresa: do
              treinamento de primeiros socorros ao cuidado com a saúde mental das equipes.
            </p>
          </div>

          <ol className="empresas__solucoes">
            {SOLUCOES.map(([titulo, descricao], i) => (
              <li key={titulo}>
                <span className="empresas__numero">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="empresas__solucao-titulo">{titulo}</h2>
                  <p className="texto-apoio texto-pequeno">{descricao}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="secao fundo-neutro" aria-labelledby="etapas-titulo">
        <div className="conteudo">
          <div className="cabecalho-secao">
            <span className="sobretitulo">Como funciona</span>
            <h2 id="etapas-titulo">Do primeiro contato ao acompanhamento</h2>
          </div>

          <ol className="empresas__etapas">
            {ETAPAS.map(([titulo, descricao], i) => (
              <li key={titulo} className="empresas__etapa">
                <span className="empresas__etapa-numero">{i + 1}</span>
                <h3>{titulo}</h3>
                <p className="texto-apoio texto-pequeno">{descricao}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ChamadaContato />
    </>
  )
}
