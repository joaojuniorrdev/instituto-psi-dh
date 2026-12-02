import { Link } from 'react-router-dom'
import TituloPagina from '../components/TituloPagina.jsx'
import useTituloPagina from '../components/useTituloPagina.js'

export default function NaoEncontrada() {
  useTituloPagina('Página não encontrada')

  return (
    <>
      <TituloPagina trilha={[{ rotulo: 'Página não encontrada' }]} titulo="Página não encontrada">
        O endereço que você acessou não existe ou foi alterado.
      </TituloPagina>
      <section className="secao fundo-branco">
        <div className="conteudo">
          <Link to="/" className="botao botao--escuro">
            Voltar para o início
          </Link>
        </div>
      </section>
    </>
  )
}
