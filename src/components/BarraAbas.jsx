import { useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

// Lê do endereço qual aba está aberta (ex.: ?secao=origem).
// Se não houver ou for inválida, abre a primeira.
export function useAbaAtiva(parametro, abas) {
  const [parametros] = useSearchParams()
  const pedida = parametros.get(parametro)
  return abas.some((aba) => aba.id === pedida) ? pedida : abas[0].id
}

// Barra de abas que fica presa no topo (Sobre e Áreas de atuação).
// Cada aba troca o conteúdo da página, sem rolar.
// abas: [{ id, rotulo, classe? }]
export default function BarraAbas({ abas, ativa, parametro, rotulo }) {
  const marcador = useVoltarParaAbas(ativa)

  return (
    <>
      <div ref={marcador} />
      <nav className="barra-abas" aria-label={rotulo}>
        <ul className="conteudo barra-abas__lista">
          {abas.map((aba) => (
            <li key={aba.id}>
              <Link
                to={{ search: `?${parametro}=${aba.id}` }}
                replace
                className={['barra-abas__aba', aba.classe, aba.id === ativa && 'barra-abas__aba--ativa']
                  .filter(Boolean)
                  .join(' ')}
                aria-current={aba.id === ativa ? 'page' : undefined}
              >
                {aba.rotulo}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

// Ao trocar de aba com a página rolada para baixo, volta até a barra
// para o novo conteúdo aparecer desde o começo.
function useVoltarParaAbas(ativa) {
  const marcador = useRef(null)
  const primeira = useRef(true)

  useEffect(() => {
    if (primeira.current) {
      primeira.current = false
      return
    }
    const el = marcador.current
    if (!el) return
    const alturaCabecalho = parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue('--altura-cabecalho'),
    )
    const topo = el.getBoundingClientRect().top
    if (topo < alturaCabecalho) {
      window.scrollTo({ top: window.scrollY + topo - alturaCabecalho, behavior: 'smooth' })
    }
  }, [ativa])

  return marcador
}
