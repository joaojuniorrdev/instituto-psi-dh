import { useEffect } from 'react'

// Hook que define o título da aba do navegador em cada página.
// (Hooks do React sempre começam com "use".)
export default function useTituloPagina(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | Instituto PSI&DH` : 'Instituto PSI&DH'
  }, [titulo])
}
