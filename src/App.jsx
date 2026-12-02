import { Routes, Route, useLocation } from 'react-router-dom'

import Cabecalho from './components/Cabecalho.jsx'
import Rodape from './components/Rodape.jsx'
import BotaoFlutuante from './components/BotaoFlutuante.jsx'
import RolarAoTrocarPagina from './components/RolarAoTrocarPagina.jsx'

import Inicio from './pages/Inicio.jsx'
import Sobre from './pages/Sobre.jsx'
import Areas from './pages/Areas.jsx'
import Empresas from './pages/Empresas.jsx'
import Blog from './pages/Blog.jsx'
import Artigo from './pages/Artigo.jsx'
import Contato from './pages/Contato.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

export default function App() {
  const { pathname } = useLocation()

  return (
    <>
      <a className="pular-conteudo" href="#conteudo-principal">
        Pular para o conteúdo
      </a>
      <RolarAoTrocarPagina />
      <Cabecalho />

      <main id="conteudo-principal">
        {/* A key faz a animação de entrada rodar a cada troca de página */}
        <div key={pathname} className="transicao-pagina">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/areas-de-atuacao" element={<Areas />} />
            <Route path="/para-empresas" element={<Empresas />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<Artigo />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Routes>
        </div>
      </main>

      <Rodape />
      <BotaoFlutuante />
    </>
  )
}
