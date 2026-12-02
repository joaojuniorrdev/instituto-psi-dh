import { Link } from 'react-router-dom'
import './CardArea.css'

// Card de uma área de atuação (usado na página inicial).
export default function CardArea({ area }) {
  return (
    <Link to={`/areas-de-atuacao?area=${area.id}`} className={`card-area card-area--${area.cor}`}>
      {area.foto && (
        <div className="card-area__foto">
          <img src={area.foto} alt="" loading="lazy" width="960" height="640" />
        </div>
      )}
      <div className="card-area__corpo">
        <span className="card-area__numero">{area.numero}</span>
        <h3>{area.titulo}</h3>
        <p className="card-area__resumo">{area.resumo}</p>
        <span className="card-area__link">Saiba mais →</span>
      </div>
    </Link>
  )
}
