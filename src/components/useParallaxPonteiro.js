import { useEffect } from 'react'

// Faz as camadas de um bloco acompanharem o mouse de leve, criando profundidade.
// Escreve --px e --py (de -1 a 1) no elemento; o CSS decide quanto cada camada se move.
// Só liga em computadores com mouse e quando a pessoa não pediu menos movimento.
export default function useParallaxPonteiro(ref) {
  useEffect(() => {
    const elemento = ref.current
    if (!elemento) return

    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const temMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (menosMovimento || !temMouse) return

    const limitar = (valor) => Math.max(-1, Math.min(1, valor))
    let alvoX = 0
    let alvoY = 0
    let x = 0
    let y = 0
    let quadro = 0

    // Aproxima a posição atual do alvo aos poucos, para o movimento ficar macio
    const animar = () => {
      x += (alvoX - x) * 0.07
      y += (alvoY - y) * 0.07
      elemento.style.setProperty('--px', x.toFixed(4))
      elemento.style.setProperty('--py', y.toFixed(4))

      const parado = Math.abs(alvoX - x) < 0.001 && Math.abs(alvoY - y) < 0.001
      quadro = parado ? 0 : requestAnimationFrame(animar)
    }

    const continuar = () => {
      if (!quadro) quadro = requestAnimationFrame(animar)
    }

    const aoMover = (evento) => {
      const caixa = elemento.getBoundingClientRect()
      alvoX = limitar(((evento.clientX - caixa.left) / caixa.width) * 2 - 1)
      alvoY = limitar(((evento.clientY - caixa.top) / caixa.height) * 2 - 1)
      continuar()
    }

    const aoSair = () => {
      alvoX = 0
      alvoY = 0
      continuar()
    }

    elemento.addEventListener('pointermove', aoMover)
    elemento.addEventListener('pointerleave', aoSair)
    return () => {
      elemento.removeEventListener('pointermove', aoMover)
      elemento.removeEventListener('pointerleave', aoSair)
      cancelAnimationFrame(quadro)
    }
  }, [ref])
}
