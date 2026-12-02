import TituloPagina from '../components/TituloPagina.jsx'
import useTituloPagina from '../components/useTituloPagina.js'
import { CONTATO, linkWhatsapp, linkInstagram, linkEmail } from '../config/contato.js'
import './Contato.css'

export default function Contato() {
  useTituloPagina('Contato')

  const canais = [
    { rotulo: 'WhatsApp', valor: CONTATO.whatsappExibicao, link: linkWhatsapp(), externo: true },
    { rotulo: 'E-mail', valor: CONTATO.email, link: linkEmail },
    { rotulo: 'Instagram', valor: `@${CONTATO.instagram}`, link: linkInstagram, externo: true },
    { rotulo: 'Atendimento', valor: CONTATO.atendimento },
  ]

  return (
    <>
      <TituloPagina
        trilha={[{ rotulo: 'Contato' }]}
        sobretitulo="Contato"
        titulo="Vamos conversar?"
      >
        O primeiro contato é rápido e sem compromisso. Escolha o canal que preferir: a Kelly
        responde pessoalmente.
      </TituloPagina>

      <section className="secao fundo-branco">
        <div className="conteudo contato__grade">
          <div>
            <h2 className="contato__subtitulo">Canais de atendimento</h2>
            <dl className="contato__canais">
              {canais.map((canal) => (
                <div key={canal.rotulo} className="contato__canal">
                  <dt className="sobretitulo">{canal.rotulo}</dt>
                  <dd>
                    {canal.link ? (
                      <a
                        href={canal.link}
                        {...(canal.externo && { target: '_blank', rel: 'noopener noreferrer' })}
                      >
                        {canal.valor}
                      </a>
                    ) : (
                      canal.valor
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <a
              className="botao botao--primario"
              href={linkWhatsapp()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Fazer primeiro contato
            </a>
          </div>

          <div className="contato__atalhos">
            <div className="contato__caixa contato__caixa--escura escuro">
              <span className="sobretitulo">Escolas e empresas</span>
              <h3>Quer levar um treinamento ou palestra para a sua equipe?</h3>
              <p className="texto-apoio texto-pequeno">
                Use o botão de primeiro contato e conte quantas pessoas participariam e qual o
                tema de interesse. A proposta chega em poucos dias.
              </p>
            </div>

            <div className="contato__caixa contato__caixa--clara">
              <span className="sobretitulo">Pacientes</span>
              <h3>Quer agendar uma consulta?</h3>
              <p className="texto-apoio texto-pequeno">
                O agendamento é feito pela página de atendimento da Kelly.
              </p>
              <a
                className="botao botao--escuro"
                href={CONTATO.paginaAgendamento}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ir para o agendamento
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
