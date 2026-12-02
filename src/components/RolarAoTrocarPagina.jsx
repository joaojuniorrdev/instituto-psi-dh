import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Ao trocar de página, volta ao topo.
// Se o endereço tiver #ancora (ex.: /areas-de-atuacao#mergulho), rola até ela.
export default function RolarAoTrocarPagina() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const alvo = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (alvo) {
        alvo.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
