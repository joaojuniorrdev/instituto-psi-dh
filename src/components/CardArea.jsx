import { Link } from 'react-router-dom'
import './CardArea.css'

// Card de uma área de atuação (usado na página inicial).
export default function CardArea({ area }) {
  return (
    <Link to={`/areas-de-atuacao#${area.id}`} className="card-area">
      <span className={`card-area__numero card-area__numero--${area.cor}`}>{area.numero}</span>
      <h3>{area.titulo}</h3>
      <p className="card-area__resumo">{area.resumo}</p>
      <span className="card-area__link">Saiba mais →</span>
    </Link>
  )
}
