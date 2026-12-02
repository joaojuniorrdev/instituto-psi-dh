import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo.jsx'
import './Cabecalho.css'

// Itens da barra de navegação (a ordem aqui é a ordem no menu)
export const PAGINAS = [
  { para: '/', rotulo: 'Início' },
  { para: '/sobre', rotulo: 'Sobre' },
  { para: '/areas-de-atuacao', rotulo: 'Áreas de atuação' },
  { para: '/para-empresas', rotulo: 'Para empresas' },
  { para: '/blog', rotulo: 'Blog' },
  { para: '/contato', rotulo: 'Contato' },
]

export default function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false)

  // Fecha o menu do celular quando a pessoa clica em um link
  function fecharAoClicarEmLink(evento) {
    if (evento.target.closest('a')) setMenuAberto(false)
  }

  return (
    <header className="cabecalho">
      <div className="conteudo cabecalho__barra">
        <Logo />

        <button
          type="button"
          className="cabecalho__botao-menu"
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          onClick={() => setMenuAberto((aberto) => !aberto)}
        >
          <span className="somente-leitor">{menuAberto ? 'Fechar menu' : 'Abrir menu'}</span>
          <span className="cabecalho__icone-menu" aria-hidden="true" />
        </button>

        <nav
          id="menu-principal"
          aria-label="Principal"
          className={`cabecalho__nav${menuAberto ? ' cabecalho__nav--aberto' : ''}`}
          onClick={fecharAoClicarEmLink}
        >
          <ul className="cabecalho__lista">
            {PAGINAS.map((pagina) => (
              <li key={pagina.para}>
                <NavLink
                  to={pagina.para}
                  end={pagina.para === '/'}
                  className={({ isActive }) =>
                    `cabecalho__link${isActive ? ' cabecalho__link--ativo' : ''}`
                  }
                >
                  {pagina.rotulo}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link to="/contato" className="botao botao--escuro cabecalho__contato">
            Fale conosco
          </Link>
        </nav>
      </div>
    </header>
  )
}
