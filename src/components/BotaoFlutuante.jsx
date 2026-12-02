import { linkWhatsapp } from '../config/contato.js'
import './BotaoFlutuante.css'

// Botão de primeiro contato, fixo no canto da tela em todas as páginas.
export default function BotaoFlutuante() {
  return (
    <a
      className="botao-flutuante"
      href={linkWhatsapp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale com a Kelly pelo WhatsApp (abre em nova aba)"
    >
      <span className="botao-flutuante__marca" aria-hidden="true" />
      Fale com a Kelly
    </a>
  )
}
