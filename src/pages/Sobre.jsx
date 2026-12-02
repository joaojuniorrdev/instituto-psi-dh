import TituloPagina from '../components/TituloPagina.jsx'
import ChamadaContato from '../components/ChamadaContato.jsx'
import useTituloPagina from '../components/useTituloPagina.js'
import { CONTATO } from '../config/contato.js'
import './Sobre.css'

export default function Sobre() {
  useTituloPagina('Sobre')

  return (
    <>
      <TituloPagina
        trilha={[{ rotulo: 'Sobre' }]}
        sobretitulo="Sobre o instituto"
        titulo="Cuidado, preparo e propósito"
      >
        Conheça a Kelly Cristina e a história que deu origem ao Instituto PSI&amp;DH.
      </TituloPagina>

      <section className="secao fundo-branco" aria-labelledby="kelly-titulo">
        <div className="conteudo duas-colunas">
          <div className="pilha">
            <span className="sobretitulo">Quem conduz o instituto</span>
            <h2 id="kelly-titulo">Kelly Cristina</h2>
            <p className="sobre__registro">Psicóloga · {CONTATO.crp}</p>
            <p className="texto-apoio">
              Minicurrículo escrito pela Kelly: formação, experiência com escolas e empresas,
              especializações em primeiros socorros e trajetória no mergulho.
            </p>
            <ul className="lista-marcadores">
              <li>Formação em Psicologia</li>
              <li>Instrutora de primeiros socorros</li>
              <li>Mergulhadora certificada</li>
            </ul>
          </div>

          {/* Troque pela foto: <img src={fotoKelly} alt="Kelly Cristina" /> */}
          <div className="imagem-provisoria imagem-provisoria--retrato">
            Foto: retrato da Kelly
          </div>
        </div>
      </section>

      <section className="secao fundo-oceano escuro" aria-labelledby="origem-titulo">
        <div className="conteudo duas-colunas">
          <div className="imagem-provisoria imagem-provisoria--escura">
            Foto: mergulho / fundo do mar
          </div>

          <div className="pilha">
            <span className="sobretitulo">Nossa origem</span>
            <h2 id="origem-titulo">Tudo começou no mergulho</h2>
            <p className="texto-apoio">
              Texto da Kelly contando como o mergulho deu origem ao instituto: a relação com a
              segurança, o cuidado com o outro e o autocontrole debaixo d’água.
            </p>
            <blockquote className="sobre__citacao">
              “Frase marcante da Kelly sobre o mergulho e o cuidado com as pessoas.”
            </blockquote>
          </div>
        </div>
      </section>

      <ChamadaContato />
    </>
  )
}
